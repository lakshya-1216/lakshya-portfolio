import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { portfolio } from '../data/portfolio'

const links = [['About', 'about'], ['Projects', 'projects'], ['Experience', 'experience'], ['Index', 'skills'], ['Leadership', 'leadership'], ['Contact', 'contact']]
export function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  useEffect(() => {
    const sections = links.map(([, id]) => document.getElementById(id)).filter((section): section is HTMLElement => section !== null)
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (current) setActiveSection(current.target.id)
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, .15, .4] })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return <header className="navbar"><a className="brand" href="#home" aria-label={`${portfolio.name}, home`}><span className="brand-mark">LK<sup>®</sup></span></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
    <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">{links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>)}<a className="nav-resume" href={portfolio.resumePath} download>Resume <ArrowUpRight size={14}/></a></nav>
  </header>
}
