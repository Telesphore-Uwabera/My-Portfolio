import { motion } from 'framer-motion'
import { ArrowUpRight, Download, Github, Linkedin } from 'lucide-react'
import CountUp from './CountUp'
import XLogo from './XLogo'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 overflow-hidden">
      <div className="container-x">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs text-fg-muted mb-8 tracking-wider uppercase"
        >
          Portfolio — 2026
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="display text-[12vw] sm:text-[9vw] lg:text-[7rem] mb-6"
        >
          I’m Telesphore,
          <br />
          aka <span className="italic">UT.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-2xl text-fg-soft max-w-2xl mb-8 leading-relaxed"
        >
          Full-Stack Developer &amp; DevOps Engineer. Based in Kigali, working worldwide.
          I build websites, apps and cloud platforms.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap items-center gap-3 mb-10"
        >
          <a href="#contact" className="btn btn-primary">
            Start a project <ArrowUpRight size={16} />
          </a>
          <a href="/UWABERA Telesphore CV.pdf" download className="btn btn-ghost">
            <Download size={16} /> Download CV
          </a>
          <div className="flex items-center gap-2 ml-2">
            {[
              { href: 'https://github.com/Telesphore-Uwabera', icon: Github, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/telesphoreuwabera/', icon: Linkedin, label: 'LinkedIn' },
              { href: 'https://x.com/Tecyyyyyy', icon: XLogo, label: 'X' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-border hover:bg-bg-soft transition-colors"
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap gap-6 text-sm text-fg-muted font-mono"
        >
          {[
            { v: '3+', l: 'Years' },
            { v: '56+', l: 'Projects' },
            { v: '48+', l: 'Clients' },
          ].map((s) => (
            <div key={s.l} className="flex items-baseline gap-2">
              <span className="text-fg font-display font-bold text-2xl"><CountUp value={s.v} /></span>
              <span className="uppercase tracking-wider text-xs">{s.l}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
