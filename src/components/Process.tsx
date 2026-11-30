import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import StickyNote, { processNotes } from './StickyNote'

const steps = [
  {
    t: 'It starts with',
    em: 'curiosity.',
    d: 'I start with the brief: who is it for, what needs to change and what do we need to make?',
    tags: ['Brief', 'Research'],
  },
  {
    t: 'A point',
    em: 'of view.',
    d: 'I explore type, colour and composition, then develop the chosen direction into an identity.',
    tags: ['Direction', 'Type'],
  },
  {
    t: 'Made for',
    em: 'people.',
    d: 'I map out the journey, design the screens and connect them in a working prototype.',
    tags: ['Figma', 'Prototype'],
  },
  {
    t: 'Ideas into',
    em: 'experiences.',
    d: 'I build the product with modern tooling, then ship it with monitoring, backups and a clean release process.',
    tags: ['Build', 'Ship'],
  },
]

export default function Process() {
  return (
    <section id="process" className="section border-t border-border bg-bg-soft/40">
      <div className="container-x">
        <SectionHeader
          eyebrow="03 / process"
          title={<>From brief to <em>launch.</em></>}
          subtitle="A simple, deliberate process. No black boxes, no surprises — just steady progress from the first question to the final deploy."
        />

        <div className="mt-14 border-t border-border">
          {steps.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
              className="grid gap-10 border-b border-border py-14 md:grid-cols-12 md:items-center md:gap-8 md:py-16"
            >
              <div className={`md:col-span-7 ${i % 2 === 1 ? 'md:order-2 md:pl-12' : 'md:pr-6'}`}>
                <span className="eyebrow">Step 0{i + 1}</span>
                <h3 className="display mt-4 text-[clamp(2rem,4.4vw,3.5rem)]">
                  {s.t} <em>{s.em}</em>
                </h3>
                <p className="mt-5 max-w-md leading-relaxed text-fg-soft">{s.d}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
              <div className={`flex justify-center md:col-span-5 ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                <StickyNote note={processNotes[i]} rotate={i % 2 === 1 ? 4 : -4} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
