import type { Vec2 } from '../../geo'
import { opening, panel, stroke, type Opening } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import {
  band,
  barred,
  barredHole,
  bars as windowGrid,
  both,
  brick,
  cap,
  cornice,
  course,
  darkBrick,
  eaves,
  farTiles,
  flat,
  grille,
  hipped,
  lead,
  metal,
  newBrick,
  newTiles,
  oldTiles,
  onMap,
  pane,
  reveal,
  shade,
  spread,
  steelWindow,
  stone,
  stoneDoor,
  tiled,
  timber,
  volume,
  wall,
  weathered,
} from './universityLibraryParts'
import {
  depth,
  extensionWalls,
  flatLinks,
  front,
  libraryOrigin,
  libraryPoint,
  libraryYaw,
  linkBack,
  linkEnd,
  northWing as north,
  rangeCorners,
  sideWalls,
  southPorch as porch,
  southWing as south,
} from './libraryPlan'
import { sheet, type P3 } from './placeParts'

// The long ranges of the University Library, its two lower wings, the west
// extension and the roofs inside. Heights are metres above the drive. The front
// comes from dated photographs, the roofs from the 2019 surface survey.
const eave = 16.75,
  ridge = 21.1,
  over = 1.1
const bay = 2.81,
  pavilion = 0.16

/** Corners of a slope on the north side, or their reflection on the south side. */
const mirrored = (s: number, ring: P3[]) => (s > 0 ? ring : [ring[1], ring[0], ...ring.slice(2).reverse()])
const point = (u: number, v: number, y: number): P3 => {
  const [x, z] = libraryPoint(u, v)
  return [x, y, z]
}

/** Stone foot of a wall: a plinth and a sill course. */
function foot(k: Kit, w: number, base: number, doors: Vec2[] = []) {
  course(k, w, [base, 0.92], [0.02, 0.26], stone, doors)
  course(k, w, [0.91, 1.03], [0.01, 0.2], weathered, doors)
  course(k, w, [1.13, 1.31], [0, 0.12], stone, doors)
}

/** Everything above the strips: frieze, cornice, set-back wall and eaves. */
function crown(k: Kit, w: number, ends: Vec2 = [0, 0]) {
  const back = -0.35
  // The frieze reaches a centimetre below the heads of the strips.
  k.box(0, 14.945, -0.02, w, 0.67, 0.12, stone)
  cornice(k, w, 15.28, ends)
  const n = Math.max(2, Math.round(w / 1.4))
  k.at(0, 0, back, 0, () => {
    flat(k, [-w / 2, w / 2], [15.6, eave], 0, brick, 0.8, 0.45)
    for (let i = 0; i < n; i++) panel(k, ((i + 0.5) / n - 0.5) * w, 16.2, 0.006, 0.62, 0.3, shade)
  })
}

/**
 * Tall front with a row of ten or eleven window strips between two shallow end
 * pavilions, each with a slit. Doors and lost ground windows are given along the wall.
 */
function longWall(k: Kit, w: number, base: number, n: number, ends: Vec2, door?: number, skip: number[] = []) {
  const main = n * bay,
    side = (w - main) / 2
  const at = (i: number) => (i - (n - 1) / 2) * bay
  const all = Array.from({ length: n }, (_, i) => i)
  const strips = all.map((i) => opening(at(i), 1.38, 4.34, 14.62, 0.42))
  const low = all.filter((i) => !skip.includes(i)).map((i) => barredHole(at(i), 1.38, 1.5, 1.54))
  foot(k, main, base, door === undefined ? [] : [[door, 1]])
  wall(k, main, [0.9, 3.5], brick, low)
  for (const o of low) barred(k, o.x, o.sill, o.w, o.head - o.sill)
  if (door !== undefined) stoneDoor(k, door, 0, 1, 2.3)
  band(k, main, [3.45, 3.88, 4.3])
  wall(k, main, [4.2, 14.65], brick, strips)
  for (const o of strips) steelWindow(k, o, 4, 28, { heavy: 7 })
  crown(k, main)
  // A bracket on the frieze at each pier.
  for (let i = 0; i <= n; i++) {
    const x = (i - n / 2) * bay
    k.box(x, 14.86, 0.09, 0.34, 0.34, 0.16, stone)
    k.box(x, 15.1, 0.14, 0.46, 0.18, 0.28, stone)
  }
  for (const s of both)
    k.at((s * (main + side)) / 2, 0, pavilion, 0, () => {
      const slit = opening(s * (side / 2 - 1.5), 0.5, 4.34, 14.62, 0.4)
      const x = -s * (side / 2)
      foot(k, side, base)
      wall(k, side, [0.9, 14.65], brick, [slit])
      flat(k, [slit.x - 0.25, slit.x + 0.25], [4.34, 14.62], -0.39, pane, 1, 0.75)
      for (let i = 0; i <= 28; i++)
        panel(k, slit.x, 4.36 + (i * 10.24) / 28, -0.37, 0.5, i % 7 ? 0.034 : 0.07, metal)
      for (const t of both) panel(k, slit.x + t * 0.22, 9.48, -0.368, 0.06, 10.28, metal)
      k.box(x + s * 0.02, 7.7, -pavilion / 2, 0.05, 13.8, pavilion, brick)
      band(k, side, [3.45, 3.88, 4.3])
      crown(k, side, s < 0 ? [ends[0], 0] : [0, ends[1]])
    })
  eaves(k, w, { y: eave, over, back: -0.35 })
}

