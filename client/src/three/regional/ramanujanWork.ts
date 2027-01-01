import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  brick,
  coping,
  crest,
  dark,
  diamond,
  eaves,
  face,
  flat,
  frame,
  glass,
  half,
  light,
  louvre,
  metal,
  metalStorey,
  openBrick,
  oriel,
  quad,
  rect,
  rooflight,
  sides,
  slotHole,
  slotPair,
  soldiers,
  stack,
  steel,
  stone,
  tiles,
  type Bay,
} from './ramanujanParts'
import { at, bayAt, cut, long, north, pier, piers, porches, south, stair, wide } from './ramanujanPlan'
import { commercialUnit, glazedStair } from './ramanujanRooms'
import { on } from './unionWork'

// Walls and roofs of Ramanujan House. The front is painted in one space: X runs from the yard to
// Round Church Street and -Z into the building, which also serves the roofs.
type Foot = (a: Vec2, b: Vec2) => number
const seams = 'matte:#5c6264'
/** Middles of the seven pairs of windows to the yard, and of the nine to Round Church Street. */
const yardPairs = Array.from({ length: 7 }, (_, i) => 2.43 + 3.54 * i),
  streetPairs = Array.from({ length: 9 }, (_, i) => 2.07 + 3.57 * i)
const alternate = (x: number, i: number): Bay => ({ x, kind: i % 2 ? 'dormer' : 'windows' })
const yardBays = yardPairs.map((s, i) => alternate(long - s, i)).reverse(),
  streetBays = streetPairs.map(alternate)
const storeys: Vec2[] = [
  [3.67, 5.95],
  [6.69, 8.71],
  [9.45, 11.46],
]

export function paintWalls(k: Kit, foot: Foot) {
  on(k, at(0, 0), at(0, wide), () => front(k, foot(at(0, 0), at(0, cut.across))))
  corner(k, foot(at(0, cut.across), at(cut.into, wide)))
  on(k, at(long, 0), at(0, 0), () => yardSide(k, foot(at(long, 0), at(0, 0))))
  on(k, at(0, wide), at(long, wide), () => streetSide(k, foot(at(0, wide), at(long, wide))))
  on(k, at(long, wide), at(long, 0), () => rear(k, foot(at(long, wide), at(long, 0))))
}

/** A window of one storey in the brick of a gable. */
function gableWindow(k: Kit, l: number, r: number, low: number, high: number, seed: number) {
  sides(k, l, r, low, high, 0, -0.13, 'brick:#c6a48f')
  light(k, l, r, low, high, -0.12, seed, 0.75)
  k.box((l + r) / 2, low - 0.02, 0.01, r - l + 0.06, 0.05, 0.12, dark)
}
function band(k: Kit, l: number, r: number, z = 0.012) {
  for (let i = 0; i < 3; i++) soldiers(k, l, r, 2.55 + i * 0.283, 2.55 + (i + 1) * 0.283, z)
  for (const y of [2.55, 2.833, 3.117, 3.4]) flat(k, l, r, y - 0.006, y + 0.006, z + 0.006, '#a87a64')
}

