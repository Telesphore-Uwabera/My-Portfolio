import { projects } from '../data/projects'

export default function TechMarquee() {
  const doubled = [...projects, ...projects]
  return (
    <section className="border-y border-border py-8 overflow-hidden bg-bg">
      <div className="flex marquee-track whitespace-nowrap items-center">
        {doubled.map((p, i) => (
          <img
            key={i}
            src={p.image}
            alt={p.name}
            className="mx-10 h-10 w-auto object-contain grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all"
            loading="lazy"
          />
        ))}
      </div>
    </section>
  )
}
