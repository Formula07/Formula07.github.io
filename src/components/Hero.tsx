
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

// Shared ease for all hero entrance animations
const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    // overflow-y only: the sky may extend sideways past #root's 1600px cap, never into the next section
    <section ref={ref} id="top" className="relative min-h-screen overflow-y-clip flex flex-col">
      {/* Sky Background — zooms in slightly on load; spans the full viewport width on wide monitors */}
      <motion.div
        className="absolute inset-y-0 z-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: EASE }}
        style={{ y: bgY, left: 'min(0px, calc(50% - 50vw))', right: 'min(0px, calc(50% - 50vw))' }}
      >
        <img src="/sky-bg.png" alt="" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: 'center top' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 0%, transparent 44%, rgba(255,255,255,0.25) 58%, rgba(255,255,255,0.60) 70%, rgba(255,255,255,0.88) 82%, white 95%)' }} />
      </motion.div>

      {/* Clouds — fade in gently */}
      <motion.div
        className="absolute inset-0 z-[1] pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.3 }}
      >
        <img src="/cloud1.avif" alt="" className="cloud-1 absolute" style={{ top: '5%', left: '15%', width: 420, opacity: 0.85 }} />
        <img src="/cloud2.avif" alt="" className="cloud-2 absolute" style={{ top: '3%', right: '8%', width: 300, opacity: 0.75 }} />
        <img src="/cloud3.avif" alt="" className="cloud-3 absolute" style={{ top: '22%', right: '-2%', width: 360, opacity: 0.7 }} />
        <img src="/cloud1.avif" alt="" className="cloud-4 absolute" style={{ top: '42%', left: '-2%', width: 240, opacity: 0.55 }} />
      </motion.div>

      {/* Person Photo — slides in from right */}
      <motion.div
        className="absolute right-0 z-[3] pointer-events-none hidden md:flex items-end justify-end"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.5 }}
        style={{
          bottom: '12vh', height: '88vh', width: '58vw',
          maskImage: 'linear-gradient(to bottom, black 0%, black 52%, rgba(0,0,0,0.6) 72%, transparent 92%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 52%, rgba(0,0,0,0.6) 72%, transparent 92%)',
        }}
      >
        <img
          src="/person-sitting.png"
          alt="Kartikey Krishan"
          className="h-full w-auto object-contain object-bottom"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-[4] flex flex-col justify-between flex-1 px-8 md:px-[5.5vw] pt-28 pb-5 min-h-screen">

        {/* Greeting — slides down from top */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.25 }}
          className="flex items-center gap-2"
        >
          <motion.span
            className="text-2xl"
            initial={{ rotate: -30, scale: 0.6 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.45 }}
            style={{ display: 'inline-block' }}
          >👋</motion.span>
          <span className="text-white font-semibold text-lg md:text-xl tracking-tight">
            Hey, I'm <strong className="font-black">Kartikey</strong>
          </span>
        </motion.div>

        {/* Main Title Block */}
        <div className="flex-1 flex flex-col justify-center -mt-24">
          {/* "software" — slides up from below with blur */}
          <motion.h1
            className="text-white lowercase leading-none select-none"
            style={{ fontFamily: "'Inter Tight',sans-serif", fontWeight: 900, fontSize: 'clamp(68px,12.8vw,190px)', letterSpacing: '-0.04em', lineHeight: 0.88 }}
            initial={{ opacity: 0, y: 80, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.0, ease: EASE, delay: 0.4 }}
          >
            software
          </motion.h1>

          {/* "engineer" — comes after Building scalable line */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: -8 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.1 }}
            style={{ display: 'inline-block', marginLeft: '7%', marginTop: '-0.02em' }}
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 2.1 }}
              style={{ display: 'inline-block' }}
            >
              <h1
                className="text-white lowercase select-none"
                style={{ fontFamily: "'Caveat',cursive", fontWeight: 700, fontSize: 'clamp(76px,14.8vw,220px)', lineHeight: 0.8, transform: 'rotate(-2deg)', display: 'inline-block', marginTop: '-0.22em' }}
              >
                engineer
              </h1>
            </motion.div>
          </motion.div>

          {/* Building scalable line — fades up */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
            className="flex flex-wrap items-center gap-2 mt-4 md:mt-6 ml-1"
          >
            <span className="text-white font-bold text-base md:text-lg lg:text-xl tracking-tight">Building scalable backends & AI-driven tooling @</span>
            {/* EPAM pill pops in */}
            <motion.span
              className="inline-flex items-center gap-2 bg-white/25 backdrop-blur-sm border border-white/30 text-[#555] font-bold text-base md:text-lg px-4 py-1.5 rounded-full"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.8 }}
            >
              <span>🏢</span> EPAM Systems
            </motion.span>
          </motion.div>
        </div>

        {/* Bottom Tags — slide up last */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-end sm:items-end justify-between gap-3"
        >
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(8px)' }}>
            <span className="text-gray-400 text-[11px] font-bold tracking-[0.12em] uppercase">BASED IN</span>
            <span className="text-gray-700 text-[11px] font-black tracking-[0.06em] uppercase flex items-center gap-1">
              <span className="text-sm">📍</span> HYDERABAD, IN
            </span>
          </div>
          <div className="px-3 py-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(8px)' }}>
            <span className="text-gray-700 text-[11px] font-black tracking-[0.12em] uppercase">CREATE &gt; CONSUME</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

