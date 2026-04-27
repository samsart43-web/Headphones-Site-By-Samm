'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navBg = useTransform(scrollY, [0, 50], ['rgba(0,0,0,0)', 'rgba(10,10,10,0.8)']);
  const navBlur = useTransform(scrollY, [0, 50], ['blur(0px)', 'blur(20px)']);

  const navLinks = [
    { name: 'Overview', href: '#overview' },
    { name: 'Technology', href: '#technology' },
    { name: 'Noise Cancelling', href: '#noise-cancelling' },
    { name: 'Specs', href: '#full-specs' },
  ];

  return (
    <>
      <motion.nav
        style={{ backgroundColor: navBg, backdropFilter: navBlur }}
        className="fixed top-0 left-0 right-0 z-50 h-16 md:h-20 flex items-center justify-between px-6 md:px-12 border-b border-white/5 transition-colors duration-300"
      >
        <div className="flex items-center gap-4 md:gap-8">
          <span className="text-white font-semibold text-lg md:text-xl tracking-tight">Samm</span>
          <span className="text-white/40 text-sm hidden sm:block">|</span>
          <span className="text-white font-medium text-sm hidden sm:block">WH-1000XM6</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-white/60 hover:text-white text-xs font-medium transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="#full-specs"
            className="hidden sm:block px-5 py-2 rounded-full btn-primary text-white text-[13px] font-semibold tracking-tight shadow-lg text-center"
          >
            Experience WH-1000XM6
          </a>
          
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-50"
          >
            <motion.div 
              animate={isMobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="w-6 h-[1.5px] bg-white rounded-full" 
            />
            <motion.div 
              animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-6 h-[1.5px] bg-white rounded-full" 
            />
            <motion.div 
              animate={isMobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="w-6 h-[1.5px] bg-white rounded-full" 
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={false}
        animate={isMobileMenuOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed inset-0 z-[45] bg-black/95 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center gap-8"
      >
        {navLinks.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-white text-3xl font-bold tracking-tighter hover:text-accent-cyan transition-colors"
          >
            {item.name}
          </a>
        ))}
        <a 
          href="#full-specs"
          onClick={() => setIsMobileMenuOpen(false)}
          className="mt-4 px-8 py-4 rounded-full btn-primary text-white text-lg font-bold tracking-tight shadow-lg"
        >
          Pre-order Now
        </a>
      </motion.div>
    </>
  );
}
