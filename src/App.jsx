import { useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { me, projects, placeholders } from './content.js'

function Project({ p, open, onToggle }) {
  return (
    <li className="row" data-open={open || undefined}>
      <button className="row-head" aria-expanded={open} onClick={onToggle}>
        <span className="row-name">{p.name}</span>
        <span className="row-summary">{p.summary}</span>
        <span className="row-year">{p.year}</span>
        <span className="row-icon" aria-hidden="true" />
      </button>
      <div className="row-body">
        <div>
          <div className="row-inner">
            {p.image && <img src={p.image} alt={`${p.name} screenshot`} />}
            <p>{p.details}</p>
            <p className="row-meta">
              <span>{p.stack}</span>
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              )}
            </p>
          </div>
        </div>
      </div>
    </li>
  )
}

export default function App() {
  const [open, setOpen] = useState(null)

  return (
    <main className="page">
      <header className="section fade" style={{ '--i': 0 }}>
        <h1>{me.name}</h1>
        {me.bio.map((line) => (
          <p key={line} className="muted">{line}</p>
        ))}
      </header>

      <section className="section fade" style={{ '--i': 1 }}>
        <h2>Projects</h2>
        <ul className="rows">
          {projects.map((p) => (
            <Project
              key={p.name}
              p={p}
              open={open === p.name}
              onToggle={() => setOpen(open === p.name ? null : p.name)}
            />
          ))}
          {Array.from({ length: placeholders }, (_, i) => (
            <li key={i} className="row row-empty" aria-hidden="true">
              <div className="row-head">
                <span className="row-name">Untitled</span>
                <span className="row-summary">In progress</span>
                <span className="row-year">Soon</span>
                <span />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section fade" style={{ '--i': 2 }}>
        <h2>Elsewhere</h2>
        <ul className="links">
          {me.links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.href.startsWith('mailto:')
                  ? {}
                  : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <Analytics />
    </main>
  )
}
