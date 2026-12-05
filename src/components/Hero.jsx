import { motion } from 'framer-motion';
import { ArrowRight, Mail, ChevronDown, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero({ reducedMotion = false }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.1,
        delayChildren: reducedMotion ? 0 : 0.08,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Subtle Katana-Edge Geometric Arc & Glow Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.svg
          initial={reducedMotion ? false : { opacity: 0, pathLength: 0 }}
          animate={{ opacity: 1, pathLength: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          viewBox="0 0 1440 800"
          fill="none"
          className="absolute inset-0 h-full w-full opacity-40"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="heroSlashGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(220,38,38,0)" />
              <stop offset="48%" stopColor="rgba(220,38,38,0.45)" />
              <stop offset="72%" stopColor="rgba(249,115,22,0.55)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
          </defs>
          <motion.path
            d="M -60 720 Q 620 460 1520 110"
            stroke="url(#heroSlashGrad)"
            strokeWidth="1.4"
            initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 120 790 Q 740 530 1540 210"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
            initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Status / Discipline Tag */}
          <motion.div variants={item} className="mb-6 inline-flex items-center">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-red-500/25 bg-zinc-900/80 px-4 py-1.5 backdrop-blur-md">
              <Terminal className="h-3.5 w-3.5 text-red-400" />
              <span className="font-mono text-xs tracking-[0.14em] text-zinc-300">
                {PROFILE.subtitle}
              </span>
            </div>
          </motion.div>

          {/* Identity Name */}
          <motion.div variants={item} className="mb-3 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-gradient-to-r from-red-600 to-orange-500" />
            <p className="font-display text-sm font-semibold tracking-[0.22em] text-red-400 uppercase sm:text-base">
              {PROFILE.name}
            </p>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={item}
            className="font-display text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Building{' '}
            <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              Intelligent
            </span>
            <br />
            <span className="bg-gradient-to-r from-red-500 via-orange-400 to-red-400 bg-clip-text text-transparent">
              Digital Experiences.
            </span>
          </motion.h1>

          {/* Introduction */}
          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300/90 sm:text-lg"
          >
            {PROFILE.intro}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="katana-sheen group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_10px_30px_rgba(220,38,38,0.28)] transition hover:shadow-[0_14px_38px_rgba(239,68,68,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="group inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-zinc-900/70 px-6 py-3.5 text-sm font-semibold tracking-wide text-zinc-100 backdrop-blur-md transition hover:border-red-500/50 hover:bg-zinc-900 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              <Mail className="h-4 w-4 text-red-400 transition-transform duration-300 group-hover:scale-110" />
              <span>Contact Me</span>
            </button>
          </motion.div>

          {/* Subtle Precision Metadata Row */}
          <motion.div
            variants={item}
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/[0.08] pt-6 font-mono text-xs text-zinc-400"
          >
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              <span>B.Tech CSE · DMIHER (2024–2028)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              <span>Web Development · AI · Cybersecurity</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        animate={reducedMotion ? {} : { y: [0, 7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-zinc-500 transition hover:text-red-400 sm:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.26em] uppercase">
          Scroll
        </span>
        <ChevronDown className="h-4 w-4" />
      </motion.button>
    </section>
  );
}