function front(k: Kit, base: number) {
  // The gable beside the yard with its door and three box windows.
  const door = rect(0.53, 2, base, 2.45),
    small = storeys.map(([low, high]) => rect(0.9, 1.57, low, high))
  face(
    k,
    [
      [0, base],
      [0.53, base],
      [0.53, 2.45],
      [2, 2.45],
      [2, base],
      [south.to, base],
      [south.to, eaves],
      [south.ridge, crest],
      [0, eaves],
    ],
    small,
    brick
  )
  sides(k, 0.53, 2, base, 2.45, 0, -0.16, 'brick:#c6a48f')
  flat(k, door[0][0], door[1][0], base, 2.45, -0.15, 'metal:#474d52')
  louvre(k, 0.62, 1.91, 2.16, 2.38, -0.144, 0.045)
  for (const x of [0.56, 1.97]) k.box(x, 1.2, -0.12, 0.06, 2.5, 0.07, frame)
  k.box(1.265, 2.12, -0.12, 1.4, 0.05, 0.07, frame)
  k.box(1.265, 1.02, -0.135, 0.02, 2.16, 0.04, frame)
  k.box(1.36, 1.1, -0.1, 0.03, 0.42, 0.04, '#b9bcbb')
  storeys.forEach(([low, high], i) => {
    gableWindow(k, 0.9, 1.57, low, high, 3 + i)
    oriel(k, 2.42, 4.42, low - 0.02, high + 0.03, 11 + i)
  })
  // The screen nearest the door is twice the height of its neighbour.
  // https://www.cambridge2000.com/cambridge2000/html/2021/P51620961m.html
  for (const [l, low] of [
    [2.45, 0.5],
    [4.4, 1.402],
  ]) {
    openBrick(k, l, l + 1.07, low, 2.42, 0.008, [0.11, 0.0375])
    k.box(l + 0.535, low - 0.04, 0.01, 1.12, 0.05, 0.06, 'brick:#c6a48f')
  }
  // Lamp over the door, wider below than above.
  const lamp: Vec2[] = [
    [1.0, 2.57],
    [1.55, 2.57],
    [1.46, 2.92],
    [1.09, 2.92],
  ]
  face(k, lamp, [], steel, 0.2)
  lamp.forEach(([x, y], i) => {
    const [u, v] = lamp[(i + 1) % 4]
    quad(k, [x, y, 0.2], [x, y, 0.02], [u, v, 0.02], [u, v, 0.2], i ? steel : '#e8e2cf')
  })
  // The gable at the corner with the shop under it.
  const pairs: Vec2[] = [
      [9.08, 9.75],
      [10.23, 10.92],
    ],
    levels = storeys.map(([low, high]): Vec2 => [low + 0.13, high + 0.08])
  face(
    k,
    [
      [north.from, base],
      [cut.across, base],
      [cut.across, 0.3],
      [9.05, 0.3],
      [9.05, 2.55],
      [wide, 2.55],
      [wide, eaves],
      [north.ridge, crest],
      [north.from, eaves],
    ],
    levels.flatMap(([low, high]) => pairs.map(([l, r]) => rect(l, r, low, high))),
    brick
  )
  levels.forEach(([low, high], i) =>
    pairs.forEach(([l, r], j) => gableWindow(k, l, r, low, high, 21 + 2 * i + j))
  )
  soldiers(k, 9.05, cut.across, base, 0.29)
  for (const x of [8.96, 11.06]) flat(k, x - 0.006, x + 0.006, 3.42, eaves + 1.2, 0.004, '#8c6250')
  for (const y of [6.38, 9.12]) flat(k, 11.08, wide, y - 0.02, y + 0.02, 0.006, '#9a6b57')
  shopGlass(k, 9.05, cut.across, 0.3, [9.8, 10.55])
  for (const [l, r] of [
    [0, south.to],
    [north.from, wide],
  ])
    band(k, l, r)
  for (const x of [south.ridge, north.ridge]) diamond(k, x)
  // Stone copings of both gables.
  for (const [eave, apex] of [
    [0, south.ridge],
    [south.to, south.ridge],
    [north.from, north.ridge],
    [wide, north.ridge],
  ])
    coping(k, eave, apex, -0.06, 0.54)
  slot(k, base)
  roofs(k)
}

/** Shop glazing nearly flush with the wall, with its posts. */
function shopGlass(k: Kit, l: number, r: number, low: number, posts: number[], high = 2.55, z = -0.05) {
  flat(k, l, r, low, high, z, 'plateGlass:#65828e')
  for (const x of [l + 0.03, ...posts, r - 0.03])
    k.box(x, (low + high) / 2, z + 0.03, 0.06, high - low, 0.08, frame)
  for (const y of [low + 0.035, high - 0.05]) k.box((l + r) / 2, y, z + 0.03, r - l, 0.08, 0.075, frame)
}

