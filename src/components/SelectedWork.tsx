
import { motion, useScroll, useTransform, useMotionValue, useSpring, type MotionValue } from "framer-motion";
import { useRef, useState, useEffect, type ReactNode } from "react";
import AnimatedHeading from "./AnimatedHeading";

/* ── Floating ↗ cursor ── */
function ArrowCursor({ visible }: { visible: boolean }) {
  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);
  const x = useSpring(rawX, { damping: 20, stiffness: 400, mass: 0.4 });
  const y = useSpring(rawY, { damping: 20, stiffness: 400, mass: 0.4 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => { rawX.set(e.clientX); rawY.set(e.clientY); };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [rawX, rawY]);

  return (
    <motion.div
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.5 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: "fixed", top: 0, left: 0,
        x, y, translateX: "-50%", translateY: "-50%",
        zIndex: 9999, pointerEvents: "none",
        width: 72, height: 72, borderRadius: "50%",
        background: "rgba(255,255,255,0.22)",
        backdropFilter: "blur(8px)",
        border: "1.5px solid rgba(255,255,255,0.4)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 28, color: "white",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
      }}
    >
      ↗
    </motion.div>
  );
}


const PhoneShell = ({ children, dark = false, rotate = 0 }: { children: ReactNode; dark?: boolean; rotate?: number }) => (
  <div
    style={{
      width: 300, height: 620, borderRadius: 50,
      background: dark ? "#0D0D0D" : "#F0F0F0",
      boxShadow: dark
        ? "0 40px 100px rgba(0,0,0,0.65), 0 0 0 1.5px rgba(255,255,255,0.08)"
        : "0 40px 100px rgba(0,0,0,0.40), 0 0 0 1.5px rgba(0,0,0,0.14)",
      border: `1.5px solid ${dark ? "#2e2e2e" : "#c8c8c8"}`,
      overflow: "hidden", flexShrink: 0, transform: `rotate(${rotate}deg)`,
      position: "relative", margin: "0 auto",
    }}
  >
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 48, background: dark ? "#0D0D0D" : "#F0F0F0", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}>
      <span style={{ fontSize: 11, fontWeight: 700, color: dark ? "white" : "#131415" }}>9:41</span>
      <div style={{ width: 110, height: 30, background: dark ? "#1a1a1a" : "#d5d5d5", borderRadius: 20, position: "absolute", left: "50%", transform: "translateX(-50%)" }} />
      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
        <svg width="15" height="11" viewBox="0 0 15 11" fill={dark ? "white" : "#131415"}><rect x="0" y="4" width="3" height="7" rx="1"/><rect x="4" y="2" width="3" height="9" rx="1"/><rect x="8" y="0" width="3" height="11" rx="1"/><rect x="12" y="0" width="3" height="11" rx="1" opacity="0.35"/></svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke={dark ? "white" : "#131415"} strokeOpacity="0.35"/><rect x="2" y="2" width="17" height="8" rx="2" fill={dark ? "white" : "#131415"}/><path d="M23 4v4a2 2 0 000-4z" fill={dark ? "white" : "#131415"} opacity="0.4"/></svg>
      </div>
    </div>
    <div style={{ position: "absolute", top: 48, left: 0, right: 0, bottom: 0, padding: "8px", display: "flex", flexDirection: "column" }}>
      {children}
    </div>
  </div>
);

