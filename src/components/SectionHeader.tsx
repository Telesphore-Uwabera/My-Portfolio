import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string
  title: ReactNode
  subtitle?: ReactNode
}) {
  return (
    <div className="max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.52, ease: [0.22, 0.61, 0.36, 1] }}
        className="eyebrow mb-4"
      >
        {eyebrow}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.62, delay: 0.08, ease: [0.22, 0.61, 0.36, 1] }}
        className="display text-[clamp(2.4rem,5.5vw,4.4rem)]"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.52, delay: 0.18, ease: [0.22, 0.61, 0.36, 1] }}
          className="mt-5 max-w-xl text-base leading-relaxed text-fg-soft md:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
