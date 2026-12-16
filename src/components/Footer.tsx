
import { motion, AnimatePresence, useAnimation, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const CodolioIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 6l-6 6 6 6M16 6l6 6-6 6" />
  </svg>
);

const SOCIAL = [
  { Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/kartikeykrishan/', label: 'LinkedIn' },
  { Icon: GitHubIcon, href: 'https://github.com/Formula07', label: 'GitHub' },
  { Icon: CodolioIcon, href: 'https://codolio.com/profile/k_krishan', label: 'Codolio' },
];

const WORDS = ['build', 'create', 'ship', 'make'];

const FOOTER_BG = 'linear-gradient(180deg,#1E9DE8 0%,#1289D8 50%,#0E78C4 100%)';

function CloudSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' });
  const leftCtrl  = useAnimation();
  const rightCtrl = useAnimation();

  useEffect(() => {
    if (!isInView) return;
    // Left cloud: slide in from far left → rest under "A"
    leftCtrl.start({ x: 0, opacity: 0.88, transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] } })
      .then(() => leftCtrl.start({ y: [0, -10, 0], transition: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' } }));
    // Right cloud: slide in from far right → rest under "R"
    rightCtrl.start({ x: 0, opacity: 0.84, transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 } })
      .then(() => rightCtrl.start({ y: [0, -7, 0], transition: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' } }));
  }, [isInView, leftCtrl, rightCtrl]);

  return (
    <div ref={ref} className="absolute bottom-0 left-0 right-0 h-44 overflow-hidden pointer-events-none">
      {/* Left cloud — starts off-screen left, lands under "A" */}
      <motion.img
        src="/cloud1.avif" alt=""
        initial={{ x: '-100vw', opacity: 0 }}
        animate={leftCtrl}
        style={{ position: 'absolute', bottom: 6, left: '0%', width: 360 }}
      />
      {/* Centre cloud — fades + floats in */}
      <motion.img
        src="/cloud3.avif" alt=""
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.78, y: [0, -9, 0], transition: { opacity: { duration: 1, delay: 0.3 }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.3 } } } : {}}
        style={{ position: 'absolute', bottom: 0, left: '26%', width: 500 }}
      />
      {/* Right cloud — starts off-screen right, lands under "R" */}
      <motion.img
        src="/cloud2.avif" alt=""
        initial={{ x: '100vw', opacity: 0 }}
        animate={rightCtrl}
        style={{ position: 'absolute', bottom: 10, right: '0%', width: 340 }}
      />
    </div>
  );
}

export default function Footer() {
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setWordIdx(i => (i + 1) % WORDS.length), 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer id="contact" className="full-bleed" style={{ background: FOOTER_BG, '--bleed-bg': FOOTER_BG, overflow: 'hidden' } as React.CSSProperties}>
      {/* Main CTA */}
      <div className="px-8 md:px-[5.5vw] pt-20 md:pt-28 pb-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* CTA heading — 3 lines: "lets {word}" / "incredible work" / "together." */}
          <div
            className="text-white mb-10"
            style={{ fontSize: 'clamp(40px, 6vw, 90px)', fontFamily: "'Inter Tight',sans-serif", fontWeight: 900, lineHeight: 1.0, letterSpacing: '-0.03em' }}
          >
            {/* Line 1: lets + animated word */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.18em', overflow: 'visible', marginBottom: '0.04em' }}>
              <span>lets</span>
              {/* Slot container — fixed height + min-width for longest word */}
              <span
                style={{
                  display: 'inline-block',
                  height: '1.25em',
                  minWidth: '3.2em',
                  overflow: 'hidden',
                  verticalAlign: 'bottom',
                  lineHeight: 1.25,
                  position: 'relative',
                  top: '0.04em',
                }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={wordIdx}
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '-110%' }}
                    transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      display: 'block',
                      fontFamily: "'Caveat',cursive",
                      fontWeight: 700,
                      fontSize: '1.05em',
                      lineHeight: 1.18,
                    }}
                  >
                    {WORDS[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>
            {/* Line 2 */}
            <div>incredible work</div>
            {/* Line 3 */}
            <div>together.</div>
          </div>
        </motion.div>

        {/* Video card — wider rectangle */}
        <motion.div
          initial={{ opacity: 0, x: 40, rotate: 5 }}
          whileInView={{ opacity: 1, x: 0, rotate: 2 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="hidden md:block absolute right-14 top-12"
          style={{
            width: 380,
            height: 230,
            borderRadius: 20,
            overflow: 'hidden',
            boxShadow: '0 24px 56px rgba(0,0,0,0.35)',
            border: '4px solid rgba(255,255,255,0.25)',
          }}
        >
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src="/reel.mp4" type="video/mp4" />
          </video>
        </motion.div>

        {/* Contact grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col md:flex-row gap-8 md:gap-20 mb-12"
        >
          <div>
            <div className="text-white/50 text-sm font-black tracking-[0.1em] uppercase mb-2">Email</div>
            <a href="mailto:kartikeykrishan007@gmail.com" className="text-white font-bold text-base md:text-lg hover:underline">
              kartikeykrishan007@gmail.com
            </a>
          </div>
          <div>
            <div className="text-white/50 text-sm font-black tracking-[0.1em] uppercase mb-2">Social</div>
            <div className="flex items-center gap-3">
              {SOCIAL.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                   className="w-9 h-9 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                   style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)' }}>
                  <s.Icon />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-white/20 pb-6 pt-6">
          <p className="text-white/50 text-sm">© 2026 Kartikey Krishan</p>
        </div>
      </div>

      {/* Giant stretched KARTIKEY + animated clouds */}
      <div className="relative overflow-hidden px-4 md:px-0" style={{ marginTop: -20 }}>
        {/* KARTIKEY — SVG stretch */}
        <div className="select-none pointer-events-none pb-6 px-8 md:px-[5.5vw]" style={{ lineHeight: 1 }}>
          <svg
            width="100%" viewBox="0 0 1000 200"
            preserveAspectRatio="none"
            style={{ display: 'block', height: 'clamp(70px, 17vw, 220px)' }}
          >
            <text
              x="0" y="185"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fontFamily="'Inter Tight', sans-serif"
              fontWeight="900"
              fontSize="200"
              fill="rgba(255,255,255,0.12)"
              letterSpacing="0"
            >
              KARTIKEY
            </text>
          </svg>
        </div>

        {/* Clouds — desktop only (fixed pixel sizes don't scale on mobile) */}
        <div className="hidden md:block">
          <CloudSection />
        </div>
      </div>
    </footer>
  );
}