/** The two long blocks, the recesses beside the porch and the ends above the links. */
export function fronts(k: Kit, podium: number) {
  k.at(libraryOrigin[0], 0, libraryOrigin[1], libraryYaw, () => {
    for (const s of both) {
      const w = front.end - front.recess,
        mid = (s * (front.end + front.recess)) / 2
      k.at(mid, 0, 0, 0, () => longWall(k, w, -0.3, 10, [1, 1], -s * 11.35, [s > 0 ? 0 : 9]))
      // Recess, with three windows on each floor.
      const r = front.recess - front.porch
      k.at((s * (front.recess + front.porch)) / 2, 0, depth.recess, 0, () => {
        const xs = [-2.2, 0, 2.2]
        const lower = xs.map((x) => opening(x, 1.12, 4.85, 7.3, 0.24)),
          upper = xs.map((x) => opening(x, 1.12, 10.98, 12.85, 0.24))
        wall(k, r, [podium - 0.3, 14.65], brick, [...lower, ...upper])
        for (const o of lower) steelWindow(k, o, 4, 8, { heavy: 5 })
        for (const o of upper) steelWindow(k, o, 4, 7, { heavy: 4, sill: false })
        k.box(0, 10.9, 0.03, r, 0.16, 0.14, stone)
        for (const x of [-1.1, 1.1]) panel(k, x, 10.4, 0.004, 0.23, 0.2, shade)
        band(k, r, [3.45, 3.88, 4.3])
        crown(k, r)
        eaves(k, r, { y: 16.6, over, back: -0.35, ends: [0, 0] })
      })
      // Return of the long block, and the wall over the link.
      k.at(s * front.recess, 0, (depth.recess + pavilion) / 2, (-s * Math.PI) / 2, () => {
        const d = pavilion - depth.recess
        flat(k, [-d / 2, d / 2], [podium - 0.3, 15.6], 0, brick)
        band(k, d, [3.45, 3.88, 4.3])
        k.box(0, 14.95, -0.02, d, 0.66, 0.12, stone)
      })
      const long = -depth.court + (s < 0 ? 1.9 : 0.6)
      k.at(s * front.end, 0, pavilion - long / 2, (s * Math.PI) / 2, () => {
        flat(k, [-long / 2, long / 2], [-0.3, 14.7], 0, brick)
        // The front corner shows down to the ground, as the link stands behind it.
        const corner = pavilion - depth.link
        k.at(-s * ((long - corner) / 2), 0, 0, 0, () => {
          foot(k, corner, -0.3)
          band(k, corner, [3.45, 3.88, 4.3])
        })
        crown(k, long, s > 0 ? [2, 0] : [0, 2])
        eaves(k, long, { y: eave, over, back: -0.35 })
      })
      // Courtyard side, seen from above.
      const court = 33.7
      k.at((s * court) / 2, 0, depth.court, Math.PI, () => {
        flat(k, [-court / 2, court / 2], [3.4, eave], 0, brick)
        courtStrips(k, court - 14, 7, -s * 5.5)
        k.box(0, eave - 0.1, 0.5, court, 0.16, 1.1, timber)
      })
    }
  })
}
/** Window strips drawn for a view from the air. */
function courtStrips(k: Kit, w: number, n: number, shift = 0) {
  for (const x of spread(-w / 2, w / 2, n)) {
    panel(k, x + shift, 10.6, 0.01, 1.38, 8, pane)
    for (const s of both) panel(k, x + shift + s * 0.68, 10.6, 0.016, 0.07, 8, metal)
    for (let i = 0; i < 5; i++) panel(k, x + shift, 7 + i * 1.8, 0.014, 1.38, 0.06, metal)
  }
}

/** Tiled roofs of the three original ranges. The side ranges run into the back of the front one. */
export function roofs(k: Kit) {
  const back = 2 * depth.ridge - over,
    end = front.end + over,
    lip = front.recess - over,
    run = over - depth.ridge
  for (const s of both) {
    const p = (u: number, v: number, y: number) => point(s * u, v, y)
    const top = end - run
    tiled(
      k,
      mirrored(s, [
        p(lip, over, eave),
        p(end, over, eave),
        p(top, depth.ridge, ridge),
        p(lip + run, depth.ridge, ridge),
      ]),
      oldTiles
    )
    tiled(
      k,
      mirrored(s, [p(lip, depth.ridge, eave), p(lip, over, eave), p(lip + run, depth.ridge, ridge)]),
      oldTiles
    )
    tiled(
      k,
      mirrored(s, [
        p(6.6, over + depth.recess, 16.6),
        p(lip + 0.5, over + depth.recess, 16.6),
        p(lip + run, depth.ridge, ridge - 0.02),
        p(6.6, depth.ridge, ridge - 0.02),
      ]),
      oldTiles
    )
    tiled(k, mirrored(s, [p(end, over, eave), p(end, back, eave), p(top, depth.ridge, ridge)]), oldTiles)
    farTiles(
      k,
      mirrored(s, [
        p(end, back, eave),
        p(6.6, back, eave),
        p(6.6, depth.ridge, ridge),
        p(top, depth.ridge, ridge),
      ])
    )
    cap(k, p(lip, over, eave), p(lip + run, depth.ridge, ridge))
    cap(k, p(end, over, eave), p(top, depth.ridge, ridge))
    cap(k, p(end, back, eave), p(top, depth.ridge, ridge))
    cap(k, p(6.8, depth.ridge, ridge), p(top, depth.ridge, ridge))
    // Side range, from its west hip to the valleys.
    const [out, inner] = s > 0 ? [-167.7, -151.9] : [-72.2, -88.1],
      mid = (out + inner) / 2,
      west = -676.1,
      hip = west + 7.9
    const foot: P3 = p(Math.abs(inner - libraryOrigin[1]) - 0.4, back, eave),
      far: P3 = p(Math.abs(out - libraryOrigin[1]) - 0.4, back, eave),
      join: P3 = p(Math.abs(mid - libraryOrigin[1]) - 0.2, depth.ridge, ridge)
    tiled(k, mirrored(s, [far, [west, eave, out], [hip, ridge, mid], join]), oldTiles)
    farTiles(k, mirrored(s, [[west, eave, inner], foot, join, [hip, ridge, mid]]))
    farTiles(
      k,
      mirrored(s, [
        [west, eave, out],
        [west, eave, inner],
        [hip, ridge, mid],
      ])
    )
    cap(k, [west, eave, out], [hip, ridge, mid])
    cap(k, [west, eave, inner], [hip, ridge, mid])
    cap(k, [hip, ridge, mid], join)
  }
  // Behind the tower.
  const y = ridge - (2.9 * (ridge - eave)) / run
  farTiles(k, [point(6.6, back, eave), point(-6.6, back, eave), point(-6.6, -9.6, y), point(6.6, -9.6, y)])
}

