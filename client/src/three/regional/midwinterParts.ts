import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { block, coat, dim, flat, on, panel, roof, sheet, slope, type Look, type Point } from './defrevilleParts'
import { beam, boxed, lining, rafterEnds, slab } from './kimberleyCornerParts'
import { endLane, endPier, gapLane, midwinterAnnexe } from './kimberleyCorners'
import { metalWall, type Pane } from './modernParts'
import { downpipe } from './tenisonMasonry'

// Repeated parts of Midwinter Place, blocks/w885686566.ts: a block of flats with its
// blue corner windows and hipped roof, and the open stairs between the blocks and at
// both ends of the row. Heights are read against the brick courses of the photographs
// named there and against the height survey of 2019.

export const brick = coat('gault:#a9926a'),
  slates = coat('slate:#6f7073'),
  blue = '#293a69',
  concrete = '#b3aa98',
  maroon = '#7d2c2b',
  soffit = '#57463c',
  gutter = '#33383a'
export const look: Look = { brick, red: brick, stone: concrete, frame: blue }
export const eaves = 7.87,
  ridge = 10
/** Floor levels of the first and second storeys and of the half landing between them. */
const first = 2.8,
  second = 5.5,
  half = 4.05

const light = (x: number, w: number, low: number, top: number, lights = 1, transom = 0): Pane => ({
  x,
  w,
  low,
  top,
  lights,
  transom,
})
const about = { frame: blue, head: false }

