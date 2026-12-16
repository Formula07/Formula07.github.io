
import { motion } from 'framer-motion';
import AnimatedHeading from './AnimatedHeading';

export default function About() {
  return (
    <section id="about" className="px-8 md:px-[5.5vw] py-20 md:py-32">
      <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-start">
        {/* Polaroid Photo */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: -4 }}
          whileInView={{ opacity: 1, y: 0, rotate: -3 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex-shrink-0"
          style={{ width: 'clamp(220px, 28vw, 360px)' }}
        >
          <div className="bg-white p-3 pb-10 shadow-[0_8px_40px_rgba(0,0,0,0.12)] rounded-md"
               style={{ transform: 'rotate(-3deg)' }}>
            <div className="aspect-[4/5] overflow-hidden bg-zinc-100 rounded-sm">
              <img src="/image.jpg" alt="Kartikey Krishan" className="w-full h-full object-cover" />
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="flex-1 max-w-[580px] pt-2"
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="text-[#0281e0] text-base">✦</span>
            <span className="text-[11px] font-black tracking-[0.1em] uppercase">ABOUT ME</span>
          </div>
          <AnimatedHeading
            className="font-black text-[#131415] lowercase tracking-[-0.03em] leading-tight mb-8"
            style={{ fontSize: 'clamp(28px, 3.5vw, 52px)' }}
          >
            a little about myself
          </AnimatedHeading>
          <div className="space-y-4 text-[#131415] text-base md:text-[17px] leading-[1.65]">
            <p>
              I&apos;m a backend-focused software engineer who likes understanding how systems hold together under the hood — how services talk to each other, where the data lives, and what happens when something goes wrong.
            </p>
            <p>
              Today I&apos;m a Software Engineer at EPAM Systems in Hyderabad. I joined as an intern, building backend services for a microservices-based coding assessment platform with Java 21, Spring Boot, PostgreSQL, Kafka and Redis — working alongside around 30 AI agents that automated bug fixing, testing, security checks and deployments — and stayed on full time.
            </p>
            <p>
              I hold a B.Tech in Information Technology from NIET, Greater Noida. Away from the keyboard, I led the Megapixels Photography Club as President, running events with a team of 30+ people.
            </p>
          </div>
          <div
            className="mt-8"
            style={{ fontFamily: "'Caveat',cursive", fontWeight: 700, fontSize: 'clamp(36px,3.5vw,52px)', color: '#0281e0', lineHeight: 1 }}
          >
            Kartikey.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
