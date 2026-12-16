
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import AnimatedHeading from './AnimatedHeading';

const CERTS = [
  {
    emoji: '🤖',
    name: 'Claude Certified\nArchitect',
    org: 'Anthropic',
    url: 'https://verify.skilljar.com/c/y7yn9ih22qho',
    note: 'Designing systems on Claude — prompt design, agentic workflows, tool use and safe deployment patterns.',
    cursorBg: 'linear-gradient(135deg,#f0e6ff,#d8b4fe)',
    bg: 'linear-gradient(135deg,#f5f0ff,#ede9fe)',
  },
  {
    emoji: '☕',
    name: 'Java\nProgramming',
    org: 'UC San Diego',
    url: 'https://www.coursera.org/account/accomplishments/verify/TJS69M5R2VK7',
    note: 'Core Java and object-oriented programming — classes, interfaces, collections and problem solving.',
    cursorBg: 'linear-gradient(135deg,#ffedd5,#fdba74)',
    bg: 'linear-gradient(135deg,#fff7ed,#ffedd5)',
  },
  {
    emoji: '🗄️',
    name: 'Database\nManagement System',
    org: 'Infosys',
    url: 'https://drive.google.com/file/d/1kJNKe0urQ-aTJKjNN4Cgj-yoNv3xTrrt/view?usp=sharing',
    note: 'Relational modelling, SQL, normalization and transactions — the foundations under every backend.',
    cursorBg: 'linear-gradient(135deg,#e0f2fe,#bae6fd)',
    bg: 'linear-gradient(135deg,#f0f9ff,#e0f2fe)',
  },
  {
    emoji: '🐍',
    name: 'Python for Data Science,\nAI & Development',
    org: 'IBM',
    url: 'https://coursera.org/verify/QFHDSS6QTZG7',
    note: 'Python fundamentals, data structures, Pandas and NumPy, APIs and working with data for AI applications.',
    cursorBg: 'linear-gradient(135deg,#fef9c3,#fde68a)',
    bg: 'linear-gradient(135deg,#fffbeb,#fef3c7)',
  },
];

