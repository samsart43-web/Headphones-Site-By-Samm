'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ReactNode } from 'react';

interface StorySectionProps {
  children: ReactNode;
  range: [number, number];
  align?: 'left' | 'right' | 'center';
}

export default function StorySection({ children, range, align = 'center' }: StorySectionProps) {
  const { scrollYProgress } = useScroll();
  
  const opacity = useTransform(scrollYProgress, 
    [range[0], range[0] + 0.05, range[1] - 0.05, range[1]], 
    [0, 1, 1, 0]
  );
  
  const y = useTransform(scrollYProgress,
    [range[0], range[0] + 0.05, range[1] - 0.05, range[1]],
    [20, 0, 0, -20]
  );

  const alignmentClasses = {
    left: 'items-start text-left md:ml-[10%] px-6 md:px-0',
    right: 'items-end text-right md:mr-[10%] px-6 md:px-0',
    center: 'items-center text-center px-6 md:px-0',
  };

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute inset-0 flex flex-col justify-center pointer-events-none z-10 ${alignmentClasses[align]}`}
    >
      <div className="max-w-2xl pointer-events-auto">
        {children}
      </div>
    </motion.div>
  );
}