/** Outer and courtyard walls of the north and south ranges. */
export function sideRanges(k: Kit, level: number) {
  const [a, b] = sideWalls.north,
    [c, d] = sideWalls.south
  onMap(k, a, b, level, (w, base) => longWall(k, w, base, 10, [0, 1]))
  onMap(k, c, d, level, (w, base) => longWall(k, w, base, 11, [1, 0]))
  for (const [z, yaw] of [
    [-153, 0],
    [-87, Math.PI],
  ])
    k.at(-656.5, 0, z, yaw, () => {
      flat(k, [-18.6, 18.6], [3.4, eave], 0, brick)
      courtStrips(k, 16.8, 7, yaw ? -5.5 : 5.5)
      k.box(0, eave - 0.1, 0.5, 38, 0.16, 1.1, timber)
    })
  for (const z of [-159.8, -80.1])
    k.at(-675, 0, z, -Math.PI / 2, () => {
      flat(k, [-6.8, 6.8], [15.2, eave], 0, brick)
      eaves(k, 13.6, { y: eave, over, back: 0 })
    })
  // The front range stands forward of both side ranges. Its west corner shows beside the links.
  for (const {
    x,
    z: [from, to],
  } of Object.values(rangeCorners)) {
    const w = to - from
    k.at(x, 0, (from + to) / 2, -Math.PI / 2, () => {
      k.box(0, 8.1, -0.15, w - 0.02, 17.2, 0.3, brick)
      foot(k, w, -0.6)
      band(k, w, [3.45, 3.88, 4.3])
      k.box(0, 14.95, -0.02, w, 0.66, 0.12, stone)
    })
  }
}

// Lower wings.
const wingEave = 9.4,
  wingOver = 0.7
type Wing = {
  /** Middle of each upper window along the wall. */
  windows: number[]
  /** Barred windows below, if they differ. */
  low?: number[]
  door?: number
  /** Threshold above the drive. */
  step?: number
  corners?: number
  /** Leave the opening of a round-headed window. */
  arch?: boolean
  /** Fewer glazing bars, for walls that show only from far off. */
  far?: boolean
}
/** Two storeys of a wing: a stone foot with a ledge, barred windows, a stone band and tall windows. */
function wingWall(
  k: Kit,
  w: number,
  base: number,
  { windows, low = windows, door, step = 0, corners = 0, arch, far }: Wing
) {
  const wide = (d: number) => w + 2 * corners * d
  const doors: Vec2[] = door === undefined ? [] : [[door, 1.5]]
  const courses: [Vec2, Vec2, number, string][] = [
    [[base, 0.72], [0.1, 0.32], 0.26, stone],
    [[0.71, 0.87], [0.1, 0.44], 0.32, weathered],
    [[0.85, 1.45], [0.02, 0.16], 0.1, stone],
    [[1.43, 1.53], [0.03, 0.2], 0.13, weathered],
    [[1.52, 1.82], [0, 0.12], 0.06, stone],
  ]
  for (const [y, z, d, finish] of courses) course(k, w, y, z, finish, doors, [corners * d, corners * d])
  const holes = low.map((x) => barredHole(x, 1.88, 1.42, 1.5)),
    tall = windows.map((x) => opening(x, 1.3, 5.45, 7.95, 0.24))
  wall(k, w, [1.7, 4.35], brick, holes)
  for (const o of holes) barred(k, o.x, o.sill, o.w, o.head - o.sill, far)
  k.box(0, 4.52, 0, wide(0.05), 0.46, 0.1, stone)
  k.box(0, 4.81, 0.03, wide(0.19), 0.12, 0.32, stone)
  k.box(0, 4.94, 0.06, wide(0.26), 0.14, 0.4, weathered)
  k.box(0, 5.22, 0, wide(0.05), 0.44, 0.1, stone)
  const { r, sill, spring, depth: deep } = round
  wall(k, w, [5.4, wingEave], brick, arch ? [...tall, opening(0, 2 * r, sill, spring + r, deep)] : tall)
  for (const o of tall) steelWindow(k, o, far ? 2 : 4, far ? 3 : 6, { heavy: far ? 0 : 4 })
  if (door !== undefined) stoneDoor(k, door, step, 1.5, 2.7 - step, '#37302b')
}

// Burrell's Walk, Geograph 5382301. Four full bays are visible, with two
// rows of holes in the upper course and three in the wetter stone below.
function ventCourse(k: Kit, w: number, xs: number[], y: Vec2, z: number, rows: number, trim: string) {
  const mid = (y[0] + y[1]) / 2,
    h = rows * 0.09
  const vents = xs.map((x) => opening(x, 0.45, mid - h / 2, mid + h / 2, 0.025))
  wall(k, w, y, trim, vents, z)
  // One filtered panel per recess. The shared perforated finish has 19 x 23
  // cells per UV unit. Fit five columns across, leaving half a cell at each edge.
  const u = 5 / 19,
    v = rows / 23,
    screen = rows === 3 ? 'perforated:#d3e0e2' : 'perforated:#ddd6ca'
  for (const { x, sill, head, depth } of vents) {
    const l = x - 0.225,
      r = x + 0.225,
      back = z - depth
    k.tri([l, sill, back], [r, sill, back], [r, head, back], screen, [
      [0, 0],
      [u, 0],
      [u, v],
    ])
    k.tri([l, sill, back], [r, head, back], [l, head, back], screen, [
      [0, 0],
      [u, v],
      [0, v],
    ])
    sheet(
      k,
      [
        [l, sill, z],
        [r, sill, z],
        [r, sill, back],
        [l, sill, back],
      ],
      trim
    )
  }
}

/** The brick heads sit flush with the wall. Turn the stock beds upright and
 * sample inside a brick face to avoid a horizontal joint through the lintel. */
function uprightBricks(k: Kit, l: number, r: number, y: number, top: number) {
  const tint = 'stock:#d4d9e5:#b7b2ac:0.72'
  k.tri([l, y, 0], [r, y, 0], [r, top, 0], tint, [
    [0.15, l],
    [0.15, r],
    [0.07, r],
  ])
  k.tri([l, y, 0], [r, top, 0], [l, top, 0], tint, [
    [0.15, l],
    [0.07, r],
    [0.07, l],
  ])
}

