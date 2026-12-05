import { motion } from 'framer-motion';

export default function KatanaDivider({ index, label }) {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="relative flex items-center gap-4 py-2">
        {index && (
          <span className="font-mono text-[11px] tracking-[0.22em] text-red-500/80 uppercase">
            {index}
          </span>
        )}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="blade-divider flex-1 origin-left"
        />
        {label && (
          <span className="font-mono text-[10px] tracking-[0.25em] text-zinc-500 uppercase">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
