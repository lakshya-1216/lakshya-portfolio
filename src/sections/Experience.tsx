import { portfolio } from '../data/portfolio'
import { SectionHeading } from '../components/SectionHeading'

export function Experience() {
  return <section id="experience" className="section-wrap experience-section">
    <SectionHeading eyebrow="03 / Professional experience" title="Software, in the world." intro="A first-hand view of how software moves from an idea to a production environment." />
    {portfolio.experience.map((item, index) => <article className="experience-feature" key={item.company}>
      <div className="experience-meta"><span className="timeline-index">0{index + 1} / PREVIOUS EXPERIENCE</span><span>{item.period} — Ended {item.endDate} · {item.location}</span></div>
      <div className="experience-title"><div><h3>{item.company}</h3><p>{item.role}</p></div><span className="experience-marker">COMPLETED INTERNSHIP</span></div>
      <div className="experience-body"><ol>{item.responsibilities.map((responsibility, i) => <li key={responsibility}><span>0{i + 1}</span><p>{responsibility}</p></li>)}</ol>
        <aside className="experience-highlight"><span>IN PRODUCTION</span><p>{item.highlight}</p></aside>
      </div>
    </article>)}
  </section>
}
