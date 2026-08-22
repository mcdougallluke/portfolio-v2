import { useEffect, useState } from 'react'
import { profile } from '../data/content.js'
import { useTheme } from '../lib/useTheme.js'
import { Sun, Moon, Auto } from './Icons.jsx'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

const THEME_ICON = { system: Auto, light: Sun, dark: Moon }
const THEME_LABEL = {
  system: 'Appearance: follows system. Activate for light.',
  light: 'Appearance: light. Activate for dark.',
  dark: 'Appearance: dark. Activate to follow system.',
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { theme, cycle } = useTheme()
  const ThemeIcon = THEME_ICON[theme]

  // Scroll-spy: whichever section owns the upper half of the viewport wins.
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    if (!sections.length || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Close the mobile sheet on Escape, and lock scroll while it is open.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:px-4 focus:py-2 focus:text-sm"
        style={{ background: 'var(--accent)', color: '#fff' }}
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4 sm:pt-5">
        <nav
          className="glass capsule flex w-full max-w-3xl items-center gap-2 py-2 pl-5 pr-2"
          aria-label="Primary"
        >
          <a
            href="#top"
            className="mr-auto font-mono text-sm font-medium tracking-tight transition-opacity hover:opacity-70"
            style={{ color: 'var(--text-primary)' }}
          >
            {profile.site}
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? 'true' : undefined}
                  className="capsule block px-3.5 py-1.5 text-sm transition-colors duration-300"
                  style={{
                    color:
                      active === link.id ? 'var(--accent-text)' : 'var(--text-secondary)',
                    background:
                      active === link.id ? 'var(--accent-soft)' : 'transparent',
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={cycle}
            aria-label={THEME_LABEL[theme]}
            title={THEME_LABEL[theme]}
            className="capsule grid h-9 w-9 place-items-center transition-colors duration-300 hover:bg-[var(--accent-soft)]"
            style={{ color: 'var(--text-secondary)' }}
          >
            <ThemeIcon size={17} />
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="capsule grid h-9 w-9 place-items-center md:hidden"
            style={{ color: 'var(--text-secondary)' }}
          >
            {/* Two bars that rotate into an X */}
            <span className="relative block h-3 w-4">
              <span
                className="absolute left-0 block h-[1.6px] w-4 rounded-full transition-transform duration-400"
                style={{
                  background: 'currentColor',
                  transitionTimingFunction: 'var(--ease-spring)',
                  transform: open
                    ? 'translateY(5px) rotate(45deg)'
                    : 'translateY(0) rotate(0)',
                }}
              />
              <span
                className="absolute left-0 top-[10px] block h-[1.6px] w-4 rounded-full transition-transform duration-400"
                style={{
                  background: 'currentColor',
                  transitionTimingFunction: 'var(--ease-spring)',
                  transform: open
                    ? 'translateY(-5px) rotate(-45deg)'
                    : 'translateY(0) rotate(0)',
                }}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[76px] z-30 px-4 md:hidden"
      >
        <ul className="glass glass-lg glass-strong flex flex-col gap-1 p-3">
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="capsule block px-4 py-3 text-base transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
