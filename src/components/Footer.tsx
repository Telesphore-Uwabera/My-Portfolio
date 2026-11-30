import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import RollText from './RollText'
import { useSiteNav } from './PageTransition'

const nav = [
  ['Work', '#work'],
  ['About', '#about'],
  ['Approach', '#approach'],
  ['Contact', '#contact'],
] as const

const socials = [
  ['GitHub', 'https://github.com/Telesphore-Uwabera'],
  ['LinkedIn', 'https://www.linkedin.com/in/telesphoreuwabera/'],
  ['Instagram', 'https://www.instagram.com/uwaberatelesphore/'],
  ['X', 'https://x.com/Tecyyyyyy'],
  ['Facebook', 'https://www.facebook.com/TelesphoreUWABERA/'],
] as const

export default function Footer() {
  const { go } = useSiteNav()
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString('en-GB', {
          timeZone: 'Africa/Kigali',
          hour: '2-digit',
          minute: '2-digit',
        }),
      )
    tick()
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [])

  return (
    <footer className="relative overflow-hidden">
      <div className="footer-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-edge relative pb-8 pt-10">
        <p className="wordmark">UWABERA</p>

        <div className="mt-10 grid gap-8 border-t border-border-strong pt-6 text-sm text-fg-muted md:grid-cols-3 md:items-center">
          <p>© {new Date().getFullYear()} Telesphore Uwabera</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 md:justify-center">
            {socials.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-cyan">
                  <RollText text={label} /> <ArrowUpRight size={12} />
                </a>
              </li>
            ))}
          </ul>
          <p className="md:text-right">
            Kigali{time ? ` · ${time}` : ''} CAT
            <span className="mx-3 text-border-strong">/</span>
            <span className="inline-flex gap-3">
              {nav.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(href)
                  }}
                  className="transition-colors hover:text-cyan"
                >
                  {label}
                </a>
              ))}
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
