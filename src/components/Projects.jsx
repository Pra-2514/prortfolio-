import { motion } from 'framer-motion';
import { Github, ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectVisual from './ProjectVisual';

export default function Projects() {
  const handleDemoClick = (e, demoUrl) => {
    if (demoUrl && demoUrl.startsWith('#')) {
      e.preventDefault();
      const el = document.getElementById(demoUrl.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="projects" className="relative py-20 sm:py-28">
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
              03 // Selected Works
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Featured <span className="text-zinc-400">Projects</span>
            </h2>
          </div>
          <a
            href="https://github.com/Pra-2514"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-zinc-900/75 px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-red-500/50 hover:text-white sm:self-auto"
          >
            <Github className="h-3.5 w-3.5 text-red-400" />
            <span>github.com/Pra-2514</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="katana-sheen glass-panel group flex flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-red-500/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
            >
              {/* Distinct Visual Identity Header */}
              <div className="relative border-b border-white/[0.07]">
                <ProjectVisual projectId={project.id} />
                <div className="absolute top-3.5 left-4 rounded-md border border-white/10 bg-[#060608]/80 px-2.5 py-1 font-mono text-[11px] text-zinc-300 backdrop-blur-md">
                  {project.index}
                </div>
                <div className="absolute top-3.5 right-4 flex items-center gap-1.5 rounded-md border border-red-500/25 bg-[#060608]/80 px-2.5 py-1 font-mono text-[10px] tracking-wider text-red-300 uppercase backdrop-blur-md">
                  <Layers className="h-3 w-3 text-orange-400" />
                  <span>{project.theme}</span>
                </div>
              </div>

              {/* Project Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-orange-400/90 uppercase">
                    {project.tagline}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug text-white transition group-hover:text-red-50 sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-zinc-900/80 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900/80 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-red-500/50 hover:bg-red-600/10 hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5 text-red-400" />
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        onClick={(e) => handleDemoClick(e, project.demoUrl)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-orange-500/30 bg-orange-500/10 px-3.5 py-2 text-xs font-medium text-orange-300 transition hover:border-orange-400/60 hover:bg-orange-500/20 hover:text-white"
                      >
                        <span>{project.demoLabel || 'Live Demo'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
