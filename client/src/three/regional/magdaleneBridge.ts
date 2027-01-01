import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'

// Magdalene Bridge, the cast-iron arch of 1823 on Bridge Street: slim balusters
// over a pierced band, one shallow arch with gilt lines on its rib, and stone
// piers at both ends.
// https://commons.wikimedia.org/wiki/File:Cambridge_Quayside_Magdalene_Bridge.jpg (22 June 2011), arch and pier
// https://www.geograph.org.uk/photo/7906682 (28 July 2023), balustrade from the road
// https://www.geograph.org.uk/photo/7068247 (5 June 2021), piers on the far bank
// The deck follows the survey. The rise of the arch, the depth of its rib and the
// pattern between the rib and the deck are estimates.
type Point = [number, number, number]
type Deck = { a: Point; b: Point; c: Point; d: Point; start: number; end: number }

const iron = 'enamel:#1e2425',
  gilt = 'metal:#b8954f',
  stone = 'stone:#c9bd9f',
  shade = 'stone:#a59a80'
/** Mapped pavements whose outer edge carries the iron balustrade. */
export const ironRails = new Set(['w1447831381', 'w1447830675'])
/** Metres from the start of the mapped bridge between the faces of its abutments. */
const from = 1.5,
  to = 16.9
export const magdaleneNorthPier = to + 0.6
/** Under side of the rib over the water, at the banks and in the middle. */
const foot = 0.45,
  crown = 2.02,
  ring = 0.26

const mix = (a: Point, b: Point, t: number, up = 0): Point => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t + up,
  a[2] + (b[2] - a[2]) * t,
]

export function ironParapet(k: Kit, a: Point, b: Point, last: boolean) {
  const run = Math.hypot(b[0] - a[0], b[2] - a[2]),
    rise = b[1] - a[1],
    pitch = Math.atan2(rise, run),
    long = Math.hypot(run, rise)
  k.at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, yawOf([a[0], a[2]], [b[0], b[2]]), () => {
    const up = (x: number) => (x / run) * rise
    const rail = (y: number, high: number, deep: number, tint = iron) =>
      k.box(0, y, 0, long + 0.01, high, deep, tint, 0, 0, pitch)
    rail(1.13, 0.06, 0.13)
    rail(1.08, 0.05, 0.07)
    rail(0.31, 0.05, 0.06)
    rail(0.04, 0.1, 0.1)
    const bars = Math.max(1, Math.round(run / 0.135))
    for (let i = 0; i < bars; i++) {
      const x = run * ((i + 0.5) / bars - 0.5)
      k.box(x, 0.69 + up(x), 0, 0.026, 0.74, 0.03, iron)
      // The heads of two neighbours close to a small arch.
      k.box(x, 1.035 + up(x), 0, 0.078, 0.05, 0.028, iron)
      k.box(x, 0.98 + up(x), 0, 0.048, 0.06, 0.028, iron)
    }
    const links = Math.max(1, Math.round(run / 0.2))
    for (let i = 0; i < links; i++) {
      const x = run * ((i + 0.5) / links - 0.5)
      for (const turn of [-1, 1])
        k.box(x, 0.19 + up(x), 0, 0.27, 0.03, 0.03, iron, 0, 0, turn * 0.8)
      k.box(x, 0.19 + up(x), 0, 0.075, 0.075, 0.034, iron, 0, 0, Math.PI / 4)
    }
    const posts = Math.max(1, Math.round(run / 2.1))
    for (let i = 0; i < posts + (last ? 1 : 0); i++) {
      const x = run * (i / posts - 0.5)
      k.box(x, 0.53 + up(x), 0, 0.09, 1.16, 0.09, iron)
    }
  })
}

