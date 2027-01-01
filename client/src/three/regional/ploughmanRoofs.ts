import type { Vec2 } from '../../geo'
import { edge } from '../blocks/kestrelRiseFlats'
import type { Kit } from '../kit'
import { sheet, type P3 } from './placeParts'
import { metal } from './railwayLights'

const mix = ([x, z]: Vec2, b: Vec2, t: number): Vec2 => [x + (b[0] - x) * t, z + (b[1] - z) * t]
const above = ([x, z]: Vec2, h: number): P3 => [x, h, z]

// Follow the surveyed party edges precisely. Two-storey pairs have
// an uninterrupted ridge and two large collectors on each front pitch.
// On the taller gables the smaller panels face up the south slope.
export function ploughRoof(
  k: Kit,
  p: Vec2[],
  eaves: number,
  high: number,
  frontGable: boolean,
  panels: number
) {
  const [a, b, c, d] = p
  const r = mix(a, frontGable ? b : d, 0.5),
    s = mix(c, frontGable ? d : b, 0.5)
  const distance = (x: Vec2, y: Vec2) => Math.hypot(y[0] - x[0], y[1] - x[1])
  function slope(l: Vec2, t: Vec2, f: Vec2, g: Vec2, count: number) {
    sheet(k, [above(l, eaves), above(t, eaves), above(g, high), above(f, high)], 'slate:#827c77')
    edge(k, l, t, (w) => {
      k.box(w / 2, eaves - 0.048, 0.017, w + 0.018, 0.156, 0.131, metal)
      k.cyl(w / 2, eaves + 0.012, 0.082, 0.054, 0.054, w + 0.028, metal, 8, 0, 0, Math.PI / 2)
    })
    if (!count) return
    const length = distance(l, t)
    const spacing = (count === 2 ? 1.498 : 1.082) / length
    const y = 0.724 / Math.hypot(high - eaves, distance(l, f))
    for (let i = 0; i < count; i++) {
      const x = 0.5 + (i - (count - 1) / 2) * spacing
      function panel(dx: number, dy: number, h: number, finish: string) {
        const point = (u: number, v: number) =>
          above(mix(mix(l, t, u), mix(f, g, u), v), eaves + (high - eaves) * v + h)
        sheet(
          k,
          [
            point(x - dx, 0.466 - dy),
            point(x + dx, 0.466 - dy),
            point(x + dx, 0.466 + dy),
            point(x - dx, 0.466 + dy),
          ],
          finish
        )
      }
      panel(0.491 * spacing, y, 0.066, 'metal:#a4a29e')
      panel(0.466 * spacing, y - 0.012, 0.079, 'glass:#25354a')
    }
  }
  if (frontGable) {
    slope(b, c, r, s, panels)
    slope(d, a, s, r, 0)
  } else {
    slope(a, b, r, s, panels)
    slope(c, d, s, r, 0)
  }
  k.rod(r[0], high + 0.021, r[1], s[0], high + 0.021, s[1], 0.089, 'slate:#716966', 6)
}
