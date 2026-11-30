import { Github, Linkedin, Instagram, Facebook } from 'lucide-react'
import XLogo from './XLogo'

export default function Footer() {
  const socials = [
    { href: 'https://github.com/Telesphore-Uwabera', icon: Github, label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/telesphoreuwabera/', icon: Linkedin, label: 'LinkedIn' },
    { href: 'https://x.com/Tecyyyyyy', icon: XLogo, label: 'X' },
    { href: 'https://www.instagram.com/uwaberatelesphore/', icon: Instagram, label: 'Instagram' },
    { href: 'https://www.facebook.com/TelesphoreUWABERA/', icon: Facebook, label: 'Facebook' },
  ]
  return (
    <footer className="border-t border-border py-12">
      <div className="container-x flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-lg">UT</span>
          <span className="font-mono text-xs text-fg-muted">$ whoami → Kigali, RW</span>
        </div>
        <div className="flex items-center gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="text-fg-soft hover:text-fg transition-colors"
            >
              <s.icon size={18} />
            </a>
          ))}
        </div>
      </div>
      <div className="container-x mt-6 flex flex-wrap gap-2">
        {['React','Next.js','Node.js','Python','Docker','AWS'].map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
      <div className="container-x mt-6 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-fg-muted font-mono">
        <span>© 2026 UT</span>
        <a href="mailto:telesphore91073@gmail.com" className="hover:text-fg transition-colors">telesphore91073@gmail.com</a>
      </div>
    </footer>
  )
}
