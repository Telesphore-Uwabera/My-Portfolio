import SectionHeader from './SectionHeader'

export default function Awards() {
  return (
    <section id="awards" className="section bg-bg-soft">
      <div className="container-x">
        <SectionHeader eyebrow="05 / awards" title="Awards." />
        <div className="mt-12 flex items-center gap-6">
          <div className="card p-6 inline-flex items-center gap-4">
            <span className="font-display font-bold text-2xl">Awwwards</span>
            <span className="font-mono text-xs text-fg-muted uppercase tracking-wider">Honorable Mention</span>
          </div>
        </div>
      </div>
    </section>
  )
}
