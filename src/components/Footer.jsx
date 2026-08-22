import { profile } from '../data/content.js'
import { Github, Linkedin, Mail } from './Icons.jsx'

const SOCIALS = [
  { label: 'GitHub', href: profile.github, Icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
]

export default function Footer() {
  return (
    <footer className="px-5 pb-10 sm:px-8">
      <div
        className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 border-t pt-8"
        style={{ borderColor: 'var(--hairline)' }}
      >
        <p className="font-mono text-[13px]" style={{ color: 'var(--text-tertiary)' }}>
          © {new Date().getFullYear()} {profile.name}
        </p>

        <ul className="ml-auto flex items-center gap-1">
          {SOCIALS.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                className="capsule grid h-10 w-10 place-items-center transition-colors duration-300 hover:bg-[var(--accent-soft)]"
                style={{ color: 'var(--text-tertiary)' }}
              >
                <Icon size={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
