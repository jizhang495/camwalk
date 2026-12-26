import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { casement, pierced, type Hole } from './franklinRange'
import { inFrame, plane, sides, type Point } from './newnhamLibrary'

// The Precincts, a house of about 1984 in the grounds of Ridley Hall. X runs
// east along its south front and +Z out of it. See blocks/w26987101.ts.
export const brick = 'brick:#e3b59c',
  tile = 'slate:#b98d7c'
const frame = 'matte:#4a3b31',
  ridgeTile = 'slate:#a87562',
  gutter = 'enamel:#2b2d2e',
  plinth = 'brick:#c0907a'
const eaves = 4.55,
  crest = 9,
  over = 0.35

/** Brown timber window with a brick sill. */
function window(k: Kit, x: number, [low, high]: [number, number], w: number, seed: number) {
  casement(k, x, low, high, w, seed, { tint: frame, z: -0.09, leaves: w > 1.3 ? 3 : w > 0.7 ? 2 : 1 })
  k.box(x, low - 0.028, -0.03, w + 0.1, 0.08, 0.18, plinth)
  // Soldier course over the head.
  k.box(x, high + 0.11, 0.004, w + 0.24, 0.215, 0.012, 'brick:#d4a189')
}
type Win = [x: number, w: number]
function front(k: Kit, w: number, base: number, high: number, ground: Win[], first: Win[], doors: number[]) {
  const low: [number, number] = [0.95, 2.1],
    up: [number, number] = [3.15, 4.2]
  const holes: Hole[] = [
    ...ground.map(([x, d]): Hole => [x - d / 2, x + d / 2, ...low]),
    ...first.map(([x, d]): Hole => [x - d / 2, x + d / 2, ...up]),
    ...doors.map((x): Hole => [x - 0.5, x + 0.5, base, 2.1]),
  ]
  pierced(k, [0, w], [base, high], holes, brick)
  ground.forEach(([x, d], i) => window(k, x, low, d, i * 5 + Math.round(w)))
  first.forEach(([x, d], i) => window(k, x, up, d, i * 7 + 2))
  for (const x of doors) {
    k.box(x, 1.05, -0.12, 1, 2.1, 0.05, '#5a3a2c')
    k.box(x, 1.5, -0.09, 0.5, 0.7, 0.02, 'glass:#56636d')
    for (const s of sides) k.box(x + s * 0.46, 1.05, -0.08, 0.08, 2.1, 0.1, frame)
    k.box(x + 0.34, 1.02, -0.07, 0.04, 0.14, 0.06, '#b8b4a8')
    k.box(x, 2.32, 0.42, 1.7, 0.09, 0.95, tile, 0.3)
    for (const s of sides) k.box(x + s * 0.72, 2.1, 0.3, 0.07, 0.07, 0.6, frame)
    k.box(x, 0.02, 0.35, 1.3, 0.1, 0.7, 'pavement:#cbc5b9')
  }
}

