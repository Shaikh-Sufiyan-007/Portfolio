import { ArrowDownRight, Orbit, Sparkles, Waves } from 'lucide-react'
import { ChapterHeader } from '../ui/ChapterHeader.jsx'
import { SectionReveal } from '../ui/SectionReveal.jsx'

const notes = [
  { icon: Orbit, label: 'Procedural centerpiece', value: 'One persistent scene' },
  { icon: Waves, label: 'Scroll language', value: 'Camera follows the story' },
  { icon: Sparkles, label: 'Atmosphere', value: 'Metal / light / depth' },
]

export function DigitalWorld() {
  return (
    <section id="world" className="section world" aria-labelledby="world-title">
      <div className="world__wash" aria-hidden="true" />
      <ChapterHeader number="02" eyebrow="Enter my digital world" title={'Where code <em>becomes atmosphere.</em>'} intro="A small, procedural universe sits behind the story—quietly responding to scroll, pointer and the rhythm of the page." />
      <div className="world__content">
        <SectionReveal className="world__manifesto">
          <p className="display-note">Not a decoration.<br /><em>A sense of place.</em></p>
          <p>The environment is intentionally abstract: a metallic form, a field of signals, and enough light to make the interface feel like it has somewhere to exist.</p>
          <a className="text-link" href="#about">Continue the journey <ArrowDownRight size={15} /></a>
        </SectionReveal>
        <div className="world__notes" aria-label="Digital world principles">
          {notes.map(({ icon: Icon, label, value }, index) => (
            <SectionReveal key={label} delay={index * 90} className="world-note">
              <Icon size={19} strokeWidth={1.2} />
              <div><span>{label}</span><strong>{value}</strong></div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
