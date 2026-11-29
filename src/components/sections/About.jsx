import { ArrowUpRight, BookOpen, Code2, MapPin } from 'lucide-react'
import { profile } from '../../data/profile.js'
import { ChapterHeader } from '../ui/ChapterHeader.jsx'
import { SectionReveal } from '../ui/SectionReveal.jsx'

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <ChapterHeader number="03" eyebrow="A little context" title={'Beyond <em>the code.</em>'} intro={profile.about} />
      <div className="about__grid">
        <SectionReveal className="about__lead">
          <span className="large-index">03<span>/07</span></span>
          <p>I like the part where a complex idea becomes something another person can understand, use and return to.</p>
          <a className="text-link" href="#work">See what that looks like <ArrowUpRight size={15} /></a>
        </SectionReveal>
        <div className="about__facts">
          <SectionReveal className="fact-block" delay={80}>
            <BookOpen size={18} strokeWidth={1.2} />
            <div><span>Education</span><strong>{profile.education}</strong><small>{profile.college}</small></div>
          </SectionReveal>
          <SectionReveal className="fact-block" delay={140}>
            <Code2 size={18} strokeWidth={1.2} />
            <div><span>Focus</span><strong>{profile.focus}</strong><small>CGPA {profile.cgpa}</small></div>
          </SectionReveal>
          <SectionReveal className="fact-block" delay={200}>
            <MapPin size={18} strokeWidth={1.2} />
            <div><span>Curiosity lives in</span><strong>{profile.interests.join(' · ')}</strong><small>Learning by making, then making it clearer.</small></div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
