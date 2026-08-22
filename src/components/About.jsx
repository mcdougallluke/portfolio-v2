import { about } from '../data/content.js'
import Section from './Section.jsx'

export default function About() {
  return (
    <Section id="about" eyebrow={about.eyebrow}>
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div className="space-y-5">
          {about.paragraphs.map((para, i) => (
            <p
              key={i}
              className="reveal leading-relaxed"
              style={{
                fontSize: i === 0 ? '1.375rem' : '1.0625rem',
                color: i === 0 ? 'var(--text-primary)' : 'var(--text-secondary)',
                transitionDelay: `${i * 60}ms`,
              }}
            >
              {para}
            </p>
          ))}
        </div>

        <dl className="glass reveal h-fit p-7">
          {about.facts.map((fact, i) => (
            <div key={fact.k}>
              {i > 0 && <div className="rule my-4" />}
              <dt
                className="font-mono text-[11px] uppercase tracking-[0.14em]"
                style={{ color: 'var(--text-tertiary)' }}
              >
                {fact.k}
              </dt>
              <dd className="mt-1.5 text-[15px]" style={{ color: 'var(--text-primary)' }}>
                {fact.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
