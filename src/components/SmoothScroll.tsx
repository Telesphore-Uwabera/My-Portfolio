import { useEffect } from 'react'
import Lenis from 'lenis'
import { usePrefersReducedMotion } from '../lib/motion'

export default function SmoothScroll() {
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    const staticMode = new URLSearchParams(window.location.search).has('static')
    if (reduce || staticMode) return

    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true })
    window.__lenis = lenis

    let raf = 0
    let last = window.scrollY
    let vel = 0

    const loop = (time: number) => {
      lenis.raf(time)
      const y = window.scrollY
      vel = vel * 0.75 + (y - last) * 0.25
      last = y
      const nodes = document.querySelectorAll<HTMLElement>('[data-bend]')
      nodes.forEach((el) => {
        if (Math.abs(vel) < 0.35) {
          if (el.style.transform) el.style.transform = ''
          return
        }
        const r = el.getBoundingClientRect()
        if (r.bottom < -40 || r.top > window.innerHeight + 40) return
        const dist = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight
        const rot = Math.max(-7, Math.min(7, vel * dist * 0.12))
        el.style.transform = `perspective(1000px) rotateX(${rot}deg)`
      })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      if (window.__lenis === lenis) delete window.__lenis
    }
  }, [reduce])

  return null
}
