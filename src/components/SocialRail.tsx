import { Github, Linkedin, Instagram, Facebook } from 'lucide-react'
import XLogo from './XLogo'

const socials = [
  { href: 'https://github.com/Telesphore-Uwabera', icon: Github, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/telesphoreuwabera/', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://x.com/Tecyyyyyy', icon: XLogo, label: 'X' },
  { href: 'https://www.instagram.com/uwaberatelesphore/', icon: Instagram, label: 'Instagram' },
  { href: 'https://www.facebook.com/TelesphoreUWABERA/', icon: Facebook, label: 'Facebook' },
]

export default function SocialRail() {
  return (
    <aside className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 lg:flex">
      {socials.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="inline-flex h-10 w-10 items-center justify-center border border-border bg-bg/40 text-fg-soft backdrop-blur-sm transition-colors duration-300 hover:border-fg hover:text-fg"
        >
          <s.icon size={15} />
        </a>
      ))}
      <span className="mt-3 h-16 w-px bg-border" aria-hidden="true" />
      <span className="vertical-rl font-mono text-[9px] uppercase tracking-[0.28em] text-fg-muted">
        Kigali · RW
      </span>
    </aside>
  )
}