// The high lights catch the open sky. The lower glass stays dark behind
// pale painted grilles, whose outer rails run past the brick jambs.
function burrellWindow(k: Kit, { x, w, sill, head, depth }: Opening, upper: boolean) {
  const y = (sill + head) / 2,
    height = head - sill,
    z = upper ? 0.03 - depth : 0.05,
    wide = upper ? w - 0.07 : w + 0.14,
    tall = upper ? height - 0.07 : height + 0.1,
    rail = upper ? 0.07 : 0.04,
    paint = upper ? 'enamel:#9daeb7' : 'enamel:#d4e2ef'
  panel(k, x, y, -depth, w, height, upper ? 'glass:#b5d0e1' : 'glass:#475c6c', 1, upper ? 0.88 : 0.7)
  if (!upper) panel(k, x, y, 0.02 - depth, 0.07, height, metal)
  windowGrid(k, [x, y, z - 0.005], [wide, tall], upper ? [3, 10] : [7, 6], paint, 0.032, upper ? 4 : 0)
  for (const s of both) {
    panel(k, x + (s * wide) / 2, y, z, rail, tall + rail, paint)
    panel(k, x, y + (s * tall) / 2, z, wide - rail, rail, paint)
  }
}

/** The long elevation only. Leave the east balcony, courtyard and other wings alone. */
function burrellWall(k: Kit, w: number, base: number, windows: number[]) {
  const trim = 'portland:#eeebe7',
    ashlar = 'portland:#d7edf7',
    damp = 'portland:#919fa3',
    masonry = 'stock:#d6dce7:#b8afa9',
    edge = w / 2
  // The geotag falls near the middle of the range. The exact bay indices
  // are estimates. The oblique view (3922406) shows unvented stone as well.
  const vented = windows.slice(8, 12)
  course(k, w, [base, 0.72], [0.1, 0.32], 'portland:#bdc9cb')
  course(k, w, [0.71, 0.87], [0.1, 0.44], damp)
  ventCourse(k, w, vented, [0.87, 1.43], 0.1, 3, ashlar)
  course(k, w, [1.43, 1.53], [0.03, 0.2], damp)
  course(k, w, [1.52, 1.82], [0, 0.12], ashlar)
  const low = windows.map((x) => barredHole(x, 1.88, 1.42, 1.5))
  wall(k, w, [1.7, 3.38], masonry, low)
  for (const [i, o] of low.entries()) {
    burrellWindow(k, o, false)
    // Each projecting sill covers the foot of its reveal. Runoff starts at
    // the ends and fades down the stone, varying with the length of the drip.
    k.box(o.x, 1.7, 0, 1.7, 0.26, 0.29, 'portland:#c1d0d2')
    const l = o.x - o.w / 2,
      r = o.x + o.w / 2
    sheet(
      k,
      [
        [l, 1.83, 0.04],
        [r, 1.83, 0.04],
        [r, o.sill, -o.depth],
        [l, o.sill, -o.depth],
      ],
      ashlar
    )
    for (const s of both) {
      const x = o.x + s * 0.84,
        foot = 1.26 - ((i * 7 + s + 1) % 5) * 0.057
      const tip: P3 = [x + s * 0.015, foot, 0.106],
        centre: P3 = [x, 1.43, 0.106]
      k.tri([x - 0.12, 1.43, 0.106], tip, centre, ashlar, undefined, [1, 1, 0.38])
      k.tri(centre, tip, [x + 0.13, 1.43, 0.106], ashlar, undefined, [0.38, 1, 1])
    }
  }
  uprightBricks(k, -edge, edge, 3.38, 3.8)
  sheet(
    k,
    [
      [-edge, 3.8, 0],
      [edge, 3.8, 0],
      [edge, 3.8, 0.05],
      [-edge, 3.8, 0.05],
    ],
    trim
  )
  ventCourse(k, w, vented, [3.8, 4.29], 0.05, 2, trim)
  k.box(0, 4.52, 0, w, 0.46, 0.1, trim)
  k.box(0, 4.81, 0.03, w, 0.12, 0.32, trim)
  k.box(0, 4.94, 0.06, w, 0.14, 0.4, weathered)
  k.box(0, 5.22, 0, w, 0.44, 0.1, trim)
  const head = 8.2,
    lintel = head + 0.34,
    tall = windows.map((x) => opening(x, 1.44, 5.45, head, 0.24))
  wall(k, w, [5.4, head], masonry, tall)
  let left = -edge
  for (const o of tall) {
    burrellWindow(k, o, true)
    k.box(o.x, o.sill - 0.07, (0.07 - o.depth) / 2, o.w + 0.12, 0.14, o.depth + 0.07, trim)
    const span = o.w / 2 + 0.08
    flat(k, [left, o.x - span], [head, lintel], 0, masonry)
    uprightBricks(k, o.x - span, o.x + span, head, lintel)
    left = o.x + span
  }
  flat(k, [left, edge], [head, lintel], 0, masonry)
  flat(k, [-edge, edge], [lintel, wingEave], 0, masonry, 1, 0.66)
}

