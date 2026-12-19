import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { portfolio } from '../data/portfolio'

const links = [['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Experience', 'experience'], ['Contact', 'contact']]
export function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="navbar"><a className="brand" href="#home" aria-label={`${portfolio.name}, home`}><span className="brand-mark">{portfolio.initials}</span><span className="brand-name">{portfolio.name}</span></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
    <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">{links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-resume" href={portfolio.resumePath} download>Resume <ArrowUpRight size={14}/></a></nav>
  </header>
}
