import { motion } from 'framer-motion'

export default function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-mono text-xs text-fg-muted mb-3 tracking-wider uppercase"
      >
        {eyebrow}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.52, delay: 0.1, ease: [0.22, 0.61, 0.36, 1] }}
        className="display text-4xl md:text-6xl mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.52, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
          className="text-lg text-fg-soft"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
