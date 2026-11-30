import { lazy, Suspense, useEffect, useRef, useState, type MouseEvent } from 'react'
import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import LogoMarquee from './TechMarquee'
import RollText from './RollText'
import { useSiteNav } from './PageTransition'
import { EASE_OUT, useMinLg, usePrefersReducedMotion } from '../lib/motion'

const Mark3D = lazy(() => import('./Mark3D'))

const chapters = [
  {
    title: 'It starts with',
    em: 'curiosity.',
    body: 'I start with the brief: who is it for, what needs to change and what do we need to make?',
    place: 'center' as const,
    range: [0.13, 0.17, 0.25, 0.3],
  },
  {
    title: 'A point',
    em: 'of view.',
    body: 'I explore type, colour and composition, then develop the chosen direction into an identity.',
    place: 'right' as const,
    range: [0.31, 0.35, 0.43, 0.48],
  },
  {
    title: 'Made for',
    em: 'people.',
    body: 'I map out the journey, design the screens and connect them in a working prototype.',
    place: 'left' as const,
    range: [0.49, 0.53, 0.61, 0.66],
  },
  {
    title: 'Ideas into',
    em: 'experiences.',
    body: 'I build the product with modern tooling, then ship it with monitoring, backups and a clean release process.',
    place: 'center' as const,
    range: [0.67, 0.72, 0.86, 0.95],
  },
]

function useDamped(source: MotionValue<number>, enabled: boolean) {
  const damped = useMotionValue(0)
  useEffect(() => {
    if (!enabled) {
      damped.set(0)
      return
    }
    let raf = 0
    const tick = () => {
      const target = source.get()
      const current = damped.get()
      const next = current + (target - current) * 0.085
      damped.set(Math.abs(target - next) < 0.0004 ? target : next)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [damped, enabled, source])
  return damped
}

export default function Hero() {
  const reduce = usePrefersReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })
  const damped = useDamped(scrollYProgress, !reduce)

  if (reduce) return <StaticHero />

  return (
    <section id="home" ref={ref} className="relative h-[380svh] lg:h-[460svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <HeroStage progress={damped} />
      </div>
    </section>
  )
}

function HeroStage({ progress }: { progress: MotionValue<number> }) {
  const lg = useMinLg()
  const { go } = useSiteNav()
  const [introOn, setIntroOn] = useState(true)

  useEffect(() => {
    let on = true
    return progress.on('change', (v) => {
      const next = v < 0.12
      if (next !== on) {
        on = next
        setIntroOn(next)
      }
    })
  }, [progress])

  const keys = [0, 0.1, 0.16, 0.3, 0.36, 0.48, 0.54, 0.66, 0.72, 0.9, 1]
  const logoX = useTransform(progress, keys, lg ? [50, 50, 50, 50, 22, 22, 78, 78, 50, 50, 50] : [50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50])
  const logoY = useTransform(progress, keys, lg ? [70, 64, 60, 56, 46, 46, 46, 46, 34, 28, 16] : [74, 68, 64, 62, 60, 60, 60, 60, 58, 50, 40])
  const logoOp = useTransform(progress, keys, [0, 0.15, 1, 1, 1, 1, 1, 1, 1, 0.35, 0])
  const logoScale = useTransform(progress, keys, [0.88, 0.94, 1, 1, 1, 1, 1, 1, 0.94, 0.82, 0.7])
  const logoLeft = useTransform(logoX, (v) => `${v}%`)
  const logoTop = useTransform(logoY, (v) => `${v}%`)

  const copyOp = useTransform(progress, [0, 0.03, 0.1, 0.16], [1, 1, 0.15, 0])
  const copyY = useTransform(progress, [0, 0.03, 0.16], [0, 0, -100])
  const copyScale = useTransform(progress, [0, 0.03, 0.16], [1, 1, 0.9])
  const copyBlur = useTransform(progress, [0, 0.04, 0.16], [0, 0, 6])
  const copyFilter = useTransform(copyBlur, (v) => `blur(${v}px)`)
  const glowOp = useTransform(progress, [0, 0.08, 0.28], [1, 1, 0])
  const storyOp = useTransform(progress, [0, 0.06, 0.2, 0.75, 0.96], [0, 0, 1, 0.65, 0])
  const marqueeOp = useTransform(progress, [0, 0.04, 0.12], [1, 1, 0])

  return (
    <>
      <motion.div className="hero-glow pointer-events-none absolute inset-0" style={{ opacity: glowOp }} />
      <motion.div className="story-light pointer-events-none absolute inset-0" style={{ opacity: storyOp }} />

      <motion.div
        className="absolute inset-0 z-20 flex items-center justify-center px-6 pb-24"
        style={{
          opacity: copyOp,
          y: copyY,
          scale: copyScale,
          filter: copyFilter,
          pointerEvents: introOn ? 'auto' : 'none',
        }}
      >
        <IntroBlock
          onContact={(e) => {
            e.preventDefault()
            go('#contact')
          }}
        />
      </motion.div>

      <motion.div
        className="absolute z-10 h-[min(72vw,340px)] w-[min(72vw,340px)] lg:h-[min(40vw,460px)] lg:w-[min(40vw,460px)]"
        style={{ left: logoLeft, top: logoTop, x: '-50%', y: '-50%', opacity: logoOp, scale: logoScale }}
      >
        <Suspense fallback={<div className="mark3d-fallback" />}>
          <Mark3D progress={progress} enabled />
        </Suspense>
      </motion.div>

      {chapters.map((chapter) => (
        <Chapter key={chapter.title} progress={progress} chapter={chapter} lg={lg} />
      ))}

      <motion.div
        className="absolute inset-x-0 bottom-0 z-20 h-[92px]"
        style={{ opacity: marqueeOp, pointerEvents: introOn ? 'auto' : 'none' }}
      >
        <LogoMarquee />
      </motion.div>
    </>
  )
}

