import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-2xl"
        >
          <p className="font-mono text-xs tracking-[0.25em] text-red-400 uppercase">
            04 // Milestones
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Experience &amp; <span className="text-zinc-400">Achievements</span>
          </h2>
        </motion.div>

        {/* Clean Katana-Spine Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Gradient Spine */}
          <div className="absolute top-2 bottom-2 left-[9px] w-px bg-gradient-to-b from-red-500 via-orange-500/50 to-transparent sm:left-[13px]" />

          <div className="space-y-8">
            {ACHIEVEMENTS.map((item, idx) => {
              const Icon = idx === 0 ? Award : ShieldCheck;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <span className="absolute top-6 -left-6 flex h-5 w-5 items-center justify-center rounded-full border border-red-500/60 bg-[#060608] shadow-[0_0_16px_rgba(239,68,68,0.45)] sm:-left-10 sm:h-7 sm:w-7">
                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-red-500 to-orange-400" />
                  </span>

                  <div className="katana-sheen glass-panel rounded-2xl p-6 transition hover:border-red-500/40 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-red-400">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] tracking-wider text-orange-400 uppercase">
                            {item.type}
                          </span>
                          <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 font-mono text-xs text-red-300">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:pl-[52px]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