const round = { r: 0.76, spring: 7.85, sill: 5.45, depth: 0.38 }
/** Blank end of a wing: one round-headed window on a balustraded balcony. */
function wingEnd(k: Kit, w: number, base: number) {
  wingWall(k, w, base, { windows: [], corners: 1, arch: true })
  const { r, spring, sill, depth: deep } = round,
    n = 14,
    back = -deep
  const rim = (radius: number, i: number, z: number): P3 => {
    const a = (i / n) * Math.PI
    return [radius * Math.cos(a), spring + radius * Math.sin(a), z]
  }
  const quad = (p: P3, q: P3, s: P3, t: P3, finish: string, near = 1, far = near) => {
    k.tri(p, q, s, finish, undefined, [near, near, far])
    k.tri(p, s, t, finish, undefined, [near, far, far])
  }
  for (let i = 0; i < n; i++) {
    // Fill the square head of the opening, turn the arch and add its soldier course.
    const corner: P3 = [(i < n / 2 ? 1 : -1) * r, spring + r, 0]
    k.tri(corner, rim(r, i + 1, 0), rim(r, i, 0), brick)
    quad(rim(r, i + 1, back), rim(r, i, back), rim(r, i, 0), rim(r, i + 1, 0), reveal, 0.55, 0.9)
    quad(
      rim(r, i, 0.012),
      rim(r + 0.36, i, 0.012),
      rim(r + 0.36, i + 1, 0.012),
      rim(r, i + 1, 0.012),
      brick,
      0.86
    )
    k.tri([0, spring, back], rim(r, i, back), rim(r, i + 1, back), pane, undefined, [0.9, 0.9, 0.75])
  }
  flat(k, [-r, r], [sill, spring], back + 0.004, pane, 1, 0.9)
  bars(k, sill, spring, back + 0.02, 2 * r - 0.04)
  const ring = (radius: number, m: number, width: number) => {
    for (let i = 0; i < m; i++) {
      const [a, b] = [i, i + 1].map((j) => (j / m) * Math.PI)
      const at = (t: number): Vec2 => [radius * Math.cos(t), spring + radius * Math.sin(t)]
      stroke(k, ...at(b), ...at(a), back + 0.022, width, metal)
    }
  }
  ring(0.36, 8, 0.045)
  ring(0.73, 14, 0.07)
  for (const a of [0.25, 0.5, 0.75].map((t) => t * Math.PI))
    stroke(k, 0, spring, 0.72 * Math.cos(a), spring + 0.72 * Math.sin(a), back + 0.021, 0.036, metal)

  // Balcony on two scrolled brackets.
  const d = 0.82,
    half = 1.36
  k.box(0, 4.78, d / 2, 2 * half, 0.2, d, stone)
  k.box(0, 4.93, d / 2 + 0.02, 2 * half + 0.1, 0.1, d + 0.06, stone)
  for (const s of both) {
    k.box(s * (half - 0.2), 5.42, d - 0.16, 0.4, 0.9, 0.34, stone)
    k.box(s * (half - 0.2), 4.52, 0.3, 0.32, 0.34, 0.62, stone)
    k.cyl(s * (half - 0.2), 4.5, 0.6, 0.17, 0.17, 0.32, stone, 10, 0, 0, Math.PI / 2)
    k.cyl(s * (half - 0.2), 4.28, 0.12, 0.13, 0.13, 0.3, stone, 10, 0, 0, Math.PI / 2)
    k.box(s * (half - 0.14), 5.42, 0.2, 0.28, 0.9, 0.5, stone)
  }
  k.box(0, 5.94, d - 0.14, 2 * half + 0.12, 0.13, 0.42, weathered)
  for (const s of both) k.box(s * (half - 0.14), 5.94, 0.3, 0.38, 0.13, 0.6, weathered)
  for (const x of spread(-0.78, 0.78, 7)) {
    k.cyl(x, 5.12, d - 0.16, 0.075, 0.09, 0.28, stone, 8)
    k.cyl(x, 5.4, d - 0.16, 0.055, 0.085, 0.3, stone, 8)
    k.cyl(x, 5.7, d - 0.16, 0.085, 0.05, 0.32, stone, 8)
  }
}
/** Glazing bars of the round-headed window. */
function bars(k: Kit, lo: number, hi: number, z: number, w: number) {
  for (let i = 0; i <= 4; i++)
    panel(k, (i / 4 - 0.5) * w, (lo + hi) / 2, z, i % 4 ? 0.034 : 0.07, hi - lo, metal)
  for (let i = 0; i <= 8; i++) panel(k, 0, lo + ((hi - lo) * i) / 8, z + 0.001, w, i % 4 ? 0.034 : 0.075, metal)
}

/** Arched south entrance, in the middle of the south wing. */
function southDoor(k: Kit, w: number, base: number) {
  const r = 1.5,
    spring = 4.1,
    z = 0.37,
    n = 14,
    edge = r + 0.64
  // The ledges and bands stop at the surround on both sides.
  for (const s of both)
    k.at((s * (w / 2 + edge)) / 2, 0, 0, 0, () => wingWall(k, w / 2 - edge, base, { windows: [], corners: 1 }))
  flat(k, [-edge, edge], [spring, wingEave], 0, brick)
  const rim = (radius: number, i: number, depth: number): P3 => {
    const a = (i / n) * Math.PI
    return [radius * Math.cos(a), spring + radius * Math.sin(a), depth]
  }
  const quad = (p: P3, q: P3, s: P3, t: P3, finish: string, light = 1) => {
    k.tri(p, q, s, finish, undefined, [light, light, light])
    k.tri(p, s, t, finish, undefined, [light, light, light])
  }
  // The stone surround stands forward, so that the arch has a real reveal.
  for (const s of both) {
    k.box(s * (r + 0.32), (spring + base) / 2, z / 2, 0.64, spring - base, z, stone)
    k.box(s * (r + 0.32), 0.3, z / 2 + 0.04, 0.72, 0.6, z + 0.06, stone)
  }
  for (let i = 0; i < n; i++) {
    quad(rim(r, i, z), rim(edge, i, z), rim(edge, i + 1, z), rim(r, i + 1, z), stone)
    quad(rim(edge, i, 0), rim(edge, i + 1, 0), rim(edge, i + 1, z), rim(edge, i, z), stone, 0.9)
    quad(rim(r, i + 1, 0.02), rim(r, i, 0.02), rim(r, i, z), rim(r, i + 1, z), stone, 0.7)
    k.tri([0, spring, 0.24], rim(r, i, 0.24), rim(r, i + 1, 0.24), pane)
  }
  flat(k, [-r, r], [0, spring], 0.24, pane)
  for (let i = 1; i < 8; i++) {
    const x = (i / 8 - 0.5) * 2 * r,
      top = spring + Math.sqrt(r * r - x * x)
    panel(k, x, (2.5 + top) / 2, 0.256, 0.04, top - 2.5, metal)
  }
  for (let i = 0; i < 8; i++) {
    const y = 2.5 + i * 0.38,
      half = y > spring ? Math.sqrt(Math.max(0, r * r - (y - spring) ** 2)) : r
    panel(k, 0, y, 0.257, 2 * half, i % 4 ? 0.04 : 0.09, metal)
  }
  k.box(0, 1.22, 0.26, 1.9, 2.44, 0.06, 'enamel:#4b5a60')
  for (const s of both) {
    k.box(s * 0.46, 1.42, 0.3, 0.66, 1.7, 0.02, 'glass:#39464f')
    k.box(s * 0.08, 1.1, 0.32, 0.04, 0.4, 0.03, 'metal:#b9b4a6')
  }
  k.box(0, -0.02, 0.6, 3.2, 0.1, 0.9, stone)
}

