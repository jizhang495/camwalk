import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { boatDoor, railing, slab, underside } from './boathouseParts'
import { coat, flat, on, slope, wall, type Light, type Look, type Point } from './defrevilleParts'
import { dim, panel, sheet } from './homeFinish'
import { edgeBoard, type Grade } from './kimberleyBoats'
import { banhamsBushes } from './kimberleyBoatsPlan'
import { downpipe } from './tenisonMasonry'

// The river houses of Banhams Close share one design: dark brown brick, bronze
// sliding windows, steep slates between coped gables and flat dormers clad in
// slate. Plans run along the river front (u) and into the house (v), as in
// defrevilleParts. A house gives its own places and heights.

export const banhamsBrick = coat('brick:#55453b')
export const banhamsSlate = coat('slate:#54585c')
export const bronze = '#3b2e29'
const cap = '#46382f',
  fascia = '#e6e6e0',
  felt = '#4c4e50'
export const banhamsLook: Look = { brick: banhamsBrick, red: banhamsBrick, stone: cap, frame: bronze }
const P = (u: number, y: number, v: number): Point => [u, y, -v]

export type Sliding = {
  /** Middle, width, sill and head in the wall. */
  x: number
  w: number
  low: number
  top: number
  /** Height of a rail across the lights. */
  rail?: number
  lights?: number
  /** Colour of the glass, or of a board in front of it. */
  fill?: string
}
/** Bronze frame with sliding lights in an opening of the wall. */
export function sliding(k: Kit, s: Sliding, z = -0.08) {
  const { x, w, low, top, rail, lights = 2, fill = 'glass:#38424a' } = s
  const y = (low + top) / 2,
    h = top - low
  sheet(k, x - w / 2, x + w / 2, low, top, z, fill)
  for (const t of [-1, 1]) {
    k.box(x + t * (w / 2 - 0.035), y, z + 0.03, 0.07, h, 0.09, bronze)
    k.box(x, y + t * (h / 2 - 0.035), z + 0.03, w, 0.07, 0.09, bronze)
  }
  for (let i = 1; i < lights; i++) k.box(x - w / 2 + (w * i) / lights, y, z + 0.03, 0.06, h, 0.06, bronze)
  if (rail) k.box(x, rail, z + 0.03, w, 0.075, 0.07, bronze)
  // Pale curtains stand behind the glass at one side.
  if (fill.startsWith('glass') && w > 1.5)
    sheet(k, x + w / 2 - 0.3, x + w / 2 - 0.09, low + 0.08, top - 0.08, z + 0.006, 'glass:#8b8d88')
}
/** Brick wall with sliding windows. */
export function brickWall(
  k: Kit,
  a: Vec2,
  b: Vec2,
  tops: number | Vec2[],
  foot: number,
  windows: Sliding[] = [],
  more?: (w: number) => void,
  look = banhamsLook
) {
  wall(k, a, b, tops, look, {
    base: foot,
    lights: windows.map(
      ({ x, w, low, top }): Light => ({ x, w, low, top, panes: 'open', head: 'brick', deep: 0.12 })
    ),
    more: (w) => {
      for (const s of windows) sliding(k, s)
      more?.(w)
    },
  })
}
/** Top of a wall which stands above the roof behind it, with bricks on edge. */
export function parapet(k: Kit, a: Vec2, b: Vec2, top: number, down = 0.6) {
  on(k, a, b, (w) => {
    k.box(w / 2, top - 0.04, -0.12, w + 0.01, 0.1, 0.27, cap)
    k.at(0, 0, -0.24, 0, () => {
      k.tri([0, top - down, 0], [w, top, 0], [w, top - down, 0], cap)
      k.tri([0, top - down, 0], [0, top, 0], [w, top, 0], cap)
    })
  })
}
/** Coping of a gable from the front to the back, over points of (v, height). */
export function coping(k: Kit, u: number, line: Vec2[], thick = 0.27) {
  for (let i = 1; i < line.length; i++) {
    const [[a, y], [b, z]] = [line[i - 1], line[i]]
    // It ends just behind the brick of the gable and of the front.
    edgeBoard(k, P(u, y - 0.03, i > 1 ? a : a + 0.02), P(u, z - 0.03, b), 0.5, thick - 0.06, dim(cap, 0.92))
    edgeBoard(k, P(u, y + 0.03, a), P(u, z + 0.03, b), 0.07, thick + 0.03, cap)
  }
}

