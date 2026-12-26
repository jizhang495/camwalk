import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { apex, lantern, strip, vents } from './hawkingPlan'
import { off, sweep, type Corner, type Side } from './hawkingShell'
import { front, pane, quad, type Point } from './sidgwickFronts'

// Top floor and roof of the Stephen Hawking Building. Glass stands back behind
// a terrace, a round eaves roll follows the curve of the wall and two seamed
// slopes climb to a strip that winds from end to end. The plan of the strip,
// vents and rooflights is measured from the view of 21 November 2006 from the
// University Library. Heights and the lantern follow the 2022 surface.
const sheet = 'metal:#98a3a8',
  seam = 'metal:#a9b3b7',
  roll = 'metal:#b2bbbd',
  gutter = 'metal:#4a5356',
  soffit = 'matte:#a5aeb1',
  rail = 'metal:#434c50',
  frame = 'enamel:#66717a',
  panes = ['glass:#46585c', 'glass:#4d6058', 'glass:#3a4b4c', 'glass:#7d8b76', 'glass:#46585c', 'glass:#8b967e']
export const terrace = 9.35,
  coping = 10.4
const eaves = 12.42,
  under = 12.2,
  edge = 12.5,
  ridge = 14.25,
  glazing = -1.9,
  lip = -0.85,
  start = -1.2

const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
export function share(t: number) {
  let i = 1
  while (i < strip.length - 1 && strip[i][0] < t) i++
  const [a, u] = strip[i - 1],
    [b, v] = strip[i]
  const s = Math.min(1, Math.max(0, (t - a) / (b - a))),
    ease = s * s * (3 - 2 * s)
  return u + (v - u) * (0.5 * s + 0.5 * ease)
}

/** Place on the roof: along the building from north to south, then west to east. */
export function plan(west: Side, east: Side) {
  const eave = (side: Side, t: number, north: boolean): Vec2 => {
    const s = -start + (side.length + start + lip) * t
    return side.at(north ? s : side.length - s, start)
  }
  const w = (t: number) => eave(west, t, true),
    e = (t: number) => eave(east, t, false)
  const at = (t: number, u: number) => mix(w(t), e(t), u)
  const top = (t: number, u: number) => {
    const m = share(t)
    return edge + (ridge - edge) * (u < m ? u / m : (1 - u) / (1 - m))
  }
  return { w, e, at, top }
}

function storey(k: Kit, ring: Corner[], ends: Set<number>) {
  sweep(
    k,
    ring,
    [
      [-0.38, terrace],
      [glazing, terrace],
    ],
    'matte:#8f887c'
  )
  sweep(
    k,
    ring,
    [
      [glazing, under],
      [lip + 0.12, under],
    ].reverse() as Vec2[],
    soffit
  )
  for (let i = 1; i < ring.length; i++) {
    const a = off(ring[i - 1], glazing, 0),
      b = off(ring[i], glazing, 0)
    if (ends.has(i)) continue
    // At a sharp corner the set-back line turns round. The next pane covers that piece.
    const [p, q] = [ring[i - 1].p, ring[i].p]
    if ((b[0] - a[0]) * (q[0] - p[0]) + (b[2] - a[2]) * (q[1] - p[1]) <= 0) continue
    front(k, [a[0], a[2]], [b[0], b[2]], (w) => {
      if (w < 0.05) return
      pane(k, 0, terrace, 0, w, under - terrace, panes[(i * 5 + (i >> 2)) % panes.length])
      k.box(0, (terrace + under) / 2, 0.02, 0.07, under - terrace, 0.1, frame)
      k.box(w / 2, i % 3 ? 11.5 : 10.35, 0.02, w, 0.06, 0.07, frame)
      k.box(w / 2, terrace + 0.08, 0.02, w, 0.16, 0.08, frame)
    })
  }
}