export default function Certifications() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef     = useRef<HTMLDivElement>(null);
  const [xRange, setXRange] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const mousePosRef = useRef({ x: -1000, y: -1000 });

  /* Spring-based cursor — seeded from real mouse position immediately */
  const rawX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const rawY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);
  const cursorX = useSpring(rawX, { damping: 18, stiffness: 380, mass: 0.3 });
  const cursorY = useSpring(rawY, { damping: 18, stiffness: 380, mass: 0.3 });

  /* Measure how far the track extends beyond its visible box
     (not window.innerWidth — #root is capped at 1600px on large monitors) */
  useEffect(() => {
    const calc = () => {
      const track = trackRef.current;
      if (track) {
        setXRange(Math.max(0, track.scrollWidth - track.clientWidth));
      }
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  /* Map vertical scroll → horizontal translation */
  const x = useTransform(scrollYProgress, [0, 1], [0, -xRange]);

  /* Detect which card is under the cursor — works for both mouse movement
     AND when cards scroll under a stationary cursor (elementsFromPoint). */
  useEffect(() => {
    const checkCard = (mx: number, my: number) => {
      const els = document.elementsFromPoint(mx, my);
      for (const el of els) {
        const idx = (el as HTMLElement).dataset?.cardIdx;
        if (idx !== undefined) { setHoveredCard(parseInt(idx)); return; }
      }
      setHoveredCard(null);
    };

    const onMove = (e: MouseEvent) => {
      mousePosRef.current = { x: e.clientX, y: e.clientY };
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      checkCard(e.clientX, e.clientY);
    };
    window.addEventListener('mousemove', onMove);

    // Re-check when cards translate (scroll without cursor movement)
    const unsubX = x.on('change', () =>
      checkCard(mousePosRef.current.x, mousePosRef.current.y)
    );

    // Re-check on every scroll so cursor resets when section exits sticky zone
    const onScroll = () => checkCard(mousePosRef.current.x, mousePosRef.current.y);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      unsubX();
    };
  }, [rawX, rawY, x]);

  return (
    <section>
      {/* ── Desktop: sticky horizontal scroll zone ── */}
      <div className="hidden md:block">
      {/* Height = one viewport + the horizontal distance, so 1px of scroll moves the cards 1px */}
      <div ref={containerRef} style={{ height: `calc(100vh + ${xRange}px)` }}>
        <div
          style={{
            position: 'sticky', top: 0, height: '100vh',
            overflow: 'hidden',
            display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', paddingTop: '6vh',
          }}
        >
          {/* Header inside sticky — sticks at top with cards */}
          <div className="px-8 md:px-[5.5vw] text-center pb-16">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-[#0281e0] text-base">✦</span>
              <span className="text-[11px] font-black tracking-[0.1em] uppercase">CERTIFICATIONS</span>
            </div>
            <AnimatedHeading
              className="font-black text-[#131415] lowercase tracking-[-0.03em]"
              style={{ fontSize: 'clamp(30px,4.5vw,68px)' }}
              delay={0.1}
            >
              skills & achievements
            </AnimatedHeading>
            <p className="text-[#7f7f80] text-base mt-2 max-w-md mx-auto">
              A few verified skills and recognitions along the way.
            </p>
          </div>
          {/* Card track — translates horizontally with scroll */}
          <motion.div
            ref={trackRef}
            style={{
              display: 'flex',
              gap: 40,
              paddingLeft: '5.5vw',
              paddingRight: '5.5vw',
              x,
            }}
          >
            {CERTS.map((c, i) => (
              <motion.div
                key={i}
                data-card-idx={String(i)}
                onClick={() => window.open(c.url, '_blank', 'noopener,noreferrer')}
                style={{
                  flexShrink: 0,
                  width: 'clamp(300px, 32vw, 440px)',
                  borderRadius: 16,
                  background: 'white',
                  boxShadow: '0 8px 40px rgba(0,0,0,0.10)',
                  overflow: 'hidden',
                  rotate: i % 2 === 0 ? -1.5 : 1.5,
                  cursor: 'pointer',
                }}
                whileHover={{ rotate: 0, y: -8, transition: { duration: 0.3 } }}
              >
                {/* Top gradient area + emoji — no clip */}
                <div style={{
                  background: c.bg,
                  padding: '32px 24px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <div style={{ fontSize: 72, lineHeight: 1 }}>{c.emoji}</div>
                </div>

                {/* Text content */}
                <div style={{ padding: '20px 24px 24px', background: 'white', borderTop: '1px solid #f1f0ef' }}>
                  <div style={{
                    fontFamily: "'Caveat',cursive", fontWeight: 700, fontSize: 26,
                    color: '#131415', lineHeight: 1.2, marginBottom: 6, whiteSpace: 'pre-line',
                  }}>
                    {c.name}
                  </div>
                  <div style={{ color: '#0281e0', fontWeight: 700, fontSize: 13, marginBottom: 10 }}>{c.org}</div>
                  <p style={{ color: '#63615e', fontSize: 13, lineHeight: 1.65, marginBottom: 14 }}>{c.note}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 11, color: '#9ca3af', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>View credential ↗</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      </div>

      {/* ── Mobile: simple scrollable cards ── */}
      <div className="md:hidden px-4 py-12">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-[#0281e0]">✦</span>
            <span className="text-[11px] font-black tracking-[0.1em] uppercase">CERTIFICATIONS</span>
          </div>
          <h2 className="font-black text-[#131415] lowercase tracking-[-0.03em] text-3xl mb-2">skills & achievements</h2>
          <p className="text-[#7f7f80] text-sm">A few verified skills and recognitions along the way.</p>
        </div>
        <div className="flex flex-col gap-4">
          {CERTS.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onClick={() => window.open(c.url, '_blank', 'noopener,noreferrer')}
              style={{ borderRadius: 14, background: 'white', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', overflow: 'hidden', cursor: 'pointer' }}
            >
              <div style={{ background: c.bg, padding: '20px', display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ fontSize: 44 }}>{c.emoji}</span>
                <div>
                  <div style={{ fontFamily: "'Caveat',cursive", fontWeight: 700, fontSize: 20, color: '#131415', lineHeight: 1.2, whiteSpace: 'pre-line' }}>{c.name}</div>
                  <div style={{ color: '#0281e0', fontWeight: 700, fontSize: 12, marginTop: 2 }}>{c.org}</div>
                </div>
              </div>
              <div style={{ padding: '14px 16px' }}>
                <p style={{ color: '#63615e', fontSize: 13, lineHeight: 1.6, marginBottom: 10 }}>{c.note}</p>
                <span style={{ fontSize: 11, color: '#9ca3af', fontWeight: 700, textTransform: 'uppercase' }}>View credential ↗</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Floating custom cursor (desktop only) ── */}
      <motion.div
        animate={{
          opacity: hoveredCard !== null ? 1 : 0,
          scale: hoveredCard !== null ? 1 : 0.5,
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          zIndex: 9999,
          pointerEvents: 'none',
          width: 90,
          height: 90,
          borderRadius: '50%',
          background: hoveredCard !== null ? CERTS[hoveredCard].cursorBg : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 40,
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
        }}
      >
        {/* Only the emoji cross-fades on card change */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={hoveredCard}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.15 }}
            style={{ display: 'block', lineHeight: 1 }}
          >
            {hoveredCard !== null ? CERTS[hoveredCard].emoji : ''}
          </motion.span>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