export type Dormer = {
  u: Vec2
  /** Face of the window, and where the flat roof meets the slates. */
  front: number
  back: number
  foot: number
  top: number
  windows: Sliding[]
}
/** Flat dormer clad in slate under a white board. It may look to the front or to the back. */
export function dormer(k: Kit, d: Dormer) {
  const [a, b] = d.u,
    { front, back, foot, top } = d
  const ahead = front < back
  const face = (paint: (w: number) => void) =>
    ahead ? on(k, [a, front], [b, front], paint) : on(k, [b, front], [a, front], paint)
  face((w) => {
    panel(k, 0, w, foot, top - 0.1, 0, banhamsSlate)
    for (const s of d.windows) {
      const x = ahead ? s.x - a : b - s.x
      sliding(k, { ...s, x }, 0.012)
      k.box(x, s.low - 0.03, 0.05, s.w + 0.1, 0.05, 0.12, '#a9adae')
    }
    k.box(w / 2, top - 0.02, 0.09, w + 0.3, 0.19, 0.06, fascia)
    k.box(w / 2, top + 0.09, 0.08, w + 0.36, 0.05, 0.12, felt)
  })
  for (const s of [0, 1]) {
    const u = s ? b : a
    // The cheek narrows to the point where it meets the slates.
    const [p, q] = [P(u, foot, front), P(u, top, back)]
    const corner = P(u, top, front)
    const faceOut = (s === 1) === ahead
    k.at(0, 0, 0, 0, () => {
      if (faceOut) k.tri(p, q, corner, banhamsSlate.tint)
      else k.tri(p, corner, q, banhamsSlate.tint)
    })
    k.box(
      u + (s ? 0.09 : -0.09),
      top - 0.02,
      -(front + back) / 2,
      0.06,
      0.19,
      Math.abs(back - front) + 0.1,
      fascia
    )
  }
  const out = ahead ? -0.14 : 0.14
  slope(
    k,
    [
      P(a - 0.16, top + 0.1, front + out),
      P(b + 0.16, top + 0.1, front + out),
      P(b + 0.16, top + 0.12, back + 0.2),
      P(a - 0.16, top + 0.12, back + 0.2),
    ],
    flat(felt)
  )
  underside(
    k,
    [
      P(a - 0.16, top - 0.1, front + out),
      P(b + 0.16, top - 0.1, front + out),
      P(b + 0.16, top - 0.1, front),
      P(a - 0.16, top - 0.1, front),
    ],
    '#c9c9c3'
  )
}
/** Black rail with level bars along a parapet. */
export function terraceRail(k: Kit, a: Point, b: Point) {
  railing(k, a, b, { high: 0.95, bay: 1.5, bars: [0.2, 0.42, 0.64], tint: '#26282b', thick: 0.035 })
}

/** One section serves all three rows: the middle of the ridge, its height, the falls and the back wall. */
export const section = { mid: 4.6, ridge: 9.15, pitch: 0.65, fall: 0.59, back: 10.6 }
const { mid, ridge, pitch, fall, back } = section
/** Where the slates in front of and behind the ridge reach a height. */
export const frontAt = (y: number) => mid - (ridge - y) / pitch
export const rearAt = (y: number) => mid + (ridge - y) / fall

