import { projects } from '../data/projects'

export default function TechMarquee() {
  const doubled = [...projects, ...projects]
  return (
    <section className="border-y border-border py-8 overflow-hidden bg-bg">
      <div className="flex whitespace-nowrap items-center w-max" style={{ animation: 'clients-scroll 45.5s linear infinite' }}>
        {doubled.map((p, i) => (
          <img
            key={i}
            src={p.image}
            alt={p.name}
            className="h-8 w-auto object-contain grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all"
            style={{ margin: '0 35px' }}
            loading="lazy"
          />
        ))}
      </div>
    </section>
  )
}
