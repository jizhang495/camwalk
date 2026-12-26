import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { length, yawOf } from '../streetPlan'
import {
  balconies,
  bay,
  cars,
  column,
  deep,
  driveLeaves,
  gable,
  garden,
  house,
  houses,
  lamp,
  lights,
  lobby,
  long,
  northLeaf,
  northWall,
  northWalls,
  pier,
  piers,
  posts,
  railing,
  railLeaf,
  rails,
  shrubs,
  through,
  walkWall,
  walkWalls,
} from './franklinPlan'
import { level } from './newnhamFawcett'
import { plane, sides, type Point } from './newnhamLibrary'
import { climber, gardenWall, pathLight, plant, rail } from './newnhamPlanting'
import { parkedCar } from './parking'
import { backPavement } from './pavementBacks'

// The Rosalind Franklin Building of Newnham College, with its walls, gates
// and planting. U runs south along the garden front from its north corner and
// V out of it. See blocks/w26987100.ts for the sources and estimates.
export const brick = 'brick:#f2b995',
  tile = 'slate:#f0a883'
const white = '#f3f1ea',
  render = '#eceae2',
  stone = 'portland:#e9e5da',
  zinc = 'enamel:#474e57',
  black = 'enamel:#23272b',
  dark = '#1d1f21',
  glass = 'glass:#36424f',
  blind = 'glass:#c3c8c4',
  timber = 'matte:#a5794f',
  gravel = 'aggregate:#baa382',
  soil = 'aggregate:#6d5441'
const ridge = 11.4,
  pitch = 0.93,
  half = deep / 2,
  plate = 5.42,
  over = 0.38
/** Height of the roof at a distance in from the wall. */
const at = (v: number) => ridge - Math.abs(half - v) * pitch

export type Hole = [x0: number, x1: number, y0: number, y1: number]
/** A wall with square openings, laid as level courses of boxes. */
export function pierced(
  k: Kit,
  [x0, x1]: Vec2,
  [y0, y1]: Vec2,
  holes: Hole[],
  finish: string,
  depth = 0.3,
  z = 0
) {
  const levels = [...new Set([y0, y1, ...holes.flatMap((h) => [h[2], h[3]])])]
    .filter((y) => y >= y0 && y <= y1)
    .sort((a, b) => a - b)
  for (let i = 1; i < levels.length; i++) {
    const [low, high] = [levels[i - 1], levels[i]],
      m = (low + high) / 2
    let x = x0
    const put = (to: number) => {
      if (to - x > 0.01) k.box((x + to) / 2, m, z - depth / 2, to - x, high - low, depth, finish)
    }
    for (const [l, r] of holes.filter((h) => h[2] < m && h[3] > m).sort((a, b) => a[0] - b[0])) {
      put(l)
      x = Math.max(x, r)
    }
    put(x1)
  }
}
/** Pair of casements in a frame, set back in the opening. */
export function casement(
  k: Kit,
  x: number,
  low: number,
  high: number,
  w: number,
  seed: number,
  { z = -0.1, tint = white, leaves = 2 } = {}
) {
  const h = high - low,
    y = (low + high) / 2,
    f = 0.065
  k.box(x, y, z - 0.05, w, h, 0.03, glass)
  // Some blinds are down, others half drawn.
  const drop = [0, 0.94, 0, 0.45, 0, 0.7][Math.abs(Math.round(seed)) % 6] * h
  if (drop) k.box(x, high - drop / 2, z - 0.031, w - 0.04, drop, 0.01, blind)
  for (const s of sides) {
    k.box(x + s * (w / 2 - f / 2), y, z, f, h, 0.09, tint)
    k.box(x, y + s * (h / 2 - f / 2), z + 0.002, w, f, 0.09, tint)
  }
  const step = (w - 2 * f) / leaves
  for (let i = 0; i < leaves; i++)
    for (const s of sides) {
      const u = x + (i - (leaves - 1) / 2) * step
      k.box(u + s * (step / 2 - 0.03), y, z - 0.008, 0.055, h - 2 * f, 0.07, tint)
      k.box(u, y + s * (h / 2 - f - 0.03), z - 0.012, step - 0.08, 0.055, 0.062, tint)
    }
}
const sill = (k: Kit, x: number, y: number, w: number, tint = white, out = 0.05) =>
  k.box(x, y - 0.013, (out - 0.16) / 2, w + 0.06, 0.05, 0.16 + out, tint)

