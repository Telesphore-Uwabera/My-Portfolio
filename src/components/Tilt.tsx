import { useRef, useState, type ReactNode } from 'react'

export default function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState<React.CSSProperties>({})

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    setStyle({
      transform: `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(0)`,
      transition: 'transform 0.1s ease',
    })
  }
  const onLeave = () => {
    setStyle({ transform: 'perspective(900px) rotateY(0deg) rotateX(0deg)', transition: 'transform 0.4s ease' })
  }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} style={style} className={className}>
      {children}
    </div>
  )
}