/** Glazed stair between the gables, a metre behind them, with a door at its foot. */
function slot(k: Kit, base: number) {
  const [l, r] = [south.to, north.from],
    z = -stair.into,
    m = (l + r) / 2
  for (const x of [l, r])
    quad(k, [x, base, 0], [x, base, z], [x, eaves, z], [x, eaves, 0], brick, [
      [0, base],
      [stair.into, base],
      [stair.into, eaves],
      [0, eaves],
    ])
  face(
    k,
    [
      [l, base],
      [l + 0.22, base],
      [l + 0.22, 2.45],
      [r - 0.22, 2.45],
      [r - 0.22, base],
      [r, base],
      [r, 3.4],
      [l, 3.4],
    ],
    [],
    brick,
    z
  )
  sides(k, l + 0.22, r - 0.22, base, 2.45, z, z - 0.12, 'brick:#c6a48f')
  flat(k, l + 0.22, r - 0.22, base, 2.45, z - 0.11, '#3b4146')
  flat(k, m - 0.3, m + 0.3, 0.95, 2.1, z - 0.1, glass)
  k.box(m, 1.2, z - 0.09, 0.03, 2.5, 0.05, frame)
  glazedStair(k, l, r, z)
  flat(k, l, r, 3.4, 11.7, z - 0.03, 'plateGlass:#668198')
  for (const [low, high] of [
    [5.94, 6.61],
    [8.76, 9.38],
  ])
    flat(k, l, r, low, high, z - 0.02, '#454c50')
  for (const y of [3.44, 5.94, 6.61, 8.76, 9.38, 11.66]) k.box(m, y, z, r - l, 0.07, 0.09, frame)
  for (const x of [l + 0.035, r - 0.035]) k.box(x, 7.55, z, 0.06, 8.3, 0.1, frame)
  // Above the eaves the glass leans back between the stacks to the flat roof.
  const deep = 2.94
  quad(k, [l, 11.7, z], [r, 11.7, z], [r, crest, -deep], [l, crest, -deep], glass)
  for (const x of [l + 0.05, m, r - 0.05]) k.rod(x, 11.7, z, x, crest, -deep, 0.045, frame, 4)
  for (const f of [0.02, 0.34, 0.67, 0.99]) {
    const y = 11.7 + (crest - 11.7) * f,
      d = stair.into + (deep - stair.into) * f
    k.rod(l, y, -d, r, y, -d, 0.04, frame, 4)
  }
}

/** Roofs, stacks and plant, in the space of the front. */
function roofs(k: Kit) {
  const step = 1.3,
    lead = 'matte:#80878a'
  // The inner slopes show only before the flat roof starts.
  for (const [low, top] of [
    [south.to, south.ridge],
    [north.from, north.ridge],
  ]) {
    quad(k, [low, eaves, 0], [low, eaves, -3.4], [top, crest, -3.4], [top, crest, 0], seams, [
      [0, 0],
      [3.4, 0],
      [3.4, 5.1],
      [0, 5.1],
    ])
    k.tri([low, eaves, -step], [low, crest, -step], [top, crest, -step], seams)
    const s = Math.sign(top - low)
    for (let x = top - s * 0.3; s * (x - low) > 1.5; x -= s * 0.42) {
      const y = crest - (Math.abs(top - x) * (crest - eaves)) / half
      k.box(x, (y + crest) / 2, 0.018 - step, 0.026, crest - y, 0.036, seams)
    }
  }
  // Flat roof with a low edge along both ridges.
  const top = crest - 0.02
  const deck = (l: number, r: number, near: number) =>
    quad(k, [l, top, -near], [r, top, -near], [r, top, -long], [l, top, -long], lead)
  deck(south.ridge, south.to, step)
  deck(south.to, north.from, 2.94)
  deck(north.from, north.ridge, step)
  for (const x of [south.ridge, north.ridge])
    k.box(x, crest + 0.02, -(long + step) / 2, 0.24, 0.12, long - step, dark)
  k.box((south.ridge + north.ridge) / 2, crest + 0.02, 0.1 - long, north.ridge - south.ridge, 0.12, 0.2, dark)
  stack(k, 4.75, south.to, 0.86, 3.4, eaves - 0.05)
  stack(k, north.from, 9.22, 0.86, 3.4, eaves - 0.05)
  stack(k, 3.9, 5.2, 29.7, 32.0, crest - 0.1)
  stack(k, 8.8, 10.1, 29.7, 32.0, crest - 0.1)
  for (const [s0, s1] of [
    [8.7, 11.2],
    [24, 26.5],
  ]) {
    k.box(4.5, crest + 0.42, -(s0 + s1) / 2, 1.5, 0.8, s1 - s0, '#d5d8d6')
    louvre(k, 3.95, 5.05, crest + 0.15, crest + 0.7, 0.01 - s0, 0.09)
  }
}

