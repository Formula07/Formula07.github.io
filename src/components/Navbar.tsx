
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

/* Generate a smooth flowing wave underline — 1 or 2 gentle undulations, no circles */
function randomWavyPath(w: number): string {
  const curves = Math.random() > 0.5 ? 2 : 1;
  const h = 3 + Math.random() * 5; // wave height 3–8px

  if (curves === 1) {
    // Single smooth S-wave: dips one way then the other
    const y1 = -(h * (0.6 + Math.random() * 0.8));
    const y2 =  (h * (0.6 + Math.random() * 0.8));
    return `M 0 0 C ${w * 0.25} ${y1} ${w * 0.75} ${y2} ${w} 0`;
  } else {
    // Two flowing curves: up-down-up or down-up-down
    const flip = Math.random() > 0.5 ? 1 : -1;
    const a = flip * h * (0.7 + Math.random() * 0.6);
    const b = -flip * h * (0.7 + Math.random() * 0.6);
    const mid = w / 2;
    return (
      `M 0 0 ` +
      `C ${mid * 0.3} ${a} ${mid * 0.7} ${a} ${mid} 0 ` +
      `C ${mid + mid * 0.3} ${b} ${mid + mid * 0.7} ${b} ${w} 0`
    );
  }
}

function WavyNavLink({ href, children, asLink, compact }: { href: string; children: React.ReactNode; asLink?: boolean; compact?: boolean }) {
  const [path, setPath] = useState('');
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  const handleEnter = () => {
    const w = ref.current?.offsetWidth ?? 60;
    setPath(randomWavyPath(w));
    setShow(true);
  };
  const handleLeave = () => setShow(false);

  const style: React.CSSProperties = {
    position: 'relative',
    padding: compact ? '6px 9px' : '6px 14px',
    fontSize: compact ? 14 : 15,
    fontWeight: 500,
    color: '#3a3a3a',
    textDecoration: 'none',
    flexShrink: 0,
    display: 'inline-block',
    cursor: 'pointer',
  };

  const inner = (
    <>
      <span ref={ref}>{children}</span>
      <AnimatePresence>
        {show && (
          <svg
            style={{ position: 'absolute', left: compact ? 9 : 10, bottom: -7, pointerEvents: 'none', overflow: 'visible' }}
            width={(ref.current?.offsetWidth ?? 60)}
            height="18"
            viewBox={`0 0 ${ref.current?.offsetWidth ?? 60} 18`}
          >
            <motion.path
              d={path}
              fill="none"
              stroke="#0281e0"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.38, ease: 'easeOut' }}
            />
          </svg>
        )}
      </AnimatePresence>
    </>
  );

  // Router Link for cross-page targets (incl. '/#work' from /resume) — a plain <a> would reload the app
  if (asLink) {
    return <Link to={href} style={style} onMouseEnter={handleEnter} onMouseLeave={handleLeave}>{inner}</Link>;
  }
  return <a href={href} style={style} onMouseEnter={handleEnter} onMouseLeave={handleLeave}>{inner}</a>;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isResumePage = location.pathname === '/resume';

  // Prefix hash links with '/' when on resume page
  const sectionHref = (hash: string) => isResumePage ? `/${hash}` : hash;

  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Collapsed on mobile resume page, or when scrolled past threshold on desktop
  const showLinks = !(isMobile && isResumePage) && (!scrolled || hovered);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      style={{ position: 'fixed', top: 24, left: '50%', x: '-50%', zIndex: 100 }}
    >
      <motion.div
        layout
        onMouseEnter={() => scrolled && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        transition={{ layout: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
        style={{
          display: 'flex',
          alignItems: 'center',
          background: 'rgba(255,255,255,0.55)',
          backdropFilter: 'blur(28px)',
          WebkitBackdropFilter: 'blur(28px)',
          border: '1px solid rgba(255,255,255,0.55)',
          boxShadow: '0 4px 28px rgba(0,0,0,0.10), 0 1px 6px rgba(0,0,0,0.06)',
          borderRadius: 999,
          padding: isMobile ? '6px 12px 6px 6px' : '8px 20px 8px 8px',
          maxWidth: 'calc(100vw - 24px)',
          overflow: 'visible',
          whiteSpace: 'nowrap',
          cursor: scrolled && !hovered ? 'pointer' : 'default',
        }}
      >
        {/* Avatar */}
        <div
          onClick={() => navigate('/')}
          style={{ width: isMobile ? 34 : 40, height: isMobile ? 34 : 40, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '1.5px solid rgba(255,255,255,0.6)', cursor: 'pointer' }}
        >
          <img src="/image1.jpg" alt="Kartikey" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        {/* Name */}
        <span
          onClick={() => navigate('/')}
          style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 900, fontSize: isMobile ? 13 : 15, letterSpacing: isMobile ? '0.05em' : '0.09em', color: '#131415', marginLeft: isMobile ? 7 : 9, cursor: 'pointer', flexShrink: 0, userSelect: 'none' }}
        >
          KARTIKEY
        </span>

        {/* Collapsible section */}
        <AnimatePresence mode="wait" initial={false}>
          {showLinks ? (
            <motion.div
              key="links"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', alignItems: 'center', overflow: 'visible' }}
            >
              <div style={{ width: 1, height: 18, background: 'rgba(0,0,0,0.12)', margin: isMobile ? '0 4px 0 9px' : '0 8px 0 12px', flexShrink: 0 }} />
              <WavyNavLink href={sectionHref('#work')} asLink={isResumePage} compact={isMobile}>Work</WavyNavLink>
              <WavyNavLink href={sectionHref('#about')} asLink={isResumePage} compact={isMobile}>About</WavyNavLink>
              <WavyNavLink href="/resume" asLink compact={isMobile}>Resume</WavyNavLink>
            </motion.div>
          ) : (
            <motion.div
              key="dots"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', alignItems: 'center', overflow: 'hidden' }}
            >
              <div style={{ width: 1, height: 17, background: 'rgba(0,0,0,0.10)', margin: '0 8px 0 10px', flexShrink: 0 }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: '#aaa', letterSpacing: '0.18em' }}>•••</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.nav>
  );
}


