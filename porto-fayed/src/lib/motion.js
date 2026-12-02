export const easeOut = [0.22, 1, 0.36, 1];
export const easeInOut = [0.4, 0, 0.2, 1];

export const springSmooth = {
  type: 'spring',
  stiffness: 240,
  damping: 26,
  mass: 0.9,
};

export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (step = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeOut, delay: step * 0.09 },
  }),
};

export const scrollReveal = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

export const staggerReveal = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.075, delayChildren: 0.04 },
  },
};

export const accordionContent = {
  collapsed: { opacity: 0, height: 0 },
  open: {
    opacity: 1,
    height: 'auto',
    transition: {
      height: { duration: 0.38, ease: easeOut },
      opacity: { duration: 0.28, delay: 0.06, ease: 'easeOut' },
    },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: {
      opacity: { duration: 0.2, ease: 'easeIn' },
      height: { duration: 0.3, delay: 0.04, ease: easeOut },
    },
  },
};

export const viewportOnce = { once: true, amount: 0.08 };
