import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

export default function CountUp({ value, suffix = '' }: { value: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const numeric = parseInt(value.replace(/\D/g, ''), 10) || 0
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1200
    const t0 = performance.now()
    const step = (now: number) => {
      const p = Math.min((now - t0) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(eased * numeric))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
    return () => {}
  }, [inView, numeric])

  return (
    <span ref={ref}>
      {n}
      {value.replace(/\d/g, '')}
      {suffix}
    </span>
  )
}
