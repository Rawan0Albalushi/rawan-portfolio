export const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const motionTransition = {
  duration: 0.7,
  ease: easeOutExpo,
};

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: motionTransition,
  },
};

export const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.04,
    },
  },
};

export const inView = {
  once: true,
  margin: "-80px 0px -60px 0px",
} as const;
