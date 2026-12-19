import { ArrowUpRight } from 'lucide-react'
import type { PortfolioProject } from '../data/portfolio'

export function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="project-row">
      <span className="project-number">{project.number}</span>
      <div className="project-main">
        <div className="project-title-row">
          <h3>{project.name}</h3>
          <span className="project-type">{project.type}</span>
        </div>
        <p>{project.description}</p>
        <div className="project-bottom">
          <div className="tag-list">{project.stack.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div>
          <div className="project-text-links">
            {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Live Website <ArrowUpRight size={14}/></a>}
            {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14}/></a>}
          </div>
        </div>
      </div>
    </article>
  )
}
