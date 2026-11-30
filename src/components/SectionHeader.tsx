export default function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="max-w-3xl">
      <div className="font-mono text-xs text-fg-muted mb-3 tracking-wider uppercase">{eyebrow}</div>
      <h2 className="display text-4xl md:text-6xl mb-4">{title}</h2>
      {subtitle && <p className="text-lg text-fg-soft">{subtitle}</p>}
    </div>
  )
}
