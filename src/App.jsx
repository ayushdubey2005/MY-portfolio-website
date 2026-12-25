import React, { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import LightBulbToggle from './components/LightBulbToggle'
import Hero from './components/Hero'
import SystemsSection from './components/SystemsSection'
import CapabilitiesSection from './components/CapabilitiesSection'
import NotesAndCerts from './components/NotesAndCerts'
import ContactSection from './components/ContactSection'
import ProjectModal from './components/ProjectModal'
import { PROFILE } from './data/portfolio'

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('ayush-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // ignore storage errors
  }
  return 'dark'
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [selectedSystem, setSelectedSystem] = useState(null)
  const [waveState, setWaveState] = useState(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('ayush-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  const applyThemeWithBulbWave = useCallback(
    (originX, originY) => {
      const nextTheme = theme === 'dark' ? 'light' : 'dark'
      const x = typeof originX === 'number' ? originX : window.innerWidth - 76
      const y = typeof originY === 'number' ? originY : 92

      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      )

      const supportsViewTransition =
        typeof document.startViewTransition === 'function' &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (supportsViewTransition) {
        const transition = document.startViewTransition(() => {
          document.documentElement.setAttribute('data-theme', nextTheme)
          setTheme(nextTheme)
        })

        transition.ready.then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 620,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          )
        })
      } else {
        setWaveState({ x, y, theme: nextTheme, id: Date.now() })
        window.setTimeout(() => setTheme(nextTheme), 90)
        window.setTimeout(() => setWaveState(null), 650)
      }
    },
    [theme]
  )

  return (
    <div className="app-shell">
      {/* Subtle architectural grid background */}
      <div className="bg-grid" aria-hidden="true" />

      {/* Fallback radial illumination wave for browsers without View Transitions */}
      {waveState && (
        <span
          key={waveState.id}
          className={`bulb-wave bulb-wave--${waveState.theme}`}
          style={{ left: waveState.x, top: waveState.y }}
          aria-hidden="true"
        />
      )}

      <Navbar theme={theme} onQuickToggle={applyThemeWithBulbWave} />

      {/* Signature interactive hanging light bulb toggle */}
      <LightBulbToggle theme={theme} onToggle={applyThemeWithBulbWave} />

      <main>
        <Hero
          theme={theme}
          onBulbPrompt={() =>
            applyThemeWithBulbWave(window.innerWidth - 76, 92)
          }
        />
        <SystemsSection onSelectSystem={setSelectedSystem} />
        <CapabilitiesSection />
        <NotesAndCerts />
        <ContactSection />
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__left">
            <span className="font-mono footer__brand">
              <span className="brand-dot" aria-hidden="true" />
              {PROFILE.brand}
            </span>
            <span className="footer__copy font-mono">
              © {new Date().getFullYear()} {PROFILE.name} · Built with React &amp; Vite
            </span>
          </div>
          <div className="footer__links font-mono">
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.emailHref}>Email</a>
            <a href="#top">Back to Top ↑</a>
          </div>
        </div>
      </footer>

      <ProjectModal
        system={selectedSystem}
        onClose={() => setSelectedSystem(null)}
      />
    </div>
  )
}
