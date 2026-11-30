import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'

const steps = [
  { n: '01', t: 'Discover', d: '≈ 1 week', desc: 'We meet the people who will use the product and choose the result that matters.' },
  { n: '02', t: 'Plan', d: '≈ 1 week', desc: 'You receive the scope, cost and schedule, with a recommendation on what to build first.' },
  { n: '03', t: 'Build', d: '2–4 weeks', desc: 'Try working software in your browser each week. Your feedback guides the next round.' },
  { n: '04', t: 'Launch', d: '≈ 1 week', desc: 'We test the customer journey, train your team and agree how to measure the result.' },
]

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container-x">
        <SectionHeader eyebrow="05 // process" title="From first call to launch." subtitle="You agree the scope before development and try the work in your browser each week." />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="card p-6 h-full"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-fg-muted">{s.n}</span>
                <span className="font-mono text-[10px] text-fg-muted uppercase tracking-wider">{s.d}</span>
              </div>
              <h3 className="font-display font-semibold text-2xl mb-3">{s.t}</h3>
              <p className="text-sm text-fg-soft">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
