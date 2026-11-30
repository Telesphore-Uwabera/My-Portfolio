import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useFinePointer } from '../lib/motion'
import RollText from './RollText'

export default function ViewCursor() {
  const fine = useFinePointer()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!fine) return
    const el = ref.current
    if (!el) return
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let cx = x
    let cy = y
    let show = false
    let raf = 0

    const onMove = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      const target = e.target instanceof Element ? e.target.closest('[data-view]') : null
      show = Boolean(target)
    }

    const tick = () => {
      cx += (x - cx) * 0.22
      cy += (y - cy) * 0.22
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-12px, -50%) scale(${show ? 1 : 0.88})`
      el.dataset.on = show ? '1' : '0'
      el.style.opacity = show ? '1' : '0'
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [fine])

  if (!fine) return null

  return (
    <div ref={ref} className="view-cursor" aria-hidden="true">
      <span className="view-cursor-arrow">
        <ArrowUpRight size={18} strokeWidth={1.75} />
      </span>
      <span className="view-cursor-label">
        <RollText text="View" />
      </span>
    </div>
  )
}
