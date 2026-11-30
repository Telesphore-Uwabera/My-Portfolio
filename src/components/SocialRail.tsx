import { Facebook, Github, Instagram, Linkedin } from 'lucide-react'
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
    <aside className="fixed left-[clamp(12px,1.4vw,22px)] top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3.5 lg:flex">
      {socials.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="inline-flex h-[52px] w-[52px] items-center justify-center border border-white/30 bg-white/[0.04] text-fg backdrop-blur-md transition-all duration-300 hover:translate-x-1 hover:border-cyan hover:text-cyan"
        >
          <s.icon size={16} />
        </a>
      ))}
    </aside>
  )
}
