import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { both, soldiers } from './brunswickParts'
import { brick, downpipe, gable, onFront, type Grade } from './parkerParts'
import { slope } from './wesleyCourt'

// The three rows of Brunswick Gardens, about 1985 to 1995 by their style. The garden side of one
// house is in https://www.onthemarket.com/details/11457935 (about 2024): pinkish brick with
// orange bricks on end over dark red frames, a balcony rail before the French window on the first
// floor, a brown gutter and a mansard of dark slates with a round-topped dormer over each window. The brick
// gable of another row in that photograph has the outline of its mansard. Eaves, breaks and ridges follow
// the 2022 height survey of the Environment Agency. Estimates: which side faces the gardens, the
// whole entrance side, and the number of houses in each row.
const bricks = 'stock:#ffdfd6',
  slates = 'slate:#7d7278',
  top = 'slate:#878186',
  frame = '#4b2a28',
  brown = '#4a342d',
  iron = 'metal:#1f2022',
  orange = { tints: ['matte:#c4774c', 'matte:#b4663f'], joint: 'matte:#b08a72', step: 0.095 }

/** Dark casements, or glazed doors with a rail across them. */
function light(k: Kit, o: Opening, lights: number, door = false) {
  const { x, w, sill, head, depth } = o,
    h = head - sill,
    y = (sill + head) / 2,
    z = 0.02 - depth
  panel(k, x, y, z, w, h, 'glass:#3d4a55', 0.95, 0.7)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.035), y, z + 0.03, 0.07, h, 0.08, frame)
    k.box(x, y + s * (h / 2 - 0.035), z + 0.03, w, 0.07, 0.08, frame)
  }
  for (let i = 0; i < lights; i++) {
    const u = x + ((i + 0.5) / lights - 0.5) * w
    if (i) k.box(x + (i / lights - 0.5) * w, y, z + 0.034, 0.08, h, 0.085, frame)
    for (const s of both) k.box(u + s * (w / lights / 2 - 0.075), y, z + 0.045, 0.05, h - 0.12, 0.05, frame)
    if (door) k.box(u, sill + h * 0.4, z + 0.045, w / lights - 0.1, 0.1, 0.05, frame)
  }
  if (!door || sill > 1.5) k.box(x, sill - 0.04, 0.03 - depth / 2, w + 0.12, 0.07, depth + 0.14, 'brick:#a86a4e')
}
function rail(k: Kit, o: Opening) {
  const w = o.w + 0.24
  for (const v of [0.08, 1.02]) k.box(o.x, o.sill + v, 0.09, w, 0.035, 0.035, iron)
  const n = Math.round(w / 0.115)
  for (let i = 0; i <= n; i++) k.box(o.x + (i / n - 0.5) * w, o.sill + 0.55, 0.09, 0.014, 0.94, 0.014, iron)
}
/** Dormer with a gently curved lead roof. */
function dormer(k: Kit, x: number, z: number, low: number, w: number, deep: number) {
  const h = 1.12,
    n = 6,
    lights = w > 1.4 ? 3 : 2,
    arc = (i: number, wide: number, y: number): [number, number] => {
      const t = (2 * i) / n - 1
      return [x + (t * wide) / 2, y + 0.2 * (1 - t * t)]
    }
  k.box(x, low + h / 2, z - deep / 2, w, h, deep, '#5b565c')
  k.at(0, 0, z, 0, () => light(k, opening(x, w - 0.12, low + 0.06, low + h, 0.0), lights))
  for (let i = 0; i < n; i++) {
    const [a, b] = [arc(i, w, low + h), arc(i + 1, w, low + h)],
      [c, d] = [arc(i, w + 0.24, low + h + 0.07), arc(i + 1, w + 0.24, low + h + 0.07)],
      base = low + h - 0.02
    const P = ([u, y]: [number, number], v: number): Point => [u, y, v]
    k.tri(P([a[0], base], z + 0.012), P([b[0], base], z + 0.012), P(b, z + 0.012), frame)
    k.tri(P([a[0], base], z + 0.012), P(b, z + 0.012), P(a, z + 0.012), frame)
    k.tri(P(a, z + 0.1), P(b, z + 0.1), P(d, z + 0.1), '#7a7780')
    k.tri(P(a, z + 0.1), P(d, z + 0.1), P(c, z + 0.1), '#7a7780')
    k.tri(P(c, z + 0.1), P(d, z + 0.1), P(d, z - deep), '#7a7780')
    k.tri(P(c, z + 0.1), P(d, z - deep), P(c, z - deep), '#7a7780')
  }
}

