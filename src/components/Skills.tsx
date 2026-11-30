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
        <SectionHeader eyebrow="02 // stack" title="Tech Stack" subtitle="Languages, frameworks & cloud tooling." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {skillGroups.map((g, i) => {
            const Icon = iconMap[g.icon]
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                className="card p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-bg border border-border">
                    <Icon size={18} />
                  </span>
                  <h3 className="font-display font-semibold text-lg">{g.title}</h3>
                </div>
                <ul className="space-y-4">
                  {g.items.map((it) => (
                    <li key={it.name} className="border-t border-border pt-3 first:border-t-0 first:pt-0">
                      <div className="font-medium text-sm">{it.name}</div>
                      <div className="text-xs text-fg-soft mt-0.5">{it.desc}</div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
