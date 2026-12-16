
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SectionDivider from './components/SectionDivider';
import WhatIDo from './components/WhatIDo';
import SelectedWork from './components/SelectedWork';
import About from './components/About';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Recommendations from './components/Recommendations';
import Footer from './components/Footer';
import ResumePage from './pages/ResumePage';

const HERO_PRELOAD_IMAGES = [
  '/sky-bg.png',
  '/person-sitting.png',
  '/cloud1.avif',
  '/cloud2.avif',
  '/cloud3.avif',
];

const MIN_LOADER_MS = 2600;

function preloadImages(urls: string[]): Promise<void> {
  return Promise.all(
    urls.map(
      (url) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = url;
        }),
    ),
  ).then(() => undefined);
}

/* ── Loading screen ─────────────────────────────────────────────────────── */
function LoadingScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    let cancelled = false;

    Promise.all([
      new Promise<void>((resolve) => setTimeout(resolve, MIN_LOADER_MS)),
      preloadImages(HERO_PRELOAD_IMAGES),
    ]).then(() => {
      if (!cancelled) onDone();
    });

    return () => {
      cancelled = true;
    };
  }, [onDone]);

  const dotVariants = {
    bounce: (i: number) => ({
      y: [0, -22, 0],
      transition: {
        duration: 0.6,
        repeat: Infinity,
        repeatDelay: 0.1,
        ease: 'easeInOut' as const,
        delay: i * 0.18,
      },
    }),
  };

  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'linear-gradient(160deg, #EFF8FF 0%, #BCEBFD 40%, #52b8e8 80%, #1E9DE8 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.18em', userSelect: 'none' }}>
        {/* KARTIKEY */}
        <motion.span
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontWeight: 900,
            fontSize: 'clamp(28px, 7vw, 96px)',
            color: 'white',
            letterSpacing: '-0.04em',
          }}
        >
          KARTIKEY
        </motion.span>

        {/* 3 bouncing dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 8px' }}
        >
          {[0, 1, 2].map(i => (
            <motion.span
              key={i}
              custom={i}
              variants={dotVariants}
              animate="bounce"
              style={{
                display: 'block',
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.9)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              }}
            />
          ))}
        </motion.div>

        {/* KRISHAN */}
        <motion.span
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontWeight: 900,
            fontSize: 'clamp(28px, 7vw, 96px)',
            color: 'white',
            letterSpacing: '-0.04em',
          }}
        >
          KRISHAN
        </motion.span>
      </div>
    </motion.div>
  );
}

/* Resets scroll to top on route change (router keeps the old position otherwise).
   Hash links are left to HashScroller. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

/* Scrolls to hash after React renders the DOM */
function HashScroller() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const attempt = (tries: number) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else if (tries > 0) {
        setTimeout(() => attempt(tries - 1), 150);
      }
    };
    setTimeout(() => attempt(5), 100);
  }, [hash]);
  return null;
}

function HomePage() {
  return (
    // No overflow clip here — it would cut full-bleed backgrounds at 1600px; body clips at the viewport
    <div className="font-sans antialiased bg-white text-[#131415]">
      <HashScroller />
      <Navbar />
      <Hero />
      <div className="bg-white">
        <SectionDivider />
        <WhatIDo />
        <SectionDivider />
        <SelectedWork />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Certifications />
        <SectionDivider />
        <Recommendations />
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" onDone={() => setLoading(false)} />}
      </AnimatePresence>
      {!loading && <ScrollToTop />}
      {!loading && (
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/resume" element={<ResumePage />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}