function IntroBlock({ onContact }: { onContact: (e: MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <div className="w-full max-w-[660px] text-center">
      <h1 className="display text-[clamp(2.15rem,5vw,4.15rem)]">
        <span className="block overflow-hidden pb-1">
          <motion.span
            className="block"
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.05, ease: EASE_OUT }}
          >
            I’m Telesphore,
          </motion.span>
        </span>
        <span className="block overflow-hidden pb-2">
          <motion.span
            className="block"
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.05, delay: 0.14, ease: EASE_OUT }}
          >
            aka <em>UT.</em>
          </motion.span>
        </span>
      </h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.32, ease: EASE_OUT }}
        className="mx-auto mt-10 max-w-[560px] text-[17px] leading-relaxed text-fg md:text-lg"
      >
        Full-Stack Developer &amp; DevOps Engineer. Based in Kigali, working worldwide.
        I build websites, apps and cloud platforms.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.42, ease: EASE_OUT }}
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
      >
        <a href="#contact" onClick={onContact} className="btn btn-soft">
          <RollText text="Start a project" /> <ArrowUpRight size={16} />
        </a>
        <a href="/UWABERA Telesphore CV.pdf" download className="btn btn-soft">
          <RollText text="Download CV" />
        </a>
      </motion.div>
    </div>
  )
}

function Chapter({
  progress,
  chapter,
  lg,
}: {
  progress: MotionValue<number>
  chapter: (typeof chapters)[number]
  lg: boolean
}) {
  const opacity = useTransform(progress, chapter.range, [0, 1, 1, 0])
  const y = useTransform(progress, chapter.range, [64, 0, 0, -80])
  const blur = useTransform(progress, chapter.range, [6, 0, 0, 6])
  const scale = useTransform(progress, chapter.range, [0.94, 1, 1, 0.96])
  const filter = useTransform(blur, (v) => `blur(${v}px)`)
  const center = !lg || chapter.place === 'center'
  const left = center ? '50%' : chapter.place === 'right' ? '56%' : '8%'
  const top = !lg ? '12%' : chapter.place === 'center' && chapter.range[0] > 0.5 ? '56%' : chapter.place === 'center' ? '12%' : '36%'

  return (
    <motion.div
      className="pointer-events-none absolute z-20"
      style={{
        opacity,
        y,
        scale,
        filter,
        left,
        top,
        x: center ? '-50%' : 0,
        width: lg ? 'min(440px, 34vw)' : 'min(560px, 88vw)',
        textAlign: center ? 'center' : 'left',
      }}
    >
      <h2 className="display text-[clamp(2rem,4vw,3.55rem)]">
        {chapter.title}
        <br />
        <em>{chapter.em}</em>
      </h2>
      <p className="mt-5 text-[15px] leading-relaxed text-fg-soft md:text-base">{chapter.body}</p>
    </motion.div>
  )
}

function StaticHero() {
  const { go } = useSiteNav()
  return (
    <section id="home" className="relative">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="relative flex min-h-svh flex-col justify-center px-6 pb-8 pt-28">
        <IntroBlock
          onContact={(e) => {
            e.preventDefault()
            go('#contact')
          }}
        />
        <div className="mark3d-fallback !relative !left-auto !top-auto mx-auto mt-12 !h-40 !w-40 !translate-none" />
      </div>
      <LogoMarquee />
      <div className="container-x space-y-16 py-20">
        {chapters.map((chapter) => (
          <div key={chapter.title} className="max-w-xl">
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)]">
              {chapter.title} <em>{chapter.em}</em>
            </h2>
            <p className="mt-4 text-fg-soft">{chapter.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
