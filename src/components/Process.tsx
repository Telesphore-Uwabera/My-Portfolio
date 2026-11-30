import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'

const steps = [
  { n: '01', t: 'It starts with', em: 'the brief.', d: 'I start with the brief: who is it for, what needs to change and what do we need to make?' },
  { n: '02', t: 'A point', em: 'of view.', d: 'I explore type, colour and composition, then develop the chosen direction into an identity.' },
  { n: '03', t: 'Made for', em: 'people.', d: 'I map out the journey, design the screens and connect them in a working prototype.' },
  { n: '04', t: 'Ideas into', em: 'experiences.', d: 'Here’s what that looks like in my work.' },
]

export default function Process() {
  return (
    <section id="process" className="section bg-bg-soft">
      <div className="container-x">
        <SectionHeader eyebrow="03 / approach" title="What I do. How I work." />
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="card p-8 h-full"
            >
              <span className="font-mono text-xs text-fg-muted">{s.n}</span>
              <h3 className="font-display font-semibold text-3xl md:text-4xl mt-3 mb-4">
                {s.t} <span className="italic">{s.em}</span>
              </h3>
              <p className="text-fg-soft leading-relaxed">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
