import { hero, profile } from '../data/content.js'
import { ArrowRight, Document } from './Icons.jsx'

export default function Hero() {
  return (
    <section
      id="top"
      className="flex min-h-[100svh] items-center px-5 pb-24 pt-36 sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <h1
          className="reveal font-semibold leading-[1.02]"
          style={{
            fontSize: 'clamp(2.75rem, 8vw, 5.5rem)',
            letterSpacing: '-0.035em',
            color: 'var(--text-primary)',
          }}
        >
          {hero.name}
        </h1>

        <p
          className="reveal mt-5 font-mono text-sm tracking-[0.06em] sm:text-base"
          style={{ color: 'var(--accent-text)', transitionDelay: '70ms' }}
        >
          {hero.line}
        </p>

        <p
          className="reveal mt-6 max-w-xl text-lg leading-snug sm:text-xl"
          style={{ color: 'var(--text-secondary)', transitionDelay: '130ms' }}
        >
          {hero.body}
        </p>

        <div
          className="reveal mt-10 flex flex-wrap items-center gap-3"
          style={{ transitionDelay: '190ms' }}
        >
          <a
            href="#work"
            className="btn-prominent group inline-flex items-center gap-2 px-6 py-3.5 text-[15px] font-medium"
          >
            Work
            <span className="transition-transform duration-500 group-hover:translate-x-1">
              <ArrowRight size={17} />
            </span>
          </a>

          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="glass glass-interactive capsule inline-flex items-center gap-2 px-6 py-3.5 text-[15px] font-medium"
            style={{ color: 'var(--text-primary)' }}
          >
            <Document size={17} />
            Resume
          </a>
        </div>

        <ul
          className="reveal mt-14 flex flex-wrap gap-x-6 gap-y-2"
          style={{ transitionDelay: '250ms' }}
          aria-label="Core technologies"
        >
          {hero.chips.map((chip) => (
            <li
              key={chip}
              className="font-mono text-[13px]"
              style={{ color: 'var(--text-tertiary)' }}
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
