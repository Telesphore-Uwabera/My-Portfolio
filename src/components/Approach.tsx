import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import StickyNote, { workNotes } from './StickyNote'

const items = [
  {
    n: '01',
    t: 'UX/UI',
    em: 'design',
    d: 'I organise content and user journeys, then design the screens in Figma. Interactive prototypes show how navigation, content and actions fit together before development begins.',
    tags: ['Figma', 'Prototyping', 'Design systems'],
    note: workNotes[0],
  },
  {
    n: '02',
    t: 'Art',
    em: 'direction',
    d: 'I explore type, colour and composition, then develop the chosen direction into a visual identity that feels considered across every screen.',
    tags: ['Identity', 'Type', 'Composition'],
    note: workNotes[1],
  },
  {
    n: '03',
    t: 'Web',
    em: 'development',
    d: 'I build the website with modern tooling, focused on performance and maintainability — then ship it with a clean release process.',
    tags: ['React', 'TypeScript', 'DevOps'],
    note: workNotes[2],
  },
]

export default function Approach() {
  const [active, setActive] = useState(0)
  return (
    <section id="approach" className="section border-t border-border">
      <div className="container-x">
        <SectionHeader
          eyebrow="04 / my approach"
          title={<>What I do. <em>How I work.</em></>}
          subtitle="I design interfaces and visual identities. Depending on the project, I can work on the Figma designs, the art direction or build the website too."
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div role="tablist" aria-label="Design disciplines" className="border-t border-border">
              {items.map((it, i) => (
                <button
                  key={it.n}
                  role="tab"
                  aria-selected={active === i}
                  onClick={() => setActive(i)}
                  className="group flex w-full items-center justify-between gap-6 border-b border-border py-5 text-left"
                >
                  <span className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-fg-muted">/{it.n}</span>
                    <span
                      className={`display text-[clamp(1.7rem,3.4vw,2.7rem)] transition-colors duration-300 ${
                        active === i ? 'text-fg' : 'text-fg-muted group-hover:text-fg-soft'
                      }`}
                    >
                      {it.t} <em>{it.em}</em>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    className={`shrink-0 transition-all duration-300 ${
                      active === i ? 'rotate-0 text-fg' : 'rotate-45 text-fg-muted'
                    }`}
                  />
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
                className="mt-8"
              >
                <p className="max-w-xl leading-relaxed text-fg-soft">{items[active].d}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {items[active].tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center lg:col-span-5 lg:sticky lg:top-28 lg:h-fit">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <StickyNote note={items[active].note} rotate={active % 2 === 0 ? -3 : 4} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