/** Pale panels between dark bars in the middle of the north end. */
function panels(k: Kit, a: Vec2, b: Vec2) {
  front(k, a, b, (w) => {
    const l = w * 0.28,
      r = w * 0.8,
      u = (r - l) / 6,
      h = under - terrace
    pane(k, 0, terrace, 0, l, h, panes[2])
    pane(k, r, terrace, 0, w - r, h, panes[5])
    pane(k, l, terrace, 0.02, r - l, h, 'enamel:#a9b8bf')
    for (let i = 0; i <= 6; i++) k.box(l + i * u, terrace + h / 2, 0.03, i === 3 ? 0.12 : 0.055, h, 0.05, frame)
    for (let i = 1; i < 4; i++) k.box((l + r) / 2, terrace + (h * i) / 4, 0.03, r - l, 0.055, 0.05, frame)
    for (const x of [0.05, l * 0.5, (r + w) / 2, w - 0.05])
      k.box(x, terrace + h / 2, 0.02, 0.07, h, 0.08, frame)
  })
}

/** Handrail on bent posts inside the coping. */
export function guard(k: Kit, line: Corner[], base: number, back = 0) {
  for (let i = 0; i < line.length; i++) {
    const a = line[i]
    if (i) {
      const b = line[i - 1]
      k.rod(...off(a, -0.14 - back, base + 0.55), ...off(b, -0.14 - back, base + 0.55), 0.026, rail, 4)
      k.rod(...off(a, -0.24 - back, base + 0.27), ...off(b, -0.24 - back, base + 0.27), 0.014, rail, 3)
    }
    if (i % 2) continue
    k.rod(...off(a, -0.3 - back, base - 0.02), ...off(a, -0.27 - back, base + 0.36), 0.02, rail, 3)
    k.rod(...off(a, -0.27 - back, base + 0.36), ...off(a, -0.14 - back, base + 0.55), 0.02, rail, 3)
  }
}

/** Louvred cone on a round upstand. */
function vent(k: Kit, x: number, y: number, z: number) {
  const pale = 'metal:#e2e5e3'
  k.cyl(x, y + 0.2, z, 0.56, 0.56, 1.1, 'metal:#c0c7c8', 12)
  k.cyl(x, y + 0.8, z, 0.6, 0.6, 0.08, pale, 12)
  k.cyl(x, y + 1.68, z, 0.33, 0.46, 1.7, 'metal:#aeb6b7', 10)
  for (let i = 0; i < 8; i++) {
    const r = 0.52 - i * 0.0186
    k.cyl(x, y + 0.93 + i * 0.208, z, r - 0.03, r, 0.085, pale, 10)
  }
  k.cyl(x, y + 2.56, z, 0.36, 0.38, 0.07, pale, 10)
}

function drum(k: Kit, [x, z]: Vec2, y: number) {
  const n = 24,
    r = 1.75,
    top = y + 1.75
  const rim = (i: number, d: number): Vec2 => {
    const a = (i / n) * Math.PI * 2
    return [x + d * Math.sin(a), z - d * Math.cos(a)]
  }
  for (let i = 0; i < n; i++) {
    // Clockwise from north. Ribbed glass from the north-west round to the south-east.
    const lit = i < 10 || i > 21
    front(k, rim(i + 1, r), rim(i, r), (w) => {
      pane(k, 0, y - 0.8, 0, w, top - y + 0.8, lit ? 'glass:#9fb7ae' : 'metal:#9aa5a9')
      pane(k, -0.015, y - 0.8, 0.02, 0.03, top - y + 0.8, lit ? frame : seam)
      if (!lit) return
      pane(k, 0, y - 0.8, 0.015, w, 1.0, 'metal:#59636a')
      pane(k, 0, top - 0.14, 0.015, w, 0.14, 'metal:#59636a')
    })
    const [a, b] = [rim(i, r + 0.26), rim(i + 1, r + 0.26)]
    const peak: Point = [x, top + 0.42, z]
    k.tri([b[0], top + 0.05, b[1]], [a[0], top + 0.05, a[1]], peak, sheet)
    k.rod(a[0], top + 0.055, a[1], ...peak, 0.018, seam, 4)
    k.rod(a[0], top + 0.02, a[1], b[0], top + 0.02, b[1], 0.055, roll, 6)
    const [c, d] = [rim(i, r - 0.02), rim(i + 1, r - 0.02)]
    quad(k, [a[0], top, a[1]], [b[0], top, b[1]], [d[0], top, d[1]], [c[0], top, c[1]], soffit)
  }
  k.box(x + 0.2, top + 0.43, z, 0.95, 0.16, 0.95, 'enamel:#d5dad9')
  k.box(x + 0.2, top + 0.52, z, 0.75, 0.03, 0.75, 'glass:#8ea5a8')
}

