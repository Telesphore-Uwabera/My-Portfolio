import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import RollText from './RollText'
import { EASE_OUT } from '../lib/motion'
import { useSiteNav } from './PageTransition'

const items = [
  {
    n: '01',
    t: 'UX/UI',
    em: 'design',
    d: 'I organise content and user journeys, then design the screens in Figma. Interactive prototypes show how navigation, content and actions fit together before development begins.',
    project: projects[0],
  },
  {
    n: '02',
    t: 'Art',
    em: 'direction',
    d: 'I explore type, colour and composition, then develop the chosen direction into a visual identity that feels considered across every screen.',
    project: projects[2],
  },
  {
    n: '03',
    t: 'Web',
    em: 'development',
    d: 'I build the website with modern tooling, focused on performance and maintainability — then ship it with a clean release process.',
    project: projects[5],
  },
]

export default function Approach() {
  const [active, setActive] = useState(0)
  const buttons = useRef<Array<HTMLButtonElement | null>>([])
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const glowY = useTransform(scrollYProgress, [0, 1], [40, -70])
  const current = items[active]
  const { go } = useSiteNav()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!buttons.current.some((button) => button === document.activeElement)) return
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
      e.preventDefault()
      const next = e.key === 'ArrowDown' ? (active + 1) % items.length : (active + items.length - 1) % items.length
      setActive(next)
      buttons.current[next]?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <section id="approach" ref={ref} className="section relative scroll-mt-24 overflow-hidden border-t border-border">
      <motion.div aria-hidden="true" className="section-glow pointer-events-none absolute inset-0" style={{ y: glowY }} />
      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-6">
            <p className="eyebrow">03 / my approach</p>
            <h2 className="display mt-4 text-[clamp(2.7rem,5.6vw,4.9rem)]">
              What I do.
              <br />
              <em>How I work.</em>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-fg-soft lg:col-span-5 lg:col-start-8 lg:pt-14">
            I design interfaces and visual identities. Depending on the project, I can work on the Figma designs, the art direction or build the website too.
          </p>

          <div className="lg:col-span-6 lg:row-start-2">
            <ProjectCard project={current.project} index={active} />
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-2">
            <div role="tablist" aria-label="Disciplines" className="border-t border-border">
              {items.map((item, i) => {
                const selected = active === i
                return (
                  <button
                    key={item.n}
                    ref={(node) => { buttons.current[i] = node }}
                    role="tab"
                    type="button"
                    id={`approach-tab-${i}`}
                    aria-selected={selected}
                    aria-controls="approach-panel"
                    tabIndex={selected ? 0 : -1}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="group flex w-full items-baseline gap-5 border-b border-border py-4 text-left"
                  >
                    <span className={`w-8 shrink-0 text-sm ${selected ? 'text-cyan' : 'text-fg-muted'}`}>{item.n}</span>
                    <span className={`display text-[clamp(1.8rem,3vw,2.6rem)] ${selected ? 'text-fg' : 'text-fg-muted'}`}>
                      {item.t} <em><RollText text={item.em} /></em>
                    </span>
                  </button>
                )
              })}
            </div>

            <motion.div
              id="approach-panel"
              role="tabpanel"
              aria-labelledby={`approach-tab-${active}`}
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="mt-8"
            >
              <p className="max-w-md leading-relaxed text-fg-soft">{current.d}</p>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault()
                  go('#work')
                }}
                className="btn btn-blue mt-8"
              >
                <RollText text="Explore my approach" /> <ArrowUpRight size={16} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
