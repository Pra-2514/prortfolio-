import { motion } from 'framer-motion';
import { Code2, Globe, Database, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const CATEGORY_ICONS = {
  programming: Code2,
  web: Globe,
  database: Database,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-red-400 uppercase">
              02 // Technical Arsenal
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Skills &amp; <span className="text-zinc-400">Technologies</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Core languages, web frameworks, database systems, and developer
            tooling I build with.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group, groupIdx) => {
            const Icon = CATEGORY_ICONS[group.id] || Code2;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: groupIdx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-panel group relative overflow-hidden rounded-2xl p-6 transition hover:border-red-500/35 sm:p-7"
              >
                {/* Top Blade Accent Line */}
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${group.accent} opacity-65 transition group-hover:opacity-100`}
                />

                <div className="mb-6 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-zinc-900/90 text-red-400 transition group-hover:border-red-500/40 group-hover:text-orange-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {group.category}
                      </h3>
                      <p className="font-mono text-[11px] text-zinc-500">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-zinc-600">
                    {group.items.length} Tools
                  </span>
                </div>

                {/* Skill Pill / Tile Grid */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {group.items.map((skill, idx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: groupIdx * 0.06 + idx * 0.04,
                      }}
                      whileHover={{ y: -2 }}
                      className="katana-sheen flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0b0b10]/90 px-4 py-3 transition hover:border-red-500/45 hover:bg-zinc-900/90"
                    >
                      <div className="flex items-center gap-3">
                        {/* Subtle Katana Notch Visual Indicator */}
                        <span className="h-4 w-[3px] rounded-full bg-gradient-to-b from-red-500 to-orange-500" />
                        <div>
                          <p className="font-display text-sm font-semibold text-zinc-100">
                            {skill.name}
                          </p>
                          <p className="font-mono text-[10px] text-zinc-500">
                            {skill.role}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-zinc-600">
                        {skill.glyph}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