/** Windows of one long front, by distance from its left end. */
const columns = Array.from({ length: houses }, (_, i) => [i * house + column, (i + 1) * house - column]).flat()
const floors: Vec2[] = [
  [0.98, 2.36],
  [3.3, 4.86],
]
const pane = 1.26

// Box dormer: black zinc cheeks and top, and a deep white frame in front.
function dormer(k: Kit, x: number, seed: number) {
  const low = 5.98,
    top = 8.02,
    front = -0.3,
    w = 2.22,
    y = (low + top) / 2
  k.box(x, y, (front - 2.6) / 2, w, top - low, 2.6 + front, zinc)
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.07), y, front + 0.06, 0.16, top - low, 0.2, white)
    // Standing seams on the cheeks, and the bolt of the sun blind.
    k.box(x + s * (w / 2 + 0.006), y, front - 0.75, 0.012, top - low, 0.03, black)
    k.box(x + s * (w / 2 + 0.03), top - 0.3, front - 0.16, 0.06, 0.05, 0.05, '#c9cbc8')
    k.box(x + s * (w / 2 - 0.1), top + 0.1, front + 0.08, 0.025, 0.2, 0.025, black)
  }
  k.box(x, top - 0.08, front + 0.062, w, 0.16, 0.2, white)
  k.box(x, low + 0.1, front + 0.062, w, 0.2, 0.2, white)
  k.box(x, top + 0.02, front - 1.1, w + 0.04, 0.05, 2.3, black)
  k.box(x, top + 0.2, front + 0.08, w + 0.1, 0.035, 0.05, black)
  // Dark strip below the head, then the pair of lights in a second frame.
  k.box(x, top - 0.28, front + 0.01, w - 0.32, 0.24, 0.03, dark)
  k.box(x, top - 0.42, front + 0.04, w - 0.32, 0.06, 0.08, white)
  casement(k, x, low + 0.2, top - 0.45, w - 0.5, seed, { z: front + 0.055 })
}
function rooflight(k: Kit, x: number, up: number, w: number, l: number) {
  const tilt = Math.atan(pitch)
  k.at(x, at(up), -up, 0, () => {
    k.box(0, 0.045, 0.02, w, 0.09, l, zinc, tilt)
    k.box(0, 0.075, 0.05, w - 0.16, 0.06, l - 0.18, 'glass:#2c3742', tilt)
  })
}
// One long slope with its eaves, and the parts that both fronts share.
function longFront(k: Kit, base: number, west: boolean) {
  const [from, to] = [gable.back - 0.1, long - gable.back + 0.1],
    eave = at(0) - over * pitch
  plane(
    k,
    [
      [from, eave, over],
      [to, eave, over],
      [to, ridge, -half],
      [from, ridge, -half],
    ],
    tile
  )
  // White plate, dark gap and the feet of the rafters below the tiles.
  const mid = (from + to) / 2,
    run = to - from
  k.box(mid, plate + 0.06, -0.12, run - 0.1, 0.12, 0.28, white)
  k.box(mid, plate + 0.24, -0.16, run - 0.1, 0.26, 0.2, dark)
  const tilt = Math.atan(pitch),
    n = Math.round(run / 0.44)
  for (let i = 0; i < n; i++)
    k.box(from + ((i + 0.5) * run) / n, at(0) - 0.19 - 0.13 * pitch, 0.13, 0.085, 0.13, 0.52, white, tilt)
  k.rod(from, eave - 0.03, over + 0.05, to, eave - 0.03, over + 0.05, 0.065, black, 8)
  for (let i = 0; i <= houses; i++) {
    const x = i === 0 ? 0.62 : i === houses ? long - 0.62 : i * house
    k.rod(x, base, 0.09, x, eave - 0.25, 0.09, 0.045, black, 8)
    k.rod(x, eave - 0.26, 0.09, x, eave - 0.05, over + 0.02, 0.045, black, 8)
    for (const y of [1.1, 3.3]) k.box(x, y, 0.05, 0.14, 0.04, 0.12, black)
  }
  columns.forEach((x, i) => {
    dormer(k, x, i * 5 + (west ? 1 : 4))
    for (const [f, [low, high]] of floors.entries()) {
      casement(k, x, low, high, pane, i * 7 + f * 3 + (west ? 0 : 2))
      sill(k, x, low, pane)
    }
  })
}
const openings = (): Hole[] =>
  columns.flatMap((x) => floors.map(([low, high]): Hole => [x - pane / 2, x + pane / 2, low, high]))

