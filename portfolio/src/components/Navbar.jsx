import { useState, useEffect } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' }, { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#hero" className="nav__logo">
          <span className="nav__logo-dot" />
          <span className="nav__logo-text">KFS</span>
        </a>
        <ul className="nav__links">
          {links.map(l => (
            <li key={l.href}><a href={l.href} className="nav__link">{l.label}</a></li>
          ))}
        </ul>
        <a href="#contact" className="nav__cta">Contact</a>
      </div>
    </nav>
  )
}
