import { ActivePanel } from '../types';

/**
 * Studio-calibrated silky easing curves (GPU-composited transforms & opacity only).
 * - smoothEase: Apple/editorial exponential ease-out for gliding panels & pages
 * - exitEase: crisp, responsive exit without sluggish tail
 */
export const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EXIT_EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];

export const PANEL_TRANSITION = {
  duration: 0.62,
  ease: SMOOTH_EASE,
} as const;

export const PAGE_TRANSITION = {
  duration: 0.48,
  ease: SMOOTH_EASE,
} as const;

export const MODAL_TRANSITION = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 30,
  mass: 0.85,
};

export const SOFT_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 28,
  mass: 0.9,
};

export type HomeParallaxState = {
  opacity: number;
  scale: number;
  x: string;
  y: string;
};

/**
 * Computes subtle GPU-composited depth recession & directional parallax for HomeView
 * when a side or bottom panel opens (avoids expensive full-viewport CSS blur filters).
 */
export function getHomeParallaxState(
  activePanel: ActivePanel,
  isRtl: boolean
): HomeParallaxState {
  if (activePanel === 'home') {
    return { opacity: 1, scale: 1, x: '0%', y: '0%' };
  }

  if (activePanel === 'works') {
    // Works enters from start edge (right in RTL, left in LTR); Home glides gently opposite
    return {
      opacity: 0.28,
      scale: 0.96,
      x: isRtl ? '-6%' : '6%',
      y: '0%',
    };
  }

  if (activePanel === 'about') {
    // About enters from end edge (left in RTL, right in LTR); Home glides gently opposite
    return {
      opacity: 0.28,
      scale: 0.96,
      x: isRtl ? '6%' : '-6%',
      y: '0%',
    };
  }

  // Contact rises from the bottom; Home subtly lifts and recedes
  return {
    opacity: 0.42,
    scale: 0.975,
    x: '0%',
    y: '-4%',
  };
}

/**
 * Returns the off-screen horizontal offset for side panels based on panel role and RTL/LTR direction.
 */
export function getSidePanelHiddenX(panel: 'works' | 'about', isRtl: boolean): string {
  if (panel === 'works') {
    return isRtl ? '100%' : '-100%';
  }
  return isRtl ? '-100%' : '100%';
}

export const pageVariants = {
  initial: { opacity: 0, y: 18, scale: 0.99 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: PAGE_TRANSITION,
  },
  exit: {
    opacity: 0,
    y: -14,
    scale: 0.99,
    transition: { duration: 0.32, ease: EXIT_EASE },
  },
};

export const modalBackdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.28, ease: SMOOTH_EASE } },
  exit: { opacity: 0, transition: { duration: 0.22, ease: EXIT_EASE } },
};

export const modalCardVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 24 },
  visible: { opacity: 1, scale: 1, y: 0, transition: MODAL_TRANSITION },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 16,
    transition: { duration: 0.22, ease: EXIT_EASE },
  },
};

export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.14,
      staggerChildren: 0.065,
    },
  },
};

export const staggerItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: SMOOTH_EASE },
  },
};
