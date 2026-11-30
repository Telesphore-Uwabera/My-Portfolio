import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Tilt from './Tilt'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="work" className="section bg-bg-soft">
      <div className="container-x">
        <SectionHeader eyebrow="04 // work" title="Featured Work" subtitle="Production platforms, SaaS & APIs." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {projects.map((p, i) => (
            <Tilt key={p.name}>
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="card h-full group overflow-hidden block"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-contain p-6 grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-fg/0 group-hover:bg-fg/5 transition-colors" />
                <span className="absolute top-3 right-3 h-9 w-9 inline-flex items-center justify-center rounded-full bg-bg/80 backdrop-blur border border-border opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink size={14} />
                </span>
              </div>
              <div className="p-4 border-t border-border">
                <h4 className="font-medium text-sm">{p.name}</h4>
              </div>
            </motion.a>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}
