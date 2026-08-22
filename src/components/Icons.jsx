/**
 * Inline SVG icons, drawn in an SF Symbols-adjacent style:
 * 1.6 stroke, round caps and joins, 24-unit grid.
 * Kept local so the site ships with zero icon dependencies.
 */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const Svg = ({ children, size = 20, ...rest }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    {children}
  </svg>
)

export const ArrowRight = (p) => (
  <Svg {...p}>
    <path d="M5 12h13M12 5l7 7-7 7" {...stroke} />
  </Svg>
)

export const ArrowDown = (p) => (
  <Svg {...p}>
    <path d="M12 5v13M5 12l7 7 7-7" {...stroke} />
  </Svg>
)

export const Mail = (p) => (
  <Svg {...p}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="3" {...stroke} />
    <path d="m3.5 7.5 7.6 5.1a1.6 1.6 0 0 0 1.8 0l7.6-5.1" {...stroke} />
  </Svg>
)

export const Document = (p) => (
  <Svg {...p}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" {...stroke} />
    <path d="M14 3v5h5M9 13h6M9 17h4" {...stroke} />
  </Svg>
)

export const Github = ({ size = 20, ...rest }) => (
  <Svg size={size} {...rest}>
    <path
      fill="currentColor"
      d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.93.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85l-.01 2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
    />
  </Svg>
)

export const Linkedin = ({ size = 20, ...rest }) => (
  <Svg size={size} {...rest}>
    <path
      fill="currentColor"
      d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM10 9h3.8v1.65h.05A4.17 4.17 0 0 1 17.6 8.7c4 0 4.74 2.5 4.74 5.76V21h-4v-5.6c0-1.34-.03-3.06-1.9-3.06-1.9 0-2.2 1.46-2.2 2.96V21h-4z"
    />
  </Svg>
)

export const AppStore = ({ size = 20, ...rest }) => (
  <Svg size={size} {...rest}>
    <circle cx="12" cy="12" r="9.2" {...stroke} />
    <path d="M9.4 15.8 14.1 8m-3.5 0 4.7 7.8M7.6 14h1.9m5 0h1.9" {...stroke} />
  </Svg>
)

/* ── Appearance control ─────────────────────────────── */

export const Sun = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4" {...stroke} />
    <path d="M12 3v1.8M12 19.2V21M3 12h1.8M19.2 12H21M5.6 5.6l1.3 1.3M17.1 17.1l1.3 1.3M18.4 5.6l-1.3 1.3M6.9 17.1l-1.3 1.3" {...stroke} />
  </Svg>
)

export const Moon = (p) => (
  <Svg {...p}>
    <path d="M20 13.4A8.2 8.2 0 0 1 10.6 4a8.2 8.2 0 1 0 9.4 9.4Z" {...stroke} />
  </Svg>
)

/* Half-filled circle: the 'follow system' state */
export const Auto = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.4" {...stroke} />
    <path fill="currentColor" d="M12 3.6a8.4 8.4 0 0 1 0 16.8Z" />
  </Svg>
)

/* ── Craft group glyphs ─────────────────────────────── */

export const Swift = (p) => (
  <Svg {...p}>
    <path d="M5 5c4.4 3 7.7 5.9 9.9 8.6C12.4 12.4 9.4 10.6 6 8.2c2.4 4.7 5.4 8 9 9.8-2.6.9-5.4.6-8.3-.9 1 1.8 2.9 3 5.6 3.5 3.4.6 6.4-.4 8.2-2.4 1.6-1.8 1.9-4.2 1-6.6.6-1.6.5-3.6-.4-5.9-1 1.4-2 2.4-3 3C16.4 7.1 13.4 5.5 9 5Z" {...stroke} />
  </Svg>
)

export const Gauge = (p) => (
  <Svg {...p}>
    <path d="M3.5 17a9 9 0 1 1 17 0" {...stroke} />
    <path d="M12 17l4.2-5" {...stroke} />
    <circle cx="12" cy="17" r="1.4" fill="currentColor" />
  </Svg>
)

export const Flask = (p) => (
  <Svg {...p}>
    <path d="M9.5 3h5M10.5 3v6.2L5.6 17a2.4 2.4 0 0 0 2 3.6h8.8a2.4 2.4 0 0 0 2-3.6l-4.9-7.8V3" {...stroke} />
    <path d="M7.6 14.6h8.8" {...stroke} />
  </Svg>
)

export const Server = (p) => (
  <Svg {...p}>
    <rect x="3" y="4" width="18" height="6.4" rx="2" {...stroke} />
    <rect x="3" y="13.6" width="18" height="6.4" rx="2" {...stroke} />
    <path d="M7 7.2h.01M7 16.8h.01" {...stroke} />
  </Svg>
)

export const craftIcons = { swift: Swift, gauge: Gauge, flask: Flask, server: Server }
