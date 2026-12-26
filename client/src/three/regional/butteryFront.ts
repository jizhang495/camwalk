import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from './cloughHall'
import { porch } from './kennedyPlan'
import { arc, side, sides, wall } from './newnhamLibrary'

// The Buttery of Newnham College. U runs west along the avenue from the
// mapped entrance, V north. See blocks/w160958890.ts for the sources.
const orange = 'brick:#f0c8b1',
  joint = 'brick:#a58373',
  dark = 'enamel:#262a2e',
  coping = 'enamel:#33383c',
  zinc = 'enamel:#9fabaf',
  seam = '#5d676c',
  steel = 'metal:#c2c6c8',
  oak = '#a4672f',
  stone = 'stone:#d3c9b2',
  glass = 'glass:#22343a',
  etched = '#6fa39c',
  faint = '#4d7f7a'
const top = 3.96,
  terrace = 4.06
const low = 0.26,
  head = 3.02
/** Window pitch, from ten windows and the porch in 36 m. */
export const pitch = 3.2,
  first = porch.end + 4.12,
  wide = 2.24,
  count = 10

// A flat stroke that narrows along its line, a little in front of the glass.
function stroke(k: Kit, line: Vec2[], from: number, to: number, tint: string, z: number) {
  const n = line.length - 1
  const edge = (i: number, s: number): [number, number, number] => {
    const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(n, i + 1)]],
      l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
      w = ((from + ((to - from) * i) / n) * s) / 2
    return [line[i][0] - ((b[1] - a[1]) / l) * w, line[i][1] + ((b[0] - a[0]) / l) * w, z]
  }
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [edge(i, -1), edge(i + 1, -1), edge(i + 1, 1), edge(i, 1)]
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
  }
}
// A leaf from its root, bent to one side, with a dark rib left open.
function leaf(
  k: Kit,
  x: number,
  y: number,
  turn: number,
  l: number,
  w: number,
  bend: number,
  tint: string,
  z: number
) {
  const at = (t: number, s: number): Vec2 => {
    const a = turn + bend * t,
      m = turn + (bend * t) / 2
    return [x + l * t * Math.cos(m) - s * Math.sin(a), y + l * t * Math.sin(m) + s * Math.cos(a)]
  }
  const n = 5
  for (const s of sides) {
    const outer = Array.from({ length: n + 1 }, (_, i) =>
        at(i / n, s * w * Math.sin(Math.PI * Math.min(1, 0.12 + (0.88 * i) / n)))
      ),
      inner = Array.from({ length: n + 1 }, (_, i) => at(i / n, s * 0.012))
    for (let i = 0; i < n; i++) {
      const [a, b, c, d] = [inner[i], inner[i + 1], outer[i + 1], outer[i]].map(
        (q): [number, number, number] => [...q, z]
      )
      if (s > 0) {
        k.tri(a, b, c, tint)
        k.tri(a, c, d, tint)
      } else {
        k.tri(a, c, b, tint)
        k.tri(a, d, c, tint)
      }
    }
  }
}
function spiral(
  k: Kit,
  x: number,
  y: number,
  r: number,
  turns: number,
  from: number,
  dir: number,
  w: number,
  tint: string,
  z: number
) {
  const n = Math.round(turns * 26)
  const line = Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const t = i / n,
      a = from + dir * t * turns * 2 * Math.PI,
      q = r * (1 - 0.84 * t)
    return [x + q * Math.cos(a), y + q * Math.sin(a)]
  })
  stroke(k, line, w, w * 0.45, tint, z)
}
// Etched scrolls and a plume of acanthus, after the glass by Beverly Bryon.
// The design is simplified, and only its scale and character are hers.
function etching(k: Kit, x: number, flip: number, kind: number) {
  k.at(x, low, -0.12, 0, () => {
    const h = 2.76
    // Plume in the middle, taller in every second window.
    const tall = kind ? 1.75 : 1.45,
      foot = kind ? 0.62 : 0.5
    for (let i = -5; i <= 5; i++) {
      const a = Math.PI / 2 - i * 0.15
      leaf(
        k,
        i * 0.045,
        foot,
        a,
        tall * (1 - Math.abs(i) * 0.115),
        0.12 - Math.abs(i) * 0.006,
        -i * 0.22,
        i % 2 ? faint : etched,
        i % 2 ? 0.004 : 0.008
      )
    }
    // Three broad leaves clasp its foot.
    for (const i of [-1, 1, 0])
      leaf(k, i * 0.05, foot - 0.16, Math.PI / 2 - i * 0.5, 0.52, 0.13, -i * 0.5, i ? faint : etched, 0.01)
    // A sunflower to one side.
    const [fx, fy, r] = [flip * 0.68, kind ? 1.62 : 1.2, 0.2]
    for (let i = 0; i < 12; i++)
      leaf(
        k,
        fx + r * 0.75 * Math.cos((i * Math.PI) / 6),
        fy + r * 0.75 * Math.sin((i * Math.PI) / 6),
        (i * Math.PI) / 6,
        0.22,
        0.045,
        0.2,
        etched,
        0.012
      )
    const seeds = arc(fx, fy, r * 0.7, r * 0.7, 0, 2 * Math.PI, 12)
    for (let i = 1; i < seeds.length; i++)
      k.tri([fx, fy, 0.012], [...seeds[i - 1], 0.012], [...seeds[i], 0.012], faint)
    // Two great scrolls at the foot and smaller ones on their stems.
    for (const s of sides) {
      spiral(k, s * 0.56, 0.56, 0.5, 2.1, s > 0 ? Math.PI * 0.55 : Math.PI * 0.45, -s, 0.085, etched, 0.016)
      for (let i = 0; i < 5; i++) {
        // Small leaves on the back of the scroll.
        const a = Math.PI / 2 - s * (0.5 + i * 0.62)
        leaf(
          k,
          s * 0.56 + 0.5 * Math.cos(a),
          0.56 + 0.5 * Math.sin(a),
          a + s * 0.5,
          0.24,
          0.05,
          -s * 0.7,
          faint,
          0.01
        )
      }
      spiral(
        k,
        s * 0.84,
        kind === 0 || s === flip ? 1.3 : 1.42,
        0.22,
        1.6,
        s > 0 ? Math.PI : 0,
        s,
        0.035,
        etched,
        0.016
      )
      stroke(
        k,
        arc(s * 0.62, 0.78, 0.3, 0.5, s > 0 ? -0.5 : Math.PI + 0.5, s > 0 ? 1 : Math.PI - 1, 10),
        0.028,
        0.01,
        faint,
        0.014
      )
      for (let i = 0; i < 4; i++)
        leaf(
          k,
          s * (0.2 + i * 0.22),
          0.1,
          Math.PI / 2 - s * (0.5 + i * 0.12),
          0.42,
          0.07,
          -s * 0.5,
          faint,
          0.006
        )
    }
    const [sx, sy] = [-flip * 0.62, h * 0.66]
    spiral(k, sx, sy, 0.24, 1.5, -Math.PI / 2, flip, 0.035, etched, 0.016)
    stroke(
      k,
      [
        [-flip * 0.8, 1.05],
        [-flip * 0.9, 1.22],
        [-flip * 0.9, 1.4],
        [-flip * 0.8, 1.53],
        [sx, sy - 0.24],
      ],
      0.012,
      0.032,
      etched,
      0.016
    )
  })
}

