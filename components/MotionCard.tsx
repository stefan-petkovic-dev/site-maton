'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
  as?: 'article' | 'div' | 'li';
}

export default function MotionCard({ children, className, as = 'article' }: Props) {
  const reduce = useReducedMotion();
  const Tag: any = as === 'article' ? motion.article : as === 'li' ? motion.li : motion.div;
  if (reduce) {
    const El: any = as;
    return <El className={className}>{children}</El>;
  }
  return (
    <Tag
      className={className}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      {children}
    </Tag>
  );
}
