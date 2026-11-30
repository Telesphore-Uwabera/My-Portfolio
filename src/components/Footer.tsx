import { Github, Linkedin, Instagram, Facebook, Mail } from 'lucide-react'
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
      <div className="container-x">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 font-display font-bold text-lg">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-fg text-bg text-xs font-mono">UT</span>
              Telesphore Uwabera
            </div>
            <p className="text-sm text-fg-soft mt-2 max-w-md">
              Full-Stack Engineer &amp; DevOps specialist based in Kigali, Rwanda.
            </p>
            <a href="mailto:telesphore91073@gmail.com" className="text-sm text-fg-soft hover:text-fg inline-flex items-center gap-2 mt-2">
              <Mail size={14} /> telesphore91073@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-border hover:bg-bg-soft transition-colors"
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-fg-muted font-mono">
          <span>© 2026 Telesphore Uwabera. All Rights Reserved.</span>
          <span>Built with ♥ in Kigali.</span>
        </div>
      </div>
    </footer>
  )
}
