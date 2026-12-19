import { FormEvent, useState } from 'react'
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { SectionHeading } from '../components/SectionHeading'

export function Contact() {
  const [status, setStatus] = useState('')
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const subject = encodeURIComponent(`Portfolio enquiry from ${String(data.get('name'))}`)
    const body = encodeURIComponent(`Name: ${String(data.get('name'))}\nEmail: ${String(data.get('email'))}\n\n${String(data.get('message'))}`)
    setStatus('Your email app will open with this message ready to send. It has not been sent yet.')
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`
  }
  return <section id="contact" className="section-wrap contact-section"><div className="contact-heading"><SectionHeading eyebrow="Get in touch" title="Let's make something useful." intro={portfolio.contactMessage}/><a className="contact-email" href={`mailto:${portfolio.email}`}>{portfolio.email}<ArrowUpRight size={17}/></a></div><div className="contact-grid"><div className="contact-details"><p className="eyebrow">CONTACT DETAILS</p><a href={`mailto:${portfolio.email}`}><Mail size={17}/>{portfolio.email}</a><a href={portfolio.social.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/>LinkedIn<ArrowUpRight size={14}/></a><a href={portfolio.social.github} target="_blank" rel="noreferrer"><Github size={17}/>GitHub<ArrowUpRight size={14}/></a><span><MapPin size={17}/>{portfolio.location}</span><a className="button button-secondary contact-resume" href={portfolio.resumePath} download>Download resume <ArrowUpRight size={15}/></a></div><form className="contact-form" onSubmit={handleSubmit}><div className="form-row"><label>Your name<input name="name" autoComplete="name" placeholder="Jane Smith" required minLength={2}/></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="jane@example.com" required/></label></div><label>What would you like to talk about?<textarea name="message" placeholder="A little about your project or idea..." rows={5} required minLength={10}/></label><button type="submit" className="button button-primary">Prepare email <Send size={15}/></button><p className="form-note" aria-live="polite">{status || 'This form opens your email app. No message is sent from this website.'}</p></form></div></section>
}
