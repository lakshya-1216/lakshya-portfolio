import { ArrowUpRight } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { SectionHeading } from '../components/SectionHeading'

export function Contact() {
  return <section id="contact" className="section-wrap contact-section">
    <SectionHeading eyebrow="06 / Contact" title="Let’s build something worthwhile." intro={portfolio.contactMessage}/>
    <div className="contact-layout">
      <a className="contact-email" href={`mailto:${portfolio.email}`}>{portfolio.email}<ArrowUpRight size={17}/></a>
      <div className="contact-links">
        <a href={portfolio.social.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14}/></a>
        <a href={portfolio.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14}/></a>
        {portfolio.social.codolio ? <a href={portfolio.social.codolio} target="_blank" rel="noopener noreferrer">Codolio <ArrowUpRight size={14}/></a> : <span className="unconfigured-contact">Codolio</span>}
        <a href={`tel:${portfolio.phone.replace(/\s/g, '')}`}>Phone <ArrowUpRight size={14}/></a>
        <a href={portfolio.resumePath} download>Resume <ArrowUpRight size={14}/></a>
      </div>
    </div>
  </section>
}
