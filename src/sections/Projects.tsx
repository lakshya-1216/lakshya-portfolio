import { ArrowUpRight } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { SectionHeading } from '../components/SectionHeading'
import { ProjectCard } from '../components/ProjectCard'
export function Projects() { return <section id="projects" className="section-wrap projects-section"><div className="section-topline"><SectionHeading eyebrow="Selected work" title="Projects with a purpose." intro="A few things I've built, explored, and helped bring to life."/><a className="text-link all-projects" href={portfolio.social.github} target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={15}/></a></div><div className="projects-grid">{portfolio.projects.map((project) => <ProjectCard project={project} key={project.name}/>)}</div></section> }
