import { ArrowDownRight } from 'lucide-react'
import { journey } from '../../data/journey.js'
import { ChapterHeader } from '../ui/ChapterHeader.jsx'
import { SectionReveal } from '../ui/SectionReveal.jsx'

export function Journey() {
  return (
    <section id="journey" className="section journey" aria-labelledby="journey-title">
      <ChapterHeader number="06" eyebrow="The path so far" title={'Every step builds <em>something.</em>'} intro="There is no shortcut through the work. The useful parts accumulate—one project, one question, one clearer way to explain it at a time." />
      <div className="journey__timeline">
        {journey.map((item, index) => (
          <SectionReveal key={item.number} className="journey-item" delay={index * 70}>
            <div className="journey-item__marker"><span>{item.number}</span><i /></div>
            <div className="journey-item__content"><div className="journey-item__meta"><span>{item.type}</span><span>{index === journey.length - 1 ? 'Now' : 'Milestone'}</span></div><h3>{item.title}</h3><strong>{item.place}</strong><p>{item.detail}</p></div>
          </SectionReveal>
        ))}
      </div>
      <a className="text-link journey__link" href="#contact">Bring the next chapter <ArrowDownRight size={15} /></a>
    </section>
  )
}