export type Flats = {
  /** West corner of the front, and the back. */
  u: number
  v: number
  back: number
  long: number
  /** Width of the roof from the west wall, before its eaves. It runs on over the stair beside the block. */
  span: number
  /** The first block has a living room in front of its ground floor. */
  annexe?: boolean
}
/** Pale blind or net curtain behind some of the windows, as in the photographs. */
function blind(k: Kit, { x, w, low, top }: Pane, i: number) {
  const drop = [1, 0, 0.55, 0.96, 0.45, 0, 0.7][(i * 3) % 7]
  if (drop)
    sheet(k, x - w / 2 + 0.06, x + w / 2 - 0.06, top - (top - low) * drop, top - 0.05, -0.114, '#b9b9b2')
}
/** Pane across a corner at the west end of a front, with a broad blue post on the corner. */
function cornerPane(k: Kit, { u, v }: Flats, low: number, top: number) {
  k.box(u + 0.13, (low + top) / 2, -v - 0.13, 0.32, top - low, 0.32, blue)
  // Concrete sill round both sides.
  k.box(u + 0.87, low - 0.07, -v + 0.03, 1.94, 0.11, 0.18, concrete)
  k.box(u - 0.03, low - 0.07, -v - 0.62, 0.18, 0.11, 1.42, concrete)
}
export function flats(k: Kit, b: Flats) {
  const { u, v, back, long, span, annexe } = b
  const deep = back - v
  const right = long - 1.9,
    small = long * 0.495
  const levels: Vec2[] = [
    [0.55, 2.4],
    [annexe ? 3.72 : 3.27, 5.13],
  ]
  const front: Pane[] = levels.flatMap(([low, top], i) => {
    const bar = i && annexe ? 0.3 : 0.5
    const corner = [light(0.95, 1.7, low, top, 2, bar), light(small, 0.72, i ? 4.22 : 1.55, top)]
    return [...(annexe && !i ? [] : corner), light(right, 1.45, i ? 3.27 : 0.55, top, 2, 0.5)]
  })
  metalWall(k, [u, v], [u + long, v], eaves - 0.02, look, [...front, light(small, 0.72, 6.82, 7.58)], {
    ...about,
    more: () => {
      front.forEach((p, i) => blind(k, p, Math.round(u) + i))
      for (const p of front.slice(annexe ? 0 : 1))
        k.box(p.x, p.low - 0.07, 0.03, p.w + 0.22, 0.11, 0.2, concrete)
      k.box(small, 6.75, 0.03, 0.9, 0.09, 0.2, concrete)
    },
  })
  const side = levels.filter((_, i) => i || !annexe)
  metalWall(
    k,
    [u, back],
    [u, v],
    eaves - 0.02,
    look,
    side.map(([low, top], i) => light(deep - 0.65, 1.1, low, top, 1, annexe && !i ? 0.3 : 0.5)),
    {
      ...about,
      more: (w) => {
        // Pale pipe down to the first floor and a dark one below it.
        downpipe(k, w - 2.05, eaves - 0.2, 2.5, '#cdbf9f')
        downpipe(k, w - 2.05, 2.5, annexe ? 2.4 : 0, '#3b332c')
      },
    }
  )
  for (const [low, top] of side) cornerPane(k, b, low, top)
  // East and back walls. Their windows are estimates.
  const middle = span / 2,
    high = ridge - ((ridge - eaves) / middle) * (long - middle) - 0.03,
    // Distance from the ends at which the hips have climbed to that height.
    run = ((high - eaves) * (middle + 0.54)) / 2.38 + 0.05
  metalWall(
    k,
    [u + long, v],
    [u + long, back],
    [
      [0, eaves - 0.02],
      [run, high],
      [deep - run, high],
      [deep, eaves - 0.02],
    ],
    look,
    [],
    about
  )
  const rows = [0, 2.72, 5.35].flatMap((y) => [
    light(1.5, 1.45, 0.85 + y, 2.35 + y, 2, 0.5),
    light(long / 2, 0.72, 1.4 + y, 2.35 + y),
    light(long - 1.7, 1.45, 0.85 + y, 2.35 + y, 2, 0.5),
  ])
  metalWall(k, [u + long, back], [u, back], eaves - 0.02, look, rows, {
    ...about,
    more: () => {
      for (const p of rows) k.box(p.x, p.low - 0.07, 0.03, p.w + 0.22, 0.11, 0.2, concrete)
    },
  })
  // Boxed windows on the top floor: one round the corner and one near the other end.
  const out = 0.45,
    low = 5.86,
    top = 7.6
  boxed(k, {
    line: [
      [u, v + 1.05],
      [u - out, v + 1.05],
      [u - out, v - out],
      [u + 1.95, v - out],
      [u + 1.95, v],
    ],
    low,
    top,
    lights: [0, 2, 3, 0],
    frame: blue,
    brackets: out,
  })
  boxed(k, {
    line: [
      [u + right - 0.78, v],
      [u + right - 0.78, v - out],
      [u + right + 0.78, v - out],
      [u + right + 0.78, v],
    ],
    low,
    top,
    lights: [1, 2, 1],
    frame: blue,
    brackets: out,
  })
  hip(k, b)
}
/** Low hipped roof on wide eaves with the ends of its rafters painted dark red. */
function hip(k: Kit, { u, v, back, span }: Flats) {
  const over = 0.6
  roof(k, {
    u: [u, u + span],
    v: [v - 0.36, back + 0.36],
    along: 'v',
    eaves,
    ridge,
    ends: ['hip', 'hip'],
    hip: span / 2 + 0.3,
    over,
    cover: slates,
    board: soffit,
    gutter,
  })
  const y = eaves - over * ((ridge - eaves) / (span / 2)) - 0.09
  rafterEnds(k, [u - over, v - over], [u + span + over, v - over], y, maroon)
  rafterEnds(k, [u - over, back + over], [u - over, v - over], y, maroon)
  rafterEnds(k, [u + span + over, back + over], [u - over, back + over], y, maroon)
}

