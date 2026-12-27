import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { panel, windowGlass } from '../wallPanel'
import { ashbyRing, columnBase, doorBay as bay, eastRing, southRing } from './memorialPlan'
import { pantileUV, type P3 } from './placeParts'

// The grammar that Sir Giles Gilbert Scott used for Clare Memorial Court from 1922
// and again for Thirkill Court in the 1950s: long grey-brown bricks, joggled quoins,
// flush white sashes, stone door cases and pantiles. A wall runs along local X from 0
// at its left end as seen from outdoors, with +Z towards the viewer. Heights start at
// the ground floor of the range and are in metres.
//
// Sizes were scaled from the straight view of the east front of 12 May 2022, with the
// camera solved from the rhythm of the windows, and fitted to the 1 m survey. They
// should be good to about 0.15 m.
// https://commons.wikimedia.org/wiki/File:Memorial_Court.jpg
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_04.JPG
// https://www.britishlistedbuildings.co.uk/101115639-clare-college-memorial-court-cambridge
// Scott's court alternates courses of headers and stretchers. Pick out
// the fine lime joints separately, including on the darker soldier course.
export const brick = 'courtBrick:#f2f7ff:#b4aca5:0.76',
  soldier = 'courtBrick:#bbc7d9:#998f94:0.76',
  stone = 'portland:#e0deda',
  weathered = 'portland:#b5b3ad',
  cap = 'portland:#d3d1cb',
  tile = 'pantile:#ad9b93',
  white = '#efeee8',
  dark = 'matte:#1f1b18',
  timber = 'matte:#76543a',
  iron = 'enamel:#1c1f20',
  gilt = 'metal:#c79c3c',
  lead = 'metal:#c3c6c6'
const crest = 'matte:#5c4a41',
  panes = ['glass:#3d474f', 'glass:#454e54', 'glass:#39424b']
export const both = [-1, 1] as const

/** Sill and height of a window on each floor, with its rows of panes. */
export const floors = {
  ground: { sill: 1.08, h: 1.8, rows: 6 },
  first: { sill: 3.8, h: 1.45, rows: 4 },
  second: { sill: 6.95, h: 1.4, rows: 4 },
}
export type FloorName = keyof typeof floors
/** Tops of the walls and ridges of the ranges with three and two storeys. */
export const tallEaves = 9.2,
  tallRidge = 12.7,
  lowEaves = 6.35,
  lowRidge = 9.8
/** Foot of the stone or brick course below the upper cornice of a two-storey range. */
const bandFoot = 5.5

export type Side = {
  w: number
  /** Foot of the masonry, below the lowest ground along the wall. */
  base: number
  /** Ground just outside the wall at x, from the ground floor. */
  ground: (x: number) => number
}
/** Paint one wall from a to b, which run from left to right as seen from outdoors. */
export function onWall(k: Kit, site: Feature, a: Vec2, b: Vec2, paint: (o: Side) => void) {
  const level = foundationLevel(site),
    w = length(a, b),
    yaw = yawOf(a, b),
    alone = k.scope === 'building'
  const base = alone ? -0.12 : wallProfile(a, b, level, -0.12).base
  const ground = (x: number) =>
    alone
      ? 0
      : walkHeight(
          a[0] + ((b[0] - a[0]) * x) / w + 0.4 * Math.sin(yaw),
          a[1] + ((b[1] - a[1]) * x) / w + 0.4 * Math.cos(yaw)
        ) - level
  k.at(a[0], 0, a[1], yaw, () => paint({ w, base, ground }))
}

// ---- Masonry

/** A way through a wall at x, from its sill or floor up to its head. */
export type Hole = { x: number; w: number; foot: number; head: number }
/** Brickwork between two heights, left open at the doors. */
export function wall(
  k: Kit,
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  holes: Hole[] = [],
  out = 0,
  finish = brick
) {
  const part = (a: number, b: number, c: number, d: number) => {
    if (b - a > 0.005 && d - c > 0.005) k.box((a + b) / 2, (c + d) / 2, out - 0.15, b - a, d - c, 0.3, finish)
  }
  let x = x0
  for (const o of [...holes].sort((a, b) => a.x - b.x)) {
    part(x, o.x - o.w / 2, y0, y1)
    part(o.x - o.w / 2, o.x + o.w / 2, y0, o.foot)
    part(o.x - o.w / 2, o.x + o.w / 2, o.head, y1)
    x = o.x + o.w / 2
  }
  part(x, x1, y0, y1)
}

/** Stretches of a wall between its doors. */
export function gaps(x0: number, x1: number, holes: { x: number; w: number }[]): Vec2[] {
  const result: Vec2[] = []
  let x = x0
  for (const o of [...holes].sort((a, b) => a.x - b.x)) {
    if (o.x - o.w / 2 > x) result.push([x, o.x - o.w / 2])
    x = Math.max(x, o.x + o.w / 2)
  }
  if (x1 > x) result.push([x, x1])
  return result
}
const run = (k: Kit, [a, b]: Vec2, y: number, h: number, front: number, finish: string) =>
  k.box((a + b) / 2, y + h / 2, front - 0.15, b - a, h, 0.3, finish)

/** Stone plinth with a weathered offset half way up. */
export function plinth(k: Kit, base: number, line: Vec2, out = 0, sloped = false) {
  run(k, line, base, 0.12 - base, out + 0.17, weathered)
  run(k, line, 0.12, 0.5, out + 0.14, stone)
  if (sloped) {
    // Incline the weathering so its sunlit top reads as a continuous bevel
    // from across the lawn instead of a subpixel horizontal ledge.
    const [a, b] = line
    k.box((a + b) / 2, 0.661, out + 0.099, b - a, 0.081, 0.122, weathered, 0.54)
    run(k, line, 0.6, 0.42, out + 0.07, stone)
  } else {
    run(k, line, 0.62, 0.09, out + 0.17, weathered)
    run(k, line, 0.71, 0.31, out + 0.07, stone)
  }
}
/** A course of bricks on end. The box is turned, so that the bond stands up as well. */
export const upright = (k: Kit, x: number, y: number, w: number, h: number, z: number, tint = soldier) =>
  k.box(x, y, z - 0.03, h, w, 0.06, tint, 0, 0, Math.PI / 2)

