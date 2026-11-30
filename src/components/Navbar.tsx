import { useEffect, useState } from 'react'
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#approach', label: 'Approach' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document === 'undefined') return 'dark'
    return (document.documentElement.getAttribute('data-theme') as 'light' | 'dark') || 'dark'
  })

  useEffect(() => {
    const ids = links.map((l) => l.href.replace('#', ''))
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    try { localStorage.setItem('theme', next) } catch {}
  }

  return (
    <header className="sticky top-0 z-50 bg-transparent">
      <div className="container-x relative flex h-[88px] items-center justify-between md:h-[100px]">
        <a href="#home" className="font-display text-lg font-bold tracking-tight" aria-label="Telesphore Uwabera, home">
          UT<span className="font-serif italic">.</span>
        </a>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 border border-border bg-bg/50 px-1.5 py-1.5 backdrop-blur-md md:flex">
          {links.map((l) => {
            const isActive = active === l.href.replace('#', '')
            return (
              <a
                key={l.href}
                href={l.href}
                className={`px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                  isActive ? 'text-fg' : 'text-fg-soft hover:text-fg'
                }`}
              >
                {l.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex h-10 w-10 items-center justify-center border border-border text-fg-soft transition-colors hover:border-fg hover:text-fg"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <a href="#contact" className="btn btn-primary hidden md:inline-flex">
            Start a project <ArrowUpRight size={13} />
          </a>
          <button
            className="inline-flex h-10 w-10 items-center justify-center border border-border md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-y border-border bg-bg md:hidden">
          <div className="container-x flex flex-col py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3 font-mono text-xs uppercase tracking-[0.16em] text-fg-soft hover:text-fg"
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-4 w-fit">
              Start a project <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