/** Arch, spandrels and piers under one outer edge of the deck. */
export function ironSpan(k: Kit, deck: Deck[], left: boolean) {
  const edge = deck.map((s) => (left ? { p: s.a, q: s.d, in: s.b, ...s } : { p: s.b, q: s.c, in: s.a, ...s }))
  const at = (s: number): Point => {
    const e = edge.find(({ end }) => s <= end) ?? edge[edge.length - 1]
    return mix(e.p, e.q, (s - e.start) / (e.end - e.start))
  }
  const first = edge.find(({ start }) => start >= 0)
  if (!first) return
  const { p, in: inner } = first,
    wide = Math.hypot(inner[0] - p[0], inner[2] - p[2]),
    // Outwards from the deck.
    [u, v] = [(p[0] - inner[0]) / wide, (p[2] - inner[2]) / wide]
  const n = 22
  const soffit = (t: number) => crown - (crown - foot) * (2 * t - 1) ** 2
  const place = (t: number, y: number, out: number): Point => {
    const [x, , z] = at(from + (to - from) * t)
    return [x + u * out, y, z + v * out]
  }
  const top = (t: number) => at(from + (to - from) * t)[1] - 0.02
  const quad = (a: Point, b: Point, c: Point, d: Point, tint: string) => {
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
  }
  for (let i = 0; i < n; i++) {
    const [t, w] = [i / n, (i + 1) / n],
      [lo, hi] = [soffit(t), soffit(w)],
      [lt, ht] = [Math.min(lo + ring, top(t)), Math.min(hi + ring, top(w))]
    // Web between the rib and the deck, the rib before it, and the under side.
    quad(place(t, lt - 0.02, 0.02), place(w, ht - 0.02, 0.02), place(w, top(w), 0.02), place(t, top(t), 0.02), iron)
    quad(place(t, lo, 0.1), place(w, hi, 0.1), place(w, ht, 0.1), place(t, lt, 0.1), iron)
    quad(place(t, lt, 0.1), place(w, ht, 0.1), place(w, ht, 0.02), place(t, lt, 0.02), iron)
    quad(place(t, lo, -0.4), place(w, hi, -0.4), place(w, hi, 0.1), place(t, lo, 0.1), iron)
    quad(place(t, lo, -0.4), place(w, hi, -0.4), place(w, top(w) - 0.2, -0.4), place(t, top(t) - 0.2, -0.4), iron)
    for (const y of [0.03, ring - 0.03])
      k.rod(...place(t, lo + y, 0.105), ...place(w, hi + y, 0.105), 0.013, gilt, 4)
    // Outer beam of the deck with one gilt line.
    k.rod(...place(t, top(t) - 0.17, 0.045), ...place(w, top(w) - 0.17, 0.045), 0.012, gilt, 4)
    quad(place(t, top(t) - 0.14, 0.045), place(w, top(w) - 0.14, 0.045), place(w, top(w) + 0.02, 0.045), place(t, top(t) + 0.02, 0.045), iron)
    quad(place(t, top(t) - 0.14, 0.045), place(w, top(w) - 0.14, 0.045), place(w, top(w) - 0.14, 0.02), place(t, top(t) - 0.14, 0.02), iron)
  }
  // Gilt arcs in the corners of the web, where it is deep enough to show them.
  for (const end of [0, 1])
    for (const c of [0.03, 0.1, 0.17]) {
      const t = end ? 1 - c : c,
        low = soffit(t) + ring + 0.05,
        high = top(t) - 0.24
      if (high - low < 0.12) continue
      const r = Math.min(0.42, (high - low) * 0.75) / (to - from)
      for (let j = 0; j < 6; j++) {
        const point = (i: number): Point => {
          const a = (i / 6) * Math.PI
          return place(t + r * Math.cos(a), Math.max(low + (high - low) * Math.sin(a), soffit(t + r * Math.cos(a)) + ring), 0.032)
        }
        k.rod(...point(j), ...point(j + 1), 0.012, gilt, 4)
      }
    }
  // Stone piers at both ends, with a quatrefoil in a sunk round towards the river.
  const yaw = Math.atan2(u, v)
  for (const s of [from - 0.6, magdaleneNorthPier]) {
    const [x, y, z] = at(s),
      out = 0.24
    k.at(x + u * out, 0, z + v * out, yaw, () => {
      k.box(0, (y - 0.5) / 2, 0, 0.98, y + 0.5, 0.72, shade)
      k.box(0, y + 0.55, 0, 0.84, 1.12, 0.6, stone)
      k.box(0, y + 0.06, 0, 0.92, 0.14, 0.68, stone)
      k.box(0, y + 1.17, 0, 0.98, 0.13, 0.74, stone)
      k.box(0, y + 1.27, 0, 0.8, 0.08, 0.56, stone)
      for (const side of [-1, 1]) {
        k.cyl(0, y + 0.62, side * 0.302, 0.27, 0.27, 0.02, shade, 20, Math.PI / 2)
        for (const [i, j] of [
          [0, 1],
          [0, -1],
          [1, 0],
          [-1, 0],
        ])
          k.cyl(i * 0.095, y + 0.62 + j * 0.095, side * 0.313, 0.085, 0.085, 0.02, stone, 12, Math.PI / 2)
      }
    })
  }
}

/** Stone abutments below the whole width of the deck. */
export function abutments(k: Kit, deck: Deck[]) {
  for (const s of [from - 0.75, to + 0.75]) {
    const e = deck.find(({ end }) => s <= end) ?? deck[deck.length - 1],
      t = (s - e.start) / (e.end - e.start),
      [p, q] = [mix(e.a, e.d, t), mix(e.b, e.c, t)],
      span = Math.hypot(q[0] - p[0], q[2] - p[2]),
      [u, v] = [(q[0] - p[0]) / span, (q[2] - p[2]) / span],
      high = Math.min(p[1], q[1]) - 0.3
    // Four faces of a block from the bed of the river to the deck.
    const foot = [
      [-1.7, -0.75],
      [span + 1.7, -0.75],
      [span + 1.7, 0.75],
      [-1.7, 0.75],
    ].map(([along, out]) => [p[0] + u * along - v * out, p[2] + v * along + u * out])
    for (const [i, [x, z]] of foot.entries()) {
      const [X, Z] = foot[(i + 1) % 4]
      k.tri([x, -0.6, z], [X, -0.6, Z], [X, high, Z], 'stone:#9d9684')
      k.tri([x, -0.6, z], [X, high, Z], [x, high, z], 'stone:#9d9684')
    }
  }
}
