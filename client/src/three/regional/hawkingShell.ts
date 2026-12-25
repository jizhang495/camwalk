import { CatmullRomCurve3, Vector3 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { Opening } from './hawkingPlan'
import { quad, type Point } from './sidgwickFronts'

// The curved walls of the Stephen Hawking Building. A side is a smooth line
// through the mapped corners, cut into flat pieces of about a metre. Every
// horizontal band of the building follows the same pieces at its own distance.
export type Corner = {
  p: Vec2
  /** Outward vector for one metre, longer at the corners of the building. */
  n: Vec2
  s: number
}
export type Side = {
  length: number
  at: (s: number, out?: number) => Vec2
  outward: (s: number) => Vec2
  corners: Corner[]
}
type Hole = { from: number; to: number; low: number; high: number }

const unit = (x: number, z: number): Vec2 => {
  const l = Math.hypot(x, z)
  return [x / l, z / l]
}

export function side(points: Vec2[], breaks: number[], pitch: number): Side {
  const line =
    points.length === 2
      ? points
      : new CatmullRomCurve3(points.map(([x, z]) => new Vector3(x, 0, z)))
          .getPoints(points.length * 14)
          .map((v): Vec2 => [v.x, v.z])
  const run = [0]
  for (let i = 1; i < line.length; i++)
    run.push(run[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]))
  const total = run[run.length - 1]
  const on = (s: number): Vec2 => {
    let i = 1
    while (i < line.length - 1 && run[i] < s) i++
    const t = (s - run[i - 1]) / (run[i] - run[i - 1]),
      [a, b] = [line[i - 1], line[i]]
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  }
  const outward = (s: number): Vec2 => {
    const a = on(Math.max(0, s - 0.6)),
      b = on(Math.min(total, s + 0.6))
    return unit(a[1] - b[1], b[0] - a[0])
  }
  const at = (s: number, out = 0): Vec2 => {
    const [x, z] = on(s),
      [u, v] = outward(s)
    return [x + u * out, z + v * out]
  }
  const stops = [0, ...breaks.filter((s) => s > 0 && s < total).sort((a, b) => a - b), total]
  const corners: Corner[] = []
  stops.forEach((s, i) => {
    if (i && s - stops[i - 1] < 1e-3) return
    if (i) {
      const from = stops[i - 1],
        n = Math.max(1, Math.round((s - from) / pitch))
      for (let j = 1; j < n; j++) {
        const u = from + ((s - from) * j) / n
        corners.push({ p: on(u), n: outward(u), s: u })
      }
    }
    corners.push({ p: on(s), n: outward(s), s })
  })
  return { length: total, at, outward, corners }
}

/** Turn the last corner of one side and the first of the next onto their mitre. */
export function mitre(sides: Side[]) {
  sides.forEach((a, i) => {
    const b = sides[(i + 1) % sides.length]
    const u = a.corners[a.corners.length - 1],
      v = b.corners[0]
    const k = 1 + u.n[0] * v.n[0] + u.n[1] * v.n[1]
    const n: Vec2 = [(u.n[0] + v.n[0]) / k, (u.n[1] + v.n[1]) / k]
    u.n = n
    v.n = n
  })
}

export const off = ({ p, n }: Corner, d: number, y: number): Point => [p[0] + n[0] * d, y, p[1] + n[1] * d]

/** A moulding drawn along one side. The profile climbs the outside first. */
export function sweep(k: Kit, line: Corner[], profile: Vec2[], tint: string) {
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1],
      b = line[i]
    let run = 0
    for (let j = 1; j < profile.length; j++) {
      const [d, y] = profile[j - 1],
        [e, z] = profile[j]
      const next = run + Math.hypot(e - d, z - y)
      quad(k, off(a, d, y), off(b, d, y), off(b, e, z), off(a, e, z), tint, [
        [a.s, run],
        [b.s, run],
        [b.s, next],
        [a.s, next],
      ])
      run = next
    }
  }
}

const spread = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

/**
 * Ashlar in half bond. Neighbouring stones differ a little in tint, as the
 * Ancaster stone does, and that alone shows the coursing.
 */
export function ashlar(
  k: Kit,
  line: Corner[],
  holes: Hole[],
  low: number,
  high: number,
  courses: number,
  tints: string[],
  out = 0
) {
  const rise = (high - low) / courses
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1],
      b = line[i],
      mid = (a.s + b.s) / 2
    const cut = holes.filter((h) => h.from < mid && h.to > mid)
    for (let j = 0; j < courses; j++) {
      let spans: Vec2[] = [[low + j * rise, low + (j + 1) * rise]]
      for (const h of cut)
        spans = spans.flatMap(([y, t]): Vec2[] => {
          const parts: Vec2[] = [
            [y, Math.min(t, h.low)],
            [Math.max(y, h.high), t],
          ]
          return parts.filter(([p, q]) => q - p > 1e-3)
        })
      for (const [y, t] of spans) {
        const stone = (l: Corner, r: Corner, id: number) =>
          quad(
            k,
            off(l, out, y),
            off(r, out, y),
            off(r, out, t),
            off(l, out, t),
            tints[Math.floor(spread(id * 7.13 + j * 31.7) * tints.length)],
            [
              [l.s, y],
              [r.s, y],
              [r.s, t],
              [l.s, t],
            ]
          )
        if (j % 2) stone(a, b, i)
        else {
          const half: Corner = {
            p: [(a.p[0] + b.p[0]) / 2, (a.p[1] + b.p[1]) / 2],
            n: b.n,
            s: mid,
          }
          // Keep the offset of the middle on the straight between both ends.
          half.n = [(a.n[0] + b.n[0]) / 2, (a.n[1] + b.n[1]) / 2]
          stone(a, half, i + 0.5)
          stone(half, b, i + 1.5)
        }
      }
    }
  }
}

/** The part of a side between two breaks. */
export const between = (line: Corner[], from: number, to: number) =>
  line.filter(({ s }) => s > from - 1e-3 && s < to + 1e-3)

/** Openings as holes in the ashlar, by their place along the side. */
export function holesOf(list: Opening[], place: (o: Opening) => Vec2, limits: (o: Opening) => Vec2): Hole[] {
  return list.map((o) => {
    const [from, to] = place(o),
      [low, high] = limits(o)
    return { from, to, low, high }
  })
}
