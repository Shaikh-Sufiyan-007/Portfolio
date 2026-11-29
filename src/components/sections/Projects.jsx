import { useEffect, useState } from 'react'
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react'
import { projects } from '../../data/projects.js'
import { ChapterHeader } from '../ui/ChapterHeader.jsx'
import { MagneticButton } from '../ui/MagneticButton.jsx'
import { SectionReveal } from '../ui/SectionReveal.jsx'

function ProjectAction({ href, icon: Icon, label, disabled = false }) {
  if (href && !disabled) return <a className="project-link" href={href} target="_blank" rel="noreferrer"><Icon size={14} />{label}</a>
  return <button className="project-link project-link--disabled" type="button" disabled title="Add a real URL in src/data/projects.js"><Icon size={14} />{label === 'GitHub' ? 'Request Access' : 'Live demo unavailable'}</button>
}

function ProjectPreview({ project, compact = false }) {
  return (
    <div className={`project-preview ${compact ? 'project-preview--compact' : ''}`} style={{ '--project-accent': project.accent, '--project-secondary': project.secondary }} role="img" aria-label={`Placeholder image for ${project.title} project preview`}>
      <span className="project-preview__grid" />
      <span className="project-preview__number">{project.number}</span>
      <span className="project-preview__symbol">{project.id === 'crawlforge' ? '◎' : project.id === 'dhatuposhna' ? '✦' : project.id === 'academic-evaluation' ? '◌' : '∿'}</span>
      <span className="project-preview__label">Project preview / editable placeholder</span>
    </div>
  )
}

function ProjectDetail({ project, onClose, reducedMotion }) {
  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    document.body.classList.add('has-modal')
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.classList.remove('has-modal') }
  }, [onClose])

  return (
    <div className="project-detail-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <article className="project-detail" role="dialog" aria-modal="true" aria-labelledby="project-detail-title">
        <button className="project-detail__close" type="button" onClick={onClose} aria-label="Close project detail"><X size={19} /></button>
        <div className="project-detail__visual"><ProjectPreview project={project} /></div>
        <div className="project-detail__body">
          <span className="eyebrow">{project.number} / {project.category}</span>
          <h3 id="project-detail-title">{project.title}</h3>
          <p className="project-detail__overview">{project.overview}</p>
          <div className="project-detail__columns">
            <div><span className="detail-label">Problem</span><p>{project.problem}</p></div>
            <div><span className="detail-label">Solution</span><p>{project.solution}</p></div>
          </div>
          <div className="detail-features"><span className="detail-label">Key features</span><div>{project.features.map((feature) => <span key={feature}>{feature}</span>)}</div></div>
          <div className="detail-footer"><div className="tag-list">{project.tech.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-links"><ProjectAction href={project.links.github} icon={Github} label="GitHub" /><ProjectAction href={project.links.live} icon={ExternalLink} label="Live demo" /></div></div>
          {project.status === 'In progress' && <p className="detail-note">Status: In progress — this project is not presented as completed yet.</p>}
        </div>
      </article>
    </div>
  )
}

export function Projects({ reducedMotion }) {
  const [selected, setSelected] = useState(null)

  return (
    <section id="work" className="section projects" aria-labelledby="work-title">
      <ChapterHeader number="04" eyebrow="Selected works" title={'Things I&apos;ve <em>built.</em>'} intro="Turning ideas into functional digital products—with enough care behind the interface to make the system feel considered." />
      <div className="projects__rail">
        {projects.map((project, index) => (
          <SectionReveal key={project.id} delay={index * 80} className="project-card-wrap">
            <article className="project-card" data-cursor="active">
              <button type="button" className="project-card__open" onClick={() => setSelected(project)} aria-label={`View details for ${project.title}`}>
                <ProjectPreview project={project} compact />
                <div className="project-card__body">
                  <div className="project-card__top"><span>{project.number} / {project.category}</span><span className={project.status === 'In progress' ? 'is-warm' : ''}>{project.status}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-card__footer"><div className="tag-list">{project.tech.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}</div><span className="circle-arrow"><ArrowUpRight size={17} /></span></div>
                </div>
              </button>
            </article>
          </SectionReveal>
        ))}
      </div>
      <div className="projects__footer"><span>Four chapters of making</span><span>Click any project to inspect the thinking <ArrowUpRight size={14} /></span></div>
      {selected && <ProjectDetail project={selected} onClose={() => setSelected(null)} reducedMotion={reducedMotion} />}
    </section>
  )
}
