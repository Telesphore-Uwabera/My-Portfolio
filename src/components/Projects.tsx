import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import RollText from './RollText'
import SectionHeader from './SectionHeader'

const layouts = [
  'lg:col-span-8 lg:col-start-3',
  'lg:col-span-5',
  'lg:col-span-5 lg:col-start-7 lg:mt-28',
  'lg:col-span-8 lg:col-start-3',
  'lg:col-span-4',
  'lg:col-span-6 lg:col-start-6 lg:mt-20',
  'lg:col-span-5',
  'lg:col-span-4 lg:col-start-8 lg:mt-16',
  'lg:col-span-7 lg:col-start-4',
  'lg:col-span-5',
  'lg:col-span-5 lg:col-start-7 lg:mt-24',
  'lg:col-span-8 lg:col-start-3',
]

export default function Projects() {
  const count = String(projects.length).padStart(2, '0')
  return (
    <section id="work" className="section scroll-mt-24 border-t border-border">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader eyebrow="" title={<>Selected<br /><em>work</em></>} />
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="eyebrow">Selected projects / 01 to {count}</p>
            <a
              href="https://github.com/Telesphore-Uwabera"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-blue w-full md:w-auto"
            >
              <RollText text="View all work" /> <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.name}
              project={project}
              index={i}
              className={layouts[i] ?? 'lg:col-span-6'}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