const PROJECTS: { num: string; label: string; title: string; tags: string[]; desc: string; cta: string; href: string | null; Visual: () => ReactNode }[] = [
  {
    num: "01", label: "EPAM Systems",
    title: "Coding Assessment Platform: enterprise microservices",
    tags: ["Java 21", "Spring Boot", "PostgreSQL", "Kafka", "Redis"],
    desc: "Backend services for a production-oriented coding assessment platform at EPAM — secure JWT-protected REST APIs, Kafka & Redis for async processing and caching, Dockerized services on GitLab CI/CD, ~300 tests at 70%+ coverage, and ~30 AI agents across 2 MCP servers automating testing, security checks and deployment.",
    cta: "Internal EPAM project",
    href: null,
    Visual: () => (
      <PhoneShell dark rotate={-3}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 7 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#111827", borderRadius: 12, padding: "9px 12px" }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: "#E5E7EB" }}>Q2 · Two Sum</span>
            <span style={{ fontSize: 9, fontWeight: 700, color: "#FBBF24", fontFamily: "monospace" }}>⏱ 24:13</span>
          </div>
          <div style={{ background: "#0B1220", borderRadius: 12, padding: "10px 12px", flex: 1, fontFamily: "monospace", fontSize: 8.5, lineHeight: 1.75, color: "#CBD5E1", border: "1px solid rgba(255,255,255,0.06)" }}>
            <div><span style={{ color: "#C084FC" }}>public int</span>[] twoSum(<span style={{ color: "#C084FC" }}>int</span>[] a, <span style={{ color: "#C084FC" }}>int</span> t) {"{"}</div>
            <div style={{ paddingLeft: 10 }}>Map&lt;Integer, Integer&gt; seen =</div>
            <div style={{ paddingLeft: 20 }}><span style={{ color: "#C084FC" }}>new</span> HashMap&lt;&gt;();</div>
            <div style={{ paddingLeft: 10 }}><span style={{ color: "#C084FC" }}>for</span> (<span style={{ color: "#C084FC" }}>int</span> i = 0; i &lt; a.length; i++) {"{"}</div>
            <div style={{ paddingLeft: 20, color: "#6B7280" }}>// O(n) lookup</div>
            <div style={{ paddingLeft: 20 }}><span style={{ color: "#C084FC" }}>if</span> (seen.containsKey(t - a[i]))</div>
            <div style={{ paddingLeft: 30 }}><span style={{ color: "#C084FC" }}>return new int</span>[]{"{"}…{"}"};</div>
            <div style={{ paddingLeft: 10 }}>{"}"}</div>
            <div>{"}"}</div>
          </div>
          <div style={{ background: "#111827", borderRadius: 12, padding: "9px 12px", display: "flex", flexDirection: "column", gap: 5 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 8.5, color: "#86EFAC", fontWeight: 700 }}>✓ 12 / 12 tests passed</span>
              <span style={{ fontSize: 8, color: "#6B7280", fontFamily: "monospace" }}>38ms</span>
            </div>
            <div style={{ height: 4, background: "#1F2937", borderRadius: 4 }}>
              <div style={{ width: "100%", height: "100%", background: "#22C55E", borderRadius: 4 }} />
            </div>
          </div>
          <div style={{ background: "#1A1A2E", borderRadius: 99, padding: "9px 14px", fontSize: 8.5, color: "#67E8F9", textAlign: "center", fontFamily: "monospace", border: "1px solid rgba(255,255,255,0.08)" }}>kafka › submission.evaluated</div>
        </div>
      </PhoneShell>
    ),
  },
  {
    num: "02", label: "Microservices",
    title: "Digital Wallet: secure, real-time transactions",
    tags: ["Spring Boot", "Kafka", "Redis", "JWT"],
    desc: "A distributed financial app built as 4 independent microservices talking over Apache Kafka, with JWT authentication and role-based access via Spring Security, and Redis caching to cut repeated database hits.",
    cta: "View on GitHub",
    href: "https://github.com/Formula07/Digital-Wallet",
    Visual: () => (
      <PhoneShell dark rotate={-4}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 8 }}>
          <div style={{ background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)", borderRadius: 16, padding: "14px 14px 16px" }}>
            <div style={{ fontSize: 8, color: "rgba(255,255,255,0.65)", letterSpacing: "0.1em", marginBottom: 6 }}>WALLET BALANCE</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "white", letterSpacing: "-0.02em" }}>₹24,580.00</div>
            <div style={{ fontSize: 8, color: "#86EFAC", marginTop: 4 }}>● JWT session active</div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {["Send", "Request", "Top up"].map(a => (
              <div key={a} style={{ flex: 1, background: "#111827", borderRadius: 12, padding: "9px 0", textAlign: "center", fontSize: 9, fontWeight: 700, color: "#BFDBFE", border: "1px solid rgba(255,255,255,0.06)" }}>{a}</div>
            ))}
          </div>
          <div style={{ background: "#111827", borderRadius: 14, padding: "10px 12px", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
            <div style={{ fontSize: 8, color: "#6B7280", letterSpacing: "0.08em" }}>RECENT</div>
            {[
              { who: "Sent to Rohan", amt: "− ₹1,200", c: "#FCA5A5" },
              { who: "Received from Aditi", amt: "+ ₹3,500", c: "#86EFAC" },
              { who: "Electricity bill", amt: "− ₹860", c: "#FCA5A5" },
              { who: "Wallet top up", amt: "+ ₹5,000", c: "#86EFAC" },
            ].map(t => (
              <div key={t.who} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 9, color: "#E5E7EB" }}>{t.who}</span>
                <span style={{ fontSize: 9, fontWeight: 700, color: t.c, fontFamily: "monospace" }}>{t.amt}</span>
              </div>
            ))}
          </div>
          <div style={{ background: "#1A1A2E", borderRadius: 99, padding: "9px 14px", fontSize: 8.5, color: "#67E8F9", textAlign: "center", fontFamily: "monospace", border: "1px solid rgba(255,255,255,0.08)" }}>kafka › txn.completed · 42ms</div>
        </div>
      </PhoneShell>
    ),
  },
  {
    num: "03", label: "Monolith",
    title: "Library Management System: books, students & loans",
    tags: ["Spring Boot", "JDBC", "MySQL", "REST APIs"],
    desc: "A monolithic Spring Boot app on JDBC and MySQL for managing student and book records, with REST APIs and CRUD operations for student registration, book issuance and return tracking.",
    cta: "View on GitHub",
    href: "https://github.com/Formula07/Library-Management-System",
    Visual: () => (
      <PhoneShell rotate={3}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 8, background: "#F8F9FA", borderRadius: 12, padding: 10 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: 11, fontWeight: 900, color: "#131415" }}>📚 Library</div>
            <div style={{ fontSize: 8, color: "#0281e0", fontWeight: 700 }}>Students</div>
          </div>
          <div style={{ background: "white", borderRadius: 99, padding: "8px 12px", border: "1px solid #E5E7EB", fontSize: 8.5, color: "#9CA3AF" }}>🔍 Search by title or author…</div>
          {[
            { t: "Clean Code", a: "Robert C. Martin", s: "Issued", c: "#B45309", bg: "#FEF3C7" },
            { t: "Effective Java", a: "Joshua Bloch", s: "Available", c: "#047857", bg: "#D1FAE5" },
            { t: "Designing Data-Intensive Apps", a: "Martin Kleppmann", s: "Available", c: "#047857", bg: "#D1FAE5" },
          ].map(b => (
            <div key={b.t} style={{ background: "white", borderRadius: 10, padding: "9px 10px", border: "1px solid #E5E7EB", display: "flex", alignItems: "center", gap: 9 }}>
              <div style={{ width: 22, height: 30, borderRadius: 3, background: "linear-gradient(135deg,#0281e0,#60A5FA)", flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 8.5, fontWeight: 700, color: "#131415", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{b.t}</div>
                <div style={{ fontSize: 7, color: "#9CA3AF", marginTop: 2 }}>{b.a}</div>
              </div>
              <span style={{ fontSize: 7, fontWeight: 700, color: b.c, background: b.bg, padding: "3px 7px", borderRadius: 99 }}>{b.s}</span>
            </div>
          ))}
          <div style={{ background: "white", borderRadius: 10, padding: "9px 10px", border: "2px dashed #0281e0", fontSize: 8, color: "#0281e0", fontWeight: 600 }}>
            Return due · Clean Code · 3 days left
          </div>
          <div style={{ marginTop: "auto", display: "flex", gap: 6 }}>
            <div style={{ flex: 1, background: "#F3F4F6", borderRadius: 10, padding: "8px", textAlign: "center", fontSize: 9, color: "#6B7280" }}>Return book</div>
            <div style={{ flex: 2, background: "#131415", borderRadius: 10, padding: "8px", textAlign: "center", fontSize: 9, color: "white", fontWeight: 700 }}>Issue book</div>
          </div>
        </div>
      </PhoneShell>
    ),
  },
];