/** Under the first floor the corner is cut off: glass, then a brick pier. */
function corner(k: Kit, base: number) {
  on(k, at(0, cut.across), at(cut.into, wide), (w) => {
    const glazed = 1.88
    face(k, rect(glazed, w, base, 2.55), [], brick)
    flat(k, 0, glazed, base, 0.3, 0, brick)
    soldiers(k, 0, glazed, base, 0.29)
    shopGlass(k, 0, glazed, 0.3, [0.95])
  })
  const p = [at(0, cut.across), at(cut.into, wide), at(0, wide)].map(([x, z]): [number, number, number] => [
    x,
    2.55,
    z,
  ])
  k.tri(p[0], p[1], p[2], '#c6c2b8')
  // The edges of the storey above show the thickness of its slab.
  for (const s of [0.5, 1.15]) {
    const [x, z] = at(s, cut.across + (wide - cut.across) * (0.5 + s / 3.5))
    k.cyl(x, 2.54, z, 0.07, 0.07, 0.03, '#f0ead6', 10)
  }
}

/** One long side above the ground floor: windows, stone bands, metal storey, gutter and tiles. */
function upper(k: Kit, bays: Bay[], out: number, low: Vec2[], seed: number, end: 'left' | 'right') {
  face(
    k,
    low,
    bays.map((b) => slotHole(b.x)),
    brick
  )
  bays.forEach((b, i) => slotPair(k, b.x, out, seed + 5 * i))
  // Beside the front the brick runs up to the kneeler of the gable.
  const [l, r, a, b] = end === 'left' ? [0.5, long, 0, 0.5] : [0, long - 0.5, long - 0.5, long]
  face(k, rect(a, b, 9.93, eaves), [], brick)
  metalStorey(k, l, r, bays, seed)
  k.box((l + r) / 2, 9.715, 0.01, r - l, 0.43, 0.1, stone)
  for (const x of [l + 0.004, r - 0.004])
    quad(k, [x, 9.93, 0], [x, 9.93, -0.1], [x, eaves, -0.1], [x, eaves, 0], brick)
  tiles(k, long, bays)
}

function yardSide(k: Kit, base: number) {
  upper(
    k,
    yardBays,
    0.04,
    [
      [0, base],
      [long, base],
      [long, 9.93],
      [0, 9.93],
    ],
    100,
    'right'
  )
  k.box(long - 13.55, 3.425, 0.01, 26.1, 0.29, 0.08, stone)
  band(k, long - 1.25, long, 0.012)
  // Panels of open brickwork under six of the pairs, between recessed joints.
  yardPairs.slice(1).forEach((s) => {
    openBrick(k, long - s - 1.12, long - s + 1.12, 1.2, 2.6)
    for (const e of [-1.2, 1.2])
      flat(k, long - s + e - 0.02, long - s + e + 0.02, base + 0.1, 3.27, 0.004, '#8c6250')
  })
  for (const s of yardPairs) rooflight(k, long - s, 2.25, 1.35, 2.17, 2)
  rooflight(k, long - 30, 4.4, 0.57, 2.65, 6)
}

function streetSide(k: Kit, base: number) {
  commercialUnit(k)
  upper(
    k,
    streetBays,
    0.15,
    [
      [0, 2.55],
      [cut.into, 2.55],
      [cut.into, 3],
      [long, 3],
      [long, 9.93],
      [0, 9.93],
    ],
    200,
    'left'
  )
  band(k, 0, cut.into)
  k.box((piers[0] + 31.97) / 2, 3.475, 0.02, 31.97 - piers[0], 0.35, 0.12, stone)
  k.box((piers[0] + 31.97) / 2, 3.15, 0.005, 31.97 - piers[0], 0.3, 0.05, 'portland:#cfc3ab')
  for (const s of streetPairs) rooflight(k, s, 2.25, 1.35, 2.17, 2)
  // Name plate of the street. Its letters cannot be read on any photograph.
  k.box(1.15, 2.98, 0.03, 0.95, 0.19, 0.02, '#ecebe4')
  // Ground floor of stone piers.
  for (const s of piers)
    k.box(s + pier.w / 2, (base + 3) / 2, 0.03 - pier.d / 2, pier.w, 3 - base, pier.d, stone)
  face(k, rect(31.97, long, base, 3), [], brick)
  piers.slice(1).forEach((_, bay) => {
    const [l, r] = bayAt(bay),
      porch = porches.find((p) => p.bay === bay)
    if (porch) recess(k, bay, l, r, porch.deep, base)
    else shop(k, bay, l, r, base)
  })
}

