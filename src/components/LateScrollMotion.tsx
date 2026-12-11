import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

const LATE_EASE = [0.22, 1, 0.36, 1] as const;

interface LateScrollWidgetProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Smooth delayed entrance with subtle micro-scale. Starts at opacity 0.94 (never 0)
 * so below-the-fold sections remain visible even before entering the viewport.
 */
export function LateScrollWidget({
  children,
  delay = 0,
  yOffset = 26,
  className = '',
}: LateScrollWidgetProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.94, y: yOffset, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: LATE_EASE }}
      className={`transform-gpu ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}

interface LateScrollStaggerProps {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
}

/**
 * Cascading wave parent for multi-card grids.
 */
export function LateScrollStagger({
  children,
  staggerDelay = 0.08,
  className = '',
}: LateScrollStaggerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.04,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface LateScrollStaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function LateScrollStaggerItem({
  children,
  className = '',
}: LateScrollStaggerItemProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0.94, y: 24, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.68,
            ease: LATE_EASE,
          },
        },
      }}
      className={`transform-gpu ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}

interface SpringParallaxFloatProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Tactile "late-follow" scroll inertia: gently trails behind scroll momentum and
 * settles smoothly via spring damping when scrolling stops.
 */
export function SpringParallaxFloat({
  children,
  offset = 24,
  className = '',
}: SpringParallaxFloatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const smoothY = useSpring(rawY, { stiffness: 85, damping: 24, mass: 0.85 });

  return (
    <motion.div
      ref={ref}
      style={prefersReducedMotion ? undefined : { y: smoothY }}
      className={`transform-gpu ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}
