import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  ShoppingBag,
  Home,
  UtensilsCrossed,
  Star,
  MapPin,
  LayoutGrid,
  X,
  Phone,
  Navigation,
  ChefHat,
  Images,
  Smartphone,
  BookOpen,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { isChristmasSeason, getBrandLogo } from '../lib/christmasUtils';

const NAV_LINKS = [
  { name: 'Home', href: '#' },
  { name: 'Menu', href: '#signatures' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Visit Us', href: '#contact' },
];

const MOBILE_DOCK_TABS = [
  { name: 'Home', href: '#', icon: Home },
  { name: 'Menu', href: '#signatures', icon: UtensilsCrossed },
  { name: 'Reviews', href: '#reviews', icon: Star },
  { name: 'Visit', href: '#contact', icon: MapPin },
];

const MOBILE_SHEET_SHORTCUTS = [
  { name: 'Our Story', href: '#story', icon: BookOpen },
  { name: 'Chef Deepak', href: '#chef', icon: ChefHat },
  { name: 'The Feast', href: '#gallery', icon: Images },
  { name: 'Get App', href: '#app', icon: Smartphone },
];

/** Single tab button inside the mobile bottom app dock with spring active pill. */
function MobileDockTab({ tab, isActive, onSelect }) {
  const Icon = tab.icon;
  return (
    <a
      href={tab.href}
      onClick={onSelect}
      className="relative flex flex-col items-center justify-center gap-1 py-1.5 rounded-2xl active:scale-95 transition-transform"
    >
      {isActive && (
        <motion.span
          layoutId="mobile-dock-active-pill"
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          className="absolute inset-x-1.5 inset-y-0.5 rounded-2xl bg-[#d97706]/15 border border-[#d97706]/30"
        />
      )}
      <Icon
        className={`relative z-10 w-[18px] h-[18px] transition-colors ${
          isActive ? 'text-[#e59a35]' : 'text-[#9b9185]'
        }`}
      />
      <span
        className={`relative z-10 text-[10px] tracking-wide font-medium leading-none transition-colors ${
          isActive ? 'text-[#f5f0e6]' : 'text-[#8c8275]'
        }`}
      >
        {tab.name}
      </span>
    </a>
  );
}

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
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (atBottom) {
        current = '#contact';
      } else {
        for (const target of targets) {
          const el = document.getElementById(target.id);
          if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
            current = target.href;
            break;
          }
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
      {/* Desktop Header (lg+) — Editorial Split Bar with Floating Segmented Pill Nav */}
      <header
        className={`hidden lg:block fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0e0b09]/88 backdrop-blur-xl py-3.5 border-b border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.55)]'
            : 'bg-gradient-to-b from-black/80 via-black/35 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between gap-6">
            <a href="#" className="flex items-center gap-3.5 group shrink-0">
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

            {/* Segmented Frosted Pill Navigation with Spring Active Indicator */}
            <nav
              aria-label="Primary Navigation"
              className="flex items-center gap-1 p-1.5 rounded-full bg-[#15110d]/75 backdrop-blur-2xl border border-white/12 shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`relative px-5 py-2 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors ${
                      isActive
                        ? 'text-black'
                        : 'text-[#bfb6a9] hover:text-[#f5f0e6]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="desktop-nav-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#d97706] shadow-[0_4px_16px_rgba(217,119,6,0.35)]"
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href={RESTAURANT_INFO.links.orderOnline}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#f5f0e6] bg-white/[0.06] hover:bg-[#d97706] hover:text-black border border-white/15 hover:border-[#e59a35] transition-all hover:scale-[1.02] shadow-sm flex items-center gap-1.5"
              >
                <span>Order Online</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Backdrop when App Sheet is Open */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 lg:hidden bg-black/65 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Mobile & Tablet Native App Top Header (< lg) — Airy Editorial Bar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 lg:hidden transition-all duration-300 ${
          isScrolled || mobileMenuOpen
            ? 'bg-[#0e0b09]/90 backdrop-blur-2xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.65)] pt-4 pb-3 px-4 sm:px-6'
            : 'bg-gradient-to-b from-black/80 via-black/35 to-transparent pt-5 pb-4 px-4 sm:px-6'
        }`}
      >
        <div className="max-w-lg mx-auto flex items-center justify-between gap-3">
          {/* Left: Brand Mark + Title */}
          <a
            href="#"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 min-w-0 group"
          >
            <div
              className={`shrink-0 transition-transform duration-300 group-active:scale-95 ${
                isChristmasSeason() ? 'w-10 h-10' : 'w-8 h-8 overflow-hidden'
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
            <div className="flex flex-col min-w-0">
              <span className="font-serif text-[16px] sm:text-lg tracking-[0.09em] font-medium text-[#f5f0e6] leading-none truncate">
                DELLI BITES
              </span>
              <span className="text-[8.5px] tracking-[0.22em] uppercase text-[#9b9185] mt-1">
                Uxbridge • London
              </span>
            </div>
          </a>

          {/* Right: Tactile Icon Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-app-sheet"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            className={`w-10 h-10 rounded-full border backdrop-blur-md flex items-center justify-center transition-all active:scale-95 shrink-0 ${
              mobileMenuOpen
                ? 'bg-[#d97706] border-[#e59a35] text-black shadow-[0_0_18px_rgba(217,119,6,0.45)]'
                : 'bg-white/[0.07] border-white/15 text-[#f5f0e6] hover:border-white/30'
            }`}
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <LayoutGrid className="w-4 h-4 text-[#e59a35]" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Native-Style Bottom Action Sheet (< lg) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-app-sheet"
            role="dialog"
            aria-label="Mobile App Navigation Sheet"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="fixed bottom-[6rem] inset-x-3.5 sm:inset-x-6 z-50 lg:hidden pointer-events-none"
          >
            <div className="max-w-lg mx-auto pointer-events-auto rounded-[28px] bg-[#14100c]/96 backdrop-blur-2xl border border-white/15 shadow-[0_28px_70px_rgba(0,0,0,0.9)] p-4 sm:p-5 space-y-4">
              {/* App Sheet Handle */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#9b9185] font-semibold">
                  Explore Delli Bites
                </span>
                <span className="w-9 h-1 rounded-full bg-white/20" />
                <span className="text-[10px] text-[#e59a35] font-medium">
                  FSA 5★
                </span>
              </div>

              {/* Section Shortcuts Grid */}
              <div className="grid grid-cols-2 gap-2">
                {MOBILE_SHEET_SHORTCUTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/8 flex items-center gap-2.5 text-xs text-[#dfd7ca] hover:text-[#f5f0e6] transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5 text-[#d97706] shrink-0" />
                      <span className="font-medium truncate">{item.name}</span>
                    </a>
                  );
                })}
              </div>

              {/* Direct Call & Directions Row */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                <a
                  href={`tel:${RESTAURANT_INFO.phone}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#d4cbbf] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#e59a35]" />
                  <span>Call {RESTAURANT_INFO.displayPhone}</span>
                </a>
                <a
                  href={RESTAURANT_INFO.links.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#d4cbbf] transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#e59a35]" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile & Tablet Floating Bottom App Dock (< lg) */}
      <nav
        aria-label="Mobile App Navigation"
        className="fixed bottom-3.5 inset-x-3.5 sm:inset-x-6 z-50 lg:hidden pointer-events-none"
      >
        <div className="max-w-lg mx-auto pointer-events-auto relative">
          <div className="grid grid-cols-5 items-center rounded-[26px] px-1.5 py-2 bg-[#14100c]/92 backdrop-blur-2xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.88)]">
            {MOBILE_DOCK_TABS.slice(0, 2).map((tab) => (
              <MobileDockTab
                key={tab.name}
                tab={tab}
                isActive={activeSection === tab.href}
                onSelect={() => setMobileMenuOpen(false)}
              />
            ))}

            {/* Center Elevated Tactile Order Orb */}
            <a
              href={RESTAURANT_INFO.links.orderOnline}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="relative flex flex-col items-center justify-center group"
            >
              <span className="-mt-7 w-12 h-12 rounded-2xl bg-gradient-to-br from-[#f59e0b] via-[#d97706] to-[#b45309] text-black flex items-center justify-center ring-[5px] ring-[#0e0b09] shadow-[0_10px_28px_rgba(217,119,6,0.5)] group-hover:scale-105 group-active:scale-95 transition-transform">
                <ShoppingBag className="w-5 h-5 stroke-[2.2]" />
              </span>
              <span className="mt-1 text-[10px] tracking-wider uppercase font-bold text-[#e59a35] leading-none">
                Order
              </span>
            </a>

            {MOBILE_DOCK_TABS.slice(2).map((tab) => (
              <MobileDockTab
                key={tab.name}
                tab={tab}
                isActive={activeSection === tab.href}
                onSelect={() => setMobileMenuOpen(false)}
              />
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