/** Glazing between two piers: a door in the first bay, louvres at the foot of the last two. */
function shop(k: Kit, bay: number, l: number, r: number, base: number) {
  const z = -0.3,
    foot = bay > 4 ? 1.06 : 0.14,
    one = (r - l) / 3
  flat(k, l, r, base, foot, z, bay > 4 ? '#3a3f43' : '#4a4d4f')
  if (bay > 4) louvre(k, l + 0.05, r - 0.05, 0.12, foot - 0.04, z + 0.012, 0.09)
  flat(k, l, r, foot, 3, z, 'plateGlass:#65828e')
  for (const x of [l + 0.03, l + one, r - one, r - 0.03])
    k.box(x, (foot + 3) / 2, z + 0.03, 0.06, 3 - foot, 0.09, frame)
  for (const y of [foot + 0.04, 2.42, 2.96]) k.box((l + r) / 2, y, z + 0.03, r - l, 0.08, 0.085, frame)
  quad(k, [l, 2.985, 0.02], [r, 2.985, 0.02], [r, 2.985, z], [l, 2.985, z], '#c6c2b8')
  if (bay) return
  k.box(l + one * 1.5, 1.05, z + 0.05, 0.03, 0.5, 0.04, '#c4c7c6')
  k.box(l + one * 1.5, 0.22, z + 0.035, one, 0.18, 0.08, frame)
}

/** Porch behind the piers with stone sides. */
function recess(k: Kit, bay: number, l: number, r: number, deep: number, base: number) {
  const z = -deep
  for (const x of [l, r])
    quad(k, [x, base, 0], [x, base, z], [x, 3, z], [x, 3, 0], stone, [
      [0, base],
      [deep, base],
      [deep, 3],
      [0, 3],
    ])
  quad(k, [l, 2.985, 0.02], [r, 2.985, 0.02], [r, 2.985, z], [l, 2.985, z], '#c6c2b8')
  flat(k, l, r, base, 3, z, bay === 1 ? brick : stone)
  const door = (a: number, b: number, tint: string) => {
    flat(k, a, b, base, 2.6, z + 0.03, tint)
    for (const x of [a, b]) k.box(x, (base + 2.6) / 2, z + 0.05, 0.07, 2.6 - base, 0.1, frame)
    k.box((a + b) / 2, 2.6, z + 0.05, b - a + 0.07, 0.08, 0.1, frame)
    k.box(b - 0.16, 1.05, z + 0.07, 0.03, 0.4, 0.04, '#c4c7c6')
  }
  if (bay === 1) {
    const m = (l + r) / 2
    door(m - 0.95, m + 0.95, '#363c41')
    for (const s of [-1, 1]) flat(k, m + s * 0.47 - 0.36, m + s * 0.47 + 0.36, 0.3, 2.45, z + 0.04, glass)
    k.box(m, 1.25, z + 0.06, 0.05, 2.6, 0.06, frame)
    k.cyl(m, 2.97, z / 2, 0.09, 0.09, 0.03, '#f0ead6', 10)
  } else {
    door(l + 0.12, l + 1.12, bay === 7 ? '#363c41' : '#7a5a3f')
    if (bay === 8) k.box(r - 0.55, 1.35, z + 0.03, 0.5, 0.7, 0.06, '#33383b')
  }
}

/** Plain gabled end towards the link of the Cambridge Union. */
function rear(k: Kit, base: number) {
  const [a, b] = [wide - north.ridge, wide - south.ridge]
  face(
    k,
    [
      [0, base],
      [wide, base],
      [wide, eaves],
      [b, crest],
      [a, crest],
      [0, eaves],
    ],
    [],
    brick
  )
  coping(k, 0, a, -0.05, 0.36)
  coping(k, wide, b, -0.05, 0.36)
}
