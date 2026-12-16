

import { motion } from 'framer-motion';
import AnimatedHeading from './AnimatedHeading';
import { useRef, useEffect } from 'react';

/* DRAFT recommendations — written from the resume, NOT from real people yet.
   Send each quote to the matching person, let them edit it, then replace
   [Name] / initials with theirs. Don't publish a quote nobody actually gave. */
const RECS = [
  { name: '[Name]', title: 'Mentor', company: 'EPAM Systems', quote: "Kartikey joined as an intern and was trusted with real backend work on our coding assessment platform within weeks. His Spring Boot services were clean, well tested and easy to review — he pushed coverage past 70% without anyone having to ask.", initials: '?', color: '#0281e0' },
  { name: '[Name]', title: 'Senior Software Engineer', company: 'EPAM Systems', quote: "What stood out was how quickly Kartikey got comfortable with our AI-assisted workflow. He worked across MCP servers and dozens of agents for testing, security checks and deployments, and always knew when to trust the output and when to dig in himself.", initials: '?', color: '#7c3aed' },
  { name: '[Name]', title: 'Team Lead', company: 'EPAM Systems', quote: "Kartikey picks up unfamiliar parts of the stack fast — Kafka, Redis, Docker, our GitLab pipelines — and asks the right questions before writing code. Bringing him on full time after the internship was an easy call.", initials: '?', color: '#dc2626' },
  { name: '[Name]', title: 'Member, Megapixels Photography Club', company: 'NIET', quote: "As President of Megapixels, Kartikey kept a 30-member team organised through some of our biggest college festivals. Calm under pressure, clear with people, and someone you could count on to hit a deadline.", initials: '?', color: '#059669' },
];