/**
 * The stone frieze and cornice that run round the whole court above the first
 * floor. On the garden sides and in the western courts a course of upright bricks on
 * the heads of the upper windows takes the place of the frieze. It lies lowest on the
 * ranges with three storeys and highest in Thirkill Court.
 */
export type Frieze = 'stone' | 'tall' | 'low' | 'thirkill'
/** Middle and height of that course. */
const course: Record<Exclude<Frieze, 'stone'>, Vec2> = {
  tall: [5.385, 0.27],
  low: [5.5, 0.3],
  thirkill: [5.73, 0.27],
}
/** Upper windows of a wall below each kind of frieze. */
export const upper: Record<Frieze, Look> = {
  stone: { sill: 3.85, lintel: false },
  tall: { lintel: false },
  low: { sill: 3.92, h: 1.43, lintel: false },
  thirkill: { sill: 4.12, h: 1.47, lintel: false },
}
export function band(k: Kit, line: Vec2, frieze: Frieze = 'stone', out = 0) {
  const [a, b] = line
  if (frieze === 'stone') {
    run(k, line, bandFoot, 0.27, out + 0.03, stone)
    run(k, line, bandFoot + 0.27, 0.24, out + 0.055, stone)
  } else {
    const [y, h] = course[frieze]
    upright(k, (a + b) / 2, y, b - a, h, out + 0.012)
  }
  run(k, line, 6.01, 0.06, out + 0.09, stone)
  run(k, line, 6.07, 0.13, out + 0.2, stone)
  run(k, line, 6.2, 0.08, out + 0.15, weathered)
}
/** Stone cornice below the tiles, with a blocking course of brick on top of it. */
export function cornice(k: Kit, line: Vec2, y = 8.78, out = 0) {
  run(k, line, y, 0.08, out + 0.05, stone)
  run(k, line, y + 0.08, 0.13, out + 0.17, stone)
  run(k, line, y + 0.21, 0.05, out + 0.1, weathered)
}

/**
 * Joggled quoin: courses of three bricks standing proud, every second one longer.
 * `corner` is the end that stays straight.
 */
export function quoin(
  k: Kit,
  x0: number,
  x1: number,
  corner: 'left' | 'right' | 'none',
  y0 = 1.06,
  y1 = 5.46,
  out = 0,
  joggle = 0.13
) {
  const n = Math.round((y1 - y0) / 0.335),
    step = (y1 - y0) / n
  for (let i = 0; i < n; i++) {
    const cut = i % 2 ? joggle : 0
    const a = corner === 'left' ? x0 - 0.035 : x0 + cut,
      b = corner === 'right' ? x1 + 0.035 : x1 - cut
    k.box((a + b) / 2, y0 + (i + 0.5) * step + 0.03, out - 0.06, b - a, step - 0.075, 0.19, brick)
  }
}

/** On the garden returns only the longer courses stand proud. */
export function gardenQuoin(k: Kit, x: number, side: 1 | -1, w = 0.95) {
  const step = 4.4 / 13
  for (let i = 0; i < 13; i++) {
    const y = 1.09 + (i + 0.5) * step
    if (i % 2) panel(k, x + (side * (w - 0.13)) / 2, y, 0.012, w - 0.13, step - 0.075, 'stock:#d5dce2')
    else k.box(x + (side * (w - 0.035)) / 2, y, -0.06, w + 0.035, step - 0.075, 0.19, brick)
  }
}

// ---- Windows

type Look = {
  /** Sill height, window height and rows of panes, if not those of the floor. */
  sill?: number
  h?: number
  rows?: number
  lintel?: boolean
  out?: number
  /** Face the fine bars outwards on long runs of repeated openings. */
  flush?: boolean
}
// The newer lights face the open lawn. A little more sky in the glass and
// the softer shade of the narrow putty bars keep the grid legible on turns.
const paint = '#dce0e3'
const putty = '#c3c6c7'
const flushHead = 'courtBrick:#9eafc6:#7b818c:0.76'
const courtGlass = ['glass:#5a666c', 'glass:#60717a', 'glass:#4d5b64', 'glass:#616e73', 'glass:#534f4c']

/** The inset glass is behind the stiles. The inside faces of the jambs
 * turn back into the opening and pick up the light on opposite sides. */
function rebate(k: Kit, x: number, y: number, z: number, w: number, h: number) {
  panel(k, x, y, z + 0.009, w + 0.036, h + 0.028, '#70675d')
  for (const s of both) {
    panel(k, x, y + s * (h / 2 - 0.041), z + 0.057, w, 0.082, paint)
    panel(k, x + s * (w / 2 - 0.041), y, z + 0.057, 0.082, h - 0.164, paint)
    const edge = x + s * (w / 2 - 0.082),
      inner = edge - s * 0.025,
      a = y + s * (h / 2 - 0.082),
      b = y - s * (h / 2 - 0.082)
    k.tri([edge, a, z + 0.057], [inner, a, z + 0.017], [inner, b, z + 0.017], '#aea99e')
    k.tri([edge, a, z + 0.057], [inner, b, z + 0.017], [edge, b, z + 0.057], '#aea99e')
  }
}

