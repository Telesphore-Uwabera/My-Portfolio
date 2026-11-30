import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { NoteStack } from './StickyNote'

const facts = [
  ['Based in', 'Kigali, Rwanda'],
  ['Experience', '3+ years'],
  ['Focus', 'Full-stack · DevOps'],
  ['Currently', 'Open to projects'],
]

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [36, -36])

  return (
    <section id="about" ref={ref} className="section border-t border-border">
      <div className="container-x">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="02 / behind"
              title={<>It started with a <em>line of code.</em></>}
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.52, ease: [0.22, 0.61, 0.36, 1] }}
              className="mt-6 text-lg leading-relaxed text-fg-soft"
            >
              At sixteen, I wanted to build something of my own. I opened a code editor and
              never really closed it. Today, I work on interfaces, APIs and cloud platforms
              under the same curiosity that started it all.
            </motion.p>

            <dl className="mt-10 border-t border-border">
              {facts.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 border-b border-border py-3.5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">{label}</dt>
                  <dd className="text-sm text-fg-soft">{value}</dd>
                </div>
              ))}
            </dl>

            <motion.a
              href="https://www.linkedin.com/in/telesphoreuwabera/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.52, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
              className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-all hover:gap-3"
            >
              More about me <ArrowUpRight size={14} />
            </motion.a>
          </div>

          <motion.div style={{ y }} className="lg:col-span-6">
            <NoteStack />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