/** The two lower wings with their links to the front. */
export function wings(k: Kit, level: number) {
  const row = (w: number, first: number, step: number, n: number) =>
    Array.from({ length: n }, (_, i) => -w / 2 + first + i * step)
  const face = (a: Vec2, b: Vec2, wing: (w: number) => Wing, ends: Vec2 = [wingOver, wingOver], far = false) =>
    onMap(k, a, b, level, (w, base) => {
      wingWall(k, w, base, { ...wing(w), far })
      eaves(k, w, { y: wingEave, over: wingOver, ends, step: far ? 6 : 1.7 })
    })
  const end = (a: Vec2, b: Vec2) =>
    onMap(k, a, b, level, (w, base) => {
      wingEnd(k, w, base)
      eaves(k, w, { y: wingEave, over: wingOver })
    })
  // North wing.
  onMap(k, north[0], north[1], level, (w, base) => {
    burrellWall(k, w, base, row(w, 1.85, 3.05, 21))
    eaves(k, w, { y: wingEave, over: wingOver, step: 1.7 })
  })
  face(north[1], north[2], () => ({ windows: [-3, 0, 3], corners: 1 }), [wingOver, wingOver], true)
  // A door is mapped here, about a metre further east. It has not been photographed.
  face(
    north[2],
    [-638.4, -175.7],
    (w) => {
      const windows = row(w, 2, 3.05, 12)
      return { windows, low: windows.filter((_, i) => i !== 4), door: windows[4], step: -0.38 }
    },
    [wingOver, 0],
    true
  )
  // It starts in the link, whose front stands 1.4 m behind the mapped corner.
  face([-627.3, -175.6], north[3], (w) => ({ windows: row(w, 3, 2.2, 4) }), [0, wingOver])
  end(north[3], north[0])
  hipped(k, north, {
    eave: wingEave,
    ridge: 12.5,
    over: wingOver,
    hips: [6.2, 6.2],
    tints: oldTiles,
    near: [13.5, 0],
  })
  // South wing, with the arched entrance.
  face(south[0], [-648.2, -51.7], (w) => ({ windows: row(w, 3.25, 2.73, 9) }), [wingOver, 0])
  face([-637.4, -51.7], south[1], (w) => ({ windows: row(w, 1.42, 2.73, 9) }), [0, wingOver])
  end(south[1], south[2])
  face(south[2], [-624.3, -63.4], (w) => ({ windows: row(w, w - 8.2, 2.2, 4) }), [wingOver, 0])
  // This wall ends in the link as well, whose back stands 1.9 m inside the mapped corner.
  face([-636.5, -63.78], south[3], (w) => ({ windows: row(w, 3.9, 3, 12) }), [0, wingOver], true)
  face(south[3], south[0], () => ({ windows: [-3, 0, 3], corners: 1 }), [wingOver, wingOver], true)
  hipped(k, south, {
    eave: wingEave,
    ridge: 12.2,
    over: wingOver,
    hips: [6.2, 6.2],
    tints: oldTiles,
    near: [0, 14.5],
  })
  onMap(k, porch[0], porch[1], level, (w, base) => {
    southDoor(k, w, base)
    eaves(k, w, { y: wingEave, over: wingOver })
  })
  for (const [a, b, ends] of [
    [porch[1], porch[2], [wingOver, 0]],
    [porch[3], porch[0], [0, wingOver]],
  ] as [Vec2, Vec2, Vec2][])
    face(a, b, () => ({ windows: [0] }), ends)
  // The roof of the bay runs back into the wing.
  const lip = -46.7 + wingOver,
    left = -648.3 - wingOver,
    right = -637.4 + wingOver,
    mid = (left + right) / 2,
    top = 12.2
  tiled(
    k,
    [
      [left, wingEave, lip],
      [right, wingEave, lip],
      [mid, top, lip - 6],
    ],
    oldTiles
  )
  tiled(
    k,
    [
      [right, wingEave, lip],
      [right, wingEave, -51],
      [mid, top, -57.4],
      [mid, top, lip - 6],
    ],
    oldTiles
  )
  tiled(
    k,
    [
      [left, wingEave, -51],
      [left, wingEave, lip],
      [mid, top, lip - 6],
      [mid, top, -57.4],
    ],
    oldTiles
  )
  cap(k, [left, wingEave, lip], [mid, top, lip - 6])
  cap(k, [right, wingEave, lip], [mid, top, lip - 6])
  cap(k, [mid, top, lip - 6], [mid, top, -57.4])

  // Links between the wings and the front.
  const eaveLine = 8.9
  k.at(libraryOrigin[0], 0, libraryOrigin[1], libraryYaw, () => {
    for (const s of both) {
      const far = s * linkEnd(s),
        size = far - front.end
      k.at((s * (far + front.end)) / 2, 0, depth.link, 0, () => {
        wingWall(k, size, -0.3, { windows: [-2.2, 0, 2.2], low: [-2.2, 2.2], door: 0 })
        k.box(0, eaveLine - 0.1, 0.3, size, 0.14, 0.75, timber)
      })
      k.at((s * (far + front.end)) / 2, 0, linkBack, Math.PI, () => {
        wingWall(k, size, -0.6, { windows: [-2.2, 0, 2.2], low: [-2.2, 2.2], door: 0, far: true })
        k.box(0, 8.25, 0.3, size, 0.14, 0.75, timber)
      })
    }
  })
  for (const s of both) {
    const p = (u: number, v: number, y: number) => point(s * u, v, y)
    const high = 12,
      mid = -6.8
    tiled(
      k,
      mirrored(s, [p(48.1, -0.6, eaveLine), p(57.5, -0.6, eaveLine), p(61.6, mid, high), p(48.1, mid, high)]),
      oldTiles
    )
    farTiles(k, mirrored(s, [p(57.5, -14.2, 8.2), p(48.1, -14.2, 8.2), p(48.1, mid, high), p(61.6, mid, high)]))
    cap(k, p(48.2, mid, high), p(61, mid, high))
  }
}

