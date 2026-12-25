import React, { useEffect } from 'react'
import { CheckCircle2, Code2, ExternalLink, X } from 'lucide-react'

export default function ProjectModal({ system, onClose }) {
  useEffect(() => {
    if (!system) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [system, onClose])

  if (!system) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-panel__top">
          <div className="sys-card__codes">
            <span className="sys-badge font-mono">{system.code}</span>
            <span className="sys-tag font-mono">{system.accentLabel}</span>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close architecture modal"
          >
            <X size={20} />
          </button>
        </div>

        <h3 id="modal-title" className="modal-title font-display">
          {system.title}
        </h3>
        <p className="modal-subtitle">{system.subtitle}</p>
        <p className="modal-summary">{system.summary}</p>

        <div className="sys-metrics modal-metrics">
          {system.metrics.map((m) => (
            <div key={m.label} className="sys-metric">
              <span className="sys-metric__val font-display">{m.value}</span>
              <span className="sys-metric__label font-mono">{m.label}</span>
            </div>
          ))}
        </div>

        <h4 className="modal-section-heading font-mono">
          ARCHITECTURE &amp; ENGINEERING HIGHLIGHTS
        </h4>
        <ul className="modal-list">
          {system.architecture.map((point) => (
            <li key={point}>
              <CheckCircle2 size={17} className="modal-check" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <h4 className="modal-section-heading font-mono">STACK</h4>
        <div className="sys-stack">
          {system.stack.map((tech) => (
            <span key={tech} className="tech-pill font-mono">
              {tech}
            </span>
          ))}
        </div>

        <div className="modal-footer">
          <a
            href={system.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn--primary"
          >
            <Code2 size={16} />
            Open GitHub Repository
            <ExternalLink size={14} />
          </a>
          <button type="button" className="btn btn--outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
