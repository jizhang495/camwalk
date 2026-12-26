import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { terrain, type Kit } from '../kit'
import { raisedFootway, roadSection } from './footways'
import type { P3 } from './placeParts'

/** Metres along the way, the place on the map and the height over the ground. */
export type BackPoint = { s: number; at: Vec2; y: number }

/**
 * Back edge of the footway of a street as drawn, on the left (-1) or the right (1) of the way.
 * It has a point at each bend and at both ends of every ramp to a dropped kerb. What is paved
 * up to the footway can take its line and its height from here.
 */
export function footwayBack(id: string, side: -1 | 1, from = -Infinity, to = Infinity): BackPoint[] {
  const way = region.roads.find((f) => f.id === id)!
  const line: BackPoint[] = []
  const add = ([x, y, z]: number[]) => {
    const last = line[line.length - 1]
    const d = last ? Math.hypot(x - last.at[0], z - last.at[1]) : 1
    if (d > 0.005) line.push({ s: 0, at: [x, z], y })
  }
  let start = 0
  for (let i = 0; i < way.points.length - 1; i++) {
    const [a, b] = [way.points[i], way.points[i + 1]],
      d = Math.hypot(b[0] - a[0], b[1] - a[1]),
      first = line.length
    raisedFootway(way, i, side, roadSection(way, i), { tri() {} }, (_, backA, backB) => {
      add(backA)
      add(backB)
    })
    for (const p of line.slice(first))
      p.s = start + ((p.at[0] - a[0]) * (b[0] - a[0]) + (p.at[1] - a[1]) * (b[1] - a[1])) / d
    start += d
  }
  const cut = (p: BackPoint, q: BackPoint, s: number): BackPoint => {
    const t = (s - p.s) / (q.s - p.s)
    return {
      s,
      at: [p.at[0] + t * (q.at[0] - p.at[0]), p.at[1] + t * (q.at[1] - p.at[1])],
      y: p.y + t * (q.y - p.y),
    }
  }
  return line.flatMap((p, i) => {
    const q = line[i + 1],
      out = p.s >= from && p.s <= to ? [p] : []
    if (q) for (const s of [from, to]) if (s > p.s && s < q.s) out.push(cut(p, q, s))
    return out
  })
}

/**
 * Pave from the back of a footway to the fronts of the buildings along it. The surface follows the
 * dropped kerbs of the footway and falls a little towards the walls. Fronts run the same way as
 * the street. The first and the last point say where the paving ends, square to the footway.
 */
export function forecourt(k: Kit, back: BackPoint[], fronts: Vec2[], finish: string) {
  // Distances along the back edge, and how far a front stands behind it.
  const spans = back.slice(1).map(({ at: b }, i) => {
    const a = back[i].at,
      d = Math.hypot(b[0] - a[0], b[1] - a[1])
    return { a, d, u: (b[0] - a[0]) / d, v: (b[1] - a[1]) / d }
  })
  const starts = [0]
  for (const { d } of spans) starts.push(starts[starts.length - 1] + d)
  const project = ([x, z]: Vec2) => {
    let best = { s: 0, r: 0, off: Infinity }
    for (const [i, { a, d, u, v }] of spans.entries()) {
      const t = (x - a[0]) * u + (z - a[1]) * v,
        s = Math.min(d, Math.max(0, t)),
        r = (z - a[1]) * u - (x - a[0]) * v,
        off = Math.hypot(t - s, r)
      if (off < best.off) best = { s: starts[i] + s, r, off }
    }
    return best
  }
  const line = fronts.map(project)
  for (let i = 1; i < line.length; i++) line[i].s = Math.max(line[i].s, line[i - 1].s + 0.001)
  const [first, last] = [line[0].s, line[line.length - 1].s]
  const side = Math.sign(line.reduce((sum, { r }) => sum + r, 0))
  const stops = [...line.map(({ s }) => s), ...starts.filter((s) => s > first && s < last)].sort(
    (a, b) => a - b
  )
  const cuts = stops.flatMap((s, i) => {
    const from = stops[i - 1] ?? s,
      n = Math.max(1, Math.ceil((s - from) / 5))
    return i ? Array.from({ length: n }, (_, j) => from + ((s - from) * (j + 1)) / n) : [s]
  })
  const row = cuts.map((s) => {
    const i =
        Math.max(
          1,
          starts.findIndex((d) => d >= s)
        ) - 1,
      t = (s - starts[i]) / spans[i].d,
      j = Math.max(
        1,
        line.findIndex((p) => p.s >= s)
      ),
      [p, q] = [line[j - 1], line[j]],
      r = p.r + ((q.r - p.r) * (s - p.s)) / (q.s - p.s)
    const { a, u, v } = spans[i],
      m = s - starts[i],
      y = back[i].y + t * (back[i + 1].y - back[i].y)
    const at = (off: number, h: number): P3 => [a[0] + u * m - v * off, h, a[1] + v * m + u * off]
    // A front may stand in the footway. The edge itself lies just under the last flag.
    return [at(-0.03 * side, y - 0.003), at(side * Math.max(0, r * side), Math.max(-0.02, y - 0.036))]
  })
  terrain(k, () => {
    for (let i = 1; i < row.length; i++) {
      const [[a, b], [d, c]] = [row[i - 1], row[i]]
      const faces: [P3, P3, P3][] =
        side > 0
          ? [
              [a, b, c],
              [a, c, d],
            ]
          : [
              [a, c, b],
              [a, d, c],
            ]
      for (const face of faces) k.tri(...face, finish)
    }
  })
}
