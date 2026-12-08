import React, { useState } from 'react'
import { PORTFOLIO_DATA } from '../constants/portfolioData'
import { TiSocialLinkedin } from 'react-icons/ti'
import { IoIosMail } from 'react-icons/io'
import { FaLocationDot } from 'react-icons/fa6'
import { IoPerson } from 'react-icons/io5'

type FormStatus = 'idle' | 'sending' | 'sent' | 'error'

export const FooterSection: React.FC = () => {
  const { meta } = PORTFOLIO_DATA
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error')
      setErrorMessage('Please fill out all fields before submitting.')
      return
    }

    setStatus('sending')
    setErrorMessage('')

    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

    try {
      if (web3FormsKey && web3FormsKey.trim() !== '') {
        // Option 1: Send via Web3Forms
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey.trim(),
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
            from_name: `${form.name.trim()} (Portfolio)`,
            subject: `New Portfolio Message from ${form.name.trim()}`,
          }),
        })

        const data = await res.json()

        if (res.ok && data.success) {
          setStatus('sent')
        } else {
          throw new Error(data.message || 'Failed to send message via Web3Forms.')
        }
      } else {
        // Option 2: Fallback to FormSubmit.co directly sending to your email
        const res = await fetch(`https://formsubmit.co/ajax/${meta.email}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
            _subject: `New Portfolio Message from ${form.name.trim()}`,
            _template: 'table',
          }),
        })

        const data = await res.json()

        if (res.ok && (data.success === 'true' || data.success === true)) {
          setStatus('sent')
        } else if (data.message && data.message.toLowerCase().includes('activation')) {
          setStatus('error')
          setErrorMessage(
            "Almost there! FormSubmit has sent a one-time activation link to dineshsankar202@gmail.com. Please click 'Activate Form' in your inbox to enable submissions."
          )
        } else {
          throw new Error(data.message || 'Failed to send email.')
        }
      }
    } catch (err: unknown) {
      console.error('Contact form submission error:', err)
      setStatus('error')
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to send message right now. Please try again or email directly.'
      )
    }
  }

  const handleReset = () => {
    setStatus('idle')
    setErrorMessage('')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <footer className="footer" id="contact">
      <div className="contact_container">
        {/* Left Side: Big Typography & Contact Info */}
        <div className="contact_info">
          <p className="contact_tag">// got a project? a mobile app? an idea?</p>

          <h2 className="contact_heading">
            Got an<br />
            <mark className="mk-lime !ml-[6px] !px-[6px]">idea?</mark><br />
            Let's talk.
          </h2>

          <div className="contact_links">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                meta.email.trim()
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact_link"
            >
              <span className="contact_link_label">
                <IoIosMail className="contact_link_icon contact_link_icon--lg" aria-hidden="true" />
                Email:
              </span>
              <span className="contact_link_value">{meta.email}</span>
            </a>
            <a href={`tel:${meta.phone}`} className="contact_link">
              <span className="contact_link_label">
                <IoPerson className="contact_link_icon" aria-hidden="true" />
                Phone:
              </span>
              <span className="contact_link_value">{meta.phoneFormatted}</span>
            </a>
            <a
              href={meta.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="contact_link"
            >
              <span className="contact_link_label">
                <TiSocialLinkedin className="contact_link_icon contact_link_icon--lg" aria-hidden="true" />
                LinkedIn:
              </span>
              <span className="contact_link_value">{meta.linkedInDisplay}</span>
            </a>
            <div className="contact_link">
              <span className="contact_link_label">
                <FaLocationDot className="contact_link_icon" aria-hidden="true" />
                Location:
              </span>
              <span className="contact_link_value">{meta.location}</span>
            </div>
          </div>
        </div>

        {/* Right Side: In-Page Contact Form */}
        <div className="contact_form_wrapper">
          {status === 'sent' ? (
            <div className="contact_success">
              <div className="contact_success_icon">✓</div>
              <h3 className="contact_success_title">Message Sent!</h3>
              <p className="contact_success_desc">
                Thanks for reaching out, {form.name || 'there'}! I'll get back to you within 24 hours.
              </p>
              <button
                type="button"
                className="contact_btn contact_btn--secondary"
                onClick={handleReset}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form className="contact_form" onSubmit={handleSubmit} noValidate>
              <div className="contact_form_header">
                <span className="contact_form_badge">// SEND A MESSAGE</span>
                <span className="contact_form_status">Available for work</span>
              </div>

              <div className="contact_row">
                <div className="contact_field">
                  <label className="contact_label" htmlFor="contact-name">
                    Your Name
                  </label>
                  <input
                    className="contact_input"
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="e.g. Dinesh"
                    value={form.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                  />
                </div>

                <div className="contact_field">
                  <label className="contact_label" htmlFor="contact-email">
                    Your Email
                  </label>
                  <input
                    className="contact_input"
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="dinesh@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="contact_field">
                <label className="contact_label" htmlFor="contact-message">
                  Your Message
                </label>
                <textarea
                  className="contact_input contact_textarea"
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your project, timeline, budget or idea…"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                />
              </div>

              {status === 'error' && (
                <div className="contact_error">
                  <span>{errorMessage || 'Something went wrong.'}</span>
                  <span>
                    {' '}You can also email me directly at{' '}
                    <a href={`mailto:${meta.email}`}>{meta.email}</a>.
                  </span>
                </div>
              )}

              <button
                className="contact_btn"
                type="submit"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <>
                    <span className="contact_spinner" />
                    Sending…
                  </>
                ) : (
                  <>
                    SEND MESSAGE
                    <svg
                      className="arr-svg"
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M18 8L22 12L18 16" />
                      <path d="M2 12H22" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </footer>
  )
}
