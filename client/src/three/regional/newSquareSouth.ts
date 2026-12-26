import type { Feature, Vec2 } from '../../geo'
import { opening, type Point } from '../blocks/botolphMasonry'
import { terrain, type Kit } from '../kit'
import { laneLine, laneWall, square, store } from './earlStreetPlan'
import {
  bars,
  buff,
  chalk,
  chimney,
  flagged,
  front,
  gutter,
  lead,
  plainLight,
  red,
  ridgeTiles,
  slates,
  type House,
  type Look,
} from './earlStreetParts'
import { shrub } from './emmanuelNewCourtGround'
import { streetPlate } from './emmanuelRoadParts'
import { boxDormer, flatArch, houseSash } from './jesusLaneHouses'
import { both, brick, door, downpipe, floor, gable, onFront, wall, wing, type Grade } from './parkerParts'
import { slope } from './wesleyCourt'

// 1 to 4 New Square, about 1825 to 1835, with their gardens and the canted
// corner towards Elm Street. The whole square is listed Grade II.
// https://www.geograph.org.uk/photo/6922982 (3 October 2020, the corner)
// https://www.geograph.org.uk/photo/7826185 (16 July 2023, the three lower houses)
// https://www.geograph.org.uk/photo/7874252 (28 July 2023, from the west)
// https://www.geograph.org.uk/photo/6867599 (14 June 2021, the roofs from Elm Street)
// Ridges, eaves and rear wings follow the 2022 height survey. The openings
// towards the yards and the planting are estimates.
const weathered = 'stock:#b3b4ab',
  voussoirs = 'stock:#a8a99f',
  coping = 'stock:#93958e',
  slate = slates
// Party lines from the east end. The west house ends at a canted corner.
const [first, second, third] = [7.6, 15.3, 23.3],
  z = -square.back,
  back = -5,
  corner: Vec2 = [31.9, z],
  turn: Vec2 = [34.3, -3.3],
  rear = (u: number) => -9.13 + 0.0095 * u

const low: Look = {
  top: 5.95,
  upper: [3.86, 5.52, 0.98],
  lower: [0.78, 2.62, 1.02],
  spring: 2.2,
  half: 0.46,
  step: 0.12,
}
const tall: Look = {
  top: 6.3,
  upper: [4, 5.76, 1.02],
  lower: [0.86, 2.76, 1.06],
  spring: 2.32,
  half: 0.48,
  step: 0.14,
}
const row = (w: number, upper: number[], lower: number[], at: number, tint: string): House => ({
  w,
  wall: weathered,
  arch: voussoirs,
  upper,
  lower,
  doors: [{ at, tint, impost: chalk, ribs: 0 }],
  scraper: false,
})
const houses: [l: number, House][] = [
  [0.05, row(first - 0.05, [2.6, 5.7], [3.7, 6], 1.45, 'enamel:#2f4238')],
  [first, row(second - first, [1.3, 3.9, 6.4], [1.3, 3.9], 6.4, 'enamel:#26282c')],
  [second, row(third - second, [1.35, 4.05, 6.6], [1.35, 6.6], 4.05, 'enamel:#23303f')],
]
const west = row(corner[0] - third, [1.8, 3.9, 6.45], [1.8, 6.45], 3.9, 'enamel:#1d1e20')

