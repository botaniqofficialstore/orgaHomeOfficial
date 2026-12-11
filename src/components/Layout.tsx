import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollProgressBar from './ScrollProgressBar';
import { SCROLL_EASE } from './ScrollMotion';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#14171A]">
      <ScrollProgressBar />
      <Navbar />
      <motion.main
        key={location.pathname}
        initial={prefersReducedMotion ? false : { opacity: 0.9, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.34, ease: SCROLL_EASE }}
        className="flex-1 pt-[72px] transform-gpu"
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}
