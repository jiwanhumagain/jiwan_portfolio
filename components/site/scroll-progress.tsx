'use client';

import { motion } from 'framer-motion';
import { useSpring, useMotionValue } from 'framer-motion';
import { useScroll } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-gradient-to-r from-primary via-secondary to-chart-3"
    />
  );
}
