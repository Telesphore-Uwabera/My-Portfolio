import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="container-x">
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-xs text-fg-muted">$ ls ./work</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionHeader eyebrow="04 / selected work" title="Selected work" subtitle="Selected projects / 01 to 11" />
          <a href="#work" className="font-mono text-xs text-fg-muted hover:text-fg uppercase tracking-wider">
            View all work →
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.52, delay: (i % 3) * 0.08, ease: [0.22, 0.61, 0.36, 1] }}
              className="group block"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
              </div>
              <div className="pt-5">
                <div className="flex flex-wrap gap-2 mb-3">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display font-semibold text-lg group-hover:italic group-hover:font-serif transition-all">{p.name}</h3>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-xs text-fg-muted">{p.year}</span>
                    <ArrowUpRight size={16} className="text-fg-muted group-hover:text-fg group-hover:rotate-45 transition-all" />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
