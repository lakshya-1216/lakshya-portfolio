import { ArrowUpRight, ScanLine, UsersRound } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { SectionHeading } from '../components/SectionHeading'
const icons = [ScanLine, UsersRound]
export function Achievements() { return <section className="section-wrap achievements-section"><SectionHeading eyebrow="Milestones" title="Small ideas, real reach."/><div className="achievement-grid">{portfolio.achievements.map((item, index) => { const Icon = icons[index]; return <article className="achievement-card" key={item.title}><div className="achievement-top"><span className="achievement-index">{item.number} / IMPACT</span><Icon size={19}/></div><div><span className="achievement-metric">{item.metric}</span><h3>{item.title}</h3><p>{item.detail}</p></div><ArrowUpRight className="achievement-arrow" size={17}/></article> })}</div></section> }
