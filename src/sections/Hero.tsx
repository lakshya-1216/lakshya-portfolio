import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { portfolio } from '../data/portfolio'

export function Hero() {
  const [firstName, ...lastName] = portfolio.headline.split(' ')
  return <section id="home" className="hero section-wrap">
    <div className="hero-index"><span className="index-line"/>PERSONAL DIGITAL IDENTITY <span className="hero-index-divider">/</span> 2026</div>
    <div className="hero-layout">
      <div className="hero-copy">
        <p className="hero-intro">COMPUTER SCIENCE <span>/</span> SOFTWARE DEVELOPMENT <span>/</span> BENGALURU, INDIA</p>
        <h1><span>{firstName.toUpperCase()}</span><em>{lastName.join(' ').toUpperCase()}.</em></h1>
        <p className="hero-description">{portfolio.intro}</p>
        <a className="hero-project-link" href="#projects">Explore selected work <ArrowDownRight size={15}/></a>
      </div>
      <figure className="hero-portrait">
        <img src={portfolio.profileImage} alt="Lakshya Khandelwal in front of a carved stone monument" />
        <figcaption>01 — LAKSHYA KHANDELWAL</figcaption>
      </figure>
      <aside className="hero-aside"><span className="aside-label">LINKS & LOCATION</span>
        <span className="hero-location">{portfolio.location}</span>
        <a href={portfolio.social.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14}/></a>
        <a href={portfolio.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14}/></a>
        {portfolio.social.codolio ? <a href={portfolio.social.codolio} target="_blank" rel="noopener noreferrer">Codolio <ArrowUpRight size={14}/></a> : <span className="unconfigured-link">Codolio</span>}
        <a href={`mailto:${portfolio.email}`}>Email <ArrowUpRight size={14}/></a>
        <a href={portfolio.resumePath} download>Resume <ArrowUpRight size={14}/></a>
        <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15}/></div>
      </aside>
    </div>
  </section>
}
