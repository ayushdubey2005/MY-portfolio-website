import React, { useState } from 'react'
import { Award, ChevronDown, GraduationCap } from 'lucide-react'
import { BUILD_NOTES, CERTIFICATIONS, PROFILE } from '../data/portfolio'

export default function NotesAndCerts() {
  const [openId, setOpenId] = useState(BUILD_NOTES[0].id)

  return (
    <section id="notes" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow font-mono">04 // ENGINEERING NOTES</p>
          <h2 className="section__title font-display">
            Playbook &amp; lessons from{' '}
            <span className="font-serif-italic section__italic">real builds</span>
          </h2>
        </div>

        <div className="notes-list">
          {BUILD_NOTES.map((note) => {
            const isOpen = openId === note.id
            return (
              <div
                key={note.id}
                className={`note-card ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="note-card__trigger"
                  onClick={() => setOpenId(isOpen ? null : note.id)}
                  aria-expanded={isOpen}
                >
                  <div className="note-card__meta font-mono">
                    <span className="note-id">{note.id}</span>
                    <span className="note-tag">{note.tag}</span>
                    <span className="note-time">{note.readTime}</span>
                  </div>
                  <div className="note-card__heading">
                    <h3 className="font-display">{note.title}</h3>
                    <ChevronDown
                      size={20}
                      className={`note-chevron ${isOpen ? 'is-rotated' : ''}`}
                    />
                  </div>
                  <p className="note-card__excerpt">{note.excerpt}</p>
                </button>

                {isOpen && (
                  <div className="note-card__body">
                    <ul>
                      {note.details.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Credentials & Education row */}
        <div className="credentials-grid">
          <div className="credential-card credential-card--edu">
            <div className="credential-card__head">
              <span className="credential-icon" aria-hidden="true">
                <GraduationCap size={20} />
              </span>
              <span className="font-mono credential-label">EDUCATION</span>
            </div>
            <h3 className="font-display">{PROFILE.education.degree}</h3>
            <p className="credential-sub">{PROFILE.education.institution}</p>
            <span className="credential-year font-mono">
              CLASS OF {PROFILE.education.year}
            </span>
          </div>

          {CERTIFICATIONS.map((cert) => (
            <div key={cert.id} className="credential-card">
              <div className="credential-card__head">
                <span className="credential-icon" aria-hidden="true">
                  <Award size={20} />
                </span>
                <span className="font-mono credential-label">{cert.id} · CERT</span>
              </div>
              <h3 className="font-display">{cert.title}</h3>
              <p className="credential-issuer font-mono">{cert.issuer}</p>
              <p className="credential-sub">{cert.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