/** White frame flush with the bricks, divided into lights with their own columns of panes. */
export function lights(
  k: Kit,
  x: number,
  sill: number,
  w: number,
  h: number,
  parts: Vec2[],
  rows: number,
  o: Look = {}
) {
  const z = o.out ?? 0,
    y = sill + h / 2,
    edge = 0.1
  if (o.flush) rebate(k, x, y, z, w, h)
  else {
    k.box(x, y, z - 0.01, w, h, 0.1, white)
    for (const s of both) k.box(x + (s * (w - edge)) / 2, y, z + 0.03, edge, h, 0.12, white)
    k.box(x, sill + h - edge / 2, z + 0.032, w, edge, 0.13, white)
    k.box(x, sill + 0.035, z + 0.03, w, 0.07, 0.12, white)
  }
  k.box(x, sill - 0.04, z + 0.03, w + 0.12, 0.09, 0.2, stone)
  if (o.lintel !== false) {
    if (o.flush) {
      // Rotate the UVs of this inlaid soldier course, as on the proud lintel.
      const a = x - w / 2 - 0.1,
        b = x + w / 2 + 0.1,
        y = sill + h,
        t = y + 0.25,
        d = z + 0.008
      k.tri([a, y, d], [b, y, d], [b, t, d], flushHead, [
        [y, -a],
        [y, -b],
        [t, -b],
      ])
      k.tri([a, y, d], [b, t, d], [a, t, d], flushHead, [
        [y, -a],
        [t, -b],
        [t, -a],
      ])
    } else upright(k, x, sill + h + 0.13, w + 0.2, 0.25, z + 0.008)
  }
  const total = parts.reduce((s, [share]) => s + share, 0),
    inner = w - 2 * edge
  let left = x - inner / 2
  parts.forEach(([share, columns], i) => {
    const span = (inner * share) / total,
      cx = left + span / 2
    if (i) k.box(left, y, z + 0.03, 0.13, h - 0.1, 0.1, o.flush ? paint : white)
    // The sash stiles stand between the frame and the glass.
    const seed = Math.abs(Math.round(x * 7 + sill * 5 + i))
    if (o.flush) {
      const gw = span - (parts.length > 1 ? 0.102 : 0.014),
        gh = h - 0.193
      windowGlass(k, cx, y, z + 0.02, gw, gh, seed, false, courtGlass[seed % courtGlass.length])
      for (let j = 1; j < columns; j++) panel(k, cx + (j / columns - 0.5) * gw, y, z + 0.038, 0.024, gh, putty)
      for (let j = 1; j < rows; j++) {
        const meeting = j * 2 === rows
        panel(
          k,
          cx,
          y + (j / rows - 0.5) * gh,
          z + 0.041,
          gw,
          meeting ? 0.054 : 0.024,
          meeting ? '#d0d4d6' : putty
        )
      }
    } else {
      const gw = span - (parts.length > 1 ? 0.2 : 0.12),
        gh = h - 0.31,
        gy = sill + 0.13 + gh / 2
      k.box(cx, gy, z + 0.02, gw, gh, 0.05, panes[seed % panes.length])
      k.box(cx, gy, z + 0.045, gw + 0.04, 0.05, 0.05, white)
      for (let j = 1; j < columns; j++)
        k.box(cx + (j / columns - 0.5) * gw, gy, z + 0.043, 0.022, gh, 0.03, white)
      for (let j = 1; j < rows; j++)
        if (j * 2 !== rows) k.box(cx, gy + (j / rows - 0.5) * gh, z + 0.042, gw, 0.022, 0.03, white)
    }
    left += span
  })
}
/** Sash of the court: four panes wide on every floor. Narrow ones have two or three. */
export function sash(k: Kit, x: number, floor: FloorName, w = 1.22, columns = 4, o: Look = {}) {
  const { sill, h, rows } = floors[floor]
  lights(k, x, o.sill ?? sill, w, o.h ?? h, [[1, columns]], o.rows ?? rows, o)
}
/** Several sashes on one floor. */
export function sashes(k: Kit, floor: FloorName, at: number[], w?: number, columns?: number, o?: Look) {
  for (const x of at) sash(k, x, floor, w, columns, o)
}
/** Two narrow lights in one frame, as beside the doors in the corners. */
export function pair(k: Kit, x: number, floor: 'ground' | 'first', w = 1.42, o: Look = {}) {
  const [sill, h] = floor === 'ground' ? [1.6, 1.36] : [3.85, 1.4]
  lights(
    k,
    x,
    o.sill ?? sill,
    w,
    o.h ?? h,
    [
      [1, 2],
      [1, 2],
    ],
    4,
    o
  )
}
/** Wide window in three lights over a door. */
export function triple(k: Kit, x: number, floor: 'first' | 'second', w = 2.05, o: Look = {}) {
  const { sill, h } = floors[floor]
  const parts: Vec2[] =
    floor === 'first'
      ? [
          [0.62, 2],
          [1, 3],
          [0.62, 2],
        ]
      : [
          [0.42, 1],
          [1, 4],
          [0.42, 1],
        ]
  lights(k, x, o.sill ?? sill, w, o.h ?? h, parts, 4, o)
}
/** Tall window of a staircase on the outer sides. */
export const stairWindow = (k: Kit, x: number, sill: number, head: number, w = 1.2, flush = false) =>
  lights(k, x, sill, w, head - sill, [[1, 4]], Math.round((head - sill) / 0.34 / 2) * 2, { flush })
/** Slot beside a door. */
export function slit(k: Kit, x: number, y0 = 1.7, y1 = 2.95) {
  k.box(x, (y0 + y1) / 2, 0, 0.13, y1 - y0, 0.02, '#24282b')
}
/** Round window with a white ring. */
export function roundWindow(k: Kit, x: number, y: number, r = 0.46) {
  const disc = (radius: number, z: number, deep: number, finish: string) =>
    k.cyl(x, y, z, radius, radius, deep, finish, 24, Math.PI / 2)
  disc(r + 0.2, 0.004, 0.02, soldier)
  disc(r, 0.03, 0.1, white)
  disc(r - 0.09, 0.05, 0.075, panes[0])
  for (const s of both) {
    k.box(x + s * 0.12, y, 0.09, 0.022, 1.86 * (r - 0.09), 0.025, white)
    k.box(x, y + s * 0.12, 0.09, 1.86 * (r - 0.09), 0.022, 0.025, white)
  }
}

// ---- Stone doors

