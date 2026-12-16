
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const RESUME_SKY_BG = 'linear-gradient(to bottom, #EFF8FF 0%, #BCEBFD 30%, #52b8e8 62%, #1E9DE8 100%)';

export default function ResumePage() {
  return (
    <div className="full-bleed" style={{ background: '#1E9DE8', '--bleed-bg': 'linear-gradient(#1E9DE8, #1E9DE8)' } as React.CSSProperties}>
      {/* Sky gradient layer — only over the content area */}
      <div className="full-bleed" style={{ background: RESUME_SKY_BG, '--bleed-bg': RESUME_SKY_BG, paddingBottom: 0 } as React.CSSProperties}>
        <Navbar />

      {/* Back button — fixed left */}
      <Link to="/" style={{ position: 'fixed', top: 30, left: 24, zIndex: 101, textDecoration: 'none' }}>
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.05 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 7,
            background: 'rgba(255,255,255,0.7)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.6)',
            borderRadius: 999,
            padding: '8px 16px',
            fontSize: 14,
            fontWeight: 600,
            color: '#131415',
            boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8L10 4" stroke="#131415" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back
        </motion.div>
      </Link>

      {/* Main content */}
      <div className="px-8 md:px-[5.5vw] pt-36 pb-20 text-center">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <span className="text-[#0281e0] text-base">✦</span>
          <span className="text-[11px] font-black tracking-[0.1em] text-[#131415] uppercase">RESUME</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          className="lowercase leading-none tracking-[-0.03em] text-[#131415] mb-4"
          style={{ fontFamily: "'Inter Tight',sans-serif", fontWeight: 900, fontSize: 'clamp(36px, 5.5vw, 78px)' }}
        >
          oh sure, let's keep it formal
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-[#7f7f80] text-base md:text-lg mb-10"
        >
          For recruiters, hiring managers, and anyone who prefers the short version.
        </motion.p>

        {/* Download button */}
        <motion.a
          href="/resume.pdf"
          download="Kartikey_Krishan_Resume.pdf"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-3 bg-[#131415] text-white font-bold text-base px-7 py-4 rounded-full shadow-lg hover:bg-[#2a2a2b] transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 3v10M10 13l-4-4M10 13l4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 16h14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Download PDF
        </motion.a>

        {/* Resume image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}
          className="mt-14 mx-auto"
          style={{ maxWidth: 720, borderRadius: 6, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.25)', marginBottom: 60, rotate: '-2deg' }}
        >
          <img
            src="/Resume.png"
            alt="Kartikey Krishan Resume"
            className="w-full h-auto"
            style={{ display: 'block' }}
          />
        </motion.div>
      </div>
      </div>

      <Footer />
    </div>
  );
}


