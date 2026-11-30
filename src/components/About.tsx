import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import RollText from './RollText'
import SectionHeader from './SectionHeader'
import TileReveal from './TileReveal'
import { EASE_OUT } from '../lib/motion'

const facts = [
  ['Based in', 'Kigali, Rwanda'],
  ['Experience', '3+ years'],
  ['Focus', 'Full-stack · DevOps'],
  ['Currently', 'Open to projects'],
]

export default function About() {
  return (
    <section id="about" className="section scroll-mt-24 border-t border-border">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="eyebrow">02 / behind</p>
            <SectionHeader
              eyebrow=""
              title={<>It started with<br /><em>a line of code.</em></>}
            />
          </div>

          <motion.figure
            className="lg:col-span-4 lg:col-start-1 lg:row-span-2 lg:row-start-1"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
          >
            <div className="relative overflow-hidden">
              <img
                src="/images/portrait/telesphore-800.webp"
                srcSet="/images/portrait/telesphore-480.webp 480w, /images/portrait/telesphore-800.webp 800w, /images/portrait/telesphore-1200.webp 1200w"
                sizes="(min-width: 1024px) 32vw, 92vw"
                width={1200}
                height={1500}
                alt="Telesphore Uwabera"
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
              <TileReveal replayKey="about-portrait" />
            </div>
          </motion.figure>

          <div className="lg:col-span-7 lg:col-start-6">
            <motion.p
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.9, ease: EASE_OUT }}
              className="mt-8 max-w-[780px] text-lg leading-[1.45] text-fg-muted md:text-[21px]"
            >
              At sixteen, I wanted to build something of my own. I opened a code editor and
              never really closed it. Today, I work on interfaces, APIs and cloud platforms
              under the same curiosity that started it all.
            </motion.p>
            <motion.a
              href="https://www.linkedin.com/in/telesphoreuwabera/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE_OUT }}
              className="btn btn-blue mt-8"
            >
              <RollText text="More about me" /> <ArrowUpRight size={16} />
            </motion.a>

            <dl className="mt-12 grid gap-x-10 sm:grid-cols-2">
              {facts.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 border-b border-border py-3.5">
                  <dt className="eyebrow">{label}</dt>
                  <dd className="text-sm text-fg-soft">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
