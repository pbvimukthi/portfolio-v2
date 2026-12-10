export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const DURATION = {
  instant: 0.15,
  standard: 0.24,
  elevated: 0.36,
  cinematic: 0.72,
} as const;

export const SPRING_NAV = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.6,
};

export const SPRING_PARALLAX = {
  stiffness: 130,
  damping: 24,
  mass: 0.4,
};

export const REVEAL_VIEWPORT = {
  once: true,
  margin: "-80px",
} as const;

export const sectionReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.cinematic,
      ease: EASE_EDITORIAL,
    },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE_EDITORIAL,
    },
  },
};
