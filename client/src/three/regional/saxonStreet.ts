import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { roadSection } from './roadSection'

type Point = [number, number, number]
type Vertex = { p: Point; uv: Vec2 }

// Saxon Street is one straight span. In Geograph 1615910 and 3988291 the
// field runs across the road, with lengthwise courses at the gutters.
// Estimate 180 by 92 mm blocks from the covers and kerb. The shared
// granite has 27 by 30 blocks in 3.45 m. Keep one UV origin at Brookside.
export function saxonSetts(
  k: Pick<Kit, 'tri'>,
  [a, b]: Vec2[],
  { d, half, bends, point }: ReturnType<typeof roadSection>,
  finish: string
) {
  const x = (a[1] - b[1]) / d,
    z = (b[0] - a[0]) / d
  function row(t: number, y: number) {
    const s = t * d
    const left = point(t, -half, y),
      right = point(t, half, y)
    const move = ([u, , v]: Point, r: number): Point => [u + x * r, y, v + z * r]
    const field = (p: Point): Vertex => ({
      p,
      uv: [((p[0] - a[0]) * x + (p[2] - a[1]) * z) * 0.71, s * 1.25],
    })
    const gutter = (p: Point, r: number): Vertex => ({ p, uv: [s * 0.71, -r * 1.25] })
    const l = move(left, 0.184),
      r = move(right, -0.276)
    return [gutter(left, 0), gutter(l, 0.184), field(l), field(r), gutter(r, -0.276), gutter(right, 0)]
  }
  // Tuck the ends just below the two skew asphalt crossings. The normal
  // road height resumes before either dropped kerb starts to rise.
  let prev = row(2.85 / d, -0.012)
  for (const t of [3.8 / d, ...(bends ?? []), 1 - 3.8 / d, 1 - 2.55 / d]) {
    const next = row(t, t > 1 - 3 / d ? -0.012 : -0.009)
    for (const i of [0, 2, 4]) {
      const p = prev[i],
        q = prev[i + 1],
        r = next[i + 1],
        s = next[i]
      k.tri(p.p, q.p, r.p, finish, [p.uv, q.uv, r.uv])
      k.tri(p.p, r.p, s.p, finish, [p.uv, r.uv, s.uv])
    }
    // Worn double yellows along both kerbs in John Sutton's views,
    // Geograph 6060341 (15 Feb 2019) and 6481161 (21 May 2020).
    if (t > 3.8 / d && t <= 1 - 3.8 / d) {
      const paint = t * d < 25 ? 'marking:#aa9255' : 'marking:#9e894c'
      for (const inset of [0.19, 0.31, -0.35, -0.23]) {
        const mark = (edge: Vertex[], r: number): Point => {
          const [u, , v] = edge[inset > 0 ? 0 : 5].p
          return [u + x * r, -0.003, v + z * r]
        }
        const p = mark(prev, inset),
          q = mark(prev, inset + 0.04)
        const r = mark(next, inset + 0.04),
          s = mark(next, inset)
        k.tri(p, q, r, paint)
        k.tri(p, r, s, paint)
      }
    }
    prev = next
  }

  // A cast cover in the lane and a gully against the south kerb in
  // Geograph 1615910. Estimate the sizes and stations from the brickwork.
  function plate(s: number, r: number, length: number, width: number, h: number, colour: string) {
    const at = (u: number, v: number): Point => [a[0] + z * u + x * v, h, a[1] - x * u + z * v]
    const p = at(s - length / 2, r - width / 2),
      q = at(s - length / 2, r + width / 2)
    const e = at(s + length / 2, r + width / 2),
      f = at(s + length / 2, r - width / 2)
    k.tri(p, q, e, colour)
    k.tri(p, e, f, colour)
  }
  plate(18.3, -1.05, 0.65, 0.94, -0.004, 'metal:#494443')
  plate(18.3, -1.05, 0.59, 0.88, 0.001, 'perforated:#635d56')
  plate(16.4, 0.73, 0.47, 0.37, 0.001, 'metal:#504c48')
  plate(16.4, 0.73, 0.41, 0.31, 0.005, 'grate:#5a5551')
}
