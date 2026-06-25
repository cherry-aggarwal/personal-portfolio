'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useActiveSection, useScrollProgress } from '@/hooks/useAnimations';

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'featured', label: 'Featured' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'athletics', label: 'Athletics' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(navItems.map((n) => n.id));
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* Listen for hero-scroll custom event from HeroSection */
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setVisible(detail?.pastHero ?? false);
    };
    window.addEventListener('hero-scroll', handler);
    return () => window.removeEventListener('hero-scroll', handler);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) { el.scrollIntoView({ behavior: 'smooth' }); setMobileOpen(false); }
  };

  return (
    <>
      {/* Progress bar */}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed top-0 left-0 h-[2px] z-[60]"
            style={{ width: `${scrollProgress * 100}%`, background: 'linear-gradient(90deg, #F08DAA, #7C5CFF)' }}
          />
        )}
      </AnimatePresence>

      {/* Navigation — hidden during hero, slides in after scroll */}
      <AnimatePresence>
        {visible && (
          <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-strong' : 'glass-strong'}`}
          >
            <div className="section-container flex items-center justify-between h-16 md:h-20">
              <button onClick={() => scrollTo('hero')} className="flex items-center gap-2 group">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F08DAA] to-[#7C5CFF] flex items-center justify-center text-sm font-bold text-white">C</div>
                <span className="text-sm font-semibold tracking-tight hidden sm:block group-hover:text-[#F08DAA] transition-colors">Cherry Aggarwal</span>
              </button>
              <div className="hidden lg:flex items-center gap-1">
                {navItems.map((item) => (
                  <button key={item.id} onClick={() => scrollTo(item.id)}
                    className={`relative px-3 py-2 text-[13px] font-medium transition-colors rounded-lg ${activeSection === item.id ? 'text-[#F08DAA]' : 'text-[#9CA3AF] hover:text-white'}`}>
                    {item.label}
                    {activeSection === item.id && (
                      <motion.div layoutId="nav-indicator" className="absolute inset-0 rounded-lg bg-[#F08DAA]/10"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }} />
                    )}
                  </button>
                ))}
              </div>
              <button className="lg:hidden w-10 h-10 flex items-center justify-center" onClick={() => setMobileOpen(!mobileOpen)}>
                <div className="flex flex-col gap-1.5">
                  <motion.span animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 6 : 0 }} className="block w-5 h-[1.5px] bg-white origin-center" />
                  <motion.span animate={{ opacity: mobileOpen ? 0 : 1 }} className="block w-5 h-[1.5px] bg-white" />
                  <motion.span animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -6 : 0 }} className="block w-5 h-[1.5px] bg-white origin-center" />
                </div>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 glass-strong lg:hidden">
            <div className="flex flex-col items-center justify-center h-full gap-6">
              {navItems.map((item, i) => (
                <motion.button key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }} onClick={() => scrollTo(item.id)}
                  className={`text-xl font-medium ${activeSection === item.id ? 'text-[#F08DAA]' : 'text-[#9CA3AF]'}`}>{item.label}</motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
