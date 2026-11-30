import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from './SectionHeader'
import StickyNote from './StickyNote'

const items = [
  {
    n: '01',
    t: 'UX/UI design',
    d: 'I organise content and user journeys, then design the screens in Figma. Interactive prototypes show how navigation, content and actions fit together before development begins.',
    img: '/images/vesco-logo.webp',
  },
  {
    n: '02',
    t: 'Art direction',
    d: 'I explore type, colour and composition, then develop the chosen direction into a visual identity.',
    img: '/images/ArkDesign.webp',
  },
  {
    n: '03',
    t: 'Web development',
    d: 'I build the website with modern tooling, focused on performance and maintainability.',
    img: '/images/e-Cunga-logo.webp',
  },
]

export default function Approach() {
  const [active, setActive] = useState(0)
  return (
    <section id="approach" className="section">
      <div className="container-x">
        <SectionHeader eyebrow="03 / my approach" title="What I do. How I work." subtitle="I design interfaces and visual identities. Depending on the project, I can work on the Figma designs, the art direction or build the website too." />
        <div className="grid lg:grid-cols-2 gap-10 items-start mt-12">
          <div>
            <div role="tablist" aria-label="Design disciplines" className="flex flex-col gap-2">
              {items.map((it, i) => (
                <button
                  key={it.n}
                  role="tab"
                  aria-selected={active === i}
                  onClick={() => setActive(i)}
                  className={`text-left px-4 py-4 border-b border-border transition-colors flex items-baseline gap-4 ${
                    active === i ? 'text-fg' : 'text-fg-soft hover:text-fg'
                  }`}
                >
                  <span className="font-mono text-xs text-fg-muted">{it.n}</span>
                  <span className="font-display font-semibold text-2xl italic font-serif">{it.t}</span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="text-fg-soft leading-relaxed mt-8 pl-4"
              >
                {items[active].d}
              </motion.p>
            </AnimatePresence>
            <a href="#approach" className="inline-flex items-center gap-2 mt-6 font-mono text-xs uppercase tracking-wider hover:gap-3 transition-all">
              Explore my approach →
            </a>
          </div>

          <div className="sticky top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.52, ease: [0.22, 0.61, 0.36, 1] }}
                className="flex items-center justify-center"
              >
                <StickyNote index={active} rotate={active % 2 === 0 ? -3 : 4} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