const swag = (k: Kit, x: number, y: number, w: number, z: number, flush: boolean) => {
  let p = [x - w / 2, y]
  for (let i = 1; i <= 4; i++) {
    const t = i / 4,
      q = [x + (t - 0.5) * w, y - 0.34 * w * 4 * t * (1 - t)]
    if (flush) {
      k.tri([p[0], p[1] - 0.04, z], [q[0], q[1] - 0.04, z], [q[0], q[1] + 0.04, z], weathered)
      k.tri([p[0], p[1] - 0.04, z], [q[0], q[1] + 0.04, z], [p[0], p[1] + 0.04, z], weathered)
    } else k.rod(p[0], p[1], z, q[0], q[1], z, 0.035, cap, 5)
    p = q
  }
}
export type Door = { x: number; floor: number; w?: number }
export const doorHead = 2.95
/** What the wall behind a stone door has to leave open. The bricks stay behind the stone reveals. */
export const doorHole = ({ x, floor, w = 1.7 }: Door): Hole => ({
  x,
  w: w + 0.2,
  foot: floor - 0.05,
  head: doorHead + 0.1,
})

/** Recess behind a door case with a glazed oak door at the back of it. */
function lobby(k: Kit, { x, floor, w = 1.7 }: Door, deep = 1.15) {
  const h = doorHead - floor
  for (const s of both)
    k.box(x + s * (w / 2 + 0.05), floor + h / 2, -deep / 2 - 0.1, 0.1, h, deep - 0.08, 'portland:#b9b1a0')
  k.box(x, doorHead + 0.05, -deep / 2 - 0.1, w + 0.2, 0.1, deep - 0.08, 'portland:#a59d8d')
  // The step lies a centimetre over the brick below the opening.
  k.box(x, floor - 0.038, -deep / 2 + 0.05, w, 0.1, deep + 0.2, 'portland:#9d9584')
  k.box(x, floor + h / 2, -deep - 0.02, w, h, 0.08, 'portland:#a89f8d')
  const top = Math.min(2.3, h - 0.12)
  k.box(x, floor + top / 2 + 0.03, 0.03 - deep, 1.12, top + 0.06, 0.1, timber)
  k.box(x, floor + top / 2 + 0.12, 0.06 - deep, 0.72, top - 0.44, 0.07, 'glass:#2a2f33')
  for (const s of both) k.box(x + s * 0.12, floor + top / 2 + 0.12, 0.08 - deep, 0.03, top - 0.44, 0.06, timber)
  for (let i = 1; i < 5; i++)
    k.box(x, floor + 0.34 + (i * (top - 0.44)) / 5, 0.08 - deep, 0.72, 0.03, 0.06, timber)
}
/** Two stone treads down from a door to the path. */
export function treads(k: Kit, { x, floor, w = 1.7 }: Door, ground: number) {
  const n = Math.max(1, Math.round((floor - ground) / 0.16)),
    rise = (floor - ground) / n
  for (let i = 0; i < n; i++) {
    const top = floor - i * rise - (i ? 0 : 0.01),
      deep = 0.34 + 0.34 * i
    k.box(
      x,
      (top + ground - 0.1) / 2,
      deep / 2,
      w + 0.5 + 0.35 * i,
      top - ground + 0.1,
      deep,
      'portland:#bdb5a4'
    )
  }
}
/** Door case of the court, with garlands under a small cornice. */
export function swagDoor(k: Kit, door: Door, ground: number, flush = false) {
  const { x, floor, w = 1.7 } = door
  lobby(k, door, flush ? 0.42 : 1.15)
  treads(k, door, ground)
  const side = 0.4,
    half = w / 2 + side,
    foot = Math.min(floor, ground)
  for (const s of both) {
    k.box(x + s * (w / 2 + side / 2), (doorHead + foot) / 2, 0.02, side, doorHead - foot, 0.3, stone)
    k.box(x + s * (w / 2 + 0.29), (doorHead + 0.62) / 2, 0.05, 0.2, doorHead - 0.62, 0.3, stone)
    k.box(x + s * (w / 2 + side / 2), (foot + 0.6) / 2, 0.05, side + 0.05, 0.6 - foot, 0.34, stone)
  }
  k.box(x, doorHead + 0.33, 0.02, 2 * half, 0.66, 0.3, stone)
  // Reeded strip, then the garlands on their panel.
  k.box(x, doorHead + 0.1, 0.05, w + 0.1, 0.16, 0.3, 'portland:#c6bfae')
  for (const v of [0.05, 0.1, 0.15]) k.box(x, doorHead + v, 0.2, w + 0.08, 0.02, 0.02, 'portland:#8c8573')
  const y = doorHead + 0.5
  for (let i = 0; i < 3; i++) swag(k, x + (i - 1) * (w / 3 + 0.03), y, w / 3 - 0.05, 0.18, flush)
  for (let i = 0; i < 4; i++) {
    const u = x + (i - 1.5) * (w / 3 + 0.03)
    k.box(u, y - 0.09, 0.185, 0.09, 0.27, 0.06, cap)
    if (flush) k.box(u, y + 0.045, 0.2, 0.12, 0.1, 0.08, cap)
    else k.ball(u, y + 0.045, 0.2, 0.07, 0.055, 0.05, cap)
  }
  k.box(x, doorHead + 0.7, 0.07, 2 * half + 0.1, 0.09, 0.38, stone)
  k.box(x, doorHead + 0.8, 0.12, 2 * half + 0.26, 0.11, 0.5, weathered)
}
/** Plain stone frame of the 1950s with a thin slab on top. */
export function plainDoor(k: Kit, door: Door, ground: number, date?: string, side = 0.42) {
  const { x, floor, w = 1.5 } = door
  const wide = { ...door, w }
  lobby(k, wide)
  treads(k, wide, ground)
  const foot = Math.min(floor, ground),
    top = doorHead + 0.62
  for (const s of both) {
    k.box(x + s * (w / 2 + side / 2 + 0.01), (doorHead + foot) / 2, 0, side - 0.02, doorHead - foot, 0.3, stone)
    k.box(x + s * (w / 2 + 0.08), (doorHead + foot) / 2, 0.02, 0.16, doorHead - foot, 0.33, cap)
  }
  k.box(x, (doorHead + top) / 2 + 0.01, 0, w + 2 * side, top - doorHead - 0.02, 0.3, stone)
  k.box(x, doorHead + 0.08, 0.02, w + 0.32, 0.16, 0.33, cap)
  k.box(x, top + 0.05, 0.06, w + 2 * side + 0.2, 0.1, 0.44, weathered)
  if (date)
    k.sign(x, doorHead + 0.38, 0.156, 1.2, 0.21, date, 'transparent', '#5d574b', 0, {
      height: 0.72,
      weight: 500,
      tracking: 0.12,
      border: false,
      pixelsPerMetre: 300,
    })
}