/* ─────────────────────────────────────────────────────────────────────────────
   Card-stack parallax — CORRECTED architecture

   Each card is its own `position:sticky; top:0` element inside a tall section.
   CSS layout naturally makes each card enter from below as you scroll.
   The outer section has a sky background so scale-back gaps show sky, not white.
   No y transforms needed — the sticky layout gives the slide-up effect for free.
───────────────────────────────────────────────────────────────────────────────*/
const FINAL_SCALE = [0.9, 0.925, 0.95]; // per-card final uniform scale

function StackCard({
  index, total, scrollYProgress, children,
}: {
  index: number; total: number; scrollYProgress: MotionValue<number>; children: ReactNode;
}) {
  const N = total;
  const TOTAL_UNITS = N + 2;

  const pushStart = index / TOTAL_UNITS;
  const pushEnd   = (index + 1) / TOTAL_UNITS;
  const lastEnter = (N - 1) / TOTAL_UNITS;

  const scale = useTransform(
    scrollYProgress,
    index >= N - 1
      ? [lastEnter, 1]
      : [pushStart, pushEnd],
    index >= N - 1
      ? [1, FINAL_SCALE[index] ?? 0.95]
      : [1, FINAL_SCALE[index] ?? 0.9]
  );

  return (
    <motion.div style={{ height: "100%", scale, transformOrigin: "top center" }}>
      {children}
    </motion.div>
  );
}

