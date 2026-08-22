/**
 * One static light source in the upper-left, plus fine grain.
 * Everything is painted by CSS on a single fixed element — no
 * animation, so it costs nothing after first paint.
 */
export default function Ambient() {
  return <div className="ambient" aria-hidden="true" />
}
