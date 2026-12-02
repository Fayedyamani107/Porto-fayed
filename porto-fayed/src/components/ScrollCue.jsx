import { motion, useReducedMotion } from 'framer-motion';

export default function ScrollCue({ onClick }) {
  const reduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="scroll to explore"
      className="scroll-cue group inline-flex min-h-11 items-center gap-3"
    >
      <span>scroll to explore</span>
      <span className="relative block h-8 w-px overflow-hidden bg-hairline-strong" aria-hidden="true">
        <motion.span
          className="absolute inset-x-0 top-0 h-3 bg-accent"
          animate={reduceMotion ? { y: 0, opacity: 0.75 } : { y: ['-120%', '320%'] }}
          transition={reduceMotion ? { duration: 0 } : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </span>
    </button>
  );
}