// ---- Columns and ornament

/** Fluted shaft with its base and capital. */
export function column(k: Kit, x: number, z: number, y0: number, y1: number, r = 0.22) {
  k.box(x, y0 + 0.05, z, 2.9 * r, 0.1, 2.9 * r, stone)
  k.cyl(x, y0 + 0.15, z, 1.2 * r, 1.36 * r, 0.12, stone, 16)
  const low = y0 + 0.2,
    high = y1 - 0.26
  k.cyl(x, (low + high) / 2, z, 0.86 * r, 0.95 * r, high - low, 'portland:#b4ad9c', 16)
  // The arrises stand clear of the shaft, so that the flutes keep their shade.
  for (let i = 0; i < 16; i++) {
    const a = ((i + 0.5) * Math.PI) / 8
    k.box(
      x + 0.92 * r * Math.sin(a),
      (low + high) / 2,
      z + 0.92 * r * Math.cos(a),
      0.17 * r,
      high - low,
      0.2 * r,
      stone,
      0,
      a
    )
  }
  k.cyl(x, y1 - 0.24, z, 1.02 * r, 1.02 * r, 0.05, stone, 16)
  k.cyl(x, y1 - 0.15, z, 1.28 * r, 1.02 * r, 0.16, cap, 16)
  k.box(x, y1 - 0.035, z, 2.7 * r, 0.07, 2.7 * r, stone)
}
/** Lidded stone urn. */
export function urn(k: Kit, x: number, y: number, z: number, size = 1) {
  const part = (from: number, to: number, bottom: number, top: number) =>
    k.cyl(x, y + (size * (from + to)) / 2, z, top * size, bottom * size, (to - from) * size, cap, 12)
  part(0, 0.08, 0.2, 0.2)
  part(0.08, 0.2, 0.15, 0.09)
  part(0.2, 0.62, 0.13, 0.26)
  part(0.62, 0.72, 0.29, 0.29)
  part(0.72, 0.95, 0.24, 0.1)
  part(0.95, 1.12, 0.05, 0.08)
  part(1.12, 1.22, 0.08, 0.01)
}
/** Broad stack on the ridge with sunk upright panels. `turn` sets it across the ridge. */
export function chimney(
  k: Kit,
  x: number,
  z: number,
  yaw: number,
  foot: number,
  top: number,
  w = 1.5,
  d = 0.95
) {
  k.at(x, 0, z, yaw, () => {
    k.box(0, (foot + top) / 2 - 0.1, 0, w, top - foot - 0.2, d, brick)
    k.box(0, foot + 0.42, 0, w + 0.16, 0.1, d + 0.16, lead)
    const low = foot + 0.55,
      high = top - 0.45
    // Courses round the corners stand proud and leave the panels between them.
    const n = Math.round((high - low) / 0.3)
    for (let i = 0; i < n; i++) {
      const y = low + ((i + 0.5) * (high - low)) / n
      for (const s of both) k.box((s * (w - 0.34)) / 2, y, 0, 0.4, 0.23, d + 0.08, brick)
    }
    k.box(0, top - 0.33, 0, w + 0.14, 0.12, d + 0.14, brick)
    k.box(0, top - 0.13, 0, w + 0.06, 0.28, d + 0.06, brick)
    k.box(0, top + 0.03, 0, w + 0.12, 0.08, d + 0.12, cap)
    for (const s of both) k.cyl((s * w) / 4, top + 0.12, 0, 0.12, 0.14, 0.12, 'matte:#6b5a4d', 8)
  })
}

// ---- Roofs

const unit = 0.295
// Start of the pan, of the roll and its crown, as shares of a tile, with the lift.
const profile: Vec2[] = [
  [0, 0],
  [0.46, 0],
  [0.74, 0.06],
]
/**
 * One flat facet of pantiles. The first two corners are the eaves,
 * level, from left to right as seen from outdoors. The outline must be convex.
 */
