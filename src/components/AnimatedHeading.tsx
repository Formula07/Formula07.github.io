
import { motion } from 'framer-motion';

interface Props {
  children: string;
  className?: string;
  style?: React.CSSProperties;
  as?: 'h1' | 'h2' | 'h3';
  delay?: number;
}

export default function AnimatedHeading({ children, className = '', style, as: Tag = 'h2', delay = 0 }: Props) {
  // Split preserving spaces as separate tokens
  const words = children.split(' ');

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.04, delayChildren: delay },
    },
  };

  const letterVariant = {
    hidden: { opacity: 0, x: -18, filter: 'blur(6px)' },
    visible: {
      opacity: 1, x: 0, filter: 'blur(0px)',
      transition: { duration: 0.38, ease: 'easeOut' as const },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      style={{ display: 'block' }}
    >
      <Tag className={className} style={{ ...style, display: 'block' }}>
        {words.map((word, wi) => (
          <span key={wi} style={{ display: 'inline-block', whiteSpace: 'pre' }}>
            {word.split('').map((letter, li) => (
              <motion.span key={li} variants={letterVariant} style={{ display: 'inline-block' }}>
                {letter}
              </motion.span>
            ))}
            {wi < words.length - 1 && (
              <motion.span variants={letterVariant} style={{ display: 'inline-block' }}>{' '}</motion.span>
            )}
          </span>
        ))}
      </Tag>
    </motion.div>
  );
}
