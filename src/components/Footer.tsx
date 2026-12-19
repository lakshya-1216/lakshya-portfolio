import { ArrowUpRight } from 'lucide-react'
import { portfolio } from '../data/portfolio'
export function Footer() { return <footer className="footer"><a className="brand" href="#home"><span className="brand-name">Built By Lakshya</span></a><span>© {new Date().getFullYear()} {portfolio.name}</span><a href="#home" className="back-top">Back to top <ArrowUpRight size={14}/></a></footer> }