export function pantiles(k: Kit, ring: P3[], tint = tile, detail: TileDetail = 'rolls') {
  const [o, e] = ring,
    d = Math.hypot(e[0] - o[0], e[2] - o[2])
  if (d < 1e-6 || ring.length < 3) return
  const u: P3 = [(e[0] - o[0]) / d, 0, (e[2] - o[2]) / d]
  // Up the slope: the highest corner, less its part along the eaves.
  const high = ring.reduce((a, b) => (b[1] > a[1] ? b : a)),
    along = (p: P3) => (p[0] - o[0]) * u[0] + (p[2] - o[2]) * u[2]
  const v = [high[0] - o[0] - along(high) * u[0], high[1] - o[1], high[2] - o[2] - along(high) * u[2]],
    size = Math.hypot(...v)
  const up = v.map((c) => c / size) as P3
  const n: P3 = [u[1] * up[2] - u[2] * up[1], u[2] * up[0] - u[0] * up[2], u[0] * up[1] - u[1] * up[0]]
  const flat = ring.map(
    (p): Vec2 => [along(p), (p[0] - o[0]) * up[0] + (p[1] - o[1]) * up[1] + (p[2] - o[2]) * up[2]]
  )
  // Above the tall cornices only the hip and ridge break the silhouette.
  // Keep the coursing and full outline without extruding each tile.
  if (detail === 'plain') {
    const uv = flat.map(([s, t]) => pantileUV(s / unit, t))
    for (let i = 2; i < ring.length; i++) k.tri(ring[0], ring[i - 1], ring[i], tint, [uv[0], uv[i - 1], uv[i]])
    return
  }
  const from = Math.min(...flat.map(([s]) => s)),
    to = Math.max(...flat.map(([s]) => s)),
    count = Math.max(1, Math.round((to - from) / unit)),
    pitch = (to - from) / count
  const lift = (s: number) => {
    const t = (((s - from) / pitch) % 1) + 1e-9
    if (t < profile[1][0]) return 0
    return t < profile[2][0]
      ? (profile[2][1] * (t - profile[1][0])) / (profile[2][0] - profile[1][0])
      : (profile[2][1] * (1 - Math.min(1, t))) / (1 - profile[2][0])
  }
  const stops = [...flat.map(([s]) => s)]
  for (let i = 0; i < count; i++) for (const [t] of profile) stops.push(from + (i + t) * pitch)
  stops.sort((a, b) => a - b)
  const lines = stops.filter((s, i) => !i || s - stops[i - 1] > 1e-3)
  if (to - lines[lines.length - 1] > 1e-3) lines.push(to)
  /** Lowest and highest point of the outline at one place along the eaves. */
  const reach = (s: number): Vec2 => {
    let low = Infinity,
      top = -Infinity
    flat.forEach((p, i) => {
      const q = flat[(i + 1) % flat.length]
      if (Math.abs(p[0] - q[0]) < 1e-9 || s < Math.min(p[0], q[0]) || s > Math.max(p[0], q[0])) return
      const t = p[1] + ((q[1] - p[1]) * (s - p[0])) / (q[0] - p[0])
      low = Math.min(low, t)
      top = Math.max(top, t)
    })
    return [low, top]
  }
  const at = (s: number, t: number, h: number): P3 => [
    o[0] + s * u[0] + t * up[0] + h * n[0],
    o[1] + t * up[1] + h * n[1],
    o[2] + s * u[2] + t * up[2] + h * n[2],
  ]
  const uv = (s: number, t: number) => pantileUV((s - from) / pitch, t)
  for (let i = 1; i < lines.length; i++) {
    const [s, S] = [lines[i - 1], lines[i]],
      nudge = Math.min(1e-4, (S - s) / 4)
    const [low, top] = reach(s + nudge),
      [LOW, TOP] = reach(S - nudge),
      a = lift(s + nudge),
      A = lift(S - nudge)
    const tone = 1.12 + (((Math.floor((s - from) / pitch) * 37) % 11) - 5) * 0.025
    const shade: P3 = [tone, tone, tone]
    if (TOP - LOW > 1e-3)
      k.tri(at(s, low, a), at(S, LOW, A), at(S, TOP, A), tint, [uv(s, low), uv(S, LOW), uv(S, TOP)], shade)
    if (top - low > 1e-3)
      k.tri(at(s, low, a), at(S, TOP, A), at(s, top, a), tint, [uv(s, low), uv(S, TOP), uv(s, top)], shade)
    // Close the end of each roll at the eaves.
    if (a + A > 0.02 && low < 0.02 && LOW < 0.02) {
      if (A > a) k.tri(at(s, 0, 0), at(S, 0, 0), at(S, 0, A), crest)
      else k.tri(at(s, 0, 0), at(S, 0, 0), at(s, 0, a), crest)
    }
  }
}
/** Rounded tiles on a ridge or hip. */
export const ridgeTiles = (k: Kit, a: P3, b: P3) =>
  k.rod(a[0], a[1] + 0.03, a[2], b[0], b[1] + 0.03, b[2], 0.11, crest, 6)

type TileDetail = 'rolls' | 'plain'
export type Range = {
  /** Corners from above, clockwise on the map: the first two are one long side, left to right from outdoors. */
  ring: [Vec2, Vec2, Vec2, Vec2]
  eaves: number
  ridge: number
  /** Run of the hip at the end after the second corner and at the end after the fourth. Zero leaves it open inside another roof. */
  hips: Vec2
  /** Share of the depth from the first side to the ridge. */
  at?: number
  over?: number
  detail?: TileDetail
}
export const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
export function meet([a, b]: [Vec2, Vec2], [c, d]: [Vec2, Vec2]): Vec2 {
  const [ux, uz, vx, vz] = [b[0] - a[0], b[1] - a[1], d[0] - c[0], d[1] - c[1]]
  const t = ((c[0] - a[0]) * vz - (c[1] - a[1]) * vx) / (ux * vz - uz * vx)
  return [a[0] + t * ux, a[1] + t * uz]
}
/** Pantiled roof over a range with four corners. Returns both ends of its ridge. */
export function rangeRoof(
  k: Kit,
  { ring, eaves, ridge, hips, at = 0.5, over = 0.17, detail }: Range
): [Vec2, Vec2] {
  const [a, b, c, d] = ring
  const [l, r] = [mix(a, d, at), mix(b, c, at)],
    long = length(l, r)
  const R1 = mix(l, r, hips[1] / long),
    R2 = mix(r, l, hips[0] / long)
  // Carry the slopes down past the walls. Open ends stay where they are.
  const slope = (ridge - eaves) / (at * length(a, d)),
    drop = eaves - slope * over
  const shift = (p: Vec2, q: Vec2, by: number): [Vec2, Vec2] => {
    const n = length(p, q),
      out: Vec2 = [(-(q[1] - p[1]) / n) * by, ((q[0] - p[0]) / n) * by]
    return [
      [p[0] + out[0], p[1] + out[1]],
      [q[0] + out[0], q[1] + out[1]],
    ]
  }
  const sides = [
    shift(a, b, over),
    shift(b, c, hips[0] ? over : 0),
    shift(c, d, over),
    shift(d, a, hips[1] ? over : 0),
  ]
  const [A, B, C, D] = [
    meet(sides[3], sides[0]),
    meet(sides[0], sides[1]),
    meet(sides[1], sides[2]),
    meet(sides[2], sides[3]),
  ]
  const low = ([x, z]: Vec2): P3 => [x, drop, z],
    high = ([x, z]: Vec2): P3 => [x, ridge, z]
  pantiles(k, [low(A), low(B), high(R2), high(R1)], tile, detail)
  pantiles(k, [low(C), low(D), high(R1), high(R2)], tile, detail)
  if (hips[0]) pantiles(k, [low(B), low(C), high(R2)], tile, detail)
  if (hips[1]) pantiles(k, [low(D), low(A), high(R1)], tile, detail)
  ridgeTiles(k, high(R1), high(R2))
  if (hips[0]) for (const p of [B, C]) ridgeTiles(k, low(p), high(R2))
  if (hips[1]) for (const p of [D, A]) ridgeTiles(k, low(p), high(R1))
  const soffits: [Vec2, Vec2][] = [
    [A, B],
    [C, D],
    ...(hips[0] ? ([[B, C]] as [Vec2, Vec2][]) : []),
    ...(hips[1] ? ([[D, A]] as [Vec2, Vec2][]) : []),
  ]
  for (const [p, q] of soffits) soffit(k, p, q, drop, over)
  return [R1, R2]
}
/** Mortar bed below the overhanging tiles, along their edge from p to q. */
export function soffit(k: Kit, p: Vec2, q: Vec2, y: number, over = 0.17) {
  k.at(p[0], 0, p[1], yawOf(p, q), () =>
    k.box(
      length(p, q) / 2,
      y - 0.02,
      -(over + 0.12) / 2 - 0.035,
      length(p, q),
      0.07,
      over + 0.12,
      'stock:#b1b6c0'
    )
  )
}
/** Rooflight lying on a slope: foot of the slope at `eaves`, the light `t` of the way up. */
export function rooflight(k: Kit, x: number, depth: number, eaves: number, ridge: number, t = 0.5, w = 0.78) {
  const pitch = Math.atan2(ridge - eaves, depth),
    y = eaves + t * (ridge - eaves),
    z = -t * depth
  k.at(x, y, z, 0, () => {
    k.box(0, 0.05, 0.02, w + 0.16, 0.12, 1.1, 'metal:#5c6266', pitch)
    k.box(0, 0.115, 0.055, w, 0.03, 0.92, 'glass:#8794a0', pitch)
  })
}

