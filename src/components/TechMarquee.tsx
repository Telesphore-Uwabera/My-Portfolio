const items = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'NestJS', 'Python', 'FastAPI', 'Django',
  'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes', 'AWS', 'GitHub Actions',
  'Tailwind CSS', 'Framer Motion', 'Flutter', 'React Native', 'GraphQL', 'Prisma', 'Linux', 'Nginx',
]

export default function TechMarquee() {
  const doubled = [...items, ...items]
  return (
    <section className="border-y border-border py-6 overflow-hidden bg-bg-soft">
      <div className="flex marquee-track whitespace-nowrap">
        {doubled.map((t, i) => (
          <span
            key={i}
            className="mx-8 font-mono text-sm text-fg-muted uppercase tracking-widest inline-flex items-center gap-3"
          >
            <span className="h-1 w-1 rounded-full bg-fg-muted" />
            {t}
          </span>
        ))}
      </div>
    </section>
  )
}
