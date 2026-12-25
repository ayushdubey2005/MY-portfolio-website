import React, { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const NAV_LINKS = [
  { label: 'Systems', href: '#systems' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Stack', href: '#stack' },
  { label: 'Notes', href: '#notes' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ theme, onQuickToggle }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand">
          <span className="brand-dot" aria-hidden="true" />
          <span className="font-mono">{PROFILE.brand}</span>
        </a>

        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="navbar__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__mode-pill font-mono"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              onQuickToggle(rect.left + rect.width / 2, rect.top + rect.height / 2)
            }}
            aria-label="Toggle color theme"
          >
            <span className="mode-dot" aria-hidden="true" />
            {theme === 'light' ? 'LIGHT' : 'DARK'}
          </button>

          <a href="#contact" className="btn btn--primary btn--sm navbar__cta">
            Let&apos;s Talk
          </a>

          <button
            type="button"
            className="navbar__burger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="navbar__mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn--primary"
            onClick={() => setMenuOpen(false)}
          >
            Get in Touch
          </a>
        </div>
      )}
    </header>
  )
}