export function roof(
  k: Kit,
  west: Side,
  east: Side,
  ring: Corner[],
  corners: Record<'nw' | 'sw' | 'se' | 'ne', number>
) {
  const { w, e, at, top } = plan(west, east)
  // The four corners split the ring into west, south, east and north.
  const northEnd = new Set<number>()
  for (let i = corners.ne + 1; i < ring.length; i++) northEnd.add(i)
  storey(k, ring, northEnd)
  const corner = (i: number): Vec2 => {
    const p = off(ring[i], glazing, 0)
    return [p[0], p[2]]
  }
  panels(k, corner(corners.ne), corner(ring.length - 1))

  // Roll and gutter. The south end is an open verge without a roll.
  for (let i = 1; i < ring.length; i++) {
    if (i > corners.sw && i <= corners.se) continue
    const a = ring[i - 1],
      b = ring[i]
    k.rod(...off(a, lip, eaves), ...off(b, lip, eaves), 0.24, roll, 8)
    sweep(
      k,
      [a, b],
      [
        [lip - 0.1, eaves + 0.02],
        [start - 0.05, eaves + 0.02],
      ],
      gutter
    )
  }
  for (const i of [corners.nw, corners.ne, corners.sw, corners.se]) {
    const [x, y, z] = off(ring[i], lip, eaves)
    k.ball(x, y, z, 0.235, 0.235, 0.235, roll)
  }

  // Slopes in strips along the seams, which run square to the building.
  const rows = 112
  const peak = at(apex, share(apex)),
    nw = w(0),
    ne = e(0)
  const crown = (t: number, east: boolean): Point => {
    if (t < apex) {
      const p = mix(east ? ne : nw, peak, t / apex)
      return [p[0], edge + ((ridge - edge) * t) / apex, p[1]]
    }
    const p = at(t, share(t))
    return [p[0], ridge, p[1]]
  }
  const low = (p: Vec2): Point => [p[0], edge, p[1]]
  const stops = [...Array.from({ length: rows + 1 }, (_, i) => i / rows), apex].sort((a, b) => a - b)
  stops.forEach((t, i) => {
    const a = low(w(t)),
      b = crown(t, false),
      c = crown(t, true),
      d = low(e(t))
    if (i && i < stops.length - 1 && t !== apex) {
      k.rod(a[0], a[1] + 0.012, a[2], b[0], b[1] + 0.012, b[2], 0.02, seam, 4)
      k.rod(c[0], c[1] + 0.012, c[2], d[0], d[1] + 0.012, d[2], 0.02, seam, 4)
    }
    if (!i) return
    const s = stops[i - 1]
    quad(k, low(w(s)), a, b, crown(s, false), sheet)
    quad(k, crown(s, true), c, d, low(e(s)), sheet)
  })
  // Hipped north end, with its seams down to the short eaves.
  const tip: Point = [peak[0], ridge, peak[1]]
  k.tri(low(ne), low(nw), tip, 'metal:#929ea4')
  const hip = (u: number): Point => {
    const m = share(apex)
    const t = u < m ? u / m : (1 - u) / (1 - m),
      p = mix(nw, ne, u),
      q = mix(mix(nw, ne, m), peak, t)
    return [p[0] + q[0] - mix(nw, ne, m)[0], edge + (ridge - edge) * t, p[1] + q[1] - mix(nw, ne, m)[1]]
  }
  for (let i = 1; i < 26; i++) {
    const p = mix(nw, ne, i / 26)
    const q = hip(i / 26)
    k.rod(p[0], edge + 0.012, p[1], q[0], q[1] + 0.012, q[2], 0.02, seam, 4)
  }
  for (const p of [nw, ne]) k.rod(p[0], edge + 0.02, p[1], tip[0], tip[1] + 0.02, tip[2], 0.045, seam, 6)

  // The raised strip.
  const n = 46
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => crown(apex + ((1 - apex) * j) / n, true))
    k.rod(a[0], a[1] + 0.04, a[2], b[0], b[1] + 0.04, b[2], 0.2, roll, 8)
  }
  for (const t of [apex, 1]) k.ball(crown(t, true)[0], ridge + 0.04, crown(t, true)[2], 0.2, 0.2, 0.2, roll)

  south(k, { at, top }, corner(corners.sw), corner(corners.se))

  for (const [t, u] of vents) {
    const p = at(t, u)
    vent(k, p[0], top(t, u), p[1])
  }
  drum(k, at(...lantern), top(...lantern))
  // Rooflights beside the bends of the strip and on both slopes.
  for (const [t, u, l, d] of [
    [0.265, 0.45, 1.9, 0.7],
    [0.66, 0.585, 1.9, 0.7],
    [0.2, 0.75, 0.9, 1.6],
    [0.69, 0.26, 0.9, 1.6],
  ]) {
    const p = at(t, u),
      q = at(t, u + 0.02),
      fall = Math.atan2(top(t, u) - top(t, u + 0.02), Math.hypot(q[0] - p[0], q[1] - p[1]))
    k.at(p[0], top(t, u), p[1], yawOf(p, q), () => {
      k.box(0, 0.12, 0, d, 0.2, l, 'metal:#5d676b', 0, 0, -fall)
      k.box(0, 0.24, 0, d - 0.14, 0.03, l - 0.14, 'glass:#8aa0a4', 0, 0, -fall)
    })
  }
}

