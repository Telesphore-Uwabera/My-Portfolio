import { motion } from 'framer-motion'
import { Terminal, Users, Rocket, Layers, Award, GraduationCap, GitBranch, Globe, Server, Code, Shield } from 'lucide-react'
import SectionHeader from './SectionHeader'
import CountUp from './CountUp'

const stats = [
  { icon: Users, value: '40+', label: 'Clients', desc: 'Startups & enterprises shipped.' },
  { icon: Rocket, value: '65+', label: 'Projects', desc: 'Production apps & platforms.' },
  { icon: Layers, value: '18+', label: 'Core Stack', desc: 'React · Next.js · TS · Node · Python · Docker · AWS' },
]

const creds = [
  { icon: Award, title: 'Certifications', desc: 'Full-Stack · UI/UX · DevOps' },
  { icon: GraduationCap, title: 'BSc Software Engineering', desc: 'African Leadership University (2022–2026)' },
  { icon: GitBranch, title: 'Open Source', desc: 'Active GitHub contributor' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeader eyebrow="01 // about" title="Engineering Snapshot" subtitle="Fast, resilient web platforms & cloud infrastructure." />

        <div className="grid lg:grid-cols-2 gap-6 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card h-full p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-bg-soft border border-border">
                  <Terminal size={18} />
                </span>
                <span className="font-mono text-xs px-3 py-1.5 rounded-full border border-border bg-bg-soft text-emerald-500">
                  Full-Stack &amp; DevOps
                </span>
              </div>
              <div className="flex items-baseline gap-4 mb-3">
                <span className="display text-6xl"><CountUp value="3+" /></span>
                <span className="text-xl font-medium">Years Production Experience</span>
              </div>
              <p className="text-fg-soft mb-6">Frontend, backend, cloud systems, Docker &amp; scalable APIs.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { icon: Globe, label: 'Web Architecture' },
                { icon: Server, label: 'Cloud & APIs' },
                { icon: Code, label: 'Clean Code' },
                { icon: Shield, label: 'Security First' },
              ].map((p) => (
                <span key={p.label} className="tag">
                  <p.icon size={12} /> {p.label}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {stats.slice(0, 2).map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="card h-full p-6"
              >
                <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-bg-soft border border-border mb-4">
                  <s.icon size={18} />
                </span>
                <div className="display text-4xl mb-1"><CountUp value={s.value} /></div>
                <h4 className="font-medium mb-1">{s.label}</h4>
                <p className="text-sm text-fg-soft">{s.desc}</p>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card h-full p-6 col-span-2 flex items-center justify-between gap-4"
            >
              <div>
                <div className="display text-4xl mb-1">{stats[2].value}</div>
                <h4 className="font-medium mb-1">{stats[2].label}</h4>
                <p className="text-sm text-fg-soft">{stats[2].desc}</p>
              </div>
              <span className="h-12 w-12 inline-flex items-center justify-center rounded-xl bg-bg-soft border border-border shrink-0">
                <Layers size={20} />
              </span>
            </motion.div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {creds.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="card h-full p-6 text-center"
            >
              <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-bg-soft border border-border mx-auto mb-4">
                <c.icon size={18} />
              </span>
              <h4 className="font-medium mb-1">{c.title}</h4>
              <p className="text-sm text-fg-soft">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

