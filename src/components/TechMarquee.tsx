import { projects } from '../data/projects'

export default function LogoMarquee() {
  const row = [...projects, ...projects]
  return (
    <div className="flex h-full items-center">
      <div className="marquee-mask w-full overflow-hidden">
        <div className="marquee-track flex w-max items-center">
          {row.map((project, i) => (
            <span key={`${project.name}-${i}`} aria-hidden={i >= projects.length} className="mx-9 flex h-[72px] shrink-0 items-center">
              <img
                src={project.imageDark ?? project.image}
                alt={i >= projects.length ? '' : project.name}
                className="logo-img h-9 w-auto max-w-[128px] object-contain opacity-65 md:h-11"
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
