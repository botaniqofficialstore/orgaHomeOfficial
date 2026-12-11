import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export const SCROLL_EASE = [0.22, 1, 0.36, 1] as const;

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Safe non-hiding late scroll-in glide: starts at opacity 0.92 (never 0) so
 * below-the-fold sections remain visible, and triggers after entering ~72px
 * into the viewport using GPU-composited transform + opacity only.
 */
export function ScrollReveal({ children, delay = 0, className = '' }: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ y: 52, scale: 0.955, opacity: 0.85 }}
      whileInView={{ y: 0, scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.16, margin: '0px 0px -80px 0px' }}
      transition={{ type: 'spring', stiffness: 170, damping: 22, mass: 0.85, delay }}
      className={`transform-gpu ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface CounterScrollPhonesProps {
  leftPhone: ReactNode;
  rightPhone: ReactNode;
  className?: string;
}

export function CounterScrollPhones({
  leftPhone,
  rightPhone,
  className = '',
}: CounterScrollPhonesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [14, -14]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  return (
    <div ref={containerRef} className={className}>
      <motion.div style={{ y: leftY }} className="will-change-transform">
        {leftPhone}
      </motion.div>
      <motion.div style={{ y: rightY }} className="will-change-transform">
        {rightPhone}
      </motion.div>
    </div>
  );
}
