import { useEffect, useState } from 'react'
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react'
import { Github, Linkedin } from 'lucide-react'
import XLogo from './XLogo'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#approach', label: 'Approach' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document === 'undefined') return 'light'
    return (document.documentElement.getAttribute('data-theme') as 'light' | 'dark') || 'light'
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-md bg-bg/80 border-b border-border' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex items-center justify-between h-16 md:h-20">
        <a href="#home" className="font-display font-bold text-lg tracking-tight">
          UT
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={`relative text-sm transition-colors group ${active === l.href.replace('#', '') ? 'text-fg font-medium' : 'text-fg-soft hover:text-fg'}`}>
              {l.label}
              <span className={`absolute -bottom-1 left-0 h-px bg-fg transition-all duration-300 ${active === l.href.replace('#', '') ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 text-fg-soft">
            <a href="https://github.com/Telesphore-Uwabera" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-fg transition-colors"><Github size={16} /></a>
            <a href="https://www.linkedin.com/in/telesphoreuwabera/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-fg transition-colors"><Linkedin size={16} /></a>
            <a href="https://x.com/Tecyyyyyy" target="_blank" rel="noopener noreferrer" aria-label="X" className="hover:text-fg transition-colors"><XLogo size={16} /></a>
          </div>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-border hover:bg-bg-soft transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a href="#contact" className="hidden md:inline-flex btn btn-primary text-sm !py-2 !px-4">
            Start a project <ArrowUpRight size={14} />
          </a>
          <button
            className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-full border border-border"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-bg">
          <div className="container-x py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base text-fg-soft hover:text-fg py-1"
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary w-fit mt-2">
              Start a project
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
