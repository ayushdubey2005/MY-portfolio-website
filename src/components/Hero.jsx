import React from 'react'
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react'
import { METRICS, PROFILE } from '../data/portfolio'

export default function Hero({ theme, onBulbPrompt }) {
  return (
    <section id="top" className="hero">
      <div className="hero__spotlight" aria-hidden="true" />
      <div className="hero__bulb-cone" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__eyebrow-row">
            <span className="status-pill font-mono">
              <span className="status-pill__pulse" aria-hidden="true" />
              {PROFILE.availability}
            </span>
            <span className="location-pill font-mono">
              <MapPin size={13} />
              {PROFILE.location}
            </span>
          </div>

          <h1 className="hero__title font-display">
            Building <span className="font-serif-italic hero__italic">intelligent</span>
            <br />
            web systems that{' '}
            <span className="hero__accent">ship fast &amp; scale.</span>
          </h1>

          <p className="hero__lead">
            Hi, I&apos;m <strong>{PROFILE.name}</strong> — a{' '}
            <span className="text-strong">{PROFILE.role}</span> crafting production{' '}
            <strong>React.js</strong>, <strong>Node.js</strong>, and{' '}
            <strong>Google Gemini AI</strong> applications with hardened JWT auth,
            sub-200ms REST APIs, and automated AWS/CI-CD pipelines.
          </p>

          <div className="hero__cta-row">
            <a href="#systems" className="btn btn--primary">
              Explore Systems
              <ArrowUpRight size={17} />
            </a>
            <a href="#contact" className="btn btn--outline">
              Contact Me
              <Mail size={16} />
            </a>
            <button
              type="button"
              className="btn btn--ghost font-mono"
              onClick={onBulbPrompt}
            >
              <Sparkles size={15} />
              {theme === 'light' ? 'Dim to Crimson' : 'Illuminate Light'}
            </button>
          </div>

          <div className="hero__social-row font-mono">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
            >
              <Github size={15} />
              github/ayushdubey2005
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
            >
              <Linkedin size={15} />
              linkedin/ayush-dubey
            </a>
            <a href={PROFILE.emailHref} className="hero__social-link">
              <Mail size={15} />
              {PROFILE.email}
            </a>
          </div>
        </div>

        {/* Metrics rail (inspired by buildwithakash.in outcome-first engineering layout) */}
        <div className="metrics-strip">
          {METRICS.map((metric) => (
            <div key={metric.label} className="metric-card">
              <span className="metric-card__value font-display">{metric.value}</span>
              <span className="metric-card__label">{metric.label}</span>
              <span className="metric-card__detail font-mono">{metric.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
