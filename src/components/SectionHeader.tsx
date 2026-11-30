import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE_OUT } from '../lib/motion'

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  size = 'md',
}: {
  eyebrow: string
  title: ReactNode
  subtitle?: ReactNode
  size?: 'md' | 'lg'
}) {
  const titleClass = size === 'lg'
    ? 'text-[clamp(2.6rem,5.4vw,4.85rem)]'
    : 'text-[clamp(2.4rem,4.4vw,3.6rem)]'

  return (
    <div>
      {eyebrow ? (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -8% 0px' }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
          className="eyebrow"
        >
          {eyebrow}
        </motion.p>
      ) : null}
      <motion.h2
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -8% 0px' }}
        transition={{ duration: 0.9, delay: 0.06, ease: EASE_OUT }}
        className={`display mt-4 ${titleClass}`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -8% 0px' }}
          transition={{ duration: 0.9, delay: 0.12, ease: EASE_OUT }}
          className="mt-5 max-w-xl text-base leading-[1.45] text-fg-soft md:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
