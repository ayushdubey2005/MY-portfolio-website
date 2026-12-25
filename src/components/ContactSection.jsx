import React, { useState } from 'react'
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { PROFILE } from '../data/portfolio'

export default function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = PROFILE.emailHref
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name || 'Visitor'}`
    )
    const body = encodeURIComponent(
      `Hi Ayush,\n\n${form.message}\n\nBest,\n${form.name}\n${form.email}`
    )
    setSent(true)
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_self')
    window.setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-shell">
          <div className="contact-info">
            <p className="section__eyebrow font-mono">05 // INITIATE CONTACT</p>
            <h2 className="section__title font-display">
              Ready to build something{' '}
              <span className="font-serif-italic section__italic">high-impact?</span>
            </h2>
            <p className="contact-lead">
              I&apos;m actively seeking software engineering roles, full-stack
              collaborations, and AI-powered web product builds. Reach out directly
              via email, WhatsApp, or the form.
            </p>

            <div className="contact-channels">
              <div className="channel-row">
                <a href={PROFILE.emailHref} className="channel-link">
                  <Mail size={17} />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  className="copy-btn font-mono"
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'COPIED' : 'COPY'}
                </button>
              </div>

              <a href={PROFILE.phoneHref} className="channel-link channel-row">
                <Phone size={17} />
                <span>{PROFILE.phone}</span>
              </a>

              <div className="contact-quick-btns">
                <a
                  href={PROFILE.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary btn--sm"
                >
                  <MessageCircle size={15} />
                  WhatsApp Chat
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--outline btn--sm"
                >
                  <Linkedin size={15} />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--outline btn--sm"
                >
                  <Github size={15} />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-header font-mono">
              <span className="status-pill__pulse" aria-hidden="true" />
              SEND A BRIEF
            </div>

            <label className="form-field">
              <span className="font-mono">YOUR NAME</span>
              <input
                type="text"
                required
                placeholder="e.g. Rohan Sharma"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>

            <label className="form-field">
              <span className="font-mono">EMAIL ADDRESS</span>
              <input
                type="email"
                required
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>

            <label className="form-field">
              <span className="font-mono">PROJECT OR ROLE DETAILS</span>
              <textarea
                rows={4}
                required
                placeholder="Tell me about the role, product, or timeline..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </label>

            <button type="submit" className="btn btn--primary btn--full">
              {sent ? (
                <>
                  <Check size={16} />
                  Opening Mail Client...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
