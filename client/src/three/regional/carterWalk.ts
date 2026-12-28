import { region } from '../../geo/region'
import type { Kit } from '../kit'
import { pavementEdge } from '../pavementEdge'
import { roadSection } from './roadSection'

type Point = [number, number, number]
type Painter = Pick<Kit, 'tri'> & Partial<Pick<Kit, 'groundWall'>>
type Top = (a: Point, b: Point, c: Point, d: Point) => void

// John Sutton, Geograph 7328404, 1 Nov 2022 (streets/w3217814). The two
// left edges run in opposite directions. Use the mapped lower ramp's mitres
// and Region's cycle level, never the higher return on w4276098.
const lane = region.roads.find((f) => f.id === 'w416387004')!
const level = -0.017

export function carterWalk(
  index: number,
  a: Point,
  backA: Point,
  backB: Point,
  b: Point,
  finish: string,
  k?: Painter,
  emit?: Top
) {
  const dx = b[0] - a[0],
    dz = b[2] - a[2]
  function row(i: number, t: number, raised = false) {
    const { point, half } = roadSection(lane, i)
    const path = point(t, -half, level)
    // Share the road mitre at the bend. Project other breaks onto the kerb.
    const u = ((path[0] - a[0]) * dx + (path[2] - a[2]) * dz) / (dx * dx + dz * dz)
    const kerb: Point =
      i === 5 && t === 0 ? (index === 8 ? b : a) : [a[0] + u * dx, a[1] + u * (b[1] - a[1]), a[2] + u * dz]
    // Estimate 55 mm of paint, widening to a low half-metre splitter.
    const x = kerb[0] - path[0],
      z = kerb[2] - path[2],
      v = (raised ? 0.5 : 0.055) / Math.hypot(x, z)
    const rim: Point = raised ? [path[0], 0.04, path[2]] : path
    const walk: Point = [path[0] + x * v, rim[1] + v * (kerb[1] - rim[1]), path[2] + z * v]
    return { kerb, walk, rim, path }
  }
  function strip(p: Point, q: Point, r: Point, s: Point, material: string) {
    emit?.(p, q, r, s)
    k?.tri(p, q, r, material)
    k?.tri(p, r, s, material)
  }
  function join(p: ReturnType<typeof row>, q: ReturnType<typeof row>) {
    strip(p.kerb, p.walk, q.walk, q.kerb, finish)
    const raised = p.rim !== p.path || q.rim !== q.path
    strip(p.walk, p.rim, q.rim, q.walk, raised ? 'stone:#bcb7aa' : 'marking:#d7d4c5')
    if (raised) k?.groundWall?.(p.path, p.rim, q.rim, q.path, 'stone:#908a7f')
  }
  const bend = row(5, 0)
  if (index === 8) {
    const start = row(5, 1)
    strip(a, backA, start.path, start.kerb, finish)
    if (k) pavementEdge(k, backA, start.path)
    join(start, bend)
  } else {
    // Taper both ends of the splitter over roughly 60 cm.
    const end = row(2, 0)
    const rows = [bend, row(4, 0), row(3, 0.84, true), row(3, 0, true), row(2, 0.15, true), end]
    for (let i = 1; i < rows.length; i++) join(rows[i - 1], rows[i])
    strip(end.kerb, end.path, backB, b, finish)
    if (k) pavementEdge(k, end.path, backB)
  }
}
