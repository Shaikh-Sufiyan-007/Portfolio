import { useState } from 'react'
import { ArrowUpRight, Check, Mail, Send } from 'lucide-react'
import { profile } from '../../data/profile.js'
import { socialLinks } from '../../data/socialLinks.js'
import { MagneticButton } from '../ui/MagneticButton.jsx'
import { SectionReveal } from '../ui/SectionReveal.jsx'

const initialForm = { name: '', email: '', subject: '', message: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Please add your name.'
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Please add a valid email address.'
  if (!form.subject.trim()) errors.subject = 'Please add a subject.'
  if (form.message.trim().length < 12) errors.message = 'Please share a little more detail.'
  return errors
}

export function Contact({ reducedMotion }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [feedback, setFeedback] = useState('')

  const update = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setFeedback('')
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setFeedback('Please review the highlighted fields.')
      return
    }
    setFeedback('Validated locally. Delivery is not configured yet—connect EmailJS, Resend, Formspree or a backend before presenting this as sent.')
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact__backdrop" aria-hidden="true"><span>07</span></div>
      <SectionReveal className="contact__intro">
        <p className="kicker">07 / Let&apos;s connect</p>
        <h2 id="contact-title">Have an <em>idea?</em><br />Let&apos;s build something meaningful.</h2>
        <p>{profile.contactNote}</p>
      </SectionReveal>
      <div className="contact__grid">
        <SectionReveal className="contact__links" delay={120}>
          <span className="detail-label">Open channels</span>
          {socialLinks.map((link) => (
            link.href ? <a key={link.label} className="contact-link" href={link.href} target="_blank" rel="noreferrer"><span>{link.label}</span><strong>{link.value}</strong><ArrowUpRight size={15} /></a> : <div key={link.label} className="contact-link contact-link--placeholder" title={link.note}><span>{link.label}</span><strong>{link.value}</strong><span className="contact-link__state">Edit data</span></div>
          ))}
        </SectionReveal>
        <SectionReveal className="contact__form-wrap" delay={190}>
          <div className="form-heading"><Mail size={17} strokeWidth={1.2} /><span>Start a conversation</span></div>
          <form className="contact-form" onSubmit={submit} noValidate>
            {['name', 'email', 'subject'].map((field) => (
              <label key={field} className={errors[field] ? 'has-error' : ''}>{field[0].toUpperCase() + field.slice(1)}<input name={field} type={field === 'email' ? 'email' : 'text'} value={form[field]} onChange={update} placeholder={field === 'name' ? 'Your name' : field === 'email' ? 'you@example.com' : 'What should we build?'} aria-invalid={Boolean(errors[field])} aria-describedby={errors[field] ? `${field}-error` : undefined} />{errors[field] && <small id={`${field}-error`}>{errors[field]}</small>}</label>
            ))}
            <label className={errors.message ? 'has-error' : ''}>Message<textarea name="message" value={form.message} onChange={update} placeholder="A little context goes a long way." rows="4" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />{errors.message && <small id="message-error">{errors.message}</small>}</label>
            <div className="form-submit"><MagneticButton type="submit" reducedMotion={reducedMotion}>Validate message <Send size={14} /></MagneticButton><span>Replies happen when a real delivery service is connected.</span></div>
            <p className={`form-feedback ${feedback.includes('Validated') ? 'form-feedback--info' : ''}`} aria-live="polite">{feedback && <Check size={14} />}{feedback}</p>
          </form>
        </SectionReveal>
      </div>
    </section>
  )
}
