import { motion } from 'framer-motion'
import { Laptop, Infinity, Smartphone, Database, PenTool, ShieldCheck, ArrowRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { services } from '../data/services'

const iconMap: Record<string, any> = {
  'Full-Stack Engineering': Laptop,
  'DevOps & Cloud': Infinity,
  'Mobile Apps': Smartphone,
  'Data & Databases': Database,
  'UI/UX Systems': PenTool,
  'Tech Consulting': ShieldCheck,
}

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHeader eyebrow="03 // services" title="What I Build" subtitle="End-to-end engineering & cloud delivery." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {services.map((s, i) => {
            const Icon = iconMap[s.title]
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.52, delay: (i % 3) * 0.1, ease: [0.22, 0.61, 0.36, 1] }}
                className={`card p-6 h-full flex flex-col ${s.featured ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-bg-soft border border-border">
                    <Icon size={18} />
                  </span>
                  <span className="font-mono text-xs text-fg-muted">0{i + 1}</span>
                </div>
                <h3 className="font-display font-semibold text-xl mb-2">{s.title}</h3>
                <p className="text-sm text-fg-soft mb-4">{s.desc}</p>
                <div className="mt-auto pt-4 border-t border-border">
                  <span className="font-mono text-[10px] text-fg-muted uppercase tracking-wider">Outcome-driven delivery</span>
                </div>
                {s.featured && (
                  <a href="#contact" className="btn btn-primary mt-6 w-fit text-sm !py-2 !px-4">
                    Start a project <ArrowRight size={14} />
                  </a>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
