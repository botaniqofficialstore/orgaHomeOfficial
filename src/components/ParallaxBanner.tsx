import type { RefObject } from 'react';
import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxBannerProps {
  targetRef: RefObject<HTMLElement | null>;
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  isTopHero?: boolean;
  priority?: boolean;
  parallaxRange?: [number, number];
}

export default function ParallaxBanner({
  targetRef,
  src,
  alt,
  fallbackSrc,
  className = 'object-center',
  isTopHero = false,
  priority = false,
  parallaxRange,
}: ParallaxBannerProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: isTopHero ? ['start start', 'end start'] : ['start end', 'end start'],
  });

  const range: [number, number] = parallaxRange ?? (isTopHero ? [0, 22] : [-22, 22]);
  const y = useTransform(scrollYProgress, [0, 1], range);
  const scale = useTransform(scrollYProgress, [0, 1], [1.07, 1.0]);

  return (
    <motion.img
      src={currentSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
      }}
      style={{ y, scale }}
      className={`h-full w-full object-cover will-change-transform ${className}`}
    />
  );
}
