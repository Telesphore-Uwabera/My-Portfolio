import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { projects } from '../data/projects'

const spans = [
  'lg:col-span-6',
  'lg:col-span-6',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-6',
  'lg:col-span-6',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-6',
  'lg:col-span-6',
]

export default function Projects() {
  return (
    <section id="work" className="section border-t border-border">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader eyebrow="05 / selected work" title={<>Selected <em>work</em></>} />
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="eyebrow lg:text-right">Selected projects / 01 to {String(projects.length).padStart(2, '0')}</p>
            <a
              href="https://github.com/Telesphore-Uwabera"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              View all work <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
          {projects.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.06, ease: [0.22, 0.61, 0.36, 1] }}
              className={`group block ${spans[i] ?? 'lg:col-span-4'}`}
            >
              <div
                className={`relative flex items-center justify-center p-6 md:p-8 ${
                  i < 2 ? 'aspect-[16/9]' : 'aspect-[16/10]'
                }`}
              >
                <img
                  src={p.image}
                  alt={`${p.name} logo`}
                  loading="lazy"
                  className={`logo-img logo-img-light ${p.imageDark ? 'has-dark' : ''} h-14 w-auto max-w-[82%] object-contain md:h-20 transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04]`}
                />
                {p.imageDark && (
                  <img
                    src={p.imageDark}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="logo-img logo-img-dark h-14 w-auto max-w-[82%] object-contain md:h-20 transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04]"
                  />
                )}
                <span className="absolute left-0 top-0 font-mono text-[10px] tracking-[0.16em] text-fg-muted">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="absolute right-0 top-0 inline-flex translate-y-1 items-center gap-1.5 border border-border bg-bg/80 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-fg opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  View <ArrowUpRight size={11} />
                </span>
              </div>

              <div className="flex items-start justify-between gap-6 pt-5">
                <div>
                  <h3 className="font-display text-lg font-semibold leading-snug transition-all duration-300 group-hover:font-serif group-hover:italic">
                    {p.name}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </div>
                <span className="shrink-0 pt-1 font-mono text-[10px] tracking-[0.14em] text-fg-muted">{p.year}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
