
import { motion } from 'framer-motion';

export default function SectionDivider() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex items-center w-full px-8 md:px-[5.5vw]"
    >
      <div className="flex-1 h-px bg-zinc-200" />
      <span className="mx-3 text-zinc-300 text-lg font-light select-none">+</span>
      <div className="flex-1 h-px bg-zinc-200" />
    </motion.div>
  );
}