/** Blue balustrade of level boards between two places in plan, over a landing. It faces the right of the line. */
function rail(k: Kit, a: Vec2, b: Vec2, floor: number, infill = blue) {
  on(k, a, b, (l) => {
    const [low, top] = [floor + 0.08, floor + 1.08]
    for (const z of [0.02, -0.02])
      k.at(0, 0, z, z > 0 ? 0 : Math.PI, () => {
        const [x0, x1] = z > 0 ? [0, l] : [-l, 0]
        sheet(k, x0, x1, low, top, 0, infill)
        for (let y = low + 0.12; y < top - 0.05; y += 0.12)
          sheet(k, x0, x1, y, y + 0.02, 0.004, dim(infill, 0.62))
      })
    for (const x of [0.04, l - 0.04]) k.box(x, (low + top) / 2, 0, 0.09, 1.04, 0.1, blue)
    for (const y of [low, top]) k.box(l / 2, y, 0, l, 0.08, 0.1, blue)
    if (infill !== blue) k.box(l / 2, (low + top) / 2, 0.015, 0.07, 1, 0.06, dim(infill, 1.12))
  })
}
/** Flight of steps in a lane from u0 to u1. It climbs from v0 to v1. */
function flight(k: Kit, [u0, u1]: Vec2, [v0, v1]: Vec2, [low, top]: Vec2, steps = false) {
  const u = (u0 + u1) / 2,
    w = u1 - u0
  const drop = steps ? 0.3 : 0.16
  beam(k, [u, low - drop, -v0], [u, top - drop, -v1], 0.2, w, concrete)
  if (!steps) return
  const n = Math.round((top - low) / 0.19)
  for (let i = 0; i < n; i++) {
    const v = v0 + ((v1 - v0) * (i + 0.5)) / n
    k.box(
      u,
      low + ((top - low) * (i + 0.62)) / n,
      -v,
      w,
      0.15,
      Math.abs(v1 - v0) / n + 0.03,
      i % 2 ? '#bdb5a4' : '#b1a897'
    )
  }
}
/** Sloping balustrade beside a flight. */
const slopeRail = (k: Kit, u: number, [v0, v1]: Vec2, [low, top]: Vec2) => {
  beam(k, [u, low + 0.62, -v0], [u, top + 0.62, -v1], 0.72, 0.05, blue)
  beam(k, [u, low + 1.02, -v0], [u, top + 1.02, -v1], 0.07, 0.09, dim(blue, 0.8))
}

/** Stair in the gap between two blocks. It starts at `front` and is open to both sides. */
export function gapStair(k: Kit, [u0, u1]: Vec2, front: number, back: number) {
  const lane = gapLane([u0, u1])
  const top = front + 3.4
  flight(k, lane, [front, top], [0.05, first], true)
  slopeRail(k, lane[0] - 0.02, [front - 0.1, top], [0.05, first])
  const [a, b] = [front + 1.15, top - 0.1]
  slab(k, [u0, u1], [front + 0.2, a], [half - 0.22, half], concrete)
  // The edge of the half landing shows as a pale beam from wall to wall.
  k.box((u0 + u1) / 2, half - 0.08, -front - 0.18, u1 - u0, 0.3, 0.22, concrete)
  flight(k, lane, [b, a], [first, half])
  flight(k, [u0 + 0.03, Math.max(u0 + 1, u1 - 1.8)], [a, b], [half, second])
  for (const floor of [first, second]) {
    slab(k, [u0, u1], [b, back - 0.5], [floor - 0.24, floor], concrete)
    rail(k, [u1, back - 0.52], [u0, back - 0.52], floor)
  }
  // Blue pipe from the eaves beside the first step.
  k.cyl(lane[0] - 0.12, 3.8, -front + 0.18, 0.055, 0.055, 7.7, blue, 10)
  // Dark doors to the flats at the back of the landings.
  for (const y of [0.05, first, second])
    on(k, [u0, back - 2.6], [u0, back - 1.65], (l) => {
      k.box(l / 2, y + 1.05, 0.02, l, 2.1, 0.06, '#e2dccd')
      k.box(l / 2, y + 1.02, 0.04, l - 0.14, 2, 0.05, '#28324f')
    })
}

