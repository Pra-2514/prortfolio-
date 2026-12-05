import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs tracking-[0.25em] text-red-400 uppercase">
            05 // Academic Journey
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            <span className="text-zinc-400">Education</span> Timeline
          </h2>
        </motion.div>

        <div className="relative pl-6 sm:pl-10">
          <div className="absolute top-2 bottom-2 left-[9px] w-px bg-gradient-to-b from-orange-500 via-red-500/50 to-transparent sm:left-[13px]" />

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <span className="absolute top-7 -left-6 flex h-5 w-5 items-center justify-center rounded-full border border-orange-400/70 bg-[#060608] shadow-[0_0_16px_rgba(249,115,22,0.45)] sm:-left-10 sm:h-7 sm:w-7">
              <span className="h-2 w-2 rounded-full bg-orange-400" />
            </span>

            <div className="katana-sheen glass-panel chamfer-corner relative rounded-2xl p-6 transition hover:border-orange-500/40 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-orange-400">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-red-400 uppercase">
                      Undergraduate Program
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                      {PROFILE.education.degree}
                    </h3>
                    <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-zinc-300">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                      <span>{PROFILE.education.institute}</span>
                    </p>
                  </div>
                </div>

                <span className="inline-flex shrink-0 self-start rounded-full border border-orange-500/35 bg-orange-500/10 px-4 py-1.5 font-mono text-xs font-medium text-orange-300">
                  {PROFILE.education.duration}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
