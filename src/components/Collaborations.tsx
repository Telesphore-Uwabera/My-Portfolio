import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { EASE_OUT } from '../lib/motion'

const slides = [
  {
    kicker: 'TeleTech Solutions Ltd',
    body: 'Most of the work on this site was delivered together with TeleTech Solutions Ltd, a software, web and cloud company based in Kanombe, Kigali. Their team combines technical expertise with a client-first approach — discovery, planning, execution and delivery.',
    meta: 'Kanombe, Kigali · Operating for 2+ years',
  },
  {
    kicker: 'What we ship together',
    body: 'Software development, web and mobile products, cloud and DevOps, product design and graphic design. Sixty-five clients, forty projects, five companies.',
    meta: 'info@teletechrwanda.com · (+250) 785 043 355',
  },
]

export default function Collaborations() {
  const [index, setIndex] = useState(0)
  const count = slides.length

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const root = document.getElementById('collaborations')
      if (!root || !root.contains(document.activeElement)) return
      if (e.key === 'ArrowRight') setIndex((v) => Math.min(count - 1, v + 1))
      if (e.key === 'ArrowLeft') setIndex((v) => Math.max(0, v - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [count])

  const go = (next: number) => {
    const root = document.getElementById('collab-track')
    if (!root) return
    setIndex(next)
    root.scrollTo({ left: next * root.clientWidth, behavior: 'smooth' })
  }

  return (
    <section id="collaborations" className="section relative scroll-mt-24 overflow-hidden border-t border-border">
      <div className="collab-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">04 / collaborations</p>
          <h2 className="display mt-4 text-[clamp(2.5rem,4.6vw,3.6rem)]">
            In good
            <br />
            <em>company.</em>
          </h2>
          <a
            href="https://www.teletechrwanda.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-blue mt-8"
          >
            teletechrwanda.com <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="lg:col-span-8">
          <div id="collab-track" className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.article
                key={index}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
              >
                <p className="text-[clamp(1.45rem,2.6vw,2.35rem)] font-medium leading-[1.25] tracking-[-0.03em]">
                  {slides[index].body}
                </p>
                <p className="mt-8 text-lg font-medium">{slides[index].kicker}</p>
                <p className="mt-1 text-sm text-fg-muted">{slides[index].meta}</p>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
            <p className="font-mono text-sm tracking-[0.16em] text-fg-muted">
              {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous collaboration"
                disabled={index === 0}
                onClick={() => go(index - 1)}
                className="inline-flex h-12 w-12 items-center justify-center border border-border-strong text-fg transition-colors hover:border-cyan hover:text-cyan disabled:pointer-events-none disabled:opacity-30"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Next collaboration"
                disabled={index === count - 1}
                onClick={() => go(index + 1)}
                className="inline-flex h-12 w-12 items-center justify-center border border-border-strong text-fg transition-colors hover:border-cyan hover:text-cyan disabled:pointer-events-none disabled:opacity-30"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
