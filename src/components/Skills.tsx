import { motion } from 'framer-motion'
import { Code2, Server, Database, Cloud, Smartphone, Sparkles } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { skillGroups } from '../data/skills'

const iconMap: Record<string, any> = {
  code: Code2,
  server: Server,
  database: Database,
  cloud: Cloud,
  smartphone: Smartphone,
  sparkles: Sparkles,
}

export default function Skills() {
  return (
    <section id="skills" className="section bg-bg-soft">
      <div className="container-x">
        <SectionHeader eyebrow="05 / stack" title="Tech stack." subtitle="Languages, frameworks & cloud tooling." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {skillGroups.map((g, i) => {
            const Icon = iconMap[g.icon]
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.52, delay: (i % 3) * 0.1, ease: [0.22, 0.61, 0.36, 1] }}
                className="card h-full p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-bg border border-border">
                    <Icon size={18} />
                  </span>
                  <h3 className="font-display font-semibold text-lg">{g.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span key={it.name} className="tag" title={it.desc}>{it.name}</span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
