import { region } from '../../geo/region'
import type { Kit } from '../kit'
import { pavementEdge } from '../pavementEdge'
import { roadSection } from './roadSection'

type Point = [number, number, number]
type Painter = Pick<Kit, 'tri'> & Partial<Pick<Kit, 'groundWall'>>
type Top = (a: Point, b: Point, c: Point, d: Point) => void

// Hugh Venables, 20 Feb 2015, https://www.geograph.org.uk/photo/4368648.
// The lime stands in a single broad asphalt walk. Keep the two mapped axes
// and meet the north edge of the eastbound footway at Region's footway level.
const bank = region.roads.find((f) => f.id === 'w1416242908')!
function mix(a: Point, b: Point, t: number): Point {
  return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), a[2] + t * (b[2] - a[2])]
}

export function chestertonWalk(
  index: number,
  a: Point,
  backA: Point,
  backB: Point,
  b: Point,
  finish: string,
  k?: Painter,
  emit?: Top
) {
  const east = roadSection(bank, 4)
  const west = roadSection(bank, 3)
  const start = east.point(1, -east.half, -0.021)
  const bend = east.point(0, -east.half, -0.021)
  const end = west.point(0, -west.half, -0.021)
  // X decreases along both kerb spans. Split exactly at the bank mitre.
  // Taper to the existing pavement beyond the photograph at either end.
  function row(x: number) {
    const t = (x - backA[0]) / (backB[0] - backA[0])
    const kerb = mix(a, b, t)
    const back = mix(backA, backB, t)
    const [p, q] = x > bend[0] ? [start, bend] : [bend, end]
    const bankEdge = mix(p, q, (x - p[0]) / (q[0] - p[0]))
    const join = Math.max(0, Math.min(1, (x - 249) / 7, (start[0] + 4 - x) / 4))
    const rear = mix(back, bankEdge, join)
    const width = Math.hypot(rear[0] - kerb[0], rear[2] - kerb[2])
    const at = (d: number) => mix(kerb, rear, d / width)
    // Widen the cut around the flared lime at (292, -1052.2). Its foot
    // projects 0.58 m from the bank edge along these skew sections.
    // Keep the estimated soil lip on this side of the river path.
    const dx = x - 292.14
    const foot = Math.abs(dx) < 0.72
    const depth = 0.58 - dx * 0.16
    const radius = foot ? Math.sqrt(0.72 ** 2 - dx ** 2) * (0.97 + 0.06 * Math.sin(x * 31)) : 0
    // Estimate the worn margin, the transverse patch and the warmer
    // longitudinal reinstatement from the view west toward the office.
    return {
      kerb,
      margin: at(0.056 + 0.016 * Math.sin(x * 7)),
      inner: at(width * 0.38),
      outer: at(width - (foot ? depth + radius : 0.39)),
      seam: at(width - (foot ? Math.max(0.015, depth - radius) : 0.07)),
      rear,
      join,
    }
  }
  function strip(p: Point, q: Point, r: Point, s: Point, material: string) {
    emit?.(p, q, r, s)
    if (!k) return
    const grit = material.startsWith('looseGravel:')
    const uv = ([x, , z]: Point): [number, number] => [x * 0.22, -z * 0.22]
    k.tri(p, q, r, material, grit ? [uv(p), uv(q), uv(r)] : undefined)
    k.tri(p, r, s, material, grit ? [uv(p), uv(r), uv(s)] : undefined)
  }
  // The binder splits just beyond the darker repair. Cut into the walk
  // itself so that the narrow seam cannot flicker against the asphalt.
  function crack(r: ReturnType<typeof row>) {
    const x = r.rear[0]
    const t = 0.39 + 0.046 * Math.sin(x * 25) + 0.09 * Math.sin(x * 4)
    return [mix(r.inner, r.outer, t), mix(r.inner, r.outer, t + 0.011)]
  }
  const splits = [
    303.3, 303.16, 302.8, 302.44, 302.28, 302.1, 301.96, 301.6, 301.29, 301.04, 300.55, 300.26, 299.87, 299.72,
    299.48, 299.06,
  ]
  const cuts =
    index === 1
      ? [start[0] + 4, start[0], 305, ...splits, 298.2, 297.3, bend[0], 293.15, 292.85, 292.72]
      : [292.4, 292.18, 291.93, 291.65, 291.45, 291.18, 256, 249]
  const xs = [backA[0], ...cuts.filter((x) => x < backA[0] && x > backB[0]), backB[0]]
  let p = row(xs[0])
  for (let i = 1; i < xs.length; i++) {
    const q = row(xs[i])
    const x = (xs[i - 1] + xs[i]) / 2
    const repair = x > 303.3 && x < 305 ? 'looseGravel:#645e58' : finish
    const patch = x > 297.3 && x < 298.2
    strip(p.kerb, p.margin, q.margin, q.kerb, 'asphalt:#7d7c75')
    strip(p.margin, p.inner, q.inner, q.margin, repair)
    if (x > 299.06 && x < 303.3 && (x > 301.04 || x < 300.55)) {
      const [u, v] = crack(p)
      const [s, t] = crack(q)
      strip(p.inner, u, s, q.inner, finish)
      strip(u, v, t, s, 'asphalt:#60584f')
      strip(v, p.outer, q.outer, t, finish)
    } else strip(p.inner, p.outer, q.outer, q.inner, patch ? 'asphalt:#817e77' : repair)
    const trench = x > 256 && x < start[0] ? 'asphalt:#a48e7d' : finish
    const foot = x > 291.45 && x < 292.85
    strip(p.outer, p.seam, q.seam, q.outer, foot ? 'looseGravel:#534b39' : trench)
    strip(p.seam, p.rear, q.rear, q.seam, finish)
    if (k && (p.join < 1 || q.join < 1)) pavementEdge(k, p.rear, q.rear, 'asphalt:#777673')
    p = q
  }
}
