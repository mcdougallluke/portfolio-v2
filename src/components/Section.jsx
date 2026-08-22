/**
 * Shared section shell: consistent rhythm, max width, and scroll offset
 * so anchored jumps clear the fixed nav.
 */
export default function Section({ id, eyebrow, children, className = '' }) {
  return (
    <section
      id={id}
      className={`scroll-mt-28 px-5 py-24 sm:px-8 sm:py-32 ${className}`}
    >
      <div className="mx-auto w-full max-w-5xl">
        {eyebrow && (
          <p
            className="reveal mb-5 font-mono text-xs font-medium uppercase tracking-[0.18em]"
            style={{ color: 'var(--accent-text)' }}
          >
            {eyebrow}
          </p>
        )}
        {children}
      </div>
    </section>
  )
}