type EndStair = {
  /** Wall of the block, and the outer side of the two brick piers. */
  wall: number
  pier: number
  v: Vec2
  /** Colour of the screen in front of the half landing. */
  screen?: string
  /** Where the eaves of the block stop and their height. The roof falls on from there. */
  eave: Vec2
}
/** Stair at an end of the row, between the last block and two brick piers under a lower roof. */
export function endStair(k: Kit, { wall, pier, v: [v0, v1], eave, screen = blue }: EndStair) {
  const out = Math.sign(pier - wall),
    wide = endPier,
    low = 6.9
  const inner = pier - out * wide
  const span = (a: number, b: number): Vec2 => (a < b ? [a, b] : [b, a])
  // The piers with their concrete bands.
  for (const [v, levels] of [
    [v0, [half, 1.12]],
    [v1 - wide, [second, first]],
  ] as [number, number[]][]) {
    block(k, span(pier, inner), [v, v + wide], [-0.16, low + 0.12], brick)
    for (const y of levels)
      k.box((pier + inner) / 2, y - 0.1, -v - wide / 2, wide + 0.02, 0.2, wide + 0.02, concrete)
  }
  // Half landing at the front, with a screen in a blue frame.
  slab(k, span(wall, pier - out * 0.02), [v0 + 0.03, v0 + 1.2], [half - 0.22, half], concrete)
  const face = span(wall, inner)
  rail(k, [face[0] + 0.02, v0 + 0.02], [face[1] - 0.02, v0 + 0.02], half, screen)
  // Two landings at the back, with blue boards at the outer side.
  for (const floor of [first, second]) {
    slab(k, span(wall, pier - out * 0.02), [v1 - 1.75, v1 - 0.03], [floor - 0.24, floor], concrete)
    const edge: [Vec2, Vec2] = [
      [pier - out * 0.12, v1 - 1.8],
      [pier - out * 0.12, v1 - wide],
    ]
    if (out > 0) rail(k, edge[0], edge[1], floor)
    else rail(k, edge[1], edge[0], floor)
    const rear = span(wall, inner)
    rail(k, [rear[1], v1 - 0.06], [rear[0], v1 - 0.06], floor)
  }
  const lane = endLane({ wall, pier }),
    other = span(wall + out * 0.05, wall + out * 1.15)
  const [a, b] = [v0 + 1.2, v1 - 1.75]
  flight(k, lane, [v0 + 0.75, b], [0.05, first], true)
  flight(k, lane, [b, a], [first, half])
  flight(k, other, [a, b], [half, second])
  const rail0 = pier - out * 0.1
  slopeRail(k, rail0, [v0 + 0.7, b], [0.05, first])
  slopeRail(k, rail0, [b, a], [first, half])
  slopeRail(k, other[out > 0 ? 1 : 0], [a, b], [half, second])
  k.cyl(pier - out * 0.2, low / 2, -v0 - wide - 0.1, 0.06, 0.06, low, blue, 10)
  // Doors to the flats.
  for (const y of [first, second]) {
    const [m, n] = [v1 - 1.5, v1 - 0.55]
    on(k, out > 0 ? [wall, m] : [wall, n], out > 0 ? [wall, n] : [wall, m], (l) => {
      k.box(l / 2, y + 1.08, 0.02, l + 0.1, 2.16, 0.06, '#d9d2c2')
      k.box(l / 2, y + 1.02, 0.04, l - 0.06, 2.04, 0.05, '#23272f')
      k.box(l / 2 + 0.2, y + 1.3, 0.07, 0.18, 1.2, 0.02, 'glass:#5b6a72')
    })
  }
  // Roof falling from the eaves of the block to the piers.
  const [start, y] = eave,
    end = pier + out * 0.55
  const [n0, n1] = [v0 - 0.6, v1 + 0.6]
  const corners: Point[] = [
    [start, y + 0.1, -n0],
    [end, low, -n0],
    [end, low, -n1],
    [start, y + 0.1, -n1],
  ]
  slope(k, corners, slates)
  lining(
    k,
    corners.map(([p, q, r]): Point => [p, q - 0.14, r]),
    soffit
  )
  for (const v of [n0, n1]) beam(k, [start, y + 0.02, -v], [end, low - 0.08, -v], 0.2, 0.06, gutter)
  k.box(end + out * 0.03, low - 0.05, -(n0 + n1) / 2, 0.12, 0.13, n1 - n0, gutter)
  const tips: [Vec2, Vec2] = [
    [end, n1],
    [end, n0],
  ]
  if (out > 0) rafterEnds(k, tips[1], tips[0], low - 0.16, maroon)
  else rafterEnds(k, tips[0], tips[1], low - 0.16, maroon)
  // Purlins under the front edge.
  for (const u of [start + out * 0.5, end - out * 0.35])
    k.box(
      u,
      y - Math.abs(u - start) * ((y - low) / Math.abs(end - start)) - 0.1,
      -n0 - 0.12,
      0.13,
      0.2,
      0.3,
      maroon
    )
}

