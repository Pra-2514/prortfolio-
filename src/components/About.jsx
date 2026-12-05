import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Compass } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs tracking-[0.25em] text-red-400 uppercase">
            01 // About Me
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Engineering Software With{' '}
            <span className="text-zinc-400">Precision &amp; Curiosity.</span>
          </h2>
        </motion.div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div className="space-y-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'border-l-2 border-red-500/70 pl-5 text-zinc-100'
                      : 'text-zinc-400'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Interests Editorial Band */}
            <div className="mt-10 border-t border-white/[0.08] pt-8">
              <div className="mb-4 flex items-center gap-2 text-xs font-mono tracking-[0.2em] text-zinc-400 uppercase">
                <Compass className="h-3.5 w-3.5 text-orange-400" />
                <span>Core Focus Areas</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PROFILE.interests.map((interest, idx) => (
                  <motion.div
                    key={interest}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: idx * 0.07 }}
                    className="katana-sheen flex items-center justify-between rounded-xl border border-white/[0.08] bg-zinc-900/50 px-4 py-3 transition hover:border-red-500/40"
                  >
                    <span className="text-sm font-medium text-zinc-100">
                      {interest}
                    </span>
                    <span className="font-mono text-[11px] text-red-400/80">
                      0{idx + 1}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Academic Dossier Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel chamfer-corner relative h-full rounded-2xl p-7 sm:p-8">
              <div className="absolute top-0 left-0 h-[2px] w-24 bg-gradient-to-r from-red-500 to-orange-500" />

              <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                <span className="font-mono text-xs tracking-[0.2em] text-zinc-400 uppercase">
                  Academic Profile
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 font-mono text-[11px] text-red-300">
                  {PROFILE.education.duration}
                </span>
              </div>

              <div className="mt-7 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-red-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                      Degree
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-white">
                      {PROFILE.education.degree}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-orange-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                      Institute
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-200">
                      {PROFILE.education.institute}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-zinc-300">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                      Duration
                    </p>
                    <p className="mt-1 font-mono text-sm text-zinc-200">
                      {PROFILE.education.duration}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