export type Row = {
  w: number
  deep: number
  homes: number
  /** Heights over the ground: gutter, bend of the mansard and ridge. */
  eaves: number
  bend: number
  ridge: number
  /** Metres from the wall to the bend. */
  within: number
  /** The garden lies on the front of the frame, or behind the house. */
  garden: 'front' | 'rear'
  /** A lower range behind takes the openings of the ground floor away. */
  closed?: boolean
}

function face(k: Kit, r: Row, garden: boolean, base: number, E: number, g: number, grade: (x: number) => number) {
  const each = r.w / r.homes
  const s = each / 5.55
  for (let i = 0; i < r.homes; i++) {
    const l = i * each,
      f = grade(l + each / 2) + 0.12,
      [p, q] = [1.5 * s, 4 * s]
    const holes = garden
      ? [
          ...(r.closed ? [] : [opening(p, 1.8, f + 0.85, f + 2.25, 0.1), { ...opening(q, 1.2, f, f + 2.25, 0.1), door: true }]),
          { ...opening(p, 1.6, g + 2.95, g + 5.15, 0.1), rail: true },
          opening(q, 1.12, g + 3.7, g + 5.15, 0.1),
        ]
      : [
          { ...opening(p - 0.2, 0.98, f, f + 2.15, 0.12), front: true },
          opening(q - 0.2, 1.5, f + 0.95, f + 2.15, 0.1),
          opening(p, 1.12, g + 3.7, g + 5.05, 0.1),
          opening(q, 1.12, g + 3.7, g + 5.05, 0.1),
        ]
    brick(k, [l, 0], [l + each, 0], base, E, bricks, holes, (o) => {
      const own = o as Opening & { door?: boolean; rail?: boolean; front?: boolean }
      soldiers(k, o.x - o.w / 2 - 0.1, o.x + o.w / 2 + 0.1, o.head, orange)
      if (own.front) {
        const paint = ['#5b2423', '#24382f', '#26303f', '#5b2423'][i % 4],
          y = (o.sill + o.head) / 2
        k.box(o.x, y, -0.07, o.w - 0.1, o.head - o.sill - 0.05, 0.05, 'enamel:' + paint)
        for (const t of both) k.box(o.x + t * (o.w / 2 - 0.03), y, -0.05, 0.07, o.head - o.sill, 0.1, frame)
        k.box(o.x, o.head - 0.03, -0.05, o.w, 0.07, 0.1, frame)
        panel(k, o.x, o.head - 0.5, -0.04, 0.5, 0.5, 'glass:#4d5860', 1, 0.8)
        for (const t of both) k.box(o.x + t * 0.21, o.sill + 0.65, -0.042, 0.28, 0.75, 0.012, 'enamel:' + paint)
        k.box(o.x, o.sill - 0.07, 0.2, 1.3, 0.14, 0.44, 'stone:#a39d92')
        // A flat hood over the door.
        k.box(o.x, o.head + 0.32, 0.36, 1.5, 0.1, 0.72, brown)
        return
      }
      light(k, o, o.w > 1.3 ? 2 : own.door ? 2 : 1, own.door || own.rail)
      if (own.rail) rail(k, o)
    }) // prettier-ignore
    if (i) downpipe(k, l, 0, grade(l) + 0.02, E - 0.12, brown, true)
    // Dormers stand over the windows.
    const z = -0.14
    for (const [u, w] of [[p, garden ? 1.75 : 1.2], [q, 1.2]]) dormer(k, l + u, z, E + 0.16, w, r.within + 0.55) // prettier-ignore
  }
  k.box(r.w / 2, E - 0.03, 0.05, r.w + 0.1, 0.13, 0.16, brown)
}

