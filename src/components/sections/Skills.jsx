import { useState } from 'react'
import { ArrowUpRight, Layers3 } from 'lucide-react'
import { skillGroups } from '../../data/skills.js'
import { ChapterHeader } from '../ui/ChapterHeader.jsx'
import { SectionReveal } from '../ui/SectionReveal.jsx'

export function Skills() {
  const [activeGroup, setActiveGroup] = useState(skillGroups[0].id)
  const [activeSkill, setActiveSkill] = useState(skillGroups[0].items[0])
  const group = skillGroups.find((item) => item.id === activeGroup) || skillGroups[0]

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <ChapterHeader number="05" eyebrow="Technical arsenal" title={'Tools behind <em>the experience.</em>'} intro="A working ecosystem, not a scorecard. These are the tools and ideas I reach for when a product needs to become real." />
      <div className="skills__layout">
        <div className="skills__groups" role="tablist" aria-label="Skill categories">
          {skillGroups.map((item) => (
            <button key={item.id} className={`skill-group-tab ${activeGroup === item.id ? 'is-active' : ''}`} type="button" role="tab" aria-selected={activeGroup === item.id} onClick={() => { setActiveGroup(item.id); setActiveSkill(item.items[0]) }}>
              <span>{item.label}</span><ArrowUpRight size={15} />
            </button>
          ))}
        </div>
        <SectionReveal className="skills__ecosystem">
          <div className="skills__ecosystem-head"><Layers3 size={18} strokeWidth={1.2} /><span>{group.title}</span><span>{group.items.length} tools / ideas</span></div>
          <p>{group.description}</p>
          <div className="skill-cloud" role="tabpanel">
            {group.items.map((skill, index) => (
              <button key={skill.name} type="button" className={`skill-pill ${activeSkill?.name === skill.name ? 'is-active' : ''}`} style={{ '--skill-index': index }} onMouseEnter={() => setActiveSkill(skill)} onFocus={() => setActiveSkill(skill)} onClick={() => setActiveSkill(skill)}>{skill.name}</button>
            ))}
          </div>
          <div className="skill-explanation" aria-live="polite"><span>Selected signal</span><strong>{activeSkill?.name}</strong><p>{activeSkill?.note}</p></div>
        </SectionReveal>
      </div>
    </section>
  )
}
