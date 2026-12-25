import React, { useState } from 'react'
import { ArrowUpRight, Code2, ExternalLink, Layers } from 'lucide-react'
import { SYSTEMS } from '../data/portfolio'

const FILTERS = ['All', 'AI Systems', 'Web Apps']

export default function SystemsSection({ onSelectSystem }) {
  const [activeFilter, setActiveFilter] = useState('All')

  const visible =
    activeFilter === 'All'
      ? SYSTEMS
      : SYSTEMS.filter((sys) => sys.category === activeFilter)

  return (
    <section id="systems" className="section">
      <div className="container">
        <div className="section__header section__header--split">
          <div>
            <p className="section__eyebrow font-mono">01 // FEATURED SYSTEMS</p>
            <h2 className="section__title font-display">
              Engineered builds with{' '}
              <span className="font-serif-italic section__italic">measurable</span> impact
            </h2>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter projects">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`filter-tab font-mono ${
                  activeFilter === filter ? 'is-active' : ''
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="systems-grid">
          {visible.map((sys) => (
            <article key={sys.code} className="sys-card">
              <div className="sys-card__top">
                <div className="sys-card__codes">
                  <span className="sys-badge font-mono">{sys.code}</span>
                  <span className="sys-tag font-mono">{sys.accentLabel}</span>
                </div>
                <span className="sys-year font-mono">{sys.year}</span>
              </div>

              <div className="sys-card__body">
                <h3 className="sys-card__title font-display">{sys.title}</h3>
                <p className="sys-card__subtitle">{sys.subtitle}</p>
                <p className="sys-card__summary">{sys.summary}</p>
              </div>

              <div className="sys-metrics">
                {sys.metrics.map((m) => (
                  <div key={m.label} className="sys-metric">
                    <span className="sys-metric__val font-display">{m.value}</span>
                    <span className="sys-metric__label font-mono">{m.label}</span>
                  </div>
                ))}
              </div>

              <div className="sys-stack">
                {sys.stack.map((tech) => (
                  <span key={tech} className="tech-pill font-mono">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="sys-card__footer">
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={() => onSelectSystem(sys)}
                >
                  <Layers size={15} />
                  Architecture Breakdown
                </button>
                <a
                  href={sys.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="sys-repo-link font-mono"
                >
                  <Code2 size={15} />
                  Source Code
                  <ExternalLink size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="section__cta-strip">
          <p className="font-mono">
            More experiments &amp; repositories live on GitHub.
          </p>
          <a
            href="https://github.com/ayushdubey2005"
            target="_blank"
            rel="noreferrer"
            className="text-link font-mono"
          >
            View github.com/ayushdubey2005
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