// The south end is seen from the Faculty of Law. No photograph shows it. The
// roof is cut off square there in the 2022 surface and in the view of 2006.
function south(k: Kit, { at, top }: Pick<ReturnType<typeof plan>, 'at' | 'top'>, sw: Vec2, se: Vec2) {
  const stops = [0, 0.14, 0.28, share(1), 0.61, 0.8, 1]
  for (let i = 1; i < stops.length; i++) {
    const [u, v] = [stops[i - 1], stops[i]]
    const [a, b] = [at(1, u), at(1, v)],
      [c, d] = [mix(sw, se, u), mix(sw, se, v)],
      [y, t] = [top(1, u), top(1, v)]
    const drop = 0.24
    quad(
      k,
      [a[0], y - drop, a[1]],
      [b[0], t - drop, b[1]],
      [b[0], t + 0.02, b[1]],
      [a[0], y + 0.02, a[1]],
      roll
    )
    quad(
      k,
      [c[0], y - drop, c[1]],
      [d[0], t - drop, d[1]],
      [b[0], t - drop, b[1]],
      [a[0], y - drop, a[1]],
      soffit
    )
    // The wall above the glass, up to the slope.
    quad(k, [c[0], under, c[1]], [d[0], under, d[1]], [d[0], t - drop, d[1]], [c[0], y - drop, c[1]], panes[2])
    k.rod(d[0], under, d[1], d[0], t - drop, d[1], 0.045, frame, 4)
  }
  k.rod(sw[0], under, sw[1], se[0], under, se[1], 0.07, frame, 4)
}

/** Rainwater head like half a drum, on a round pipe with square collars. */
export function rainwater(k: Kit) {
  const iron = 'metal:#454d52',
    y = 9.05
  const n = 8,
    r = 0.36,
    z = 0.27
  const arc = (i: number): Vec2 => [
    -r * Math.cos((i * Math.PI) / n),
    y - r * 0.86 * Math.sin((i * Math.PI) / n),
  ]
  for (let i = 0; i < n; i++) {
    const [a, b] = [arc(i), arc(i + 1)]
    k.tri([0, y, z], [a[0], a[1], z], [b[0], b[1], z], iron)
    quad(k, [a[0], a[1], z], [a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], z], iron)
  }
  k.box(0, y + 0.02, z / 2, r * 2 + 0.05, 0.04, z + 0.03, iron)
  k.cyl(0, y + 0.03, 0.1, 0.19, 0.19, 0.18, iron, 14, Math.PI / 2)
  k.rod(0, -0.35, 0.13, 0, y - 0.3, 0.13, 0.055, iron, 8)
  for (const v of [8.6, 7.6, 5.65, 3.8, 1.95, 0.25]) {
    k.box(0, v, 0.115, 0.17, 0.17, 0.2, iron)
    k.box(0, v, 0.02, 0.24, 0.12, 0.04, iron)
  }
}
