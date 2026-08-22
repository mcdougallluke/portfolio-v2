# lukemcd.dev

Personal site for Luke McDougall — Senior iOS Engineer at Target.

Single-page React app with a Liquid Glass visual language: translucent layered
surfaces with directional specular edges, lit by a single static light source.
Achromatic palette with one accent. Light and dark.

## Stack

| | |
|---|---|
| Build | Vite 7 |
| UI | React 19 |
| Styling | Tailwind CSS 4 (CSS-first config, no `tailwind.config.js`) |
| Runtime deps | `react`, `react-dom` — that's the whole list |

Icons are hand-rolled inline SVG in `src/components/Icons.jsx`. Smooth scrolling
is native CSS. There is no icon library, no scroll library, and no animation library.

## Commands

```bash
npm install
npm run dev       # dev server on :5173
npm run build     # production build to dist/
npm run preview   # serve the production build locally
```

## Where things live

```
index.html              entry + all meta/OG tags
src/
  main.jsx              React root
  App.jsx               section composition
  index.css             design tokens + Liquid Glass material  ← the design system
  data/content.js       ALL page copy, in one file
  lib/
    useReveal.js        IntersectionObserver scroll reveal
    useTheme.js         light / dark / system appearance
  components/
    Ambient.jsx         static light source the glass refracts
    Nav.jsx             floating glass capsule + scroll-spy
    Section.jsx         shared section shell
    Hero.jsx  Work.jsx  Stack.jsx  About.jsx  Contact.jsx  Footer.jsx
    Icons.jsx           inline SVG set
```

**To change any wording, edit `src/data/content.js`.** Components read from it;
none of the copy is hardcoded in JSX.

Copy register is deliberately flat — fragments over sentences, concrete nouns,
no rhetorical closers. If a line reads like a slogan, it does not belong.

## Design system notes

Themes are defined as CSS custom properties in `src/index.css`:

- Light values live on bare `:root`.
- Dark overrides appear twice — once under `prefers-color-scheme: dark`
  (guarded by `:not([data-theme="light"])`) and once under `[data-theme="dark"]`,
  so the manual toggle wins in both directions.
- The appearance control is three-state (system → light → dark), mirroring iOS.
  Only an explicit choice writes `data-theme`; "system" removes the attribute
  and hands control back to the media query.

The `.glass` material is four stacked shadows: a lit rim on the top-left edges,
a shaded rim on the bottom-right, a hairline ring (defines the edge against any
backdrop), and an outer drop shadow. The rim direction matches the light source
in `.ambient` — that consistency is what stops it reading as generic frosted
plastic. The diagonal sheen is a `background-image` composited over the fill.

The palette is deliberately achromatic. Greys carry no hue tint, so `--accent`
is the only chromatic event on the page. Three accent variants exist
(`--accent` for fills, `--accent-text` per theme) purely to hold WCAG AA;
they sit within 4% of each other and read as one blue.

The backdrop is static. No animation means nothing composites per frame.
`prefers-reduced-motion` additionally disables reveals and smooth scrolling.
