import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/projects'
import TileReveal from './TileReveal'
import { useFinePointer } from '../lib/motion'

const washes = ['wash-a', 'wash-b', 'wash-c', 'wash-d']

export default function ProjectCard({
  project,
  index,
  className,
}: {
  project: Project
  index: number
  className?: string
}) {
  const fine = useFinePointer()
  const media = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!fine) return
    const root = media.current
    const cvs = canvas.current
    if (!root || !cvs) return
    const ctx = cvs.getContext('2d')
    if (!ctx) return

    let cache: HTMLCanvasElement | null = null
    let raf = 0
    let running = false
    let active = false
    let px = 0
    let py = 0
    let lx = 0
    let ly = 0
    let vx = 0
    let vy = 0

    const rebuild = () => {
      const w = root.clientWidth
      const h = root.clientHeight
      if (!w || !h) return
      cvs.width = w
      cvs.height = h
      cache = document.createElement('canvas')
      cache.width = w
      cache.height = h
      const c = cache.getContext('2d')
      if (!c) return
      const styles = getComputedStyle(root)
      c.fillStyle = styles.backgroundImage && styles.backgroundImage !== 'none' ? '#0c2238' : '#0c2238'
      const gradient = c.createLinearGradient(0, 0, w, h)
      gradient.addColorStop(0, '#07131f')
      gradient.addColorStop(1, '#0e4f86')
      c.fillStyle = gradient
      c.fillRect(0, 0, w, h)
      const imgs = [...root.querySelectorAll('img')]
      const img = imgs.find((node) => getComputedStyle(node).display !== 'none')
      if (!img || !img.complete || !img.naturalWidth) return
      const filter = getComputedStyle(img).filter
      if (filter && filter !== 'none') c.filter = filter
      const iw = img.clientWidth
      const ih = img.clientHeight
      c.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih)
      c.filter = 'none'
    }

    const paint = () => {
      if (!cache) return
      const w = cvs.width
      const h = cvs.height
      ctx.clearRect(0, 0, w, h)
      const cell = 18
      const rect = cvs.getBoundingClientRect()
      const mx = px - rect.left
      const my = py - rect.top
      vx *= 0.86
      vy *= 0.86
      for (let y = 0; y < h; y += cell) {
        for (let x = 0; x < w; x += cell) {
          const dist = Math.hypot(x + cell / 2 - mx, y + cell / 2 - my)
          const influence = Math.max(0, 1 - dist / 228)
          const mag = 0.55 + ((((x / cell) * 3 + (y / cell) * 7) % 10) / 10) * 0.9
          const ox = vx * influence * mag * 0.45
          const oy = vy * influence * mag * 0.45
          const sw = Math.min(cell, w - x)
          const sh = Math.min(cell, h - y)
          ctx.drawImage(cache, x, y, sw, sh, x + ox, y + oy, sw, sh)
        }
      }
    }

    const frame = () => {
      paint()
      if (Math.hypot(vx, vy) < 0.25) {
        running = false
        return
      }
      raf = requestAnimationFrame(frame)
    }

    const kick = () => {
      if (!active) return
      if (!running) {
        running = true
        raf = requestAnimationFrame(frame)
      }
    }

    const onEnter = () => {
      active = true
      rebuild()
      cvs.style.opacity = '1'
      kick()
    }
    const onLeave = () => {
      active = false
      running = false
      cancelAnimationFrame(raf)
      cvs.style.opacity = '0'
    }
    const onMove = (e: PointerEvent) => {
      vx += e.clientX - lx
      vy += e.clientY - ly
      vx = Math.max(-36, Math.min(36, vx))
      vy = Math.max(-36, Math.min(36, vy))
      lx = e.clientX
      ly = e.clientY
      px = e.clientX
      py = e.clientY
      kick()
    }

    root.addEventListener('pointerenter', onEnter)
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      root.removeEventListener('pointerenter', onEnter)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('pointermove', onMove)
    }
  }, [fine, project.image, project.imageDark])

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      data-view="true"
      className={`group block ${className ?? ''}`}
    >
      <div
        ref={media}
        data-bend="true"
        className={`card-wash relative overflow-hidden ${washes[index % washes.length]} ${
          index % 5 === 0 ? 'aspect-[16/9]' : index % 5 === 1 ? 'aspect-square' : index % 5 === 2 ? 'aspect-[16/9]' : index % 5 === 3 ? 'aspect-[4/5]' : 'aspect-[16/10]'
        }`}
      >
        <img
          src={project.image}
          alt=""
          className={`logo-img logo-img-light ${project.imageDark ? 'has-dark' : ''} absolute left-1/2 top-1/2 h-16 w-auto max-w-[70%] -translate-x-1/2 -translate-y-1/2 object-contain md:h-24`}
        />
        {project.imageDark && (
          <img
            src={project.imageDark}
            alt=""
            className="logo-img logo-img-dark absolute left-1/2 top-1/2 h-16 w-auto max-w-[70%] -translate-x-1/2 -translate-y-1/2 object-contain md:h-24"
          />
        )}
        <canvas ref={canvas} className="pointer-events-none absolute inset-0 z-[3] h-full w-full opacity-0" />
        <div className="absolute right-0 top-0 z-[4] flex max-w-[80%] flex-wrap justify-end">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <TileReveal replayKey={project.name} />
      </div>
      <div className="flex items-baseline justify-between gap-6 pt-4">
        <h3 className="inline-flex items-center gap-2 text-[20px] font-medium tracking-tight text-fg transition-colors duration-300 group-hover:text-cyan md:text-[23px]">
          {project.name}
          <ArrowUpRight size={16} className="text-fg transition-colors duration-300 group-hover:text-cyan" />
        </h3>
        <span className="shrink-0 text-sm text-fg-muted">{project.year}</span>
      </div>
    </a>
  )
}