const MetalClip = () => (
  <svg width="52" height="90" viewBox="0 0 52 90" fill="none"
    style={{ position: 'absolute', top: -38, left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
    {/* Outer loop */}
    <path d="M26 6 C13 6 4 15 4 28 L4 72 C4 82 13 90 26 90 C39 90 48 82 48 72 L48 30 C48 20 40 12 30 12 C20 12 14 20 14 30 L14 68 C14 73 19 78 24 78 C29 78 34 73 34 68 L34 34" stroke="url(#clipGrad)" strokeWidth="6" strokeLinecap="round" fill="none"/>
    <defs>
      <linearGradient id="clipGrad" x1="0" y1="0" x2="52" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#e8e8e8"/>
        <stop offset="40%" stopColor="#b0b0b0"/>
        <stop offset="60%" stopColor="#d8d8d8"/>
        <stop offset="100%" stopColor="#a0a0a0"/>
      </linearGradient>
    </defs>
  </svg>
);

function RecCard({ rec, slot, onHover }: { rec: typeof RECS[0]; slot: number; onHover: (v: boolean) => void }) {
  const DEFAULT_TILTS = [-2.5, 1.8, -1.2, 2.2];
  const polaroidTilt = DEFAULT_TILTS[slot % 4];

  const variants = {
    rest:  { rotate: 0 },
    hover: { rotate: -1.5 },
  };

  return (
    <div style={{ flexShrink: 0, width: 'min(clamp(300px, 52vw, 700px), 92vw)', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 48 }}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      <motion.div
        variants={variants}
        initial="rest"
        whileHover="hover"
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: '100%',
          background: '#f4f5f7',
          borderRadius: 8,
          boxShadow: '0 8px 48px rgba(0,40,100,0.10)',
          cursor: 'default',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          padding: 'clamp(20px, 3.5vw, 44px) clamp(16px, 4vw, 44px) clamp(20px, 3.5vw, 36px) clamp(16px, 3vw, 36px)',
          gap: 'clamp(16px, 3vw, 40px)',
          position: 'relative',
          transformOrigin: 'center center',
          minHeight: 'clamp(180px, 30vw, 260px)',
        }}
      >
        <motion.div
          variants={{
            rest:  { rotate: polaroidTilt },
            hover: { rotate: polaroidTilt - 2 },
          }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{
            flexShrink: 0,
            width: 'clamp(100px, 14vw, 160px)',
            background: '#e2e4e8',
            padding: 'clamp(8px, 1.2vw, 10px) clamp(8px, 1.2vw, 10px) clamp(24px, 4vw, 38px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
            borderRadius: 3,
            position: 'relative',
            alignSelf: 'flex-start',
            marginTop: -10,
            transformOrigin: 'top center',
          }}
        >
          <MetalClip />
          {/* Photo area */}
          <div style={{
            width: '100%', aspectRatio: '1/1',
            background: `linear-gradient(135deg, ${rec.color}cc 0%, ${rec.color}66 100%)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontWeight: 900, fontSize: 'clamp(20px, 3vw, 36px)',
            borderRadius: 2,
            marginBottom: 12,
          }}>
            {rec.initials}
          </div>
          <div style={{ fontFamily: "'Caveat',cursive", fontWeight: 700, fontSize: 'clamp(13px, 1.8vw, 20px)', color: '#1a1a1a', lineHeight: 1.2, textAlign: 'center' }}>
            {rec.name}
          </div>
          <div style={{ fontFamily: "'Caveat',cursive", fontSize: 'clamp(11px, 1.4vw, 14px)', color: '#666', marginTop: 4, textAlign: 'center', lineHeight: 1.4, fontStyle: 'italic' }}>
            {rec.title},<br />{rec.company}
          </div>
        </motion.div>
        <p style={{
          fontFamily: "'Caveat',cursive",
          fontWeight: 500,
          fontSize: 'clamp(13px, 1.7vw, 24px)',
          color: '#1a1a1a',
          lineHeight: 1.7,
          flex: 1,
        }}>
          {rec.quote}
        </p>
      </motion.div>
    </div>
  );
}

const DOUBLED = [...RECS, ...RECS];

const RECS_BG = 'linear-gradient(to top, #1E9DE8 0%, #1E9DE8 8%, #1289D8 22%, rgba(18,137,216,0.28) 46%, white 64%)';

export default function Recommendations() {
  const trackRef  = useRef<HTMLDivElement>(null);
  const posRef    = useRef(0);          // current translateX in px
  const speedRef  = useRef(0.7);        // px per frame, lerped
  const hoveredRef = useRef(false);
  const rafRef    = useRef(0);

  useEffect(() => {
    const FAST = 1.8;   // normal px/frame
    const SLOW = 0.35;  // slow px/frame on hover

    const tick = () => {
      const track = trackRef.current;
      if (track) {
        // Smoothly lerp speed towards target
        const target = hoveredRef.current ? SLOW : FAST;
        speedRef.current += (target - speedRef.current) * 0.06;

        posRef.current -= speedRef.current;

        // Reset when first half scrolled (RECS.length cards = half of DOUBLED)
        const halfWidth = track.scrollWidth / 2;
        if (Math.abs(posRef.current) >= halfWidth) {
          posRef.current += halfWidth;
        }

        track.style.transform = `translateX(${posRef.current}px)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <section
      className="full-bleed"
      style={{
        background: RECS_BG,
        '--bleed-bg': RECS_BG,
        paddingTop: '80px',
        paddingBottom: '0',
        marginBottom: '-1px',
        overflow: 'hidden',
      } as React.CSSProperties}
    >
      {/* ── Header ── */}
      <div className="px-8 md:px-[5.5vw] text-center mb-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-2 mb-4"
        >
          <span className="text-[#0281e0] text-base">✦</span>
          <span className="text-[11px] font-black tracking-[0.1em] text-[#131415] uppercase">RECOMMENDATIONS</span>
        </motion.div>
        <AnimatedHeading
          className="lowercase leading-none tracking-[-0.03em] text-[#131415] mb-4"
          style={{ fontFamily: "'Inter Tight',sans-serif", fontWeight: 900, fontSize: 'clamp(32px, 4.5vw, 68px)' }}
          delay={0.1}
        >
          what people say about me
        </AnimatedHeading>
        <motion.p
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }}
          className="text-[#7f7f80] text-base md:text-lg max-w-xl mx-auto"
        >
          A few words from people I've built with, shipped alongside, and problem-solved next to.
        </motion.p>
      </div>

      {/* ── JS-driven marquee — speed lerps smoothly on hover, no jump ── */}
      <div
        style={{ overflow: 'hidden', paddingTop: 24, paddingBottom: 60 }}
      >
        <div
          ref={trackRef}
          style={{ display: 'flex', gap: 28, paddingLeft: '5.5vw', paddingRight: '5.5vw', width: 'max-content', alignItems: 'flex-start', willChange: 'transform' }}
        >
          {DOUBLED.map((rec, i) => (
            <RecCard key={i} rec={rec} slot={i} onHover={v => { hoveredRef.current = v; }} />
          ))}
        </div>
      </div>
    </section>
  );
}

