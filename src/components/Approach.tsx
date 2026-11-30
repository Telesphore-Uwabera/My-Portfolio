import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'

const items = [
  { n: '01', t: 'UX/UI design', d: 'I organise content and user journeys, then design the screens in Figma. Interactive prototypes show how navigation, content and actions fit together before development begins.' },
  { n: '02', t: 'Art direction', d: 'I explore type, colour and composition, then develop the chosen direction into a visual identity.' },
  { n: '03', t: 'Web development', d: 'I build the website with modern tooling, focused on performance and maintainability.' },
]

export default function Approach() {
  return (
    <section id="approach" className="section">
      <div className="container-x">
        <SectionHeader eyebrow="03 / approach" title="What I do. How I work." />
        <div className="grid lg:grid-cols-2 gap-10 items-start mt-12">
          <div className="space-y-10">
            {items.map((it, i) => (
              <motion.div
                key={it.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="border-t border-border pt-6"
              >
                <div className="flex items-baseline gap-4 mb-3">
                  <span className="font-mono text-xs text-fg-muted">{it.n}</span>
                  <h3 className="font-display font-semibold text-2xl italic">{it.t}</h3>
                </div>
                <p className="text-fg-soft leading-relaxed pl-8">{it.d}</p>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4 sticky top-24"
          >
            <div className="card overflow-hidden aspect-[3/4]">
              <img src="/images/Telesphore.webp" alt="" className="h-full w-full object-cover grayscale" />
            </div>
            <div className="card overflow-hidden aspect-[3/4] mt-8">
              <img src="/images/ArkDesign.webp" alt="" className="h-full w-full object-cover grayscale" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
