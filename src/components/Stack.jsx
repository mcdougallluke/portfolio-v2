import { stack } from '../data/content.js'
import Section from './Section.jsx'
import { craftIcons } from './Icons.jsx'

export default function Stack() {
  return (
    <Section id="stack" eyebrow={stack.eyebrow}>
      <div className="grid gap-4 sm:grid-cols-2">
        {stack.groups.map((group, i) => {
          const Icon = craftIcons[group.icon]
          return (
            <div
              key={group.name}
              className="glass glass-interactive reveal p-7"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="flex items-center gap-2.5">
                <span style={{ color: 'var(--accent-text)' }}>
                  <Icon size={18} />
                </span>
                <h2
                  className="font-mono text-[12px] uppercase tracking-[0.14em]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {group.name}
                </h2>
              </div>

              <div className="rule mt-5" />

              <ul className="mt-5 space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-[15px]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
