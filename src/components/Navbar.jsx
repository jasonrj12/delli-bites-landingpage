import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu as MenuIcon,
  X,
  ArrowUpRight,
  ShoppingBag,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { isChristmasSeason, getBrandLogo } from '../lib/christmasUtils';

const NAV_LINKS = [
  { name: 'Home', href: '#' },
  { name: 'Menu', href: '#signatures' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Visit Us', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const targets = [
        { id: 'contact', href: '#contact' },
        { id: 'reviews', href: '#reviews' },
        { id: 'signatures', href: '#signatures' },
      ];
      let current = '#';
      for (const target of targets) {
        const el = document.getElementById(target.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = target.href;
          break;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Desktop Header (lg+) */}
      <header
        className={`hidden lg:block fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0e0b09]/95 backdrop-blur-md py-4 border-b border-white/5 shadow-lg'
            : 'bg-gradient-to-b from-black/80 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between">
            <a href="#" className="flex items-center gap-3.5 group">
              <div
                className={`relative transition-transform duration-300 group-hover:scale-105 ${
                  isChristmasSeason() ? 'w-14 h-14' : 'w-11 h-11 overflow-hidden'
                }`}
              >
                <img
                  src={getBrandLogo()}
                  alt="Delli Bites"
                  className={`w-full h-full object-contain ${
                    isChristmasSeason() ? 'scale-[1.24] mix-blend-lighten' : ''
                  }`}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-[0.08em] font-medium text-[#f5f0e6] group-hover:text-white transition-colors">
                  DELLI BITES
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#9b9185] -mt-1 font-sans">
                  Uxbridge • London
                </span>
              </div>
            </a>

            <nav className="flex items-center space-x-8 text-xs uppercase tracking-[0.15em] font-medium text-[#9b9185]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-[#f5f0e6] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#d97706] hover:after:w-full after:transition-all after:duration-250"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <a
                href={RESTAURANT_INFO.links.orderOnline}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-[#d97706] hover:bg-[#e59a35] transition-all hover:scale-[1.02] shadow-sm flex items-center gap-1"
              >
                <span>Order Online</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Backdrop when Dropdown Card is Open */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 lg:hidden bg-black/55 backdrop-blur-[3px]"
          />
        )}
      </AnimatePresence>

      {/* Mobile & Tablet Floating Top Pill Bar + Clean Card Dropdown (< lg) */}
      <div className="fixed top-3.5 inset-x-3.5 sm:inset-x-6 z-50 lg:hidden pointer-events-none">
        <div className="max-w-xl mx-auto pointer-events-auto">
          {/* Floating Pill Bar */}
          <div
            className={`rounded-full px-3.5 py-2 flex items-center justify-between gap-2 backdrop-blur-2xl border transition-all duration-300 ${
              isScrolled || mobileMenuOpen
                ? 'bg-[#120e0b]/94 border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.75)]'
                : 'bg-[#120e0b]/78 border-white/12 shadow-[0_10px_30px_rgba(0,0,0,0.55)]'
            }`}
          >
            {/* Brand Emblem + Title */}
            <a
              href="#"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 pl-1 shrink-0"
            >
              <div
                className={
                  isChristmasSeason()
                    ? 'w-9 h-9'
                    : 'w-8 h-8 overflow-hidden'
                }
              >
                <img
                  src={getBrandLogo()}
                  alt="Delli Bites"
                  className={`w-full h-full object-contain ${
                    isChristmasSeason() ? 'scale-[1.24] mix-blend-lighten' : ''
                  }`}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base sm:text-lg tracking-[0.07em] font-medium text-[#f5f0e6] leading-none">
                  DELLI BITES
                </span>
                <span className="text-[8.5px] tracking-[0.2em] uppercase text-[#9b9185] mt-0.5">
                  Uxbridge
                </span>
              </div>
            </a>

            {/* Right Controls inside Pill */}
            <div className="flex items-center gap-2">
              <a
                href={RESTAURANT_INFO.links.orderOnline}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order Online"
                title="Order Online"
                className="w-9 h-9 rounded-full flex items-center justify-center text-black bg-[#d97706] hover:bg-[#e59a35] active:scale-95 transition-all shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-pill-dropdown"
                aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
                className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all active:scale-95 ${
                  mobileMenuOpen
                    ? 'bg-[#d97706]/20 border-[#d97706]/60 text-[#e59a35]'
                    : 'bg-white/[0.06] border-white/15 text-[#f5f0e6] hover:border-white/30'
                }`}
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <MenuIcon className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Minimal Card Dropdown (Essential Links Only) */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                id="mobile-pill-dropdown"
                role="dialog"
                aria-label="Mobile Navigation Menu"
                initial={{ opacity: 0, y: -10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-2.5 rounded-3xl bg-[#130f0b]/96 backdrop-blur-2xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.85)] px-5 py-4"
              >
                <nav className="divide-y divide-white/10">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.href;
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`py-3.5 flex items-center justify-between text-xs uppercase tracking-[0.2em] font-medium transition-colors ${
                          isActive
                            ? 'text-[#e59a35]'
                            : 'text-[#d4cbbf] hover:text-[#f5f0e6]'
                        }`}
                      >
                        <span>{link.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                      </a>
                    );
                  })}
                </nav>

                <div className="pt-3 mt-1 border-t border-white/10">
                  <a
                    href={RESTAURANT_INFO.links.bookTable}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-full bg-[#d97706] hover:bg-[#e59a35] text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Book a Table</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