/* Parallax sky background inside each card */
function ParallaxBg({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return (
    <motion.div
      style={{
        position: "absolute", inset: "-12%",
        backgroundImage: "url('/sky-bg.png')",
        backgroundSize: "cover", backgroundPosition: "center 30%",
        y: bgY, zIndex: 0,
      }}
    />
  );
}

export default function SelectedWork() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="work">
      {/* White header */}
      <div className="px-8 md:px-[5.5vw] pt-24 pb-16 text-center bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-2 mb-5"
        >
          <span className="text-[#0281e0] text-base">✦</span>
          <span className="text-[11px] font-black tracking-[0.1em] uppercase">SELECTED WORK</span>
        </motion.div>
        <AnimatedHeading
          className="text-[#131415] lowercase tracking-[-0.02em] leading-tight mb-4"
          style={{ fontSize: "clamp(32px, 4.5vw, 68px)", fontWeight: 700 }}
          delay={0.1}
        >
          check out some of my work
        </AnimatedHeading>
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[#7f7f80] text-base md:text-lg max-w-md mx-auto"
        >
          A few backend systems I&apos;ve built, and the thinking behind them.
        </motion.p>
      </div>

      {/* ── Desktop: sticky card stack ── */}
      <div className="hidden md:block">
      <div
        ref={sectionRef}
        style={{ height: `${PROJECTS.length * 100}vh` }}
      >
        {PROJECTS.map((project, i) => {
          const isLast = i === PROJECTS.length - 1;
          return (
          <div
            key={i}
            style={{
              position: isLast ? "relative" : "sticky",
              top: i * 44,        // card 0: top 0, card 1: top 44px
              height: "100vh",
              zIndex: i + 1,
            }}
          >
            <StackCard index={i} total={PROJECTS.length} scrollYProgress={scrollYProgress}>
              <div style={{ height: "100%", position: "relative", overflow: "hidden", borderRadius: 28, margin: "0 8px", boxShadow: "0 -8px 80px rgba(0,40,120,0.22)" }}>
                {/* Parallax sky bg */}
                <ParallaxBg scrollYProgress={scrollYProgress} />

                {/* Animated cloud overlays inside card */}
                <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
                  <img src="/cloud1.avif" alt="" className="cloud-1" style={{ position: "absolute", top: "4%", left: "10%", width: "clamp(200px, 28vw, 420px)", opacity: 0.45 }} />
                  <img src="/cloud2.avif" alt="" className="cloud-2" style={{ position: "absolute", top: "8%", right: "5%", width: "clamp(160px, 20vw, 320px)", opacity: 0.38 }} />
                  <img src="/cloud3.avif" alt="" className="cloud-3" style={{ position: "absolute", bottom: "12%", right: "15%", width: "clamp(180px, 24vw, 360px)", opacity: 0.32 }} />
                  <img src="/cloud1.avif" alt="" className="cloud-4" style={{ position: "absolute", bottom: "5%", left: "2%", width: "clamp(120px, 15vw, 240px)", opacity: 0.28 }} />
                </div>

                {/* Card content */}
                <div style={{ position: "relative", zIndex: 2, width: "100%", height: "100%", display: "flex", alignItems: "center", padding: "0 4vw", gap: 32 }}>
                  {/* Glass info panel — custom ↗ cursor on hover (only when the project has a public link) */}
                  <div
                    onMouseEnter={() => project.href && setCursorVisible(true)}
                    onMouseLeave={() => setCursorVisible(false)}
                    onClick={() => project.href && window.open(project.href, '_blank', 'noopener,noreferrer')}
                    style={{
                      width: "clamp(280px, 44%, 540px)", flexShrink: 0,
                      background: "rgba(255,255,255,0.14)",
                      backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
                      borderRadius: 20, border: "1px solid rgba(255,255,255,0.28)",
                      padding: "clamp(24px, 3vw, 44px)",
                      display: "flex", flexDirection: "column",
                      minHeight: "clamp(300px, 58vh, 480px)",
                      cursor: project.href ? "none" : "default",
                    }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                      <div style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 900, color: "white" }}>
                        {project.num}
                      </div>
                      <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 15, fontWeight: 600 }}>{project.label}</span>
                    </div>

                    <h3 style={{ fontFamily: "'Inter Tight',sans-serif", fontWeight: 800, fontSize: "clamp(20px, 2.4vw, 34px)", color: "white", lineHeight: 1.2, letterSpacing: "-0.025em", marginBottom: 16 }}>
                      {project.title}
                    </h3>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                      {project.tags.map(t => (
                        <span key={t} style={{ padding: "5px 16px", borderRadius: 99, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.22)", fontSize: 12, fontWeight: 600, color: "white" }}>
                          {t}
                        </span>
                      ))}
                    </div>

                    <p style={{ fontSize: "clamp(14px, 1.25vw, 17px)", color: "rgba(255,255,255,0.75)", lineHeight: 1.7, flex: 1, marginBottom: 28 }}>
                      {project.desc}
                    </p>

                    <button
                      style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: project.href ? "none" : "default", padding: 0 }}
                    >
                      <div style={{ width: 46, height: 46, borderRadius: "50%", background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.32)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: project.href ? 20 : 17, color: "white", flexShrink: 0 }}>{project.href ? "↗" : "🔒"}</div>
                      <span style={{ fontSize: 15, fontWeight: 700, color: "white" }}>{project.cta}</span>
                    </button>
                  </div>

                  {/* Phone mockup — floats gently */}
                  <div style={{ flex: 1, display: "flex", alignItems: "flex-end", justifyContent: "center", height: "100%", paddingBottom: 28 }}>
                    <motion.div
                      animate={{ y: [0, -18, 0] }}
                      transition={{ duration: 3.5 + i * 0.8, repeat: Infinity, ease: "easeInOut" }}
                      style={{ marginTop: "-90px" }}
                    >
                      <project.Visual />
                    </motion.div>
                  </div>
                </div>
              </div>
            </StackCard>
          </div>
          );
        })}
      </div>{/* end sticky container */}
      </div>{/* end desktop wrapper */}

      {/* ── Mobile: simple stacked cards ── */}
      <div className="md:hidden px-4 flex flex-col gap-6 pb-10">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            onClick={() => project.href && window.open(project.href, '_blank', 'noopener,noreferrer')}
            style={{
              borderRadius: 20, overflow: 'hidden', cursor: project.href ? 'pointer' : 'default',
              backgroundImage: "url('/sky-bg.png')", backgroundSize: 'cover', backgroundPosition: 'center',
              boxShadow: '0 8px 40px rgba(0,40,120,0.2)',
            }}
          >
            <div style={{
              background: 'rgba(255,255,255,0.14)', backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)', padding: '28px 24px',
              borderRadius: 20, margin: 8,
              border: '1px solid rgba(255,255,255,0.28)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 900, color: 'white' }}>{project.num}</div>
                <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, fontWeight: 600 }}>{project.label}</span>
              </div>
              <h3 style={{ fontFamily: "'Inter Tight',sans-serif", fontWeight: 800, fontSize: 20, color: 'white', lineHeight: 1.25, marginBottom: 12 }}>{project.title}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                {project.tags.map(t => <span key={t} style={{ padding: '4px 12px', borderRadius: 99, background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.22)', fontSize: 11, fontWeight: 600, color: 'white' }}>{t}</span>)}
              </div>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', lineHeight: 1.65, marginBottom: 20 }}>{project.desc}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.32)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: project.href ? 18 : 15, color: 'white' }}>{project.href ? '↗' : '🔒'}</div>
                <span style={{ fontSize: 14, fontWeight: 700, color: 'white' }}>{project.cta}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <ArrowCursor visible={cursorVisible} />
    </section>
  );
}
