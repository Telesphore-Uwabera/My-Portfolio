import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const nav = [
  ['Work', '#work'],
  ['About', '#about'],
  ['Approach', '#approach'],
  ['Contact', '#contact'],
]

const socials = [
  ['GitHub', 'https://github.com/Telesphore-Uwabera'],
  ['LinkedIn', 'https://www.linkedin.com/in/telesphoreuwabera/'],
  ['X', 'https://x.com/Tecyyyyyy'],
  ['Instagram', 'https://www.instagram.com/uwaberatelesphore/'],
  ['Facebook', 'https://www.facebook.com/TelesphoreUWABERA/'],
]

const stack = ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Docker', 'AWS', 'CI/CD']

export default function Footer() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString('en-GB', {
          timeZone: 'Africa/Kigali',
          hour: '2-digit',
          minute: '2-digit',
        })
      )
    tick()
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [])

  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div className="container-x py-16 md:py-20">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <a href="#home" aria-label="Back to top" className="display block text-[clamp(4.5rem,14vw,9rem)] leading-[0.8]">
              UT<span className="font-serif italic">.</span>
            </a>
            <p className="mt-8 max-w-xs text-sm leading-relaxed text-fg-soft">
              Full-stack developer and DevOps engineer building calm, fast software
              from Kigali, Rwanda.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-6 lg:pl-10">
            <div>
              <p className="eyebrow">Menu</p>
              <ul className="mt-5 space-y-3">
                {nav.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-sm text-fg-soft transition-colors hover:text-fg">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Elsewhere</p>
              <ul className="mt-5 space-y-3">
                {socials.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-sm text-fg-soft transition-colors hover:text-fg"
                    >
                      {label}
                      <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap gap-2 border-t border-border pt-8">
          {stack.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted md:flex-row md:items-center md:justify-between">
          <span>© 2026 Telesphore Uwabera</span>
          <span>Kigali{time ? ` · ${time}` : ''} CAT</span>
          <a href="#home" className="transition-colors hover:text-fg">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