/** Undercroft with its lobby, and the balcony over it. */
function balcony(k: Kit, base: number, i: number) {
  const { from, to, l, r } = balconies[i],
    m = (from + to) / 2,
    w = to - from,
    back = -bay.back,
    slab = 2.52,
    open = i === through
  // White wall behind both floors, open at the lobby.
  const wide = i % 2 ? 1.75 : 2.5,
    door: Hole = [m - 0.1 - wide / 2, m - 0.1 + wide / 2, 2.78, 4.98]
  const slits: Hole[] = [
    [from + 0.5, from + 0.84, 0.95, 2.05],
    [to - 0.52, to - 0.2, 0.95, 2.05],
  ]
  k.at(0, 0, back, 0, () => {
    pierced(k, [from - 0.05, to + 0.05], [base, 5.6], [[l, r, base, lobby.high], door, ...slits], render, 0.2)
    for (const [x0, x1, low, high] of slits) casement(k, (x0 + x1) / 2, low, high, x1 - x0, 0, { tint: black, leaves: 1, z: -0.06 }) // prettier-ignore
    for (const [x0, x1, low] of slits) sill(k, (x0 + x1) / 2, low, x1 - x0, black)
    casement(k, (door[0] + door[1]) / 2, door[2], door[3], wide, 0, {
      tint: black,
      leaves: i % 2 ? 2 : 4,
      z: -0.06,
    })
    if (!(i % 2)) k.box(to - 0.42, 3.88, 0.012, 0.44, 2.2, 0.03, 'glass:#46525e')
    // Fine joint above the foot of the render.
    for (const [p, q] of [
      [from, l],
      [r, to],
    ])
      k.box((p + q) / 2, 0.42, 0.003, q - p, 0.012, 0.01, '#bdb9ae')
  })
  // Lobby, or the way through to the lane.
  const end = open ? -deep + 0.3 : -lobby.back,
    long = back - 0.2 - end,
    mid = (back - 0.2 + end) / 2
  for (const [x, s] of [
    [l, -1],
    [r, 1],
  ])
    k.box(x + s * 0.08, (base + slab) / 2, mid, 0.16, slab - base, long, render)
  k.box((l + r) / 2, lobby.high + 0.05, (back - 0.2 + end) / 2, r - l + 0.3, 0.1, back - 0.2 - end, '#e4e1d8')
  const entry = (x: number) => {
    k.box(x, 1.05 + base / 2, 0.03, 1.06, 2.16 - base, 0.06, white)
    k.box(x, 1.06, 0.07, 0.94, 2.08, 0.05, '#f6f5f0')
    for (let j = 0; j < 5; j++) k.box(x + 0.03, 0.38 + j * 0.36, 0.1, 0.62, 0.075, 0.02, dark)
    k.rod(x - 0.36, 0.35, 0.14, x - 0.36, 1.9, 0.14, 0.022, '#5b2f2a', 6)
  }
  if (!open) {
    k.box((l + r) / 2, (base + slab) / 2, end - 0.1, r - l + 0.32, slab - base, 0.2, render)
    k.at(l + 0.75, 0, end, 0, () => entry(0))
    // A second door in the side of the lobby.
    k.at(r, 0, -2.75, -Math.PI / 2, () => {
      k.box(0, 1.04, 0.012, 0.9, 2.1, 0.024, '#dedbd1')
      k.box(0, 1.03, 0.022, 0.8, 2.02, 0.03, '#f6f5f0')
      k.box(-0.3, 1.05, 0.05, 0.04, 0.22, 0.05, dark)
    })
  } else
    for (const [z, x, s] of [
      [-5.1, l, 1],
      [-7.4, r, -1],
    ])
      k.at(x, 0, z, (s * Math.PI) / 2, () => entry(0))
  // Brick cheeks beside the opening, the deck and its white edge.
  for (const [x, s] of [
    [from, -1],
    [to, 1],
  ])
    k.box(x + s * 0.12, (base + 5.6) / 2, (back - 0.3) / 2, 0.24, 5.6 - base, -back - 0.3, brick)
  k.box(m, slab + 0.13, back / 2 - 0.06, w, 0.1, -back - 0.12, 'matte:#8d887c')
  for (let j = 0; j < 9; j++) k.box(m, slab + 0.06, -0.24 - j * 0.115, w - 0.02, 0.05, 0.05, '#57534b')
  k.box(m, 5.5, back / 2, w, 0.06, -back, '#eceae2')
  k.box(m, slab + 0.12, -0.06, w, 0.24, 0.1, white)
  k.box(m, 3.68, -0.06, w, 0.06, 0.07, white)
  k.box(m, 3.24, -0.06, w, 0.035, 0.05, white)
  const n = Math.round(w / 0.135)
  for (let j = 1; j < n; j++) k.box(from + (j * w) / n, 3.2, -0.06, 0.04, 0.92, 0.035, white)
  k.rod(from, 3.86, -0.2, to, 3.86, -0.2, 0.026, timber, 8)
  for (let j = 0; j < 5; j++) k.box(from + 0.3 + (j * (w - 0.6)) / 4, 3.76, -0.16, 0.02, 0.2, 0.05, '#8c8f8f')
  // Beam between the outer posts, and the taller inner ones up to the plate.
  k.box(m, 5.06, -0.055, w, 0.12, 0.09, white)
  posts.slice(i * 4, i * 4 + 4).forEach(([u, v], j) => {
    const top = j % 3 ? plate : 5.12
    k.box(u, (0.1 + top) / 2, v, 0.1, top - 0.1, 0.1, white)
    k.cyl(u, 0.03 + base / 2, v, 0.025, 0.025, 0.2 - base, '#8c8f8f', 8)
  })
  k.box(m, plate - 0.06, -0.1, w, 0.12, 0.2, white)
}