/** Coping of a gable: level at the front, then up to the ridge and down to the back. */
export function gable(front: number, top: number): Vec2[] {
  const over = 0.32
  return [
    [front, top],
    [mid - (ridge + over - top) / pitch, top],
    [mid - 0.12, ridge + over],
    [mid + 0.12, ridge + over],
    [back + 0.04, ridge + over - fall * (back - mid)],
  ]
}
/** Slates of a row from one end wall to the other, with the gutter behind. */
export function slates(k: Kit, west: number, east: number) {
  const [l, r] = [west + 0.02, east - 0.02]
  const from = -0.36,
    start = ridge - pitch * (mid - from)
  slope(k, [P(l, start, from), P(r, start, from), P(r, ridge, mid), P(l, ridge, mid)], banhamsSlate)
  const eaves = back + 0.28,
    low = ridge - fall * (eaves - mid)
  slope(k, [P(l, low, eaves), P(r, low, eaves), P(r, ridge, mid), P(l, ridge, mid)], banhamsSlate)
  k.rod(l, ridge + 0.02, -mid, r, ridge + 0.02, -mid, 0.075, '#4b5056', 6)
  k.box((l + r) / 2, low - 0.03, -eaves - 0.05, r - l, 0.1, 0.12, '#2c2d2f')
  underside(
    k,
    [P(l, low - 0.05, eaves), P(r, low - 0.05, eaves), P(r, low - 0.05, back), P(l, low - 0.05, back)],
    '#4a4038'
  )
}
/** End walls. X runs from the river on the right one, and towards it on the left. */
export function endWalls(
  k: Kit,
  [west, front, top]: [u: number, front: number, top: number],
  [east, near, high]: [u: number, front: number, top: number],
  foot: number,
  left: Sliding[],
  right: Sliding[]
) {
  const one = gable(near, high).map(([v, y]): Vec2 => [v - near, y])
  one[one.length - 1][0] = back - near
  brickWall(k, [east, near], [east, back], one, foot, right)
  const other = gable(front, top)
    .map(([v, y]): Vec2 => [back - v, y])
    .reverse()
  other[0][0] = 0
  brickWall(k, [west, back], [west, front], other, foot, left)
}
/** Wall towards Banhams Close. Windows count along u. */
export function backWall(
  k: Kit,
  west: number,
  east: number,
  foot: number,
  windows: Sliding[],
  pipes: number[]
) {
  const low = ridge - fall * (back - mid) - 0.02
  brickWall(
    k,
    [east, back],
    [west, back],
    low,
    foot,
    windows.map((s) => ({ ...s, x: east - s.x })),
    (w) => {
      for (const u of pipes) downpipe(k, east - u, low - 0.2, foot + 0.4)
      k.box(w / 2, low - 0.06, 0.02, w, 0.14, 0.05, bronze)
    }
  )
}
/** Porch and garage with a flat roof before the back wall, from a to b. */
export function porch(k: Kit, [a, b]: Vec2, foot: number, grade: Grade, wall = back, look = banhamsLook) {
  const far = wall + 1.8,
    top = 2.95,
    garage = 2.4
  const y = Math.min(grade(a, far + 0.3), grade(b, far + 0.3)) + 0.01
  brickWall(k, [b, wall], [b, far], top, foot, [], undefined, look)
  brickWall(
    k,
    [b, far],
    [a, far],
    top,
    foot,
    [],
    () => {
      boatDoor(k, 0.3 + garage / 2, y, y + 2.1, garage, '#5b4636', { z: 0.02, leaves: 1 })
      boatDoor(k, b - a - 0.75, y, y + 2.1, 0.95, '#2f4a3f', { z: 0.02, leaves: 1 })
    },
    look
  )
  brickWall(k, [a, far], [a, wall], top, foot, [], undefined, look)
  slab(k, [a - 0.12, b + 0.12], [wall, far + 0.14], top + 0.16, 0.2, '#dcdbd4')
}
/** Loose shrubs and roses between a row and the river path. */
export function garden(k: Kit, row: keyof typeof banhamsBushes, slip: number) {
  k.at(0, -slip, 0, 0, () =>
    terrain(k, () =>
      banhamsBushes[row].forEach(({ at: [u, v], wide, high, tint }, i) =>
        rigid(k, k.ground(u, -v), () => leafyShrub(k, [u, 0, -v], wide, high, foliage(tint), { seed: i }))
      )
    )
  )
}
