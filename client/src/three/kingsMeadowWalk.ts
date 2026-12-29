import { rng } from '../art/pixel'
import type { Vec2 } from '../geo'
import type { Kit } from './kit'
import { gravelUV } from './regional/placeParts'

type Point = [number, number, number]
type Corner = (offset: number, y: number) => Point

// Tuck the brown roadside strip beneath the flagged w23502314. This lets
// the continuous meadow turf reach the walk without painting over either.
// Return to the full verge at the two existing Queen's Road mitres.
export function scholarsVerge(k: Kit, a: Corner, b: Corner, path: Vec2[]) {
  const y = -0.028
  const [, [x, z], [u, v]] = path
  const south = a(11, y),
    north = b(11, y)
  let left = a(0.135, y),
    right = south
  function join(l: Point, r: Point) {
    k.tri(left, right, r, 'grass:#919e60')
    k.tri(left, r, l, 'grass:#919e60')
    left = l
    right = r
  }
  const p = left,
    q = b(0.135, y)
  for (const station of [24, -78]) {
    const t = (station - south[2]) / (north[2] - south[2])
    const flags = x + ((station - z) * (u - x)) / (v - z)
    join(
      [p[0] + t * (q[0] - p[0]), y, p[2] + t * (q[2] - p[2])],
      [Math.min(flags, south[0] + t * (north[0] - south[0])), y, station]
    )
  }
  join(q, north)
}

// John Sutton, 22 February 2022, https://www.geograph.org.uk/photo/7102775.
// The warm compacted footway beside Scholars' Piece. Share each edge
// with its loose margin and taper the wear back into the existing path.
// Only the long straight north of the gate apron passes this view.
export function meadowCrossing(k: Kit, p: Point, q: Point, s: Point, t: Point, original: string) {
  if (p[2] < -10 || q[2] > -76) return false
  const random = rng(7102775)
  const span = (a: Point, b: Point, c: Point, d: Point, finish: string) => {
    const uv = ([x, , z]: Point) => gravelUV([x, z])
    if (a !== b) k.tri(a, b, c, finish, finish === original ? undefined : [uv(a), uv(b), uv(c)])
    if (c !== d) k.tri(a, c, d, finish, finish === original ? undefined : [uv(a), uv(c), uv(d)])
  }
  const at = (a: Point, b: Point, f: number, offset = 0): Point => [
    a[0] + (b[0] - a[0]) * f + offset,
    a[1],
    a[2] + (b[2] - a[2]) * f,
  ]
  const section = (z: number) => {
    const f = (z - p[2]) / (q[2] - p[2])
    const wear = Math.min(1, (z + 76) / 6, (-10 - z) / 6)
    const left = at(p, q, f)
    const right = at(s, t, f)
    if (!wear) return [left, left, right, right]
    return [
      at(p, q, f, -wear * (0.56 + random(0.37))),
      at(left, right, wear * (0.032 + random(0.095))),
      at(right, left, wear * (0.06 + random(0.11))),
      at(s, t, f, wear * (0.33 + random(0.31))),
    ]
  }
  let a = section(-10)
  span(p, s, a[3], a[0], original)
  for (let z = -11.5; z >= -76; z -= 1.5) {
    const b = section(z)
    span(a[0], a[1], b[1], b[0], 'looseGravel:#b9936c')
    span(a[1], a[2], b[2], b[1], 'aggregate:#d7ac7f')
    span(a[2], a[3], b[3], b[2], 'looseGravel:#b89872')
    a = b
  }
  span(a[0], a[3], t, q, original)
  return true
}
