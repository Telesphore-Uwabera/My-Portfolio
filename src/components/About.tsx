import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [40, -40])
  return (
    <section id="about" ref={ref} className="section">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader eyebrow="02 / behind" title="It started with a line of code." />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.52, ease: [0.22, 0.61, 0.36, 1] }}
              className="text-lg text-fg-soft leading-relaxed mt-6"
            >
              At sixteen, I wanted to build something of my own. I opened a code editor and
              never really closed it. Today, I work on interfaces, APIs and cloud platforms
              under the same curiosity that started it all.
            </motion.p>
            <motion.a
              href="#about"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.52, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
              className="inline-flex items-center gap-2 mt-6 font-mono text-xs uppercase tracking-wider hover:gap-3 transition-all"
            >
              More about me <ArrowUpRight size={14} />
            </motion.a>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.52, ease: [0.22, 0.61, 0.36, 1] }}
            style={{ y }}
            className="card overflow-hidden aspect-[4/5]"
          >
            <img src="/images/Telesphore.webp" alt="Telesphore" className="h-full w-full object-cover grayscale" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
