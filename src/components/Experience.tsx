
import { motion } from 'framer-motion';
import AnimatedHeading from './AnimatedHeading';

// Chronological: college → internship → full time
const JOBS = [
  {
    period: "Nov '22",
    endPeriod: "Jun '26",
    active: false,
    role: 'B.Tech in Information Technology',
    company: 'Noida Institute of Engineering and Technology',
    location: 'Greater Noida, IN',
    logoText: 'NI',
    logoColor: '#059669',
    logoBg: '#ECFDF5',
    bullets: [
      { bold: '7.6 CGPA', rest: ' in Information Technology.' },
      { bold: 'Core CS', rest: ' — Data Structures & Algorithms, Object-Oriented Programming, DBMS and Operating Systems.' },
    ],
  },
  {
    period: "Jan '26",
    endPeriod: "Jun '26",
    active: false,
    role: 'Junior Software Engineer Intern',
    company: 'EPAM Systems',
    location: 'Hyderabad, IN',
    logoText: 'EP',
    logoColor: '#0066CC',
    logoBg: '#E8F2FF',
    bullets: [
      { bold: 'Coding Assessment Platform', rest: ' — built backend services for a microservices-based enterprise app with Java 21, Spring Boot & PostgreSQL.' },
      { bold: '2 MCP servers & ~30 AI agents', rest: ' for AI-assisted bug fixing, testing, security checks, architecture work, Jira workflows and deployment.' },
      { bold: 'Secure REST APIs', rest: ' with JWT auth, plus Apache Kafka & Redis for async processing, caching and service-to-service communication.' },
      { bold: '2 services containerized', rest: ' with Docker and wired into a GitLab CI/CD pipeline for automated build & deploy.' },
      { bold: '~300 JUnit & Mockito tests', rest: ' streamlined, reaching 70%+ code coverage across backend functionality.' },
    ],
  },
  {
    period: "Jul '26",
    endPeriod: "Present",
    active: true,
    role: 'Software Engineer',
    company: 'EPAM Systems',
    location: 'Hyderabad, IN',
    logoText: 'EP',
    logoColor: '#0066CC',
    logoBg: '#E8F2FF',
    bullets: [
      { bold: 'Converted to full time', rest: ' after the internship, continuing on the backend team in Hyderabad.' },
      { bold: 'Java & Spring Boot microservices', rest: ' — building and maintaining backend services with PostgreSQL, Kafka and Redis.' },
    ],
  },
];

export default function Experience() {
  return (
    <section
      className="full-bleed px-8 md:px-[5.5vw] py-20 md:py-32 bg-[#f9f9f8]"
      style={{ '--bleed-bg': 'linear-gradient(#f9f9f8, #f9f9f8)' } as React.CSSProperties}
    >
      {/* Header */}
      <div className="text-center mb-16 md:mb-20">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-center justify-center gap-2 mb-4">
          <span className="text-[#0281e0] text-base">✦</span>
          <span className="text-[11px] font-black tracking-[0.1em] uppercase">EXPERIENCE</span>
        </motion.div>
        <AnimatedHeading
          className="font-black text-[#131415] lowercase tracking-[-0.03em] leading-tight mb-4"
          style={{ fontSize: 'clamp(32px,4.5vw,68px)' }}
          delay={0.1}
        >
          the journey so far
        </AnimatedHeading>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="text-[#7f7f80] text-base md:text-lg max-w-md mx-auto">
          From the classroom to enterprise microservices — building and counting.
        </motion.p>
      </div>

      {/* Timeline */}
      <div className="relative max-w-5xl mx-auto">
        {/* Center line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-zinc-200 -translate-x-1/2" />

        {JOBS.map((job, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.15 }}
            className="relative mb-16 last:mb-0"
          >
            {/* Date pill — centered on timeline */}
            <div className="hidden md:flex flex-col items-center absolute left-1/2 -translate-x-1/2 top-0" style={{ zIndex: 10 }}>
              <span className={`text-xs font-black px-4 py-1.5 rounded-full border whitespace-nowrap ${job.active ? 'bg-green-50 border-green-200 text-green-700' : 'bg-white border-zinc-200 text-[#131415]'}`}>
                {job.period} –{' '}
                {job.active
                  ? <span className="text-green-500 font-black">Present</span>
                  : job.endPeriod}
              </span>
              <div className={`mt-2 w-2.5 h-2.5 rounded-full border-2 border-white shadow-sm ${job.active ? 'bg-green-400' : 'bg-zinc-300'}`} />
            </div>

            {/* Card */}
            <div className={`md:w-[47%] bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden mt-0 md:mt-20 ${i % 2 === 0 ? 'md:mr-auto md:ml-[3%]' : 'md:ml-auto md:mr-[3%]'}`}>
              {/* Mobile date */}
              <div className="md:hidden flex items-center gap-2 px-6 pt-5 pb-2">
                <span className={`text-xs font-black px-3 py-1 rounded-full ${job.active ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-zinc-100 text-[#131415]'}`}>
                  {job.period} – {job.active ? 'Present' : job.endPeriod}
                </span>
              </div>
              {/* Card header */}
              <div className="flex items-center gap-4 px-6 pt-5 pb-4 border-b border-zinc-100">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-black flex-shrink-0"
                  style={{ background: job.logoBg, color: job.logoColor }}
                >
                  {job.logoText}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-black text-[#131415] text-base truncate">{job.role}</div>
                  <div className="text-[#0281e0] font-bold text-sm">{job.company}</div>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-[#7f7f80] font-medium flex-shrink-0">
                  <span>📍</span><span>{job.location}</span>
                </div>
              </div>
              {/* Bullets */}
              <ul className="px-6 py-5 space-y-3">
                {job.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-3 text-[14px] leading-relaxed text-[#131415]">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0281e0] flex-shrink-0" />
                    <span><strong className="font-bold">{b.bold}</strong>{b.rest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