// Both ends are alike. X runs along the wall and Z out of the middle mass.
// The wall on the right and the whole gable above it stand further back.
function end(k: Kit, base: number, dated: boolean) {
  const back = -gable.back,
    wall = { l: -1.17, r: 0.97, w: 0.2, top: 9.8 }
  const roof = (x: number) => ridge - Math.abs(x) * pitch
  k.box(0, (base + 5.7) / 2, back - 0.15, deep, 5.7 - base, 0.3, brick)
  const sheet = (x0: number, x1: number, low: number, z: number, high?: number) =>
    plane(
      k,
      [
        [x0, low, z],
        [x1, low, z],
        [x1, high ?? roof(x1), z],
        [x0, high ?? roof(x0), z],
      ],
      brick
    )
  const low = 5.7
  // Triangles over the two eaves, then the slabs between the two slots.
  sheet(-half, wall.l, low, back)
  sheet(wall.l + wall.w, wall.r, low, back, 10.4)
  sheet(wall.r + wall.w, half, low, back)
  for (const x of [wall.l, wall.r]) {
    k.box(
      x + wall.w / 2,
      (low + wall.top) / 2,
      back - 0.17,
      wall.w + 0.02,
      wall.top - low,
      0.06,
      'brick:#a8745c'
    )
    for (const s of sides) {
      const u = x + (wall.w / 2) * (1 + s)
      k.box(u + s * 0.05, (6.5 + wall.top) / 2, back - 0.09, 0.1, wall.top - 6.5, 0.16, brick)
    }
    k.box(x + wall.w / 2, wall.top + 0.35, back - 0.1, wall.w, 0.7, 0.198, brick)
    k.box(x + wall.w / 2, wall.top + 0.012, back + 0.003, wall.w + 0.05, 0.024, 0.02, dark)
  }
  // Tile edge, and the joint in the brickwork over each eaves.
  for (const s of sides) {
    k.box(s * (half + 0.15) * 0.5, roof((half + 0.15) / 2) - 0.03, back + 0.06, Math.hypot(1, pitch) * (half + 0.42), 0.05, 0.1, 'slate:#b98b79', 0, 0, -s * Math.atan(pitch)) // prettier-ignore
    k.box(s * (half - 0.6), 5.55, back + 0.004, 0.03, 1.5, 0.012, dark)
    k.box(s * (half + 0.1), 5.5, back + 0.05, 0.22, 0.24, 0.14, white)
  }
  // The middle mass with its two openings.
  const panel: Hole = [-1.87, 1.93, 2.89, 5.25],
    small: Hole = [1.12, 2.02, 0.96, 2.42]
  pierced(k, [-gable.half, gable.half], [base, 6.6], [panel, small], brick, gable.back)
  k.box(0, 6.63, back / 2 + 0.01, 2 * gable.half + 0.03, 0.06, gable.back + 0.03, dark)
  k.box(0.05, 4.07, -0.2, 2.56, 2.36, 0.2, stone)
  const joint = '#c5c0b2',
    face = -0.098
  for (const y of [3.55, 4.15, 4.75]) k.box(0.05, y, face, 2.56, 0.008, 0.006, joint)
  for (const [x, y] of [
    [-0.4, 3.2],
    [0.62, 3.2],
    [-0.75, 3.85],
    [0.2, 3.85],
    [0.95, 3.85],
    [-0.4, 4.45],
    [0.62, 4.45],
    [0.2, 5],
    [-0.75, 5],
  ])
    k.box(x, y, face, 0.008, 0.6, 0.006, joint)
  for (const [x, w] of [
    [-1.55, 0.64],
    [1.63, 0.6],
  ]) {
    casement(k, x, 2.89, 3.9, w, 0, { tint: black, leaves: 1, z: -0.12 })
    casement(k, x, 3.9, 5.25, w, x > 0 ? 0 : 1, { tint: black, leaves: 1, z: -0.12 })
    k.rod(x - w / 2 - 0.08, 4.05, 0.05, x + w / 2 + 0.08, 4.05, 0.05, 0.026, timber, 8)
    for (const s of sides) k.box(x + s * (w / 2 - 0.08), 4.02, -0.01, 0.025, 0.05, 0.12, black)
  }
  sill(k, 0.03, 2.9, 3.8, black, 0.07)
  k.box(0.03, 3.92, 0.13, 4.3, 0.045, 0.02, black)
  for (const x of [-2.08, 2.14]) k.box(x, 3.9, 0.07, 0.07, 0.07, 0.14, black)
  for (const s of sides) k.box(0.05 + s * 0.06, 3.32, 0.13, 0.05, 1.25, 0.05, black)
  k.box(0.05, 2.78, 0.06, 0.1, 0.1, 0.14, black)
  if (dated)
    k.sign(0.72, 3.24, -0.09, 0.62, 0.21, '1995', 'transparent', '#5b5850', 0, {
      border: false,
      weight: 500,
      height: 0.94,
      tracking: 0.05,
      pixelsPerMetre: 500,
    })
  k.box(1.57, 1.69, -0.2, 0.9, 1.46, 0.2, stone)
  k.box(1.9, 1.95, face, 0.24, 0.008, 0.006, joint)
  k.box(1.42, 1.48, -0.092, 0.62, 1.04, 0.02, black)
  casement(k, 1.42, 1, 1.96, 0.54, 3, { tint: black, leaves: 1, z: -0.05 })
  sill(k, 1.57, 0.97, 0.9, black, 0.06)
  // Narrow window in the side of the mass, and the bulkhead light above.
  k.box(gable.half + 0.012, 1.55, back / 2 - 0.02, 0.03, 1.1, 0.2, black)
  k.box(gable.half + 0.06, 5.98, -0.2, 0.16, 0.05, 0.08, black)
}
/** Black metal flue on the ridge, with a raised cap and a lower part behind it. */
function flue(k: Kit, u: number, w: number, turn: 1 | -1) {
  const low = 10.08,
    top = 12.3
  k.box(u, (low + top) / 2, 0, w, top - low, 1.92, zinc)
  k.box(u, top + 0.08, 0, w - 0.24, 0.18, 1.62, dark)
  k.box(u, top + 0.2, 0, w - 0.08, 0.06, 1.74, black)
  k.box(u + turn * (w / 2 + 0.16), (low + top - 0.4) / 2, 0, 0.34, top - 0.4 - low, 1.5, zinc)
  k.box(u + turn * (w / 2 + 0.16), top - 0.34, 0, 0.28, 0.08, 1.4, dark)
  k.box(u, (low + top) / 2, 0, w + 0.012, top - low, 0.025, dark)
  for (const s of sides) k.box(u, (low + top) / 2, s * 0.962, 0.025, top - low, 0.01, dark)
}