// The later west extension.
const west = { eave: 14.5, ridge: 17.8, over: 0.75 }
type Column = { x: number; w?: number; low?: boolean; upper?: boolean }
type WestWallOptions = {
  ends?: Vec2
  low?: number[]
  doors?: number[]
  step?: number
  masonry?: string
  trim?: string
}

/** Three storeys of paler brick. Upper windows share a shallow recess the height of the wall. */
function westWall(
  k: Kit,
  w: number,
  base: number,
  columns: Column[],
  { ends = [0, 0], low = [], doors = [], step = 0, masonry = newBrick, trim = stone }: WestWallOptions
) {
  const [l, r] = ends,
    part = (y: number, h: number, d: number, finish = trim) =>
      k.box(((r - l) * d) / 2, y, d / 2 - 0.05, w + (l + r) * d, h, d + 0.1, finish)
  const gaps = doors.map((x): Vec2 => [x, 1.15])
  const ledge = (lo: number, hi: number, d: number, finish = trim) =>
    course(k, w, [lo, hi], [d / 2 - 0.05, d + 0.1], finish, gaps, [l * d, r * d])
  ledge(base, 0.5, 0.3)
  ledge(0.5, 0.6, 0.34, weathered)
  ledge(0.59, 1.01, 0.14)
  ledge(1, 1.1, 0.18, weathered)
  const ground = [...low, ...columns.filter((c) => c.low).map((c) => c.x)].map((x) =>
    barredHole(x, 1.16, 1.48, 1.4)
  )
  const deep = 0.32
  const tall = columns.map(({ x, w: d = 1.5 }): Opening => opening(x, d, 4.7, 12.9, deep))
  wall(k, w, [1, 3.35], masonry, ground)
  for (const o of ground) barred(k, o.x, o.sill, o.w, o.head - o.sill)
  for (const x of doors) stoneDoor(k, x, step, 1.15, 2.6 - step, '#4b2c24')
  band(k, w, [3.3, 3.75, 4.35], ends, 0, trim)
  wall(k, w, [4.3, 13.35], masonry, tall)
  for (const o of tall) {
    const cols = o.w > 1 ? 4 : 2
    k.box(o.x, 8.8, -0.21, o.w, 2.7, 0.24, masonry)
    steelWindow(k, { ...o, head: 7.45 }, cols, 6, { heavy: 2, sillFinish: trim })
    steelWindow(k, { ...o, sill: 10.15 }, cols, 6, { heavy: 2, sillFinish: trim })
  }
  part(13.48, 0.34, 0.07)
  part(13.72, 0.14, 0.16)
  part(13.87, 0.16, 0.27)
  part(13.98, 0.08, 0.2, weathered)
  const n = Math.max(1, Math.round(w / 1.55))
  flat(k, [-w / 2, w / 2], [13.95, west.eave], -0.04, masonry, 0.75, 0.5)
  for (let i = 0; i < n; i++) panel(k, ((i + 0.5) / n - 0.5) * w, 14.22, -0.03, 0.72, 0.32, shade)
}

