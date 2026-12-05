import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Navbar({
  activeSection,
  onReplayIntro,
  isMuted,
  onToggleMute,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.07] bg-[#060608]/80 backdrop-blur-xl'
          : 'bg-gradient-to-b from-[#060608]/90 to-transparent'
      }`}
    >
      {/* Katana-edge Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-red-600 via-red-500 to-orange-400"
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Brand Mark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-md"
        >
          <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-zinc-900/90 transition group-hover:border-red-500/50">
            <span className="font-display text-sm font-bold tracking-wider text-white">
              PG
            </span>
            <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-red-600 to-orange-500 opacity-80 transition group-hover:opacity-100" />
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-wide text-zinc-200 transition group-hover:text-white sm:inline-block">
            Pranay Ghavghave
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-zinc-950/75 p-1 backdrop-blur-md md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-red-500/35 bg-gradient-to-r from-red-600/20 to-orange-500/15 shadow-[0_0_16px_rgba(220,38,38,0.2)]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions: Mute & Replay Intro */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute katana audio' : 'Mute katana audio'}
            title={isMuted ? 'Unmute audio' : 'Mute audio'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-zinc-900/70 text-zinc-300 transition hover:border-red-500/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4 text-zinc-400" />
            ) : (
              <Volume2 className="h-4 w-4 text-red-400" />
            )}
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900/70 px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-red-500/50 hover:bg-red-600/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 sm:flex"
          >
            <RotateCcw className="h-3.5 w-3.5 text-red-400" />
            <span>Replay Intro</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-zinc-900/80 text-zinc-200 transition hover:border-red-500/40 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/[0.07] bg-[#08080b]/95 backdrop-blur-xl md:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col gap-1 px-5 py-4"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'border border-red-500/30 bg-red-600/10 text-white'
                        : 'text-zinc-400 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                    )}
                  </a>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onReplayIntro();
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-zinc-900/80 px-3.5 py-2.5 text-xs font-medium text-zinc-200 transition hover:border-red-500/40"
              >
                <RotateCcw className="h-3.5 w-3.5 text-red-400" />
                <span>Replay Intro</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