export function franklin(k: Kit, base: number) {
  k.at(garden.at[0], 0, garden.at[1], garden.yaw, () => {
    const bays = balconies.map(({ from, to }): Hole => [from, to, base, plate])
    // The long walls stop at the gable walls, which stand back at three corners.
    pierced(k, [gable.back, long - gable.back], [base, plate], [...openings(), ...bays], brick)
    longFront(k, base, true)
    balconies.forEach((_, i) => balcony(k, base, i))
    for (let i = 0; i < houses; i++) rooflight(k, (i + 0.5) * house + 0.3, 1.75, 1.15, 1.5)
    k.at(long, 0, -deep, Math.PI, () => {
      const { l, r } = balconies[through],
        way: Hole = [long - r, long - l, base, lobby.high],
        stairs = Array.from(
          { length: houses },
          (_, i): Hole => [(i + 0.5) * house - 0.45, (i + 0.5) * house + 0.45, 3.02, 4.05]
        )
      pierced(k, [gable.back, long - gable.back], [base, plate], [...openings(), ...stairs, way], brick)
      longFront(k, base, false)
      for (const [i, [x0, x1, low, high]] of stairs.entries()) {
        casement(k, (x0 + x1) / 2, low, high, x1 - x0, i, { leaves: 1 })
        sill(k, (x0 + x1) / 2, low, x1 - x0)
        rooflight(k, x0 - 1.1, 2.1, 0.85, 1.35)
      }
      // Pale panels beside the way through, below one long black lintel.
      for (const [x, w] of [
        [way[0] - 0.55, 1.1],
        [way[1] + 0.55, 1.1],
      ])
        k.box(x, (base + lobby.high) / 2, 0.02, w, lobby.high - base, 0.04, '#dfe1de')
      k.box((way[0] + way[1]) / 2, lobby.high + 0.09, 0.04, way[1] - way[0] + 2.3, 0.18, 0.12, black)
    })
    k.at(0, 0, -half, -Math.PI / 2, () => end(k, base, true))
    k.at(long, 0, -half, Math.PI / 2, () => end(k, base, false))
    k.at(0, 0, -half, 0, () => {
      flue(k, gable.back - 0.06 + 0.53, 1.06, 1)
      flue(k, long - gable.back + 0.06 - 0.53, 1.06, -1)
      for (let i = 1; i < houses; i++) flue(k, i * house, 1.06, 1)
      k.rod(gable.back, ridge + 0.01, 0, long - gable.back, ridge + 0.01, 0, 0.09, 'slate:#b98b79', 8)
    })
    if (k.scope === 'district') creepers(k)
  })
}
// Light green in the view of May 2000.
const creeper = ['#b9c47c', '#a9b86f', '#c7cc86', '#98ab68', '#bfb974']
const wave = (x: number) => 0.4 * Math.sin(x * 1.3) + 0.25 * Math.sin(x * 3.1 + 1)
function creepers(k: Kit) {
  const holes = openings().map(([a, b, c, d]): Hole => [a - 0.05, b + 0.05, c - 0.1, d + 0.03])
  const near = (l: number, r: number) => holes.filter((h) => h[1] > l - 1 && h[0] < r + 1)
  const runs: Vec2[] = [
    [0.7, balconies[0].from],
    ...balconies.slice(1).map((b, i): Vec2 => [balconies[i].to, b.from]),
    [balconies[houses - 1].to, long - 0.8],
  ]
  runs.forEach(([l, r], i) =>
    climber(k, 71 + i, [l + 0.12, r - 0.12], (x) => 5.2 + 0.4 * wave(x + i), near(l, r), creeper, {
      size: 0.68,
      density: 25,
      foot: 0.25,
    })
  )
  // Even thicker on the side of the lane, where only the glass stays free.
  k.at(long, 0, -deep, Math.PI, () => {
    const { l, r } = balconies[through]
    for (let i = 0; i < houses; i++) {
      const [p, q] = [Math.max(0.6, i * house), Math.min(long - 0.6, (i + 1) * house)],
        m = (i + 0.5) * house
      climber(k, 91 + i, [p, q], (x) => 5.25 + 0.3 * wave(x * 0.8 + i), [...near(p, q), [m - 0.5, m + 0.5, 2.95, 4.1], [long - r - 1.2, long - l + 1.2, 0, 2.7]], creeper, { size: 0.8, density: 11, foot: 0.3 }) // prettier-ignore
    }
  })
}

