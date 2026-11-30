import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'
import CountUp from './CountUp'
import { ArrowDownRight, Download, Github, Linkedin } from 'lucide-react'
import XLogo from './XLogo'

const roles = ['Full-Stack Developer', 'DevOps Engineer', 'Cloud Architect', 'UI/UX Designer']

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const { scrollY } = useScroll()
  const photoY = useTransform(scrollY, [0, 500], [0, 60])
  useEffect(() => {
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % roles.length), 2200)
    return () => clearInterval(id)
  }, [])
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-60" />
      <div className="absolute -top-40 -left-40 h-[420px] w-[420px] rounded-full bg-fg/5 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[520px] w-[520px] rounded-full bg-fg/5 blur-3xl" />

      <div className="container-x relative z-10">
        {/* Meta row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-fg-muted mb-10"
        >
          <span>EST. 2022</span>
          <span className="hidden sm:inline">·</span>
          <span>KIGALI · 1°56′46″S 30°03′34″E</span>
          <span className="hidden sm:inline">·</span>
          <span>CAT · UTC+2</span>
          <span className="hidden sm:inline">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Available for Hire
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-mono text-sm text-fg-soft mb-6 flex items-center gap-2"
            >
              <span className="text-fg">$</span> whoami → Kigali, RW · SWE &amp; DevOps
            </motion.div>

            <motion.h1
              className="display text-[14vw] sm:text-[10vw] lg:text-[7.5rem] mb-4"
            >
              {['Telesphore', 'Uwabera'].map((word, wi) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.15 + wi * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {word}
                  {wi === 0 && <br />}
                </motion.span>
              ))}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <span className="font-mono text-sm px-3 py-1.5 rounded-full border border-border bg-bg-soft transition-all">
                {roles[roleIdx]}
              </span>
              <span className="text-fg-muted">/</span>
              <span className="font-mono text-sm text-fg-soft">Building scalable web apps, cloud APIs &amp; CI/CD.</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-lg md:text-xl text-fg-soft max-w-2xl mb-8 leading-relaxed"
            >
              I design and ship <span className="text-fg font-medium">production-grade</span> web platforms, mobile apps and
              cloud infrastructure — from first commit to zero-downtime deploy.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap items-center gap-3 mb-8"
            >
              <a href="/UWABERA Telesphore CV.pdf" download className="btn btn-primary">
                <Download size={16} /> Download CV
              </a>
              <a href="#contact" className="btn btn-ghost">
                Let's Talk <ArrowDownRight size={16} />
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
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-wrap gap-2"
            >
              {['React / Next.js', 'Node.js', 'Python', 'Docker / K8s', 'AWS'].map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{ y: photoY }}
              className="relative"
            >
              <div className="card overflow-hidden">
                <img
                  src="/images/Telesphore.webp"
                  alt="Telesphore Uwabera — Full-Stack Developer & DevOps Engineer"
                  className="w-full aspect-[4/5] object-cover grayscale"
                  loading="eager"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 card bg-bg px-4 py-3 flex gap-6">
                {[
                  { v: '3+', l: 'Years' },
                  { v: '56+', l: 'Projects' },
                  { v: '48+', l: 'Clients' },
                ].map((s) => (
                  <div key={s.l} className="text-center">
                    <div className="font-display font-bold text-xl"><CountUp value={s.v} /></div>
                    <div className="text-[10px] font-mono text-fg-muted uppercase tracking-wider">{s.l}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

      </div>

      {/* hidden roles for screen readers */}
      <span className="sr-only">{roles.join(', ')}</span>
    </section>
  )
}
