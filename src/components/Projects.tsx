import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Tilt from './Tilt'
import { projects } from '../data/projects'

export default function Projects() {
  const doubled = [...projects, ...projects]
  return (
    <section id="work" className="section bg-bg-soft">
      <div className="container-x">
        <SectionHeader eyebrow="04 // work" title="Featured Work" subtitle="Production platforms, SaaS & APIs." />
      </div>

      <div className="mt-12 relative overflow-hidden group">
        <div className="flex gap-6 w-max animate-[marquee_45s_linear_infinite] group-hover:[animation-play-state:paused]">
          {doubled.map((p, i) => (
            <Tilt key={`${p.name}-${i}`} className="shrink-0 w-[280px] sm:w-[320px]">
              <motion.a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (i % projects.length) * 0.05 }}
                className="card group/card overflow-hidden block h-full"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-contain p-6 grayscale transition-all duration-500 group-hover/card:grayscale-0 group-hover/card:scale-105"
                  />
                  <span className="absolute top-3 right-3 h-9 w-9 inline-flex items-center justify-center rounded-full bg-bg/80 backdrop-blur border border-border opacity-0 group-hover/card:opacity-100 transition-opacity">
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

        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg-soft to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg-soft to-transparent" />
      </div>
    </section>
  )
}
