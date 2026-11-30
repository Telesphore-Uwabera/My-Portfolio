import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../lib/motion'

const COLS = 6
const ROWS = 4

export default function TileReveal({ replayKey = 0 }: { replayKey?: string | number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    if (reduce) return
    setOn(false)
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setOn(true)
        io.disconnect()
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [replayKey, reduce])

  if (reduce) return null

  return (
    <div ref={ref} className={`tile-mask ${on ? 'is-on' : ''}`} aria-hidden="true">
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const col = i % COLS
        const row = Math.floor(i / COLS)
        return <span key={i} style={{ transitionDelay: `${col * 0.045 + row * 0.075}s` }} />
      })}
    </div>
  )
}
