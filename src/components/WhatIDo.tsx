
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';

interface WordDef {
  text: string;
  finalColor: string;
  extraStyle?: React.CSSProperties;
}

const PARA_WORDS: WordDef[] = [
  { text: 'I',              finalColor: '#131415' },
  { text: 'build',          finalColor: '#131415' },
  { text: 'backend',        finalColor: '#131415' },
  { text: 'systems',        finalColor: '#131415' },
  { text: 'that',           finalColor: '#131415' },
  { text: 'teams',          finalColor: '#131415' },
  { text: 'can',            finalColor: '#131415' },
  { text: 'actually',       finalColor: '#131415' },
  { text: 'rely',           finalColor: '#0281e0', extraStyle: { fontFamily: "'Caveat',cursive", fontSize: '1.18em', transform: 'rotate(-1.5deg)', lineHeight: 1.1 } },
  { text: 'on',             finalColor: '#131415' },
  { text: '—',              finalColor: '#131415' },
  { text: 'services',       finalColor: '#131415' },
  { text: 'that',           finalColor: '#131415' },
  { text: 'scale,',         finalColor: '#131415' },
  { text: 'APIs',           finalColor: '#131415' },
  { text: 'that',           finalColor: '#131415' },
  { text: 'stay',           finalColor: '#131415' },
  { text: 'secure,',        finalColor: '#131415' },
  { text: 'and',            finalColor: '#131415' },
  { text: 'tests',          finalColor: '#131415' },
  { text: 'that',           finalColor: '#c5c3c0' },
  { text: 'quietly',        finalColor: '#c5c3c0' },
  { text: 'keep',           finalColor: '#c5c3c0' },
  { text: 'everything',     finalColor: '#c5c3c0' },
  { text: 'honest.',        finalColor: '#c5c3c0' },
];

const TOTAL = PARA_WORDS.length;
const WORD_SPAN = 0.13;  // how long each word takes to fully clear
const STEP = (1 - WORD_SPAN) / (TOTAL - 1);  // gap between word starts

function BlurWord({
  word, index, scrollYProgress,
}: {
  word: WordDef;
  index: number;
  scrollYProgress: MotionValue<number>;
}) {
  const start = index * STEP;
  const end   = Math.min(start + WORD_SPAN, 1);

  const opacity = useTransform(scrollYProgress, [start, end], [0.35, 1]);
  const blurPx  = useTransform(scrollYProgress, [start, end], [4, 0]);
  const filter  = useTransform(blurPx, (v: number) => `blur(${v.toFixed(2)}px)`);
  const color   = useTransform(scrollYProgress, [start, end], ['#a8a8a8', word.finalColor]);

  return (
    <motion.span
      style={{
        ...word.extraStyle,
        display: 'inline-block',
        marginRight: '0.26em',
        opacity,
        filter,
        color,
        willChange: 'filter',
      }}
    >
      {word.text}
    </motion.span>
  );
}

export default function WhatIDo() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'center center'],
  });

  return (
    <section ref={sectionRef} className="px-8 md:px-[5.5vw] py-20 md:py-36">
      <div className="flex flex-col md:flex-row gap-8 md:gap-[250px]">

        {/* Left label — top-aligned, gray */}
        <div className="flex items-start gap-2 pt-2 md:w-[160px] flex-shrink-0">
          <span className="text-[#0281e0] text-lg mt-0.5">✦</span>
          <span className="text-[17px] font-black tracking-[0.08em] text-gray-400 uppercase whitespace-nowrap">
            WHAT I DO
          </span>
        </div>

        {/* Right content — max ~60vw */}
        <div className="flex-1 w-full md:max-w-[60vw]">
          {/* Blur-reveal paragraph */}
          <div
            className="font-semibold leading-[1.18] tracking-[-0.02em] mb-20"
            style={{ fontSize: 'clamp(26px, 3.4vw, 50px)' }}
          >
            {PARA_WORDS.map((word, i) => (
              <BlurWord
                key={i}
                word={word}
                index={i}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-10 md:gap-20 border-t border-zinc-200 pt-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              <div className="font-black text-[#0281e0] mb-3 leading-none" style={{ fontSize: 'clamp(52px, 7vw, 100px)' }}>30</div>
              <div className="font-bold text-[#131415] text-lg mb-1">AI agents</div>
              <div className="text-[#7f7f80] text-sm leading-relaxed">across 2 MCP servers for bug fixing, testing, security checks & deployment</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <div className="font-black text-[#0281e0] mb-3 leading-none" style={{ fontSize: 'clamp(52px, 7vw, 100px)' }}>300</div>
              <div className="font-bold text-[#131415] text-lg mb-1">Test cases</div>
              <div className="text-[#7f7f80] text-sm leading-relaxed">in JUnit & Mockito, reaching 70%+ coverage across backend services.</div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
