import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const SCROLL_EASE = [0.22, 1, 0.36, 1] as const;

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Safe non-hiding scroll glide: starts at opacity 0.92 (never 0) so below-the-fold
 * sections are always visible even before entering the viewport.
 */
export function ScrollReveal({ children, delay = 0, className = '' }: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ y: 26, scale: 0.985, opacity: 0.92 }}
      whileInView={{ y: 0, scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.55, delay, ease: SCROLL_EASE }}
      className={className}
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
