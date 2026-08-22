import { work } from '../data/content.js'
import Section from './Section.jsx'
import { AppStore, ArrowRight } from './Icons.jsx'

/* App tile — concentric rings on a squircle, iOS icon proportions. */
function AppTile() {
  return (
    <div
      className="grid h-16 w-16 shrink-0 place-items-center"
      style={{
        borderRadius: '22%',
        background: 'linear-gradient(150deg, #ffffff 0%, #eeeef0 100%)',
        boxShadow:
          'inset 1px 1px 0 0 rgba(255,255,255,.95), 0 0 0 1px rgba(0,0,0,.08), 0 8px 20px -10px rgba(0,0,0,.45)',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" width="40" height="40">
        <circle cx="24" cy="24" r="19" fill="#cc0000" />
        <circle cx="24" cy="24" r="12.5" fill="#ffffff" />
        <circle cx="24" cy="24" r="6" fill="#cc0000" />
      </svg>
    </div>
  )
}

export default function Work() {
  return (
    <Section id="work" eyebrow={work.eyebrow}>
      <div className="glass glass-lg reveal p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-5">
          <AppTile />
          <div className="min-w-0">
            <h2
              className="text-3xl font-semibold sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              {work.title}
            </h2>
            <p
              className="mt-1.5 font-mono text-[13px]"
              style={{ color: 'var(--text-secondary)' }}
            >
              {work.meta}
            </p>
          </div>

          <a
            href={work.appStore}
            target="_blank"
            rel="noopener noreferrer"
            className="glass glass-interactive capsule group ml-auto inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium"
            style={{ color: 'var(--text-primary)' }}
          >
            <AppStore size={16} />
            App Store
            <span className="transition-transform duration-500 group-hover:translate-x-0.5">
              <ArrowRight size={14} />
            </span>
          </a>
        </div>

        <div className="rule my-8" />

        <ul className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
          {work.scope.map((item) => (
            <li
              key={item}
              className="flex gap-3 text-[16px] leading-snug"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span
                className="mt-[9px] h-px w-3 shrink-0"
                style={{ background: 'var(--accent-text)' }}
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {work.constraints.map((c, i) => (
          <div
            key={c.label}
            className="glass glass-interactive reveal p-6"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <h3
              className="font-mono text-[12px] uppercase tracking-[0.14em]"
              style={{ color: 'var(--accent-text)' }}
            >
              {c.label}
            </h3>
            <p
              className="mt-3 text-[15px] leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {c.detail}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}
