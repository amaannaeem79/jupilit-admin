import type { Variants, MotionProps } from 'framer-motion';

import { useRef } from 'react';
import { m, useInView, useReducedMotion } from 'framer-motion';

import Box from '@mui/material/Box';

// ----------------------------------------------------------------------
// Shared framer-motion helpers for the landing page.
// All motion respects the user's "reduce motion" OS setting.
// NOTE: uses the lightweight `m` component — must be wrapped in a
// <LazyMotion features={domAnimation}> provider (done in LandingLayout).
// ----------------------------------------------------------------------

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6 } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export const staggerContainer = (stagger = 0.12, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

type RevealProps = {
  children: React.ReactNode;
  variants?: Variants;
  delay?: number;
  /** Render as a stagger container (children animate in sequence). */
  stagger?: boolean | number;
  sx?: object;
} & Omit<MotionProps, 'variants'>;

/**
 * Scroll-reveal wrapper: animates into view once, gracefully no-ops when
 * the user prefers reduced motion.
 */
export function Reveal({ children, variants = fadeUp, delay = 0, stagger, sx, ...other }: RevealProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // `once: true` latches true after the first time it scrolls into view and
  // stays true across re-renders. We drive a *controlled* `animate` prop from
  // it (instead of `whileInView`) so the shown state is re-asserted on every
  // render — this prevents content from disappearing when the language toggles.
  const inView = useInView(ref, { once: true, amount: 0.25 });

  if (reduce) {
    return <Box sx={sx}>{children}</Box>;
  }

  const containerVariants =
    stagger !== undefined && stagger !== false
      ? staggerContainer(typeof stagger === 'number' ? stagger : 0.12, delay)
      : variants;

  return (
    <Box
      ref={ref}
      component={m.div}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      variants={containerVariants}
      transition={delay && !stagger ? { delay } : undefined}
      sx={sx}
      {...other}
    >
      {children}
    </Box>
  );
}

/** A single item inside a <Reveal stagger> container. */
export function RevealItem({ children, variants = fadeUp, sx, ...other }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <Box sx={sx}>{children}</Box>;
  return (
    <Box component={m.div} variants={variants} sx={sx} {...other}>
      {children}
    </Box>
  );
}

/** Gentle infinite float — used for hero device mockups & decorations. */
export function Float({
  children,
  amplitude = 14,
  duration = 5,
  delay = 0,
  sx,
}: {
  children: React.ReactNode;
  amplitude?: number;
  duration?: number;
  delay?: number;
  sx?: object;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <Box sx={sx}>{children}</Box>;
  return (
    <Box
      component={m.div}
      animate={{ y: [0, -amplitude, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
      sx={sx}
    >
      {children}
    </Box>
  );
}