/** Rounded coping of dark brick on a tall garden wall, as on Newnham Walk. */
function tall(k: Kit, a: Vec2, b: Vec2, h: number, depth: number) {
  const w = length(a, b),
    n = Math.max(1, Math.round(w / 3.4)),
    step = w / n,
    cope = 'brick:#6f625c'
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < n; i++)
      rigid(k, k.ground((i + 0.5) * step, 0), () => {
        const x = (i + 0.5) * step
        k.box(x, h / 2 - 0.2, 0, step + 0.01, h + 0.15, depth, 'brick:#e3b194')
        k.box(x, h - 0.14, 0, step + 0.01, 0.07, depth + 0.08, 'brick:#b98a72')
        k.box(x, h - 0.05, 0, step + 0.01, 0.12, depth + 0.12, cope)
        k.box(x, h + 0.04, 0, step + 0.01, 0.1, depth * 0.66, cope)
      })
  })
}
/** Close boarded leaf from its hinge to its free edge. */
function leaf(k: Kit, [a, b]: [Vec2, Vec2], h: number, tint: string) {
  const w = length(a, b)
  rigid(k, k.ground(...a), () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      k.box(w / 2, h / 2 + 0.06, 0, w, h, 0.05, tint)
      for (let i = 1; i < w / 0.16; i++)
        for (const s of sides) k.box(i * 0.16, h / 2 + 0.06, s * 0.027, 0.012, h - 0.05, 0.006, '#2d211b')
      k.box(w - 0.14, 1.05, 0, 0.05, 0.2, 0.12, '#b9bbb8')
    })
  )
}

