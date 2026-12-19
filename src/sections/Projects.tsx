import { ArrowUpRight } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { SectionHeading } from '../components/SectionHeading'
import { ProjectCard } from '../components/ProjectCard'
export function Projects() { return <section id="projects" className="section-wrap projects-section"><div className="section-topline"><SectionHeading eyebrow="02 / Selected work" title="Selected case studies." intro="Two full-stack products, explored through their decisions, features and engineering."/><a className="text-link all-projects" href={portfolio.social.github} target="_blank" rel="noopener noreferrer">All repositories <ArrowUpRight size={15}/></a></div><div className="projects-grid">{portfolio.projects.map((project) => <ProjectCard project={project} key={project.name}/>)}</div></section> }