function brick(k: Kit, x0: number, x1: number, y0: number, y1: number, depth = 0.34) {
  k.box((x0 + x1) / 2, (y0 + y1) / 2, -depth / 2, x1 - x0, y1 - y0, depth, orange)
}
// Every fourth bed joint is raked out, as on the library next door.
function joints(k: Kit, x0: number, x1: number, y0: number, y1: number) {
  for (let y = 0.3; y < top - 0.1; y += 0.3)
    if (y > y0 && y < y1) k.box((x0 + x1) / 2, y, 0, x1 - x0, 0.014, 0.012, joint)
}

export function butteryFront(k: Kit, p: Vec2[], base: number) {
  const end = p[13][0],
    { end: e, pier, jamb, back, deep } = porch
  // Avenue front. The frame has +Z out of it already.
  let x = jamb
  for (let i = 0; i < count; i++) {
    const a = first + i * pitch,
      b = a + wide,
      m = (a + b) / 2
    brick(k, x, a, base, top)
    joints(k, x, a, 0, top)
    brick(k, a, b, head, top)
    joints(k, a, b, head, top)
    k.box(m, (base + low - 0.03) / 2, -0.2, wide, low - 0.03 - base, 0.28, stone)
    k.box(m, (low + head) / 2, -0.15, wide, head - low, 0.03, glass)
    for (const s of sides) {
      k.box(m + s * (wide / 2 - 0.035), (low + head) / 2, -0.07, 0.07, head - low, 0.16, dark)
      k.box(m, s > 0 ? head - 0.035 : low + 0.035, -0.069, wide, 0.07, 0.162, dark)
    }
    etching(k, m, i % 2 ? 1 : -1, i % 3 ? 1 : 0)
    x = b
  }
  brick(k, x, end, base, top)
  joints(k, x, end, 0, top)
  // Pier and lintel of the porch.
  k.box((e + pier) / 2, (base + top) / 2, -deep / 2, pier - e, top - base, deep, orange)
  joints(k, e, pier, 0, top)
  side(k, [e, -deep], [e, 0], (w) => joints(k, -w / 2, w / 2, 0, top))
  brick(k, pier, jamb, 2.95, top, 0.45)
  joints(k, pier, jamb, 2.95, top)
  k.box((pier + jamb) / 2, 2.93, -0.22, jamb - pier, 0.05, 0.46, dark)
  // Porch: slab, soffit, dark frame with a glazed leaf and an oak one.
  const slab = 0.09
  k.box((e + jamb) / 2 + 0.006, (base + slab) / 2, back / 2, jamb - e - 0.012, slab - base, -back - 0.02, 'aggregate:#b9b4aa')
  k.box((pier + jamb) / 2, slab / 2, 0.012, jamb - pier, slab + 0.02, 0.03, stone)
  k.box((e + jamb) / 2, 2.84, (back - 0.4) / 2, jamb - e - 0.02, 0.04, -back - 0.4, '#c9c8c2')
  k.at((e + jamb) / 2, 0, back, 0, () => {
    const w = jamb - e
    k.box(0, 1.4, -0.12, w, 2.9, 0.2, dark)
    k.box(-0.86, 1.2, -0.005, 0.92, 2.2, 0.03, 'glass:#33424a')
    for (const s of sides) k.box(-0.86 + s * 0.48, 1.2, 0.02, 0.07, 2.24, 0.06, dark)
    for (let i = 0; i < 7; i++) k.box(-0.08 + i * 0.157, 1.2, 0.02, 0.15, 2.2, 0.05, oak)
    k.box(0.86, 1.1, 0.06, 0.06, 0.4, 0.04, '#20262a')
    k.box(1.2, 1.2, -0.005, 0.4, 2.2, 0.03, 'glass:#4d5f66')
    k.box(0, 2.42, 0.03, w, 0.12, 0.08, dark)
  })
  // Side light in the west jamb, and dark metal beside the library door.
  k.at(jamb, 0, back / 2, -Math.PI / 2, () => {
    const w = -back
    k.box(0, 1.45, -0.06, w, 2.95, 0.1, orange)
    k.box(-0.35, 1.45, 0.004, w - 1.1, 2.7, 0.03, 'glass:#4d5f66')
    for (const u of [-w / 2 + 0.2, -0.35, w / 2 - 0.9]) k.box(u, 1.45, 0.02, 0.07, 2.76, 0.06, dark)
  })
  side(k, p[7], [e, back], (w) => {
    k.box(0, (base + top) / 2, -0.15, w, top - base, 0.3, zinc)
    k.box(0, 3.98, -0.1, w, 0.1, 0.4, seam)
  })
  // Metal fascia over the opening to the east, level with the next canopy.
  side(k, [e, back], [e, -deep], (w) => {
    for (let i = 0; i < 3; i++)
      k.box(0, 2.98 + i * 0.29, -0.1 - i * 0.012, w, 0.282, 0.2, i % 2 ? zinc : 'enamel:#97a2a5')
    k.box(0, 3.74, -0.1, w, 0.06, 0.3, seam)
  })
  // Steel rails close to both jambs.
  for (const u of [pier + 0.07, jamb - 0.07]) {
    for (const v of [-0.12, -0.95]) k.box(u, 0.52, v, 0.045, 0.98, 0.045, steel)
    k.rod(u, 1.01, -0.06, u, 1.01, -1.02, 0.024, steel, 8)
  }
  // Coping, terrace and its railing.
  const west = p[14][1]
  const cope = (a: Vec2, b: Vec2) =>
    side(k, a, b, (w) => {
      k.box(0, top + 0.05, -0.12, w + 0.12, 0.12, 0.44, coping)
      k.box(0, top + 0.17, -0.1, w + 0.2, 0.13, 0.52, coping)
    })
  cope([e, 0], [end, 0])
  cope([e, -deep], [e, 0])
  cope(p[13], p[14])
  wall(k, p[13], p[14], base, top, orange, (w) => joints(k, -w / 2, w / 2, 0, top))
  // Party walls. Clough Hall and its kitchens stand against them.
  for (const i of [14, 0, 1, 2, 3, 4, 5, 6])
    wall(k, p[i], p[(i + 1) % 15], base, terrace - 0.05, i === 6 ? zinc : orange)
  const step = p[3][1],
    notch = p[2][1]
  deck(k, e + 1.1, end - 0.1, step, -0.1, terrace)
  deck(k, p[3][0], end - 0.1, west, step, terrace)
  deck(k, p[1][0] - 1.9, p[0][0], notch, west, terrace)
  deck(k, p[7][0], p[4][0], p[5][1], step, terrace)
  deck(k, e, e + 1.1, step, -deep, 3.72)
  deck(k, e, e + 1.1, -deep, -0.1, terrace)
  side(k, [e + 1.1, step], [e + 1.1, -deep], (w) => k.box(0, 3.9, -0.05, w, 0.36, 0.1, zinc))
  const rail = (a: Vec2, b: Vec2) =>
    side(k, a, b, (w) => {
      const n = Math.max(1, Math.round(w / 1.6))
      for (let i = 0; i <= n; i++) k.box(w * (i / n - 0.5), terrace + 0.46, 0, 0.06, 0.94, 0.03, steel)
      k.rod(-w / 2, terrace + 0.95, 0, w / 2, terrace + 0.95, 0, 0.028, steel, 8)
      for (const y of [0.35, 0.65]) k.rod(-w / 2, terrace + y, 0, w / 2, terrace + y, 0, 0.008, steel, 4)
    })
  rail([e + 0.5, -0.5], [end - 0.5, -0.5])
  rail([e + 0.5, -deep], [e + 0.5, -0.5])
  rail([end - 0.5, -0.5], [end - 0.5, west + 0.4])
}
