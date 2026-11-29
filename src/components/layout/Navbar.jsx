import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const items = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Journey', href: '#journey', id: 'journey' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const sections = items.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(visible.target.id)
    }, { rootMargin: '-24% 0px -56% 0px', threshold: [0.1, 0.25, 0.5] })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header className={`site-nav ${open ? 'site-nav--open' : ''}`}>
      <a className="wordmark site-nav__brand" href="#home" onClick={closeMenu} aria-label="Sufiyan home">
        <span>[</span>S<span>/</span><span>]</span>
      </a>
      <button className="nav-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'}>
        {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
      </button>
      <nav id="primary-navigation" className="site-nav__links" aria-label="Primary navigation">
        {items.map((item) => (
          <a key={item.id} className={active === item.id ? 'is-active' : ''} href={item.href} onClick={closeMenu} aria-current={active === item.id ? 'page' : undefined}>
            <span className="nav-index">0{items.indexOf(item) + 1}</span>{item.label}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={13} /></a>
      </nav>
    </header>
  )
}
