import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Moon, Sun, X } from 'lucide-react'
import RollText from './RollText'
import { useSiteNav } from './PageTransition'
import { EASE_OUT } from '../lib/motion'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#approach', label: 'Approach' },
  { href: '#contact', label: 'Contact' },
]

const socials = [
  ['GitHub', 'https://github.com/Telesphore-Uwabera'],
  ['LinkedIn', 'https://www.linkedin.com/in/telesphoreuwabera/'],
  ['X', 'https://x.com/Tecyyyyyy'],
  ['Instagram', 'https://www.instagram.com/uwaberatelesphore/'],
  ['Facebook', 'https://www.facebook.com/TelesphoreUWABERA/'],
]

export default function Navbar() {
  const { go } = useSiteNav()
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
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) window.__lenis?.stop()
    else window.__lenis?.start()
    return () => {
      document.body.style.overflow = ''
      window.__lenis?.start()
    }
  }, [open])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* ignore private mode */
    }
  }

  const follow = (href: string) => {
    setOpen(false)
    // The open menu stops Lenis. scrollTo is ignored while it is stopped, and
    // start() resets any scroll already in progress, so resume before navigating.
    document.body.style.overflow = ''
    window.__lenis?.start()
    go(href)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="relative z-50 mx-[clamp(24px,3.333vw,80px)] mt-3 flex h-[60px] items-center justify-between border border-border-strong bg-bg/70 px-3 backdrop-blur-[10px] md:mx-0 md:mt-0 md:h-[100px] md:border-0 md:bg-transparent md:px-[clamp(24px,3.333vw,80px)] md:backdrop-blur-none">
        <a
          href="#home"
          aria-label="Telesphore Uwabera, home"
          onClick={(e) => {
            e.preventDefault()
            follow('#home')
          }}
          className="inline-flex items-center"
        >
          <img
            src="/images/UTLogo-transparent.webp"
            alt=""
            className="brand-mark h-9 w-9 object-contain md:h-12 md:w-11"
          />
        </a>

        <nav className="absolute left-1/2 hidden h-[50px] -translate-x-1/2 items-center gap-1 border border-border-strong bg-bg/50 px-2 backdrop-blur-[10px] md:flex">
          {links.map((l) => {
            const isActive = active === l.href.replace('#', '')
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  follow(l.href)
                }}
                className={`px-3.5 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                  isActive ? 'text-cyan' : 'text-fg hover:text-cyan'
                }`}
              >
                <RollText text={l.label} />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="hidden h-10 w-10 items-center justify-center text-fg-soft transition-colors hover:text-cyan md:inline-flex"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              follow('#contact')
            }}
            className="btn btn-blue hidden md:inline-flex"
          >
            <RollText text="Start a project" /> <ArrowUpRight size={16} />
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <MenuGlyph />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-40 md:hidden" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {Array.from({ length: 6 }, (_, i) => (
              <motion.div
                key={i}
                className="menu-band"
                style={{ top: `${i * 16.666}%` }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ scaleX: 0 }}
                transition={{ duration: 0.5, delay: i * 0.035, ease: EASE_OUT }}
              />
            ))}
            <div className="relative z-10 flex h-full flex-col px-[clamp(24px,3.333vw,80px)] pb-10 pt-24">
              <nav className="flex flex-col">
                {links.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault()
                      follow(l.href)
                    }}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.18 + i * 0.05, duration: 0.4, ease: EASE_OUT }}
                    className="border-b border-border py-4 text-[clamp(2rem,8vw,2.6rem)] font-medium uppercase tracking-tight text-fg transition-colors hover:text-cyan"
                  >
                    {l.label}
                  </motion.a>
                ))}
              </nav>
              <div className="mt-auto flex flex-wrap gap-3">
                {socials.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 min-w-12 items-center justify-center border border-border-strong px-3 text-sm text-fg transition-colors hover:border-cyan hover:text-cyan"
                  >
                    {label}
                  </a>
                ))}
                <button type="button" onClick={toggleTheme} className="inline-flex h-12 items-center border border-border-strong px-3 text-sm text-fg transition-colors hover:border-cyan hover:text-cyan">
                  {theme === 'dark' ? 'Light' : 'Dark'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function MenuGlyph() {
  return (
    <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
      {Array.from({ length: 4 }, (_, i) => (
        <span key={i} className="block h-[7px] w-[7px] bg-fg" />
      ))}
    </span>
  )
}