/** Living room of the first flat, in front of the brick block above it. */
export function annexe(k: Kit, { u, v }: Flats) {
  const { end, depth, window } = midwinterAnnexe,
    low = 2.5,
    over = 0.6
  const rise = 0.42,
    at = (d: number) => low + (d + over) * rise
  const top = at(v)
  metalWall(k, [0, depth], [0, 0], at(0), look, [], about)
  metalWall(k, [0, 0], [end, 0], at(0), look, [], about)
  metalWall(
    k,
    [end, 0],
    [end, v],
    [
      [0, at(0)],
      [v, top],
    ],
    look,
    [],
    about
  )
  on(k, [u, depth], [0, depth], (l) => panel(k, 0, l, -0.16, top, 0, brick))
  boxed(k, {
    line: [
      [0, window.v],
      [-window.out, window.v],
      [-window.out, -window.out],
      [window.u, -window.out],
      [window.u, 0],
    ],
    low: 0.78,
    top: 2.42,
    lights: [0, 2, 3, 0],
    transom: 0.66,
    frame: blue,
    brackets: window.out,
  })
  // Slates on both sides of a hip, with a strip of lead half way up.
  const [a, b, back] = [-over, end + 0.35, depth + 0.35]
  const P = (p: number, q: number, y: number): Point => [p, y, -q]
  const faces: Point[][] = [
    [P(a, a, low), P(b, a, low), P(b, v, top), P(u, v, top)],
    [P(a, back, low), P(a, a, low), P(u, v, top), P(u, back, top)],
  ]
  for (const f of faces) {
    slope(k, f, coat('slate:#77736c'))
    lining(
      k,
      f.map(([p, y, q]): Point => [p, y - 0.1, q]),
      soffit
    )
  }
  const m = (a + v) / 2,
    middle = (low + top) / 2 + 0.03
  beam(k, P(m, m, middle), P(b, m, middle), 0.05, 0.11, '#4e545b')
  beam(k, P(m, back, middle), P(m, m, middle), 0.05, 0.11, '#4e545b')
  beam(k, P(a, a, low + 0.02), P(u, v, top + 0.02), 0.05, 0.12, '#5d6064')
  k.box((u + b) / 2, top + 0.03, -v + 0.05, b - u, 0.1, 0.12, '#5d6064')
  for (const q of [b, back]) {
    if (q === b) beam(k, P(b, a, low - 0.05), P(b, v, top - 0.05), 0.12, 0.05, gutter)
    else beam(k, P(a, back, low - 0.05), P(u, back, top - 0.05), 0.12, 0.05, gutter)
  }
  k.box((a + b) / 2, low - 0.03, -a + 0.03, b - a, 0.1, 0.1, gutter)
  k.box(a - 0.03, low - 0.03, -(a + back) / 2, 0.1, 0.1, back - a, gutter)
  rafterEnds(k, [a, a], [b, a], low - 0.12, maroon, 0.55)
  rafterEnds(k, [a, back], [a, a], low - 0.12, maroon, 0.55)
}
export { flat }