/** Low brick garden walls with piers and rails before the three lower houses. */
function gardens(k: Kit, base: number, grade: Grade) {
  const line = -0.13,
    foot = (u: number) => grade(u, -0.3),
    paths = [1.5, first + 6.4, second + 4.05]
  const pier = (u: number, v = line) => {
    const y = foot(u)
    k.box(u, (base + y + 1.08) / 2, v, 0.34, y + 1.08 - base, 0.34, weathered)
    k.box(u, y + 1.11, v, 0.42, 0.08, 0.42, coping)
  }
  const run = (l: number, r: number) => {
    const y = foot((l + r) / 2)
    k.box((l + r) / 2, (base + y + 0.52) / 2, line, r - l, y + 0.52 - base, 0.23, weathered)
    k.box((l + r) / 2, y + 0.545, line, r - l, 0.07, 0.29, coping)
    bars(k, [l + 0.18, line], [r - 0.18, line], y + 0.56, 0.44)
  }
  const ends: Vec2[] = [
    [0.18, first],
    [first, second],
    [second, third],
  ]
  ends.forEach(([l, r], i) => {
    const x = paths[i],
      half = 0.62
    if (x - half - l > 0.7) run(l, x - half)
    if (r - x - half > 0.7) run(x + half, r)
    for (const u of [l, x - half, x + half]) if (u === l || u - l > 0.6) pier(u)
    // Iron gate between two piers, and flags to the door.
    bars(k, [x - half + 0.19, line], [x + half - 0.19, line], foot(x) + 0.05, 0.95)
    floor(k, [x - 0.5, x + 0.5, z, 0], foot(x) + 0.025, 'pavement:#b3ab9b')
  })
  pier(third)
  // Party walls across the gardens.
  for (const u of [0.18, first, second]) {
    const y = foot(u)
    k.box(u, (base + y + 0.6) / 2, z / 2, 0.23, y + 0.6 - base, -z, weathered)
    k.box(u, y + 0.63, z / 2, 0.29, 0.07, -z, coping)
  }
}

/** High brick wall of the gardens along Elm Street. The place of its door is an estimate. */
function wallAlongLane(k: Kit) {
  const [a, b] = laneLine(),
    { high, deep } = laneWall,
    n = 4
  const at = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  terrain(k, () => {
    for (let i = 0; i < n; i++)
      wall(k, at(i / n), at((i + 1) / n), (w) => {
        k.box(0, high / 2 - 0.1, 0, w, high + 0.2, deep, weathered)
        k.box(0, high + 0.04, 0, w, 0.08, deep + 0.07, coping)
        if (i !== 1) return
        k.box(0, 1.04, 0, 1.16, 2.08, deep + 0.05, chalk)
        k.box(0, 1, 0, 0.96, 2, deep + 0.1, 'enamel:#4b6a5c')
        for (let j = -2; j <= 2; j++) k.box(j * 0.19, 1, 0, 0.012, 1.98, deep + 0.11, 'enamel:#2d4238')
      })
  })
}