/** The west extension with its flat link to the older ranges. */
export function extension(k: Kit, level: number) {
  const { eave: low, ridge: high, over: lip } = west
  const ring = (a: Vec2, b: Vec2, columns: (w: number) => Column[], options: WestWallOptions = {}) =>
    onMap(k, a, b, level, (w, base) => {
      westWall(k, w, base, columns(w), options)
      const [l, r] = options.ends ?? [0, 0]
      eaves(k, w, {
        y: west.eave,
        over: lip,
        ends: [(l || 0.05) * lip, (r || 0.05) * lip],
        step: 3.1,
      })
    })
  const even =
    (n: number, low = true) =>
    (w: number) =>
      spread(-w / 2 + 1.7, w / 2 - 1.7, n).map((x): Column => ({ x, low }))
  const three = () => [-3.1, 0, 3.1].map((x): Column => ({ x, low: true }))
  const pair = () => [-0.85, 0.85].map((x): Column => ({ x, w: 0.75 }))
  const p = extensionWalls
  // The shaded north piers look mauve beside pale stone in both January
  // photographs. Keep the stock courses and pick out the lighter joints.
  ring(p[0], p[1], even(12), {
    masonry: 'stock:#d5d2d9:#b2a69b',
    trim: 'portland:#eae3da',
  })
  ring(p[1], p[2], three, { ends: [1, 1] })
  ring(p[3], p[4], pair, { doors: [-0.95, 0.95], step: -0.24 })
  // Nearly blank middle, with five columns of slits.
  ring(p[5], p[6], (w) => spread(-w / 2 + 1.35, w / 2 - 1.35, 5).map((x): Column => ({ x, w: 0.8 })), {
    ends: [1, 1],
    low: spread(-24, 24, 16),
  })
  ring(p[7], p[8], pair, { doors: [-0.95, 0.95] })
  ring(p[9], p[10], three, { ends: [1, 1] })
  ring(p[10], p[11], even(12))
  // Returns into the two notches.
  for (const i of [2, 4, 6, 8])
    onMap(k, p[i], p[i + 1], level, (w, base) => {
      flat(k, [-w / 2, w / 2], [base, low], 0, newBrick, 0.9)
      band(k, w, [3.3, 3.75, 4.35])
      k.box(0, (base + 1.05) / 2, 0, w, 1.05 - base, 0.24, stone)
      k.box(0, 13.7, 0, w, 0.7, 0.2, stone)
      k.box(0, low - 0.08, 0.3, w, 0.14, 0.7, timber)
    })

  // Roof in the shape of a U, open towards the older ranges.
  const x0 = -719.9,
    x1 = -701.3,
    top = -710.5,
    east = -681.6
  const [n0, n1, s1, s0] = [-167.5, -152.3, -87.7, -72.8],
    [n, s] = [-159.9, -80.2]
  const e = low
  const face = (...p: P3[]) => tiled(k, p, newTiles),
    inner = (...p: P3[]) => farTiles(k, p, newTiles[0])
  face([east, e, n0], [x0, e, n0], [top, high, n], [east - 7, high, n])
  inner([x1, e, n1], [east, e, n1], [east - 7, high, n], [top, high, n])
  inner([east, e, n1], [east, e, n0], [east - 7, high, n])
  face([x0, e, s0 + 0.2], [east, e, s0], [east - 7, high, s], [top, high, s])
  inner([east, e, s1], [x1, e, s1], [top, high, s], [east - 7, high, s])
  inner([east, e, s0], [east, e, s1], [east - 7, high, s])
  face([x0, e, n0], [x0 + 1.9, e, s0 + 0.2], [top, high, s], [top, high, n])
  inner([x1, e, s1], [x1, e, n1], [top, high, n], [top, high, s])
  for (const [p, q] of [
    [
      [x0, e, n0],
      [top, high, n],
    ],
    [
      [x0 + 1.9, e, s0 + 0.2],
      [top, high, s],
    ],
    [
      [top, high, n],
      [top, high, s],
    ],
    [
      [top, high, n],
      [east - 7, high, n],
    ],
    [
      [top, high, s],
      [east - 7, high, s],
    ],
    [
      [east, e, n0],
      [east - 7, high, n],
    ],
    [
      [east, e, n1],
      [east - 7, high, n],
    ],
    [
      [east, e, s0],
      [east - 7, high, s],
    ],
    [
      [east, e, s1],
      [east - 7, high, s],
    ],
  ] as [P3, P3][])
    cap(k, p, q)
  // Inner walls.
  k.at(-702.1, 0, -120, Math.PI / 2, () => flat(k, [-33, 33], [3.4, e], 0, newBrick))
  for (const [z, yaw] of [
    [-153, 0],
    [-87, Math.PI],
  ])
    k.at(-692, 0, z, yaw, () => {
      flat(k, [-10.1, 10.1], [3.4, e], 0, newBrick)
      k.box(0, e - 0.1, 0.35, 20.2, 0.14, 0.75, timber)
    })

  // Flat link, a little behind both neighbours.
  for (const { line, door } of [
    { line: flatLinks.north, door: false },
    { line: flatLinks.south, door: true },
  ])
    onMap(k, line[0], line[1], level, (w, base) => {
      const holes = [-1.6, 1.6].flatMap((x) => [
        opening(x, 1.3, 4.7, 7.45, 0.24),
        opening(x, 1.3, 10.15, 12.9, 0.24),
      ])
      course(k, w, [base, 1], [0, 0.2], stone, door ? [[0.4, 1.6]] : [])
      wall(k, w, [0.9, 15.4], newBrick, holes)
      for (const o of holes) steelWindow(k, o, 4, 9, { heavy: 3 })
      band(k, w, [3.35, 3.8, 4.35])
      k.box(0, 15.45, 0.02, w, 0.3, 0.3, stone)
      if (door) stoneDoor(k, 0.4, -0.06, 1.6, 2.46, '#3b4448')
    })
  // It stands half a metre behind its neighbours, whose ends show on both sides.
  for (const [x, finish] of [
    [-682.1, newBrick],
    [-674.9, brick],
  ] as [number, string][])
    for (const z of [-166.3, -73.7]) {
      k.box(x, 7.3, z, 0.24, 16, 0.6, finish)
      k.box(x, 0.2, z, 0.3, 1.6, 0.62, stone)
    }
  volume(k, [-682.1, -674.9], [-166, -153], [14.6, 15.6], newBrick)
  volume(k, [-682.1, -674.9], [-87, -74], [14.6, 15.6], newBrick)
}

/** Roofs between the ranges, which only show from above. */
export function interior(k: Kit) {
  const roof = 'matte:#85867f'
  sheet(
    k,
    [
      [-702, 3.5, -87],
      [-637, 3.5, -87],
      [-637, 3.5, -153],
      [-702, 3.5, -153],
    ],
    'matte:#8f8d86'
  )
  // Later book stack and two bars in front of it.
  volume(k, [-702, -694], [-152, -88], [3.4, 13.3], darkBrick, roof)
  volume(k, [-694, -688], [-154, -131], [3.4, 18], darkBrick, roof)
  volume(k, [-694, -688], [-109, -85], [3.4, 18], darkBrick, roof)
  volume(k, [-694, -688], [-131, -109], [3.4, 13.3], darkBrick, roof)
  volume(k, [-700, -696], [-128, -112], [13.2, 16.6], grille, roof)
  for (const z of [-145, -138, -102, -95]) k.box(-698, 13.9, z, 2.6, 1.2, 3.2, 'metal:#8b9094')
  // Hall with rooflights.
  volume(k, [-688, -680], [-152, -88], [3.4, 10], darkBrick, roof)
  for (const z of spread(-147, -93, 10)) k.box(-684, 10.35, z, 5, 0.7, 2.2, 'glass:#8fa3ad')
  // Reading room range, with an aisle on its east side.
  k.box(-672.5, 9.1, -120.5, 15, 11.4, 63, brick)
  hipped(
    k,
    [
      [-665, -89],
      [-665, -152],
      [-680, -152],
      [-680, -89],
    ],
    {
      eave: 14.8,
      ridge: 18.4,
      over: 0.7,
      hips: [8, 8],
    }
  )
  for (const z of spread(-148, -93, 14)) {
    k.box(-664.98, 12, z, 0.06, 3.6, 1.5, pane)
    k.box(-664.97, 12, z, 0.08, 3.6, 0.07, metal)
  }
  volume(k, [-665, -661.5], [-152, -89], [3.4, 8.8], brick, lead)
  // Spine from the entrance hall, between two courts with rooflights.
  k.box(-650, 5.1, -119.8, 24, 3.4, 20, brick)
  hipped(
    k,
    [
      [-662, -109.8],
      [-637.5, -109.8],
      [-637.5, -129.8],
      [-662, -129.8],
    ],
    {
      eave: 6.8,
      ridge: 9.9,
      over: 0.4,
      hips: [0, 0],
    }
  )
  for (const z of [-141.5, -98.5])
    for (const x of [-657, -651.5, -646, -640.5]) {
      k.box(x, 4, z, 3.4, 1, 12, 'enamel:#d9d8d2')
      k.box(x, 4.62, z, 3.1, 0.26, 11.6, 'glass:#93a6af')
    }
  for (const z of [-128, -114]) volume(k, [-641.5, -636.5], [z - 2.5, z + 2.5], [3.4, 18.2], brick, roof)
}