/** Paths, beds, walls and gates around the building and the Precincts. */
export function franklinGrounds(k: Kit) {
  if (k.scope !== 'district') return
  backPavement(k, 'w3997937', 1, 1, [-535, -441], 0.45)
  // On the south side to the tarmac before the wall of the surgery.
  backPavement(k, 'w3997937', 1, -1, [-482.6, -451.6], 0.3)
  // On the south side up to the garden wall of Old Hall, which stands at a slight angle.
  backPavement(k, 'w3997937', 1, -1, [-572.5, -568.5], 2.3)
  backPavement(k, 'w3997937', 1, -1, [-579.2, -572.5], 2.05)
  backPavement(k, 'w3997937', 2, -1, [-583.5, -579], 1.92)
  backPavement(k, 'w3997937', 2, -1, [-588.4, -583.5], 1.76)
  terrain(k, () => {
    const rect = (u0: number, u1: number, v0: number, v1: number): Vec2[] => [
      [u0, v0],
      [u1, v0],
      [u1, v1],
      [u0, v1],
    ]
    k.at(garden.at[0], 0, garden.at[1], garden.yaw, () => {
      const edges = [0.45, ...balconies.flatMap(({ from, to }) => [from, to]), long - 0.5]
      // Beds between the balconies, gravel in front of them and concrete below them.
      for (let i = 0; i < edges.length; i += 2) {
        const ring = rect(edges[i] + 0.05, edges[i + 1] - 0.05, 0.02, 1.15)
        level(k, ring, 0.02, soil)
        plant(k, ring, 'shade', 210 + i, 0.92)
      }
      level(
        k,
        [
          [0, 1.15],
          [long - 1.5, 1.15],
          [long - 1.5, 3.05],
          [0, 3.8],
        ],
        -0.012,
        gravel
      )
      balconies.forEach(({ from, to, l, r }, i) => {
        level(k, rect(from, to, -bay.back, 1.15), 0.006, 'asphalt:#cfc8ba')
        level(k, rect(l, r, i === through ? -deep - 0.5 : -lobby.back, -bay.back), 0.006, 'asphalt:#cfc8ba')
      })
      // Bed on the side of the lane, narrower towards Newnham Walk.
      const { l, r } = balconies[through]
      for (const [u0, u1] of [
        [0.5, l - 0.9],
        [r + 0.9, long - 13],
      ]) {
        const out = (u: number) => -deep - 0.68 + 0.0105 * u * 0.6
        const ring: Vec2[] = [
          [u0, out(u0)],
          [u1, out(u1)],
          [u1, -deep - 0.02],
          [u0, -deep - 0.02],
        ]
        level(k, ring, 0.02, soil)
      }
      // Low wall with a white coping between the middle mass and the garden wall.
      k.at(0, 0, -half, -Math.PI / 2, () => {
        k.box((gable.half + half - 0.6) / 2, 0.14, -0.12, half - 0.6 - gable.half, 0.5, 0.24, brick)
        k.box((gable.half + half - 0.6) / 2, 0.41, -0.11, half - 0.6 - gable.half, 0.05, 0.3, '#e8e5dc')
      })
    })
    for (const [a, b] of northWalls) gardenWall(k, a, b, northWall.height, northWall.depth, brick, brick)
    const [g0, g1] = [northWalls[0][1], northWalls[1][0]]
    rigid(k, k.ground(...g0), () =>
      k.at(g0[0], 0, g0[1], yawOf(g0, g1), () => {
        const w = length(g0, g1)
        k.box(w / 2, northWall.height - 0.14, 0, w, 0.42, northWall.depth, brick)
        k.box(w / 2, northWall.height - 0.37, 0, w, 0.05, northWall.depth - 0.03, black)
        k.box(w / 2, northWall.height + 0.03, 0, w, 0.075, northWall.depth + 0.07, brick)
      })
    )
    rail(k, ...northLeaf, 1.98, true)
    tall(k, ...walkWalls, walkWall.height, walkWall.depth)
    for (const [x, z] of piers)
      rigid(k, k.ground(x, z), () => {
        k.box(x, pier.height / 2 - 0.15, z, pier.width, pier.height + 0.2, pier.width, 'brick:#dda98c')
        k.box(x, pier.height - 0.02, z, pier.width + 0.1, 0.1, pier.width + 0.1, 'brick:#a87a66')
      })
    for (const line of driveLeaves) leaf(k, line, 2, 'matte:#5d4336')
    for (const [a, b] of rails) rail(k, a, b, railing, true, [0.14, 0.95, railing - 0.12])
    rail(k, ...railLeaf, railing, true, [0.14, 0.95, railing - 0.12])
    // Soil and gravel between the lane and the cycle store, and the short drive.
    const lane = (z: number) => -517.1 - (z - 421) * 0.0637
    level(k, [[lane(422.5) + 0.75, 422.5], [lane(422.5) + 2.1, 422.5], [lane(480) + 2.1, 480], [lane(480) + 0.75, 480]], -0.01, soil) // prettier-ignore
    level(k, [[lane(421) + 2.1, 421], [-513.4, 421], [-517.2, 484.6], [lane(484) + 2.1, 484.6]], -0.014, gravel) // prettier-ignore
    level(k, [[-511.3, 485.6], [-506.9, 485.8], [-505.2, 463.5], [-508.2, 463.5]], -0.014, 'asphalt:#b4afa7') // prettier-ignore
    // The visitors' car park in front of the north gable.
    level(k, [[-535.2, 407], [-512.4, 406.6], [-513.5, 420.9], [-534.9, 420.2]], -0.014, gravel) // prettier-ignore
    shrubs.forEach(([x, z, w, h], i) =>
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, i * 1.9, () =>
          leafyShrub(k, [0, 0, 0], w, h, foliage(['#5f7f3f', '#4a6a37', '#8a6b35', '#6d8b45'][i % 4]), {
            seed: 20 + i,
            size: h > 2 ? 0.8 : 0.44,
          })
        )
      )
    )
    for (const p of lights) pathLight(k, ...p)
    for (const { at, yaw, paint } of cars) parkedCar(k, { centre: at, yaw, paint, scale: 1, height: 1 })
    rigid(k, k.ground(...lamp), () => {
      const [x, z] = lamp
      k.cyl(x, 1.9, z, 0.045, 0.06, 4, black, 10)
      k.cyl(x, 3.98, z, 0.13, 0.09, 0.2, black, 12)
      k.cyl(x, 4.16, z, 0.1, 0.1, 0.18, '#f1efe4', 12)
      k.cyl(x, 4.2, z, 0.3, 0.52, 0.05, black, 16)
    })
  })
}
export type { Point }