export function precincts(k: Kit, site: Feature) {
  inFrame(k, site, 5, 0, (p, base) => {
    const w = p[0][0],
      deep = -(p[3][1] + p[4][1]) / 2,
      far = (p[2][0] + p[3][0]) / 2,
      near = -(p[1][1] + p[2][1]) / 2,
      half = deep / 2,
      pitch = (crest - eaves) / half
    front(k, w, base, eaves, [[2.6, 1.6], [7.2, 1.6], [16.2, 1.6], [20.4, 0.9], [24.2, 1.6]], [[2.6, 1.6], [7.2, 1.6], [11.7, 0.9], [16.2, 1.6], [20.4, 0.9], [24.2, 1.6]], [11.7]) // prettier-ignore
    k.at(
      w,
      0,
      -deep,
      Math.PI,
      () =>
      front(k, w, base, eaves, [[2.6, 1.6], [6.6, 1.6], [15.2, 1.6], [24, 1.6]], [[2.6, 1.6], [6.6, 0.9], [11, 1.6], [15.2, 1.6], [19.4, 0.9], [24, 1.6]], [11, 19.4]) // prettier-ignore
    )
    k.at(far, 0, -deep, Math.PI, () => {
      pierced(k, [0, far - w], [base, 2.75], [[2.8, 4, 0.95, 2.1]], brick)
      window(k, 3.4, [0.95, 2.1], 1.2, 2)
    })
    // West gable with one broad window high up, east gable cut by a hip.
    const hip = 7.1,
      cut = (crest - hip) / pitch,
      run = 2.1
    const upright = (points: Point[]) => plane(k, points, brick)
    k.at(0, 0, -half, -Math.PI / 2, () => {
      pierced(
        k,
        [-half, half],
        [base, eaves],
        [
          [-0.6, 0.9, 3.15, 4.2],
          [1.9, 2.8, 0.95, 2.1],
        ],
        brick
      )
      window(k, 0.15, [3.15, 4.2], 1.5, 3)
      window(k, 2.35, [0.95, 2.1], 0.9, 1)
      upright([[-half, eaves, 0], [half, eaves, 0], [0, crest, 0]]) // prettier-ignore
      window(k, 0, [5.6, 6.6], 0.9, 4)
      k.box(0, 6.1, -0.02, 1, 1.1, 0.03, 'glass:#36424f')
    })
    k.at(w, 0, -half, Math.PI / 2, () => {
      k.box(0, (base + eaves) / 2, -0.15, deep, eaves - base, 0.3, brick)
      upright([[-half, eaves, 0], [half, eaves, 0], [cut, hip, 0], [-cut, hip, 0]]) // prettier-ignore
    })
    // Roof: two slopes and the half hip, each a little past its wall.
    const lip = over * pitch,
      e = eaves + 0.12
    const lift = 0.12
    for (const s of sides) {
      const z = (v: number) => (s > 0 ? v : -deep - v)
      const slope: Point[] = [
        [-0.12, e - lip, z(over)],
        [w + 0.12, e - lip, z(over)],
        [w + 0.12, hip + lift, z(-half + cut)],
        [w - run, crest + lift, -half],
        [-0.12, crest + lift, -half],
      ]
      plane(k, slope, tile)
      k.box((w - 0.05) / 2, e - lip - 0.06, z(over - 0.02), w + 0.24, 0.13, 0.03, frame)
      k.box(w / 2, e - lip - 0.11, z(over / 2 - 0.04), w + 0.2, 0.03, over - 0.08, '#cfc8ba')
      k.rod(-0.1, e - lip, z(over + 0.06), w + 0.1, e - lip, z(over + 0.06), 0.06, gutter, 8)
      for (const x of [0.5, w - 0.5]) k.rod(x, base, z(0.08), x, e - lip, z(0.08), 0.04, gutter, 6)
      // Verges of the gables.
      const l = Math.hypot(half + over, (half + over) * pitch)
      k.box(-0.13, (e - lip + crest + lift) / 2 - 0.05, z((over - half) / 2), 0.05, 0.16, l, frame, s * Math.atan(pitch)) // prettier-ignore
      // Small rooflights, seen over the wall on Newnham Walk.
      for (const x of s > 0 ? [5, 10.6, 15.8, 21.2] : [7, 18])
        k.at(x, eaves + lift + 2.6 * pitch, z(-2.6), 0, () => {
          k.box(0, 0.03, 0, 0.62, 0.08, 0.95, gutter, s * Math.atan(pitch))
          k.box(0, 0.05, 0, 0.48, 0.07, 0.8, 'glass:#33404c', s * Math.atan(pitch))
        })
    }
    plane(k, [[w + 0.12, hip + lift, -half + cut], [w + 0.12, hip + lift, -half - cut], [w - run, crest + lift, -half]], tile) // prettier-ignore
    k.box(w + 0.1, hip + lift - 0.07, -half, 0.03, 0.12, 2 * cut, frame)
    k.rod(-0.12, crest + lift, -half, w - run, crest + lift, -half, 0.09, ridgeTile, 8)
    for (const s of sides) k.rod(w - run, crest + lift, -half, w + 0.12, hip + lift, -half + s * cut, 0.08, ridgeTile, 6) // prettier-ignore
    // Lower part at the east end under a roof of its own.
    const low = 2.75,
      peak = 4.35,
      mid = -(near + deep) / 2,
      h = (deep - near) / 2,
      q = (peak - low) / h
    k.at(w, 0, -near, 0, () => {
      pierced(
        k,
        [0, far - w],
        [base, low],
        [
          [1.2, 2.2, base, 2.1],
          [3.6, 5.2, 0.95, 2.1],
        ],
        brick
      )
      window(k, 4.4, [0.95, 2.1], 1.6, 3)
      k.box(1.7, 1.05, -0.12, 1, 2.12, 0.05, '#5a3a2c')
      for (const s of sides) k.box(1.7 + s * 0.46, 1.05, -0.08, 0.08, 2.1, 0.1, frame)
    })
    k.at(far, 0, mid, Math.PI / 2, () => {
      pierced(k, [-h, h], [base, low], [[-0.6, 0.6, 0.95, 2.1]], brick)
      window(k, 0, [0.95, 2.1], 1.2, 2)
      upright([[-h, low, 0], [h, low, 0], [0, peak, 0]]) // prettier-ignore
    })
    for (const s of sides) {
      const z = (v: number) => mid + s * (h + v)
      plane(k, [[w - 0.02, low + 0.1 - 0.25 * q, z(0.25)], [far + 0.12, low + 0.1 - 0.25 * q, z(0.25)], [far + 0.12, peak + 0.1, mid], [w - 0.02, peak + 0.1, mid]], tile) // prettier-ignore
      k.box((w + far) / 2 + 0.05, low - 0.1, z(0.23), far - w + 0.1, 0.12, 0.03, frame)
      k.rod(w, low - 0.02, z(0.3), far + 0.1, low - 0.02, z(0.3), 0.05, gutter, 6)
    }
    k.rod(w, peak + 0.1, mid, far + 0.12, peak + 0.1, mid, 0.08, ridgeTile, 6)
  })
}