/** One row of houses under a mansard, with a brick gable of the same outline at each end. */
export function mansardRow(k: Kit, r: Row, base: number, grade: Grade) {
  const g = Math.max(grade(r.w * 0.25, 0.5), grade(r.w * 0.75, 0.5)),
    [E, B, R] = [r.eaves, r.bend, r.ridge].map((y) => g + y),
    { w, deep, within: n } = r,
    P = (x: number, y: number, z: number): Point => [x, y, z],
    m = deep / 2
  face(k, r, r.garden === 'front', base, E, g, (x) => grade(x, 0.4))
  k.at(w, 0, -deep, Math.PI, () => face(k, r, r.garden === 'rear', base, E, g, (x) => grade(w - x, -deep - 0.4)))
  slope(k, slates, P(0, E, 0.02), P(w, E, 0.02), P(w, B, -n), P(0, B, -n))
  slope(k, top, P(0, B, -n + 0.05), P(w, B, -n + 0.05), P(w, R, -m), P(0, R, -m))
  slope(k, slates, P(w, E, -deep - 0.02), P(0, E, -deep - 0.02), P(0, B, -deep + n), P(w, B, -deep + n))
  slope(k, top, P(w, B, -deep + n - 0.05), P(0, B, -deep + n - 0.05), P(0, R, -m), P(w, R, -m))
  k.box(w / 2, R + 0.02, -m, w, 0.08, 0.2, 'slate:#6f696e')
  const line: Vec2[] = [[0, E], [n, B + 0.1], [m, R + 0.12], [deep - n, B + 0.1], [deep, E]] // prettier-ignore
  for (const [x, a, b] of [[w, 0, -deep], [0, -deep, 0]]) {
    brick(k, [x, a], [x, b], base, E, bricks, [opening(deep * 0.36, 0.9, g + 3.8, g + 5, 0.1)], (o) => {
      soldiers(k, o.x - o.w / 2 - 0.1, o.x + o.w / 2 + 0.1, o.head, orange)
      light(k, o, 1)
    })
    // The gable stands a brick above the slates, under a dark coping.
    gable(k, [x, a], [x, b], E - 0.01, line, bricks)
    const inner = x ? x - 0.22 : 0.22
    gable(k, [inner, b], [inner, a], E, line, bricks)
    for (let i = 1; i < line.length; i++) {
      const [[d, y], [e, v]] = [line[i - 1], line[i]],
        long = Math.hypot(e - d, v - y)
      k.box(x ? x - 0.11 : 0.11, (y + v) / 2 + 0.02, -(d + e) / 2, 0.27, 0.05, long + 0.03, brown, Math.atan2(v - y, e - d))
    }
  }
}
export { bricks as gardensBrick, brown as gardensBrown, light as gardensLight, slates as gardensSlate }

/** Low part with a flat roof behind a row, between two distances along it. */
export function flatRange(k: Kit, [l, r]: Vec2, [near, far]: Vec2, base: number, high: number, holes: Opening[], tint = bricks) {
  const parts: [Vec2, Vec2, Opening[]][] = [
    [[r, near], [r, far], []],
    [[r, far], [l, far], holes],
    [[l, far], [l, near], []],
  ] // prettier-ignore
  for (const [a, b, own] of parts)
    brick(k, a, b, base, high, tint, own, (o) => {
      soldiers(k, o.x - o.w / 2 - 0.1, o.x + o.w / 2 + 0.1, o.head, orange)
      light(k, o, o.w > 1.3 ? 2 : 1, o.sill < 0.8)
    })
  k.box((l + r) / 2, high - 0.02, (near + far) / 2, r - l - 0.06, 0.08, near - far - 0.06, '#77787a')
  k.box((l + r) / 2, high + 0.03, far, r - l + 0.1, 0.09, 0.2, brown)
  for (const x of [l, r]) k.box(x, high + 0.03, (near + far) / 2, 0.2, 0.09, near - far, brown)
}

const base = { eaves: 5.9, bend: 7.65, within: 0.95, homes: 4 }
/** The row beside the lodge, with gardens to the south. */
export const southRow = (k: Kit, site: Feature) => {
  onFront(k, site, 0, (w, foot, grade) => mansardRow(k, { ...base, w, deep: 8.9, ridge: 9.4, garden: 'front' }, foot, grade))
  return true
}
/** The row beside Midsummer Common, with gardens to the north. */
export const northRow = (k: Kit, site: Feature) => {
  onFront(k, site, 2, (w, foot, grade) => mansardRow(k, { ...base, w, deep: 7.2, ridge: 9, garden: 'front' }, foot, grade))
  return true
}
/** The row across the east side of the court. Two lower ranges stand behind it. */
export const eastRow = (k: Kit, site: Feature) => {
  onFront(k, site, 3, (w, foot, grade) => {
    const deep = 5.3,
      row: Row = { w, deep, homes: 4, eaves: 5.5, bend: 7.2, ridge: 8.4, within: 0.85, garden: 'rear', closed: true }
    mansardRow(k, row, foot, grade)
    const f = grade(w / 2, -9)
    flatRange(k, [0.05, w / 2], [-deep, -8.6], foot, f + 5.3, [1.6, 4.7, 7.8].flatMap((x) => [opening(x, 1.5, f + 0.9, f + 2.25, 0.1), opening(x, 1.1, f + 3.4, f + 4.7, 0.1)])) // prettier-ignore
    flatRange(k, [w / 2 + 0.02, w - 0.05], [-deep, -8.6], foot, f + 2.6, [1.6, 4.7, 7.8].map((x) => opening(x, 1.9, f + 0.2, f + 2.2, 0.1))) // prettier-ignore
  })
  return true
}
