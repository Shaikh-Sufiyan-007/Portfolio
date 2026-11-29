import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/profile.js'
import { MagneticButton } from '../ui/MagneticButton.jsx'
import { SectionReveal } from '../ui/SectionReveal.jsx'

export function Hero({ reducedMotion }) {
  return (
    <section id="home" className="section hero" aria-labelledby="hero-title">
      <div className="hero__eyebrow"><span className="status-dot" />{profile.status}</div>
      <div className="hero__layout">
        <div className="hero__copy">
          <SectionReveal>
            <p className="kicker">01 / Independent developer</p>
            <h1 id="hero-title"><span>{profile.firstName}</span><em>{profile.lastName}.</em></h1>
          </SectionReveal>
          <SectionReveal delay={120} className="hero__subcopy">
            <p className="hero__role">{profile.role}</p>
            <p className="hero__statement">“{profile.statement}”</p>
          </SectionReveal>
          <SectionReveal delay={240} className="hero__actions">
            <MagneticButton href="#work" reducedMotion={reducedMotion}>Explore selected work <ArrowUpRight size={15} /></MagneticButton>
            <a className="text-link" href="#about">Read the short version <span>↘</span></a>
          </SectionReveal>
        </div>
        <SectionReveal delay={180} className="hero__portrait-wrap">
          <div className="portrait-placeholder" role="img" aria-label="Placeholder image for Shaikh Sufiyan Ali portrait">
            <div className="portrait-placeholder__halo" />
            <div className="portrait-placeholder__monogram">{profile.monogram}</div>
            <span className="portrait-placeholder__label">Portrait / editable placeholder</span>
            <span className="portrait-placeholder__coordinate">20° 01′ N<br />75° 34′ E</span>
          </div>
        </SectionReveal>
      </div>
      <div className="hero__footerline">
        <span>Based in Jalgaon, India</span>
        <span className="hero__scroll"><ArrowDown size={15} /> Scroll to enter</span>
        <span>Available for selected work</span>
      </div>
    </section>
  )
}
