import { useState } from 'react'
import { contact, profile } from '../data/content.js'
import Section from './Section.jsx'
import { Mail, Github, Linkedin, Document, ArrowRight } from './Icons.jsx'

const CHANNELS = [
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
  { label: 'GitHub', href: profile.github, Icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
  { label: 'Resume', href: profile.resume, Icon: Document },
]

const field =
  'w-full rounded-xl px-4 py-3 text-[15px] outline-none transition-shadow duration-300 placeholder:opacity-55'

export default function Contact() {
  // idle → sending → sent | error. Native action/method stay on the element,
  // so the form still submits with JS disabled.
  const [status, setStatus] = useState('idle')

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget

    // Honeypot: real people leave this empty.
    if (form.company.value) return

    setStatus('sending')
    try {
      const res = await fetch(contact.formAction, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(`Form endpoint returned ${res.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const fieldStyle = {
    background: 'var(--glass-fill)',
    color: 'var(--text-primary)',
    boxShadow: 'inset 0 0 0 1px var(--glass-edge)',
  }

  return (
    <Section id="contact">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <h2
            className="reveal text-3xl font-semibold sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {contact.title}
          </h2>
          <p
            className="reveal mt-4 max-w-sm text-[17px] leading-relaxed"
            style={{ color: 'var(--text-secondary)', transitionDelay: '60ms' }}
          >
            {contact.lede}
          </p>

          <ul className="reveal mt-7 flex flex-wrap gap-2" style={{ transitionDelay: '120ms' }}>
            {CHANNELS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="glass glass-interactive capsule inline-flex items-center gap-2 px-4 py-2.5 text-sm"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Icon size={16} />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          action={contact.formAction}
          method="POST"
          className="glass glass-lg reveal space-y-3 p-6 sm:p-7"
        >
          {/* Honeypot — hidden from people, tempting to bots. */}
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute h-0 w-0 opacity-0"
          />

          <label htmlFor="name" className="sr-only">Name</label>
          <input
            id="name" name="name" type="text" required autoComplete="name"
            placeholder="Name" className={field} style={fieldStyle}
          />

          <label htmlFor="email" className="sr-only">Email</label>
          <input
            id="email" name="email" type="email" required autoComplete="email"
            placeholder="Email" className={field} style={fieldStyle}
          />

          <label htmlFor="message" className="sr-only">Message</label>
          <textarea
            id="message" name="message" rows="5" required
            placeholder="Message" className={`${field} resize-y`} style={fieldStyle}
          />

          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn-prominent group inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-medium disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending' : 'Send'}
            {status !== 'sending' && (
              <span className="transition-transform duration-500 group-hover:translate-x-1">
                <ArrowRight size={17} />
              </span>
            )}
          </button>

          <p
            aria-live="polite"
            className="min-h-5 text-center text-[13px]"
            style={{ color: status === 'error' ? 'var(--danger)' : 'var(--text-tertiary)' }}
          >
            {status === 'sent' && 'Sent.'}
            {status === 'error' && `Failed. Email ${profile.email} directly.`}
          </p>
        </form>
      </div>
    </Section>
  )
}
