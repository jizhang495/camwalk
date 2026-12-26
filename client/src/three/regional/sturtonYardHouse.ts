import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pipe, ridge, sash, sill, slope, stack, type Opening, type Site } from './gwydirParts'
import { coat, face, type Coat, type Point } from './homeFinish'
import { front, run, type Item, type Run } from './sturtonYardParts'

// The pair of houses 19, 19A and 21 Sturton Street at the entrance to The
// Courtyard: washed yellow gault brick under grey slates, a wide gable to the
// gate, white sashes under rubbed pink arches, a stone string course.
// Seen on: the letting brochures named in sturtonYardParts.ts, which show the
// yard front and the gable, and the entrance on 12 September 2021 at
// https://capturingcambridge.org/sturton-town/sturton-street/17-sturton-street/
// The front to the street is on no photograph. Its openings follow the
// measured floor plans, their style repeats the yard front as an estimate.
export const cream = coat('gault:#e6d7a6'),
  gaultFront = coat('gault:#d6c58f'),
  brown = coat('gault:#a4905f'),
  slate = coat('slate:#5c5d62')
const pink = coat('gault:#dba48b'),
  stone = '#c3b396',
  white = '#f0efe9'
const lean = 0.0256
export const eaves = 5.95,
  top = 8.35,
  halfDepth = 4.3
/** The side walls run a little east of south, like the street. */
export const westWall = (v: number) => 37.12 + lean * v,
  eastWall = (v: number) => 45.95 + lean * v,
  ridgeAt = (v: number) => eastWall(v) - halfDepth,
  backWall = (v: number) => 39.51 + lean * v

/** Sash with one pane above and one below, under a low arch of pink brick. */
export const sashAt = (
  from: number,
  to: number,
  low: number,
  crown: number,
  blind?: number,
  glass?: string
): Item => ({
  from,
  to,
  low,
  top: crown,
  deep: 0.11,
  arch: 0.1,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: 1, blind, glass })
    sill(k, o, '#eceae2', 0.07, 0.12, 0.06)
    arch(k, o, 0.1)
  },
})
/** Ring of bricks on end over a segmental head. */
export function arch(k: Kit, { x, w, top: crown }: Opening, rise: number, high = 0.23) {
  const radius = (w * w) / 8 / rise + rise / 2,
    n = 8
  const line = (r: number, y: number): Vec2[] =>
    Array.from({ length: n + 1 }, (_, i) => {
      const t = (i / n - 0.5) * 2 * Math.asin((w / 2 + 0.02) / radius)
      return [x + r * Math.sin(t), y + r * Math.cos(t)]
    })
  const inner = line(radius, crown - radius),
    outerLine = line(radius + high, crown - radius)
  for (let i = 0; i < n; i++) {
    const ring = [inner[i], inner[i + 1], outerLine[i + 1], outerLine[i]]
    // The courses of the scan stand on end round the arch.
    const step = w / n
    face(
      k,
      ring.map(([a, y]): Point => [a, y, 0.012]),
      pink,
      [
        [0, i * step],
        [0, (i + 1) * step],
        [high, (i + 1) * step],
        [high, i * step],
      ]
    )
  }
}
/** Stone band at the first floor, over a wall in its own space. */
export function band(k: Kit, from: number, to: number) {
  const x = (from + to) / 2,
    w = Math.abs(to - from)
  k.box(x, 3.2, 0.03, w, 0.13, 0.08, stone)
  k.box(x, 3.27, 0.02, w, 0.03, 0.05, '#8d8a80')
}

export const westFront = (from: number, to: number) => run('west', [westWall(from), westWall(to)], from, to)
export const eastFront = (from: number, to: number) => run('east', [eastWall(from), eastWall(to)], from, to)

/** Slope of the house between two values of V, from an edge at the eaves to the ridge. */
export function houseSlope(
  k: Kit,
  s: Site,
  edge: (v: number) => number,
  crest: (v: number) => number,
  from: number,
  to: number,
  high: number,
  ends: Vec2 = [0, 0]
) {
  const out = 0.16,
    sign = Math.sign(crest(from) - edge(from)),
    fall = (high - eaves) / Math.abs(crest(from) - edge(from))
  const [a, b] = [from - ends[0], to + ends[1]]
  slope(
    k,
    s,
    [
      [edge(a) - sign * out, eaves - fall * out, a],
      [edge(b) - sign * out, eaves - fall * out, b],
      [crest(b), high, b],
      [crest(a), high, a],
    ],
    slate,
    eaves
  )
  // Black gutter on a thin board.
  const mid = (a + b) / 2,
    yaw = Math.atan(lean)
  const strip = (d: number, w: number, y: number, h: number, tint: string) =>
    k.box(edge(mid) - sign * d, y, mid, w, h, b - a, tint, 0, yaw)
  strip(out / 2, out, eaves - fall * out - 0.06, 0.1, '#24272a')
  strip(out + 0.04, 0.1, eaves - fall * out - 0.03, 0.09, '#1f2224')
}
export function houseRidge(k: Kit, from: number, to: number, high = top, at = ridgeAt) {
  ridge(k, [at(from), high - 0.03, from], [at(to), high - 0.03, to], '#5a5a5c', 0.1)
}

/** Stack with a tall stepped head, as on both of the pair. */
export function steppedStack(k: Kit, at: Vec2, along: number, across: number, low: number) {
  const brick: Coat = coat('gault:#97875d'),
    [u, v] = at
  stack(k, { x: u, z: v, wide: along, long: across, low, top: 9.42, pots: 0, brick })
  const course = (y: number, h: number, out: number) =>
    k.box(u, y + h / 2, v, along + 2 * out, h, across + 2 * out, brick.tint)
  course(9.38, 0.12, 0.05)
  course(9.5, 0.14, 0.1)
  course(9.64, 0.14, 0.15)
  k.box(u, 9.81, v, along + 0.12, 0.08, across + 0.12, '#8f887a')
}

/** Openings of the street front, taken from the plans of both floors. */
export const pairOf = (from: number, to: number, low: number, crown: number): Item[] => {
  const mid = (from + to) / 2
  return [sashAt(from, mid - 0.12, low, crown, 0.5), sashAt(mid + 0.12, to, low, crown, 0.5)]
}

/** Wall of the pair with its string course. */
export function houseWall(
  k: Kit,
  s: Site,
  r: Run,
  paint: Coat,
  items: Item[],
  { base, tops, bands = [[r.from, r.to]] }: { base?: number; tops?: Vec2[]; bands?: Vec2[] } = {},
  fittings?: (x: Run['x']) => void
) {
  front(k, s, r, { eaves, items, coats: [paint], base, tops }, (x) => {
    for (const [a, b] of bands) band(k, x(a), x(b))
    fittings?.(x)
  })
}
/** Fat black soil pipe which ends above the gutter. */
export function soilPipe(k: Kit, x: number, low: number) {
  pipe(k, x, low + 0.12, 6.62, 0.16, '#1b1d1f', 0.065)
  k.cyl(x, 6.4, 0.16, 0.085, 0.085, 0.5, '#1b1d1f', 8)
  for (const y of [1.4, 3.1, 4.6, 5.8]) k.box(x, y, 0.1, 0.18, 0.06, 0.2, '#1b1d1f')
  k.rod(x, low + 0.12, 0.16, x - 1.9, low + 0.2, 0.16, 0.06, '#1b1d1f', 7)
}