/** Black railings round the corner garden, on a low kerb. */
function cornerGarden(k: Kit, base: number, grade: Grade) {
  const gate = third + 3.9,
    line: Vec2[] = [
      [third + 0.2, -0.12],
      [gate - 0.55, -0.12],
      [gate + 0.55, -0.12],
      [33.42, -0.12],
      [34.44, -3.06],
    ]
  line.slice(1).forEach((b, i) => {
    const a = line[i],
      y = grade((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
    bars(k, a, b, y + 0.04, i === 1 ? 0.98 : 1.02)
    if (i !== 1)
      k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () =>
        k.box(
          0,
          (base + y + 0.08) / 2,
          0,
          Math.hypot(b[0] - a[0], b[1] - a[1]),
          y + 0.08 - base,
          0.14,
          'stone:#a49d8f'
        )
      )
  })
  for (const [u, v] of line) k.box(u, grade(u, v) + 0.58, v, 0.075, 1.16, 0.075, '#23231f')
  floor(k, [gate - 0.5, gate + 0.5, z, 0], grade(gate, -0.5) + 0.03, 'pavement:#b3ab9b')
  // Earth and leaves between the rails and the wall.
  const y = grade(30, -0.6) + 0.02,
    soil = 'grass:#85835a'
  for (const [l, r] of [
    [third + 0.2, gate - 0.5],
    [gate + 0.5, corner[0]],
  ])
    floor(k, [l, r, z, -0.12], y, soil)
  k.tri([corner[0], y, z], [corner[0], y, -0.12], [33.42, y, -0.12], soil)
  k.tri([corner[0], y, z], [33.42, y, -0.12], [34.44, y, -3.06], soil)
  k.tri([corner[0], y, z], [34.44, y, -3.06], [turn[0], y, turn[1]], soil)
  const plants: [number, number, number, number][] = [
    [24.2, -0.7, 1.75, 0.55],
    [25.3, -0.62, 0.75, 0.46],
    [28.5, -0.7, 0.7, 0.42],
    [29.5, -0.64, 1.95, 0.6],
    [30.4, -0.66, 1.4, 0.56],
    [31.7, -0.66, 2.1, 0.62],
    [32.9, -1.25, 1.55, 0.62],
    [33.7, -2.4, 0.85, 0.4],
  ]
  plants.forEach(([u, v, h, r], i) => shrub(k, u, v, h, r, i * 13))
}

/** Slates of the corner house: hipped to the street, a leaded mansard to the lane. */
function cornerRoof(k: Kit, base: number, lane: Vec2) {
  const eaves = 6.3,
    ridge = 8.35,
    knee = 7.55,
    behind = 5.9,
    o = 0.17
  const r0: Point = [third, ridge, back],
    r1: Point = [30.6, ridge, -4.75]
  const a: Point = [third, eaves - 0.09, z + o],
    b: Point = [corner[0] + 0.07, eaves - 0.09, z + o],
    c: Point = [turn[0] + o, eaves - 0.09, turn[1] + 0.05]
  slope(k, slate, a, b, r1, r0)
  slope(k, slate, b, c, r1)
  const foot: Point[] = [
    [turn[0] + 0.03, behind, turn[1] - 0.03],
    [lane[0], behind, lane[1]],
    [third, behind, rear(third)],
  ]
  const break_: Point[] = [
    [33.1, knee, -3.85],
    [28.35, knee, -8.2],
    [third, knee, -8.3],
  ]
  slope(k, lead, foot[0], foot[1], break_[1], break_[0])
  slope(k, slate, foot[1], foot[2], break_[2], break_[1])
  slope(k, lead, break_[0], break_[1], r1)
  slope(k, slate, break_[1], break_[2], r0, r1)
  // Cheek between the hip and the mansard, over the corner.
  k.tri(c, foot[0], break_[0], lead)
  k.tri(c, break_[0], r1, lead)
  k.rod(...b, ...r1, 0.07, lead, 6)
  k.rod(...c, ...r1, 0.06, lead, 6)
  k.rod(...break_[0], ...break_[1], 0.05, lead, 6)
  k.rod(...break_[1], ...break_[2], 0.05, lead, 6)
  ridgeTiles(k, third, r1[0], -back, ridge)
  // The party wall rises above the lower houses with a coping of brick.
  gable(
    k,
    [third, rear(third)],
    [third, z],
    4.2,
    [
      [0, behind + 0.12],
      [-8.3 - rear(third), knee + 0.12],
      [back - rear(third), ridge + 0.1],
      [z - rear(third), eaves - 0.02],
    ],
    weathered,
    coping
  )
  // Rear dormer, facing the yard.
  k.at(26.2, 0, -8.62, Math.PI, () => boxDormer(k, 0, 0, 0.95, 6.35, 7.45, 1.1, 1))
}

export function newSquareSouth(k: Kit, site: Feature) {
  const p = site.points,
    n = p.length
  flagged(k, p[square.edge], p[(square.edge + 1) % n], ['w147495423'])
  flagged(k, p[9], p[10], ['w147495423', 'w147495415'], [1.8, 1.2], 16)
  flagged(k, p[10], p[0], ['w147495415'])
  wallAlongLane(k)
  onFront(k, site, square.edge, (_, base, grade) => {
    const lane: Vec2 = [28.65, -8.86]
    // Street fronts of the three lower houses under one hipped roof.
    for (const [l, house] of houses) front(k, l, z, house, low, base, (x) => grade(x, z + 0.3) + low.step)
    front(k, third, z, west, tall, base, (x) => grade(x, z + 0.3) + tall.step)
    // Canted corner with one broad sash on each floor.
    const face = Math.hypot(turn[0] - corner[0], turn[1] - corner[1]),
      broad = [
        opening(face / 2 + 0.05, 1.62, 3.92, 5.82, 0.12),
        opening(face / 2 + 0.05, 1.62, 0.84, 2.8, 0.12),
      ]
    brick(k, corner, turn, base, tall.top, weathered, broad, (o) => {
      houseSash(k, o, { columns: 4, rows: 2, sill: chalk, glass: 'glass:#354153' })
      flatArch(k, o, 0.27, 0.13, voussoirs, 0.008)
    })
    // Wall along Elm Street, blank in the photographs apart from two small windows.
    const lengthLane = Math.hypot(lane[0] - turn[0], lane[1] - turn[1])
    brick(
      k,
      turn,
      lane,
      base,
      5.9,
      weathered,
      [opening(5.7, 0.8, 3.5, 4.8, 0.1), opening(5.7, 0.8, 1.1, 2.4, 0.1)],
      (o) => plainLight(k, o)
    )
    k.tri(
      [turn[0], 5.9, turn[1]],
      [turn[0] - 0.4, 5.9, turn[1] - 0.394],
      [turn[0], tall.top, turn[1]],
      weathered
    )
    const yard = (u: number) => grade(u, rear(u) - 0.5) + 0.05
    const behind = (r: number, l: number, holes: [at: number, floor: 'up' | 'low' | 'door'][]) =>
      brick(
        k,
        [r, rear(r)],
        [l, rear(l)],
        base,
        5.9,
        weathered,
        holes.map(([u, of]) =>
          of === 'up'
            ? opening(r - u, 0.98, 3.75, 5.3, 0.1)
            : of === 'low'
              ? opening(r - u, 1.05, 0.95, 2.5, 0.1)
              : opening(r - u, 0.9, yard(u), yard(u) + 2.05, 0.12)
        ),
        (o) => (o.sill < 0.5 ? door(k, o, 'enamel:#4d5b52', { light: 0.02, bars: 1 }) : plainLight(k, o))
      )
    behind(lane[0], third, [
      [26.2, 'up'],
      [27.3, 'low'],
      [24.4, 'door'],
    ])
    behind(third, second, [
      [21.6, 'up'],
      [18, 'up'],
      [21.6, 'low'],
      [17.6, 'door'],
    ])
    behind(second, first, [
      [14, 'up'],
      [14.2, 'low'],
      [12.9, 'door'],
    ])
    behind(first, 0.42, [
      [6, 'up'],
      [6.3, 'low'],
      [5.2, 'door'],
    ])
    brick(k, [0.42, rear(0.42)], [0.05, z], base, low.top, weathered, [opening(2.4, 0.9, 3.8, 5.3, 0.1)], (o) =>
      plainLight(k, o)
    )
    // One roof over three houses, hipped at the east end.
    const ridge = 7.75,
      apex: Point = [4.2, ridge, back],
      end: Point = [third, ridge, back],
      over = 0.24
    const near = low.top + 0.02,
      far = low.top - 0.02
    slope(k, slate, [-0.16, near, z + over], [third, near, z + over], end, apex)
    slope(k, slate, [0.26, far, rear(0) - 0.14], [-0.16, near, z + over], apex)
    slope(k, slate, [third, far, rear(third) - 0.14], [0.26, far, rear(0) - 0.14], apex, end)
    k.rod(-0.16, near, z + over, ...apex, 0.06, lead, 6)
    k.rod(0.26, far, rear(0) - 0.14, ...apex, 0.06, lead, 6)
    ridgeTiles(k, apex[0], third, -back, ridge)
    // White boarded soffit on small brackets, below a black gutter.
    k.box(third / 2, near - 0.05, z + 0.12, third + 0.1, 0.05, 0.26, chalk)
    k.box(third / 2, near + 0.01, z + 0.27, third + 0.16, 0.11, 0.11, '#2c2b29')
    k.box(third / 2, near - 0.16, z + 0.02, third, 0.17, 0.04, chalk)
    for (let i = 0; i < 29; i++) k.box(0.4 + i * 0.8, near - 0.14, z + 0.11, 0.06, 0.13, 0.18, chalk)
    k.box(third / 2, 5.84, rear(12) - 0.14, third - 0.3, 0.1, 0.1, '#2c2b29')
    gutter(k, third, corner[0], z, tall.top)
    k.at(
      (corner[0] + turn[0]) / 2,
      0,
      (corner[1] + turn[1]) / 2,
      Math.atan2(corner[1] - turn[1], turn[0] - corner[0]),
      () => gutter(k, -face / 2, face / 2, 0, tall.top)
    )
    k.at(
      (lane[0] + turn[0]) / 2,
      0,
      (lane[1] + turn[1]) / 2,
      Math.atan2(turn[1] - lane[1], lane[0] - turn[0]),
      () => {
        gutter(k, -lengthLane / 2, lengthLane / 2, 0, 5.9)
        downpipe(k, -lengthLane / 2 + 0.5, 0, 0.1, 5.85, '#dcd9d0')
        // White box of rainwater goods at the head of the corner pipe.
        k.box(-lengthLane / 2 + 0.5, 5.5, 0.1, 0.24, 0.26, 0.2, '#dcd9d0')
      }
    )
    cornerRoof(k, base, lane)
    for (const u of [first, corner[0] - 0.1]) downpipe(k, u, z, 0.1, u > 20 ? 6.2 : 5.85)
    downpipe(k, third - 0.08, z, 0.1, 5.85, '#2c2b29', true)
    streetPlate(k, 31, 4.62, 0.92, 'New Square', z + 0.02)
    // Small white dormers in the rear slope.
    for (const u of [22, 19.3, 16.6, 13.2, 10.4])
      k.at(u, 0, -7.2, Math.PI, () => boxDormer(k, 0, 0, 0.92, 6.72, 7.42, 1.3, 2))
    // Rear wings.
    wing(
      k,
      [8.5, 12.38, rear(10) + 0.1, -11.9],
      base,
      [4.8, 5.6, 4.8],
      weathered,
      {
        rear: [opening(1.95, 0.95, 3, 4.3, 0.1), opening(1.95, 1, 0.95, 2.3, 0.1)],
      },
      slate
    )
    wing(
      k,
      [0.55, 4.4, rear(2) + 0.1, -11.6],
      base,
      [4.8, 5.6, 4.8],
      weathered,
      {
        rear: [opening(1.9, 0.95, 3, 4.3, 0.1), opening(1.9, 1, 0.95, 2.3, 0.1)],
      },
      slate
    )
    // Stacks: the broad one stands over the corner house, a pair on its party wall.
    k.at(28.1, 0, -4.7, Math.PI / 2, () =>
      chimney(k, 0, 0, [0.7, 2.1], 7.4, 9.35, [red, red, buff, '#7c4a3a', red], weathered, 0.7)
    )
    chimney(k, third, 3.9, [0.72, 1.1], 6.8, 9.1, [red, red, red], weathered, 0.7)
    chimney(k, third, 6.3, [0.72, 1.1], 6.8, 9, [red, red], weathered, 0.7)
    chimney(k, second, 5.5, [0.72, 0.95], 6.6, 10.2, [red, red, red], weathered, 0.6)
    chimney(k, first, 5.1, [0.72, 1.25], 6.6, 9.3, [red, red, buff], weathered, 0.6)
    chimney(k, 2.4, 11.4, [0.8, 0.5], 4.6, 6.7, [red], weathered, 0.5)
    gardens(k, base, grade)
    cornerGarden(k, base, grade)
    const y = (l: number, r: number) => grade((l + r) / 2, -0.6) + 0.018
    for (const [l, r, tint] of [
      [0.2, first, 'grass:#8a8a63'],
      [first, second, 'pavement:#a9a190'],
      [second, third, 'grass:#8a8a63'],
    ] as [number, number, string][])
      floor(k, [l, r, z, -0.1], y(l, r), tint)
    const beds: [number, number, number][] = [
      [22.4, 2.3, 0.56],
      [21.2, 0.8, 0.4],
      [16.4, 0.7, 0.4],
      [9.2, 0.55, 0.36],
      [6.2, 1.15, 0.5],
      [5.1, 1.1, 0.5],
      [3.9, 0.9, 0.45],
    ]
    beds.forEach(([u, h, r], i) => shrub(k, u, -0.68, h, r, i * 11 + 3))
  })
  return true
}

/** Small brick store with a flat roof at the west end of the lock-ups. */
function brickStore(k: Kit, base: number) {
  const { l, r, front, back, high } = store,
    speckled = 'stock:#c6bba2'
  brick(k, [l, front], [r, front], base, high, speckled)
  // The side of the lock-ups closes the store to the east.
  brick(k, [r, front], [r, 0], base, high, speckled)
  brick(k, [r, back], [l, back], base, high, speckled)
  brick(k, [l, back], [l, front], base, high, speckled)
  k.box((l + r) / 2, high + 0.03, (front + back) / 2, r - l + 0.12, 0.09, front - back + 0.12, '#6d6c69')
}

/** Three lock-ups under one flat roof behind the yards. */
export function elmStreetGarage(k: Kit, site: Feature) {
  onFront(k, site, 3, (w, base, grade) => {
    const deep = 3.53,
      top = 2.32,
      concrete = 'matte:#9b9588',
      foot = Math.max(grade(1, 0.4), grade(w - 1, 0.4)) + 0.03
    // Three white doors, the narrow one plain: https://www.geograph.org.uk/photo/6867599
    const doors = [opening(0.78, 1.16, foot, 2.02, 0.12)].concat(
      [2.33, 4.05].map((x) => opening(x, 1.56, foot, 2.02, 0.12))
    )
    brick(k, [0, 0], [w, 0], base, top, concrete, doors, (o) => {
      const h = o.head - o.sill
      k.box(o.x, (o.sill + o.head) / 2, -0.11, o.w, h, 0.05, 'enamel:#dfe1de')
      if (o === doors[0]) return
      for (let i = 1; i < 14; i++)
        k.box(o.x, o.sill + (i * h) / 14, -0.082, o.w, 0.016, 0.014, 'enamel:#b9bdbb')
      k.box(o.x, o.sill + 0.5, -0.07, 0.14, 0.04, 0.03, '#6d7274')
    })
    brickStore(k, base)
    brick(k, [w, 0], [w, -deep], base, top, 'stock:#b9c0ba')
    brick(k, [w, -deep], [0, -deep], base, top, 'stock:#b9c0ba')
    brick(k, [0, -deep], [0, 0], base, top, 'stock:#b9c0ba')
    k.box(w / 2, top + 0.02, 0.02, w + 0.1, 0.26, 0.16, concrete)
    slope(
      k,
      'matte:#75777a',
      [-0.06, top + 0.17, 0.1],
      [w + 0.06, top + 0.17, 0.1],
      [w + 0.06, top + 0.07, -deep - 0.08],
      [-0.06, top + 0.07, -deep - 0.08]
    )
    for (const s of both)
      k.box(w / 2 + (s * (w + 0.06)) / 2, top + 0.05, -deep / 2, 0.06, 0.14, deep + 0.1, '#6d6c69')
    k.box(w / 2, top + 0.03, -deep - 0.08, w + 0.12, 0.1, 0.08, '#4a4a48')
  })
  return true
}