/** Points of a wall line moved out to the edge of the tiles, with a mitre at each bend. */
export function eavesLine(line: Vec2[], over = 0.17): Vec2[] {
  const sides = line.slice(1).map((b, i): [Vec2, Vec2] => {
    const a = line[i],
      n = length(a, b),
      out: Vec2 = [(-(b[1] - a[1]) / n) * over, ((b[0] - a[0]) / n) * over]
    return [
      [a[0] + out[0], a[1] + out[1]],
      [b[0] + out[0], b[1] + out[1]],
    ]
  })
  return line.map((_, i) => {
    if (!i) return sides[0][0]
    return i === sides.length ? sides[i - 1][1] : meet(sides[i - 1], sides[i])
  })
}
/** One slope between the edge of the tiles, left to right, and points of the ridge, right to left. */
export function slope(
  k: Kit,
  low: [Vec2, Vec2],
  high: Vec2[],
  eaves: number,
  ridge: number,
  depth: number,
  detail: TileDetail = 'rolls'
) {
  const drop = eaves - ((ridge - eaves) / depth) * 0.17
  pantiles(
    k,
    [...low.map(([x, z]): P3 => [x, drop, z]), ...high.map(([x, z]): P3 => [x, ridge, z])],
    tile,
    detail
  )
  soffit(k, low[0], low[1], drop)
}
/**
 * Roof over a range with a short wing at one end, whose ridge turns the corner. `line` is
 * the outline from left to right as seen from outdoors, and `tops` the ridge above each of
 * its walls, from right to left.
 */
export function turnedRoof(
  k: Kit,
  line: Vec2[],
  tops: Vec2[][],
  eaves: number,
  ridge: number,
  depth: number,
  detail: TileDetail = 'rolls'
) {
  const n = line.length
  const low = eavesLine([line[n - 1], ...line, line[0]]).slice(1),
    high = ([x, z]: Vec2, y = ridge): P3 => [x, y, z]
  line.forEach((_, i) => {
    const top = tops[i],
      next = tops[(i + 1) % n]
    slope(k, [low[i], low[(i + 1) % n]], top, eaves, ridge, depth, detail)
    // Outer corners meet in a hip. The inner one is an open valley.
    const [a, b, c] = [line[i], line[(i + 1) % n], line[(i + 2) % n]]
    const turn = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])
    if (turn < 0) ridgeTiles(k, high(low[(i + 1) % n], eaves - 0.13), high(next[next.length - 1]))
  })
  const ridges = new Set<string>()
  for (const [a, b] of tops) {
    if (!b || ridges.has([...b, ...a].join())) continue
    ridges.add([...a, ...b].join())
    ridgeTiles(k, high(a), high(b))
  }
}
/**
 * Roof plan above a canted corner of the court. The part between the two ranges is
 * as deep as the ranges, with its own short ridge parallel to the canted wall.
 * `first` and `second` are the neighbours of its right and left end: a wall line on
 * the outer side and a ridge line for each. `depth` runs to the wall behind.
 */
export function cantRoof(
  cant: [Vec2, Vec2],
  first: { wall: [Vec2, Vec2]; ridge: [Vec2, Vec2] },
  second: { wall: [Vec2, Vec2]; ridge: [Vec2, Vec2] },
  depth = cantDepth
) {
  const [a, b] = cant,
    n = length(a, b)
  const line = (d: number): [Vec2, Vec2] => {
    const inward: Vec2 = [((b[1] - a[1]) / n) * d, (-(b[0] - a[0]) / n) * d]
    return [
      [a[0] + inward[0], a[1] + inward[1]],
      [b[0] + inward[0], b[1] + inward[1]],
    ]
  }
  return {
    ridge: [meet(line(cantDepth / 2), first.ridge), meet(line(cantDepth / 2), second.ridge)] as [Vec2, Vec2],
    valley: [meet(line(depth), first.wall), meet(line(depth), second.wall)] as [Vec2, Vec2],
  }
}
/** Depth of the buildings behind the canted corners, as mapped at the south-east one. */
export const cantDepth = 9.27
/** Both slopes of the diagonal roof behind a canted wall. */
export function cantSlopes(
  k: Kit,
  cant: [Vec2, Vec2],
  { ridge, valley }: ReturnType<typeof cantRoof>,
  eaves: [Vec2, Vec2]
) {
  slope(k, eaves, [ridge[1], ridge[0]], lowEaves, lowRidge, cantDepth / 2)
  const [s, t] = eavesLine([valley[1], valley[0]])
  slope(k, [s, t], ridge, lowEaves, lowRidge, cantDepth / 2)
  const high = ([x, z]: Vec2): P3 => [x, lowRidge, z]
  ridgeTiles(k, high(ridge[0]), high(ridge[1]))
}

