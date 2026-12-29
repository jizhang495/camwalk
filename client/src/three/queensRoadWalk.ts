import type { Vec2 } from '../geo'
import type { Kit } from './kit'
import { gravelUV } from './regional/placeParts'

type Point = [number, number, number]
type Corner = (offset: number, y: number) => Point

// Queen's Road, east footpath below Garret Hostel Lane. Mr Ignavy,
// 29 July 2023, https://www.geograph.org.uk/photo/7561306. Keep the
// flag edges and return to the old verge at both ends. The extent of
// the worn ground and summer litter is estimated from the photograph.
const mix = (a: Point, b: Point, t: number): Point => [
  a[0] + t * (b[0] - a[0]),
  a[1] + t * (b[1] - a[1]),
  a[2] + t * (b[2] - a[2]),
]

function panel(k: Kit, a: Point, b: Point, c: Point, d: Point, finish: string) {
  const grain = finish.startsWith('aggregate:') || finish.startsWith('looseGravel:')
  const uv = ([x, , z]: Point) => gravelUV([x, z])
  if (a !== b) k.tri(a, b, c, finish, grain ? [uv(a), uv(b), uv(c)] : undefined)
  if (c !== d) k.tri(a, c, d, finish, grain ? [uv(a), uv(c), uv(d)] : undefined)
}

// The existing cutout holds individual leaves. Vary the drift along
// each margin and keep its grain continuous at the road bend.
function leaves(k: Kit, a: Point, b: Point, c: Point, d: Point, phase: number) {
  const at = ([x, , z]: Point): Point => [x, -0.011, z]
  const u = phase - a[2] / 8.4
  const v = phase - d[2] / 8.4
  // The cutout packs its leaves tightly along v=1. Sample a changing
  // fraction of that edge to leave gaps between small accumulations.
  const drift = (z: number) => 0.8 + 0.12 * Math.sin(z * 1.12 + phase * 9) + 0.06 * Math.cos(z * 0.63)
  const colour = 'litter:#c3c5cb'
  if (a !== b)
    k.tri(at(a), at(b), at(c), colour, [
      [u, drift(a[2])],
      [u, 0],
      [v, 0],
    ])
  if (c !== d)
    k.tri(at(a), at(c), at(d), colour, [
      [u, drift(a[2])],
      [v, 0],
      [v, drift(d[2])],
    ])
}

// w23502314 is traversed northwards. The joints step sideways between
// successive rows of flags. Lay the long edges across the walk.
export function queensRoadFlags(k: Kit, p: Point, q: Point, s: Point, t: Point) {
  const length = Math.hypot(q[0] - p[0], q[2] - p[2])
  const colour = 'flags:#aba699'
  k.tri(p, s, t, colour, [
    [0, 0],
    [1.26, 0],
    [1.26, length],
  ])
  k.tri(p, t, q, colour, [
    [0, 0],
    [1.26, length],
    [0, length],
  ])
  function row(z: number) {
    const f = (z - s[2]) / (t[2] - s[2])
    const east = mix(s, t, f)
    const west = mix(p, q, f)
    // Fade the bed out before both junctions, clear of the toucan and
    // w95406729. All distances here are perpendicular to the flags.
    const spread = Math.min(1, (-136 - z) / 4, (z + 186) / 4)
    const inset = (d: number) => mix(east, west, (d * spread) / 1.68)
    const width = 2.83 + 0.29 * Math.sin(z * 2.63) + 0.23 * Math.sin(z * 0.6)
    if (!spread) return { east, west, end: east, bed: east, edge: east, fall: east, other: west }
    const end = inset(-width)
    end[1] = -0.035
    const other = mix(west, east, ((0.34 + 0.19 * Math.cos(z * 1.1)) * spread) / 1.68)
    const edge = inset(-0.84 + 0.23 * Math.sin(z * 0.8))
    const fall = inset(0.19 + 0.27 * Math.sin(z * 1.25))
    return { east, west, end, bed: inset(-1.69), edge, fall, other }
  }
  let a = row(-136)
  for (let z = -138; z >= -186; z -= 2) {
    const b = row(z)
    panel(k, a.east, a.bed, b.bed, b.east, 'looseGravel:#978461')
    panel(k, a.bed, a.end, b.end, b.bed, 'grass:#998f54')
    leaves(k, a.edge, a.bed, b.bed, b.edge, 0.29)
    leaves(k, a.fall, a.edge, b.edge, b.fall, 0.74)
    leaves(k, a.west, a.other, b.other, b.west, 0.51)
    a = b
  }
}

// Meet the west edge of w23502314 from the road kerb, including where
// the two axes diverge. Do not paint the generic grass and asphalt here.
export function queensRoadVerge(k: Kit, a: Corner, b: Corner, path: Vec2[]) {
  const [x, z] = path[4]
  const [u, v] = path[3]
  const length = Math.hypot(u - x, v - z)
  const across = ([X, , Z]: Point) => ((X - x) * (v - z) - (Z - z) * (u - x)) / length
  const start = a(0, 0)[2],
    end = b(0, 0)[2]
  function row(station: number) {
    const t = (station - start) / (end - start)
    const at = (d: number, h: number) => mix(a(d, h), b(d, h), t)
    const origin = across(at(0, 0))
    const flags = (-0.84 - origin) / (across(at(1, 0)) - origin)
    const wear = Math.max(0, Math.min(1, (station + 190) / 4, (-129 - station) / 6))
    const left = 2.94 + wear * (1.15 + 0.14 * Math.sin(station * 0.7))
    const right = 4.83 + wear * (flags - 4.83)
    const y = -0.017 - 0.002 * wear
    const join = at(right, y)
    return {
      inner: at(0.135, -0.028),
      turf: at(left, y),
      track: at(left + 0.23 + wear * 0.09 * Math.sin(station * 2.3), y),
      cut: at(right - 0.47 + wear * 0.12 * Math.cos(station * 2.7), y),
      join,
      back: wear === 1 ? join : at(right + (11 - right) * (1 - wear), -0.028),
      leaves: at(right - 1.02 + 0.29 * Math.sin(station * 0.86), y),
      wear,
    }
  }
  const stations = [
    -129, -135, -139, -144, -149, -153, -157, -161, -163, -166, -171, -174, -178, -183, -186, -190,
  ]
  let r = row(start)
  for (const station of [...stations.filter((z) => z < start && z > end), end]) {
    const s = row(station)
    panel(k, r.inner, r.turf, s.turf, s.inner, 'grass:#879b51')
    if (r.wear || s.wear) {
      panel(k, r.turf, r.track, s.track, s.turf, 'aggregate:#998568')
      panel(k, r.track, r.cut, s.cut, s.track, 'aggregate:#b69e85')
      panel(k, r.cut, r.join, s.join, s.cut, 'looseGravel:#987f62')
      leaves(k, s.join, s.leaves, r.leaves, r.join, 0.03)
    } else panel(k, r.turf, r.join, s.join, s.turf, 'asphalt:#b8ad96')
    panel(k, r.join, r.back, s.back, s.join, 'grass:#919e60')
    r = s
  }
}
