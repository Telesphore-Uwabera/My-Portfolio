import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import LogoMarquee from './TechMarquee'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[calc(100svh-100px)] flex-col overflow-hidden">
      <div className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-4xl text-center">
          <h1 className="display text-[clamp(2.35rem,7vw,5.6rem)]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '115%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              >
                I’m Telesphore,
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={{ y: '115%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                aka <em>UT.</em>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
            className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-fg-soft md:text-lg"
          >
            Full-Stack Developer &amp; DevOps Engineer. Based in Kigali, working worldwide.
            I build websites, apps and cloud platforms.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65, ease: [0.22, 0.61, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <a href="#contact" className="btn btn-primary">
              Start a project <ArrowUpRight size={13} />
            </a>
            <a href="/UWABERA Telesphore CV.pdf" download className="btn btn-ghost">
              Download CV
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        <LogoMarquee />
      </motion.div>
    </section>
  )
}
