import React from 'react'
import { Cloud, Cpu, Globe, ShieldCheck } from 'lucide-react'
import { CAPABILITIES, SKILL_GROUPS } from '../data/portfolio'

const ICONS = {
  'CAP-01': Cpu,
  'CAP-02': Globe,
  'CAP-03': ShieldCheck,
  'CAP-04': Cloud,
}

export default function CapabilitiesSection() {
  return (
    <>
      <section id="capabilities" className="section section--alt">
        <div className="container">
          <div className="section__header">
            <p className="section__eyebrow font-mono">02 // CAPABILITIES</p>
            <h2 className="section__title font-display">
              Full-stack architecture from{' '}
              <span className="font-serif-italic section__italic">AI prompt</span> to
              cloud deploy
            </h2>
          </div>

          <div className="capabilities-grid">
            {CAPABILITIES.map((cap) => {
              const Icon = ICONS[cap.id] || Cpu
              return (
                <div key={cap.id} className="cap-card">
                  <div className="cap-card__head">
                    <span className="cap-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <span className="cap-id font-mono">{cap.id}</span>
                  </div>
                  <h3 className="cap-card__title font-display">{cap.title}</h3>
                  <p className="cap-card__desc">{cap.description}</p>
                  <div className="cap-stack">
                    {cap.stack.map((item) => (
                      <span key={item} className="tech-pill font-mono">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="stack" className="section">
        <div className="container">
          <div className="section__header">
            <p className="section__eyebrow font-mono">03 // TECHNICAL ARSENAL</p>
            <h2 className="section__title font-display">
              Core languages, frameworks &amp;{' '}
              <span className="font-serif-italic section__italic">tooling</span>
            </h2>
          </div>

          <div className="skills-matrix">
            {SKILL_GROUPS.map((group) => (
              <div key={group.label} className="skill-row">
                <span className="skill-row__label font-mono">{group.label}</span>
                <div className="skill-row__items">
                  {group.items.map((item) => (
                    <span key={item} className="skill-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
