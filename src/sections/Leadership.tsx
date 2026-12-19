import { portfolio } from '../data/portfolio'
import { SectionHeading } from '../components/SectionHeading'

export function Leadership() {
  return <section id="leadership" className="section-wrap achievements-section leadership-section">
    <SectionHeading eyebrow="05 / Beyond development" title="Leadership & responsibility." intro="Community work, collaboration and the moments where technology meets people." />
    <div className="leadership-list">{portfolio.leadership.map((item, index) => <article className="leadership-item" key={item.organization}>
      <div className="leadership-index"><span>0{index + 1}</span><i/></div>
      <div className="leadership-main"><div className="leadership-heading"><div><h3>{item.organization}</h3><p>{item.role}</p></div><span>{item.period}<br/>{item.location}</span></div>
        <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
      </div>
    </article>)}</div>
  </section>
}
