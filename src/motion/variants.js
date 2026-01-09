// ====== CONTAINER (USED EVERYWHERE) ======
export const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// ====== BASIC TEXT FADE ======
export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

// ====== CARD SECTION (MAGIC ENTRANCE) ======
export const cardLeft = {
  hidden: { opacity: 0, x: -80, rotate: -3 },
  show: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

export const cardCenter = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

export const cardRight = {
  hidden: { opacity: 0, x: 80, rotate: 3 },
  show: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

// ====== GETAWAY GRID (SOFT DIRECTIONAL) ======
export const fromBottomLeft = {
  hidden: { opacity: 0, x: -40, y: 40 },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export const fromBottom = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export const fromBottomRight = {
  hidden: { opacity: 0, x: 40, y: 40 },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export const fromLeft = {
  hidden: { opacity: 0, x: -60 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export const fromRight = {
  hidden: { opacity: 0, x: 60 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export const fromTop = {
  hidden: { opacity: 0, y: -50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};