const midway = (a: Vec2, b: Vec2) => mix(a, b, 0.5)
/** Walls and ridges that meet above the south-east and south-west corners of the court. */
export function cornerRoofs() {
  const [sw, se, ne, nw] = eastRing,
    p = southRing,
    q = ashbyRing
  const east = { wall: [se, ne] as [Vec2, Vec2], ridge: [midway(sw, se), midway(nw, ne)] as [Vec2, Vec2] },
    south = {
      wall: [p[10], p[0]] as [Vec2, Vec2],
      ridge: [midway(p[9], p[10]), midway(p[8], p[0])] as [Vec2, Vec2],
    },
    west = {
      wall: [
        [-546.2, -91],
        [-546.2, -96],
      ] as [Vec2, Vec2],
      ridge: [
        [-541.6, -89],
        [-541.6, -100],
      ] as [Vec2, Vec2],
    }
  return {
    east,
    south,
    west,
    southEast: cantRoof([p[7], p[8]], east, south),
    // The wall of its re-entrant corner stands 7.9 to 8.25 m behind the canted one.
    southWest: cantRoof([q[13], q[14]], south, west, 8.15),
  }
}

// ---- Whole bays

/** Front of a pavilion towards the gardens: one bay of windows between engaged columns. */
export function columnBay(k: Kit, { w, base }: Side, flush = false) {
  const x = w / 2
  wall(k, 0, w, base, lowEaves)
  plinth(k, base, [-0.1, w + 0.1])
  band(k, [-0.03, w + 0.03])
  band(k, [x - 1.6, x + 1.6], 'stone', 0.14)
  for (const s of both) {
    const u = x + s * columnBase.x
    k.box(u, 0.55, flush ? -0.01 : 0.12, columnBase.w, 0.94 - base, 0.5, stone)
    column(k, u, flush ? -0.08 : 0.1, 1.02, bandFoot, 0.24)
  }
  sash(k, x, 'ground', undefined, undefined, { flush })
  sash(k, x, 'first', undefined, undefined, { flush })
  if (flush) {
    gardenQuoin(k, 0, 1)
    gardenQuoin(k, w, -1)
  } else {
    quoin(k, 0, 0.95, 'left')
    quoin(k, w - 0.95, w, 'right')
  }
}
/** Plain sashes of a two-storey wall. Narrow ones are three panes wide. */
export function lowWindows(k: Kit, ground: number[], first: number[], size = 1.22, frieze: Frieze = 'low') {
  const columns = size < 0.95 ? 3 : 4
  sashes(k, 'ground', ground, size, columns)
  sashes(k, 'first', first, size, columns, upper[frieze])
}
/** Two-storey wall with plain sashes at the given places. */
export function lowWall(
  k: Kit,
  { w, base }: Side,
  at: number[],
  o: { from?: number; to?: number; frieze?: Frieze; size?: number; ground?: number[]; ends?: Vec2 } = {}
) {
  const { from = 0, to = w, frieze = 'low', size = 1.22, ground = at, ends = [0, 0] } = o
  const line: Vec2 = [from - 0.14 * ends[0], to + 0.14 * ends[1]]
  wall(k, from, to, base, lowEaves)
  plinth(k, base, line)
  band(k, line, frieze)
  lowWindows(k, ground, at, size, frieze)
  const [deep, top, joggle] = frieze === 'thirkill' ? [1.24, 5.56, 0.3] : [0.9, 5.46, 0.13]
  if (ends[0]) quoin(k, from, from + deep, 'left', 1.06, top, 0, joggle)
  if (ends[1]) quoin(k, to - deep, to, 'right', 1.06, top, 0, joggle)
}
/**
 * Projecting bay with a door in the western courts: joggled quoins up to the
 * band, garlands over the door and wide windows on both floors above it.
 */
export function doorBay(k: Kit, x: number, base: number, ground: number, floor = 0.3, flush = false) {
  const { half, out } = bay
  k.at(x, 0, out, 0, () => {
    const door = { x: 0, floor }
    wall(k, -half, half, base, tallEaves, [doorHole(door)])
    for (const [a, b] of gaps(-half - 0.1, half + 0.1, [{ x: 0, w: 2.5 }])) plinth(k, base, [a, b])
    band(k, [-half - 0.04, half + 0.04], 'tall')
    cornice(k, [-half - 0.06, half + 0.06])
    if (flush) {
      gardenQuoin(k, -half, 1, 0.85)
      gardenQuoin(k, half, -1, 0.85)
    } else {
      quoin(k, -half, 0.85 - half, 'left')
      quoin(k, half - 0.85, half, 'right')
    }
    swagDoor(k, door, ground, flush)
    for (const s of both) slit(k, s * 1.55)
    triple(k, 0, 'first', undefined, { ...upper.tall, flush })
    triple(k, 0, 'second', undefined, { flush })
    // The tiles run down over the bay.
    const w = half + 0.12
    pantiles(
      k,
      [
        [-w, tallEaves - 0.04, 0.17],
        [w, tallEaves - 0.04, 0.17],
        [w, tallEaves + 0.42, -0.8],
        [-w, tallEaves + 0.42, -0.8],
      ],
      tile,
      flush ? 'plain' : 'rolls'
    )
    k.box(0, tallEaves - 0.02, -0.1, 2 * w, 0.07, 0.5, 'stock:#b1b6c0')
  })
}
