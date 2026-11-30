import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { projects } from '../data/projects'

export default function Projects() {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section id="work" className="section">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionHeader eyebrow="04 // work" title="Selected work" subtitle="Selected projects / 01 to 08" />
          <a href="#work" className="font-mono text-xs text-fg-muted hover:text-fg uppercase tracking-wider">
            View all work →
          </a>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <ul className="divide-y divide-border border-y border-border">
            {projects.map((p, i) => (
              <li key={p.name}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className="group flex items-center justify-between gap-6 py-6 transition-colors hover:bg-bg-soft px-2 -mx-2"
                >
                  <div className="flex items-baseline gap-6">
                    <span className="font-mono text-xs text-fg-muted w-8">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="font-display font-semibold text-xl md:text-2xl group-hover:italic transition-all">
                        {p.name}
                      </h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-fg-muted shrink-0">{p.year}</span>
                  <ArrowUpRight size={20} className="text-fg-muted group-hover:text-fg group-hover:rotate-45 transition-all shrink-0" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block sticky top-24 h-[420px]">
            <AnimatePresence mode="wait">
              {hovered !== null && (
                <motion.div
                  key={hovered}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full flex items-center justify-center"
                >
                  <img
                    src={projects[hovered].image}
                    alt={projects[hovered].name}
                    className="max-h-full max-w-full object-contain grayscale"
                  />
                </motion.div>
              )}
            </AnimatePresence>
            {hovered === null && (
              <div className="h-full w-full flex items-center justify-center text-fg-muted font-mono text-xs uppercase tracking-wider">
                Hover a project
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
