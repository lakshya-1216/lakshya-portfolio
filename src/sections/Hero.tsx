import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { portfolio } from '../data/portfolio'

export function Hero() {
  return <section id="home" className="hero section-wrap">
    <div className="hero-index"><span className="index-line"/>INDEPENDENT DEVELOPER / BENGALURU, INDIA</div>
    <div className="hero-layout">
      <div className="hero-copy">
        <p className="hero-intro">SOFTWARE DEVELOPMENT · FULL-STACK DEVELOPMENT</p>
        <h1>Hi, I’m Lakshya <em>Khandelwal.</em></h1>
        <p className="hero-description">I’m a Computer Science student based in Bengaluru, interested in software development, backend engineering and building useful products.</p>
        <p className="hero-note">I like understanding how systems work, then putting that knowledge to use in practical projects.</p>
      </div>
      <figure className="hero-portrait">
        <img src={portfolio.profileImage} alt="Lakshya Khandelwal in front of a carved stone monument" />
        <figcaption>LAKSHYA KHANDELWAL · BENGALURU</figcaption>
      </figure>
      <aside className="hero-aside"><span className="aside-label">ELSEWHERE & CONTACT</span>
        <a href={portfolio.social.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14}/></a>
        <a href={portfolio.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14}/></a>
        <a href={`mailto:${portfolio.email}`}>Email <ArrowUpRight size={14}/></a>
        <a href={portfolio.resumePath} download>Resume <ArrowUpRight size={14}/></a>
        <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15}/></div>
      </aside>
    </div>
  </section>
}
