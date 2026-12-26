import type { Vec2 } from '../../geo'
import { type Kit, rigid, terrain } from '../kit'
import { annexe, fixed, gateHigh, hostel, leaf, piers, stair } from '../regional/westRoadHousesPlan'
import {
  apron,
  black,
  cast,
  ceiling,
  cheek,
  course,
  door,
  dormer,
  eave,
  eavesBand,
  face,
  flat,
  gable,
  iron,
  lead,
  moulded,
  pane,
  type Pane,
  pipe,
  rail,
  railing,
  red,
  reveal,
  ridgeTile,
  roof,
  type Skin,
  stack,
  tile,
  under,
  verge,
  wall,
  white,
} from '../regional/westRoadHouses'
import { fill, hood, light } from '../regional/selwynStone'
import { tiles } from '../regional/selwynRange'
import { yawOf } from '../streetPlan'
import type { Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 23 West Road, a Selwyn College hostel of about 1890: the college archive holds
// deeds of the site from that year. The garden front follows a wide view in the
// college brochure of 2025, https://www.sel.cam.ac.uk/alumni/anns-court-north,
// and the west gable https://www.geograph.org.uk/photo/2408001 (9 April 2010).
// The roofs were seen from the air on https://www.sel.cam.ac.uk/node/5626 and
// their heights are those of the 2022 surface. The camera of the wide view was
// solved from six corners on the map, which put the bays and the recess of the
// front to about 0.3 metres. The windows towards West Road are estimates.
const ridge = 11.2,
  tan = 1.15,
  level = 6.95
const south = { tan: 1.197, top: 10.2, at: 7.2 },
  southWest = { tan: 1.3, top: 10.2, at: -5.85 }
// Three gables face West Road: ridge, height and pitch.
const north = [
  { at: -6.1, top: 9.2, tan: 0.9 },
  { at: -0.1, top: 10.2, tan: 0.9 },
  { at: 6.2, top: 9.2, tan: 0.85 },
]
const back = -8.3,
  low = -0.35
const skin: Skin = { strings: [3.68, 4.34], plinth: 0.9 }
const tall = (x: number, w: number, nx = 2): Pane => ({ x, w, sill: 0.97, head: 3.38, nx, ny: 2 }),
  upper = (x: number, w: number, nx = 2): Pane => ({ x, w, sill: 4.5, head: 6.5, nx, ny: 2 })
const threefold = (x: number): Pane[] => [
  { ...tall(x, 1.97), look: 'triple' },
  { ...upper(x, 1.97), look: 'triple' },
]

/** A square bay under its own small gable, in front of a broader one. */
function bay(
  k: Kit,
  u0: number,
  u1: number,
  v0: number,
  v1: number,
  roofs: typeof south,
  sides: [number, number]
) {
  const foot = roofs.top - 0.03 - (roofs.tan * (u1 - u0)) / 2
  face(k, [u0, v1], [u1, v1], (w) => {
    const top = gable(w, roofs.at - (u0 + u1) / 2, roofs.top - 0.03, roofs.tan),
      small = roofs === southWest
    const attic: Pane = small
      ? { x: 0, w: 1.12, sill: 7.52, head: 8.12, look: 'casement', nx: 3, ny: 2 }
      : { x: 0, w: 1.45, sill: 7.5, head: 8.5, look: 'casement', nx: 3, ny: 3 }
    wall(k, w, low, top, [...threefold(0), attic], skin)
    eavesBand(k, w, level)
    verge(k, top)
    // A blind arch of cut brick over the attic window, and panels below it.
    const arch = small ? 0.42 : 0.7
    hood(
      k,
      { x: 0, w: 2 * arch, spring: attic.head + 0.06, rise: small ? 0.42 : 0.6 },
      0.02,
      0.13,
      0.06,
      reveal,
      6
    )
    if (small) {
      fill(k, { x: 0, w: 0.4, sill: 8.12, spring: 8.12, rise: 0.22 }, 0.03, white)
      fill(k, { x: 0, w: 0.28, sill: 8.12, spring: 8.12, rise: 0.15 }, 0.036, pane)
    }
    for (const x of [-0.42, 0, 0.42]) {
      k.box(x, 7.27, 0.015, 0.34, 0.24, 0.03, reveal)
      k.box(x, 7.27, 0.02, 0.26, 0.16, 0.034, red)
    }
    for (const s of [-1, 1]) {
      k.box((s * w) / 2, foot - 0.08, 0.04, 0.34, 0.1, 0.2, moulded)
      k.box((s * w) / 2, foot - 0.2, 0.02, 0.28, 0.12, 0.12, red)
    }
  })
  for (const [i, a, b] of [
    [0, [u0, v0], [u0, v1]],
    [1, [u1, v1], [u1, v0]],
  ] as [number, Vec2, Vec2][])
    face(k, a, b, (w) => {
      const n = sides[i]
      wall(k, w, low, foot, [tall(0, n, 1), upper(0, n, 1)], skin)
      eavesBand(k, w, level)
    })
  roof(k, {
    axis: 'v',
    at: roofs.at,
    from: v0 - 0.2,
    to: v1 + 0.28,
    ridge: roofs.top,
    tan: roofs.tan,
    low: roofs.at - u0 + 0.2,
    high: u1 - roofs.at + 0.2,
    gutters: [false, false],
  })
}

const model: BuildingDetail = {
  id: hostel.id,
  name: '23 West Road',
  view: [-763.4, 191.9, -768.5, 180.1, 4.5],
  eaves: level,
  roofRise: ridge - level,
  mass(k) {
    k.at(hostel.at[0], 0, hostel.at[1], hostel.turn, () => {
      roofs(k)
      gardenFront(k)
      westFront(k)
      northFront(k)
      eastSide(k)
      store(k)
      stack(k, -3, -0.05, 10, 13.4, 1.75, 0.95, [3, 2])
      stack(k, 5.5, 0, 10.2, 12.8, 1.85, 0.75, [3, 1], 'shafts')
      stack(k, 5.7, -4.4, 8.3, 12.2, 1.15, 0.7, [3, 1])
      stack(k, -3.9, -5, 6.7, 11.7, 0.8, 1.3, [1, 3])
    })
    if (k.scope !== 'building') grounds(k)
    return true
  },
}
export default model

function roofs(k: Kit) {
  roof(k, { axis: 'u', at: 0, from: -9.4, to: 10.2, ridge, tan, low: 4.45, high: 4, gutters: [false, true] })
  for (const [r, end, wide] of [
    [southWest, 5.12, 2.72],
    [south, 5.68, 2.95],
  ] as [typeof south, number, number][])
    roof(k, { axis: 'v', at: r.at, from: 0.8, to: end, ridge: r.top, tan: r.tan, low: wide, high: wide })
  const [a, b, c] = north
  roof(k, {
    axis: 'v',
    at: a.at,
    from: -8.6,
    to: -1.6,
    ridge: a.top,
    tan: a.tan,
    low: 2.94,
    high: 2.6,
    gutters: [false, false],
  })
  // Its western eave stops at the broad west gable.
  eave(k, 'v', -8.6, -3.92, -9.04, a.top - a.tan * 2.94, a.tan, -1)
  roof(k, {
    axis: 'v',
    at: b.at,
    from: -8.6,
    to: -0.8,
    ridge: b.top,
    tan: b.tan,
    low: 3.7,
    high: 3.8,
    gutters: [false, false],
  })
  roof(k, {
    axis: 'v',
    at: c.at,
    from: -8.6,
    to: -1.6,
    ridge: c.top,
    tan: c.tan,
    low: 2.8,
    high: 3.95,
    gutters: [false, false],
  })
  // Dormers with hipped roofs look over the garden, two with lead flats stand in the valleys.
  for (const u of [0, 2.4]) k.at(u, 0, (ridge - 7.35) / tan, 0, () => dormer(k, 1.25, 7.35, 8.85, tan, 'tile'))
  for (const u of [-3.65, 3.5])
    k.at(u, 0, (7.6 - ridge) / tan, Math.PI, () => dormer(k, 1.2, 7.6, 9, tan, 'lead'))
}

function gardenFront(k: Kit) {
  // Both blocks with a broad gable stand forward on either side of the recess.
  face(k, [-8.35, 4.9], [-3.35, 4.9], (w) => {
    const top = gable(w, 0, southWest.top - 0.03, southWest.tan)
    wall(k, w, low, top, [], skin)
    eavesBand(k, w, level)
    verge(k, top)
  })
  face(k, [4.5, 5.45], [9.93, 5.45], (w) => {
    const top = gable(w, south.at - 7.215, south.top - 0.03, south.tan)
    wall(k, w, low, top, [], skin)
    eavesBand(k, w, level)
    verge(k, top)
    pipe(k, w / 2 - 0.16, 6.8)
    lantern(k, w / 2 - 0.42, 3.05)
  })
  bay(k, -7.1, -4.6, 4.9, 6.25, southWest, [0.46, 0.62])
  bay(k, 5.93, 8.43, 5.45, 6.1, south, [0.36, 0.36])
  for (const [a, b] of [
    [
      [-9.1, 3.65],
      [-8.35, 3.65],
    ],
    [
      [-8.35, 3.65],
      [-8.35, 4.9],
    ],
    [
      [4.5, 3.7],
      [4.5, 5.45],
    ],
  ] as [Vec2, Vec2][])
    face(k, a, b, (w) => {
      wall(k, w, low, 6.95, [], skin)
      eavesBand(k, w, level)
    })
  face(k, [-3.35, 4.9], [-3.35, 3.7], (w) => {
    wall(k, w, low, 6.95, [], skin, [light(0.08, 0.86, 0.12, 2.5, 0.08, 0.1, reveal)])
    fill(k, { x: 0.08, w: 0.86, sill: 2.5, spring: 2.5, rise: 0.08 }, -0.04, white)
    door(k, 0.08, 0.12, 0.86, 2.5, black, { glazed: 0.6 })
    eavesBand(k, w, level)
  })
  face(k, [-3.35, 3.7], [4.5, 3.7], (w) => {
    const at = (u: number) => u - 0.575
    wall(
      k,
      w,
      low,
      6.94,
      [0, 2.4].flatMap((u): Pane[] => [
        { x: at(u), w: 1.2, sill: 0.76, head: 3.08, rise: 0.12, nx: 3, ny: 2 },
        { x: at(u), w: 1.18, sill: 4.4, head: 6.22, rise: 0.12, nx: 3, ny: 2 },
      ]),
      { plinth: 0.72 }
    )
    for (const u of [0, 2.4]) for (const y of [3.24, 6.38]) k.box(at(u), y, 0.008, 1.5, 0.16, 0.02, reveal)
    eavesBand(k, w, level)
    pipe(k, at(-1.35), 6.8)
    pipe(k, at(4.3), 6.8)
    for (const [x, y] of [
      [-1.7, 4.55],
      [-3, 0.45],
      [-0.6, 0.45],
      [1.8, 0.45],
    ])
      k.box(x, y, 0.012, 0.22, 0.13, 0.02, '#2b2827')
  })
  // Lead roof over the recess, with an iron balcony rail from wall to wall.
  k.box(0.575, 3.66, 4.5, 7.85, 0.1, 1.6, lead)
  k.box(0.575, 3.56, 5.24, 7.85, 0.2, 0.07, white)
  k.box(0.575, 3.68, 5.31, 7.85, 0.11, 0.12, iron)
  ceiling(k, -3.35, 4.5, 3.7, 5.2, 3.5, '#d9d5ca')
  k.at(-3.33, 0, 5.12, 0, () => {
    railing(k, 7.8, 3.72, 4.86, 0.34)
    for (const x of [0.02, 1.95, 3.9, 5.85, 7.78]) k.box(x, 4.3, 0, 0.045, 1.18, 0.045, rail)
  })
  // The hoop over the way out of the west window.
  k.rod(0.45, 3.75, 5.12, 0.45, 5.5, 5.12, 0.022, rail, 5)
  k.rod(0.45, 5.5, 5.12, 0.62, 5.86, 4.9, 0.022, rail, 5)
  k.rod(0.62, 5.86, 4.9, 0.85, 5.9, 3.72, 0.022, rail, 5)
  k.rod(0.45, 5.35, 5.12, 0.85, 5.6, 3.72, 0.016, rail, 5)
  escape(k)
}

/** Iron ladder and two small platforms beside the south-west bay. */
function escape(k: Kit) {
  for (const y of [4.3, 7.12]) {
    k.box(-4.1, y, 5.42, 0.96, 0.06, 0.95, iron)
    k.rod(-4.55, y - 0.9, 5.5, -3.75, y - 0.03, 5.5, 0.025, iron, 5)
    k.at(-4.55, 0, 5.88, 0, () => railing(k, 0.9, y, y + 1, 0.15))
  }
  for (const u of [-3.95, -3.52]) k.box(u, 4.35, 5.06, 0.05, 8.4, 0.05, iron)
  for (let i = 0; i < 27; i++) k.box(-3.735, 0.45 + i * 0.3, 5.06, 0.4, 0.028, 0.028, iron)
  // A dark way out of the attic opens on the upper platform.
  face(k, [-4.6, 6.25], [-4.6, 4.9], () => k.box(0, 7.85, 0.02, 0.62, 1.25, 0.05, '#23272b'))
}

function lantern(k: Kit, x: number, y: number) {
  k.rod(x, y + 0.3, 0, x, y + 0.36, 0.26, 0.018, iron, 5)
  k.cyl(x, y + 0.18, 0.26, 0.04, 0.16, 0.14, iron, 6)
  k.cyl(x, y - 0.06, 0.26, 0.13, 0.08, 0.34, 'glass:#aeb4ae', 6)
  k.cyl(x, y - 0.26, 0.26, 0.09, 0.04, 0.07, iron, 6)
}

function westFront(k: Kit) {
  face(k, [-9.05, -3.9], [-9.1, 3.65], (w) => {
    const at = (v: number) => v + 0.125,
      top = gable(w, at(0), ridge - 0.03, tan)
    wall(
      k,
      w,
      low,
      top,
      [
        { ...upper(at(-1.93), 0.78), rise: 0.09 },
        { ...upper(at(2.69), 0.78), rise: 0.09 },
        { x: at(0), w: 1.62, sill: 7.62, head: 8.86, look: 'casement', nx: 3, ny: 3 },
      ],
      skin
    )
    eavesBand(k, w, level)
    verge(k, top)
    // The middle light of the attic window has a round head.
    hood(k, { x: at(0), w: 0.46, spring: 8.5, rise: 0.23 }, -0.03, 0.045, 0.05, white, 5)
    course(k, w, 7.32, top, 0.1, 0.03)
    k.box(at(0), 7.42, 0.02, 1.9, 0.08, 0.06, moulded)
    pipe(k, at(3.5), 6.8)
  })
  face(k, [-9.05, back], [-9.05, -3.9], (w) =>
    wall(k, w, low, 6.52, [{ x: 0.9, w: 0.75, sill: 4.75, head: 6, nx: 2, ny: 2 }], skin)
  )
  // A white bay window under a lead roof.
  const faces: [Vec2, Vec2, Pane][] = [
    [[-9.05, -1.9], [-10.9, -1.85], { x: -0.1, w: 0.8, sill: 0.88, head: 3.3, nx: 2, ny: 2 }],
    [[-10.9, -1.85], [-10.9, 2.55], { x: 0, w: 3.4, sill: 0.88, head: 3.3, look: 'triple', nx: 3, ny: 2 }],
    [[-10.9, 2.55], [-9.1, 2.55], { x: 0.1, w: 0.8, sill: 0.88, head: 3.3, nx: 2, ny: 2 }],
  ]
  for (const [a, b, o] of faces)
    face(k, a, b, (w) => {
      wall(k, w, low, 3.42, [o], { plinth: 0.42 })
      k.box(0, 3.46, 0.03, w + 0.08, 0.2, 0.12, white)
      k.box(0, 3.61, 0.08, w + 0.2, 0.1, 0.24, white)
      // Round heads inside the upper lights.
      if (o.look)
        for (const [x, r] of [
          [-1.24, 0.72],
          [-0.36, 0.62],
          [0.36, 0.62],
          [1.24, 0.72],
        ])
          hood(k, { x, w: r, spring: 2.86, rise: r / 2 }, -0.045, 0.035, 0.02, white, 3)
      for (let i = 0, m = Math.round(w / 0.2); i < m; i++)
        k.box(((i + 0.5) / m - 0.5) * w, 3.53, 0.1, 0.09, 0.07, 0.09, white)
    })
  const out: Vec2[] = [
      [-9.05, -2.1],
      [-11.1, -2.05],
      [-11.1, 2.75],
      [-9.05, 2.75],
    ],
    wallLine: Vec2[] = [
      [-9.05, -2.1],
      [-9.05, 2.75],
    ]
  apron(k, out.slice(1, 3), wallLine, 3.67, 0.55, 'matte:#454b48')
  for (const v of [-2.1, 2.75])
    k.tri(...triangle([-11.1, 3.67, v], [-9.05, 3.67, v], [-9.05, 4.22, v], v > 0), white)
  for (let i = 1; i < 6; i++) {
    const v = -2.1 + (i * 4.85) / 6
    k.rod(-11.1, 3.69, v, -9.05, 4.24, v, 0.022, 'matte:#3a403d', 4)
  }
}
const triangle = (a: Point, b: Point, c: Point, front: boolean): [Point, Point, Point] =>
  front ? [a, b, c] : [a, c, b]

function northFront(k: Kit) {
  const [a, b, c] = north
  face(k, [9.93, back], [-9.05, back], (w) => {
    const at = (u: number) => 0.44 - u
    const top: Vec2[] = (
      [
        [9.93, c.top - c.tan * (9.93 - c.at)],
        [c.at, c.top],
        [3.53, 6.93],
        [b.at, b.top],
        [-3.655, 7],
        [a.at, a.top],
        [-9.05, a.top - a.tan * (a.at + 9.05)],
      ] as Vec2[]
    ).map(([u, y]) => [at(u), y - 0.03])
    wall(
      k,
      w,
      low,
      top,
      [
        // The stair is lit by one tall window in the middle gable.
        { x: at(-0.1), w: 1.75, sill: 3.3, head: 6.3, look: 'casement', nx: 3, ny: 6 },
        { x: at(-0.1), w: 1.1, sill: 7.6, head: 8.7, look: 'casement', nx: 2, ny: 3 },
        tall(at(4.4), 1.5, 3),
        upper(at(4.6), 0.95),
        { ...upper(at(7.4), 0.95), sill: 4.6 },
        { x: at(6.2), w: 0.9, sill: 7.35, head: 8.2, look: 'casement', nx: 2, ny: 2 },
        tall(at(-4.9), 1.1),
        upper(at(-5.2), 1.05),
        tall(at(2), 0.7),
      ],
      skin,
      [light(at(-1.9), 1, 0.05, 2.35, 0, 0.1, reveal), light(at(-8), 0.85, stair.high, 6, 0, 0.1, reveal)]
    )
    door(k, at(-1.9), 0.05, 1, 2.35, black, { fan: 0.35 })
    door(k, at(-8), stair.high, 0.85, 6, white, { glazed: 0.5 })
    for (const u of [3.53, -3.655]) pipe(k, at(u), 6.8)
  })
  verges(k)
  // Iron stair from the first floor down to the forecourt.
  const z = back - stair.wide / 2 - 0.05,
    n = 19
  k.box((stair.u0 + stair.u1) / 2, stair.high - 0.04, z, stair.u1 - stair.u0, 0.06, stair.wide, iron)
  for (let i = 1; i < n; i++) {
    const t = i / n
    k.box(stair.u1 + (stair.foot - stair.u1) * t, stair.high * (1 - t), z, 0.27, 0.035, stair.wide, iron)
  }
  for (const s of [-1, 1]) {
    const v = z + (s * stair.wide) / 2
    k.rod(stair.u1, stair.high - 0.06, v, stair.foot, 0, v, 0.055, rail, 4)
    if (s > 0) continue
    k.rod(stair.u1, stair.high + 0.95, v, stair.foot, 1, v, 0.024, rail, 5)
    k.rod(stair.u0, stair.high + 0.95, v, stair.u1, stair.high + 0.95, v, 0.024, rail, 5)
    for (let i = 0; i <= 8; i++) {
      const t = i / 8,
        u = stair.u1 + (stair.foot - stair.u1) * t,
        y = stair.high * (1 - t)
      k.box(u, y + 0.48, v, 0.022, 0.96, 0.022, rail)
    }
  }
  for (const [u, v] of [
    [stair.u0 + 0.05, z - stair.wide / 2 + 0.05],
    [stair.u1, z - stair.wide / 2 + 0.05],
  ])
    k.box(u, stair.high / 2 + 0.3, v, 0.07, stair.high + 1.3, 0.07, rail)
}
/** Moulded brick under the tiles of the three gables. */
function verges(k: Kit) {
  const [a, b, c] = north
  for (const [g, u0, u1] of [
    [a, -9.05, -3.655],
    [b, -3.655, 3.53],
    [c, 3.53, 9.93],
  ] as [typeof a, number, number][])
    face(k, [u1, back], [u0, back], (w) => verge(k, gable(w, (u0 + u1) / 2 - g.at, g.top - 0.03, g.tan)))
}

function eastSide(k: Kit) {
  const [, , c] = north,
    edge = c.top - c.tan * (9.93 - c.at) - 0.03
  face(k, [9.93, 5.45], [9.93, back], (w) => {
    const at = (v: number) => -1.425 - v
    const top: Vec2[] = (
      [
        [5.45, 6.92],
        [3.7, 6.92],
        [0, ridge - 0.03],
        [-4.47, edge],
        [back, edge],
      ] as Vec2[]
    ).map(([v, y]) => [at(v), y])
    wall(
      k,
      w,
      low,
      top,
      [
        { ...tall(at(4.35), 0.85) },
        { x: at(0), w: 1.3, sill: 7.9, head: 9.05, look: 'casement', nx: 3, ny: 3 },
      ],
      { strings: skin.strings }
    )
    k.at(at(0), 0, 0, 0, () => verge(k, gable(7.4, 0, ridge - 0.03, tan)))
    pipe(k, at(3.55), 6.7)
  })
  // Low east wing under a hipped roof.
  const eaveY = 2.835,
    top = 6.3,
    p = (u: number, y: number, v: number): Point => [u, y, v]
  const slopes: Point[][] = [
    [p(14.5, eaveY, 1.8), p(14.5, eaveY, -8.5), p(11.2, top, -5.2), p(11.2, top, -1.5)],
    [p(9.9, eaveY, 1.8), p(14.5, eaveY, 1.8), p(11.2, top, -1.5), p(9.9, top, -1.5)],
    [p(14.5, eaveY, -8.5), p(9.9, eaveY, -8.5), p(9.9, top, -5.2), p(11.2, top, -5.2)],
    // The small roof over the stair box runs into the south slope.
    [p(9.9, 5.12, 1.75), p(11.08, 5.12, 1.75), p(11.08, top, 0.627), p(9.9, top, 0.627)],
  ]
  for (const ring of slopes) {
    tiles(k, ring, tile)
    under(k, ring)
  }
  flat(k, 9.9, 11.2, -5.2, -1.5, top, lead)
  flat(k, 9.9, 11.08, -1.5, 0.627, top, lead)
  k.rod(11.2, top, -1.5, 14.5, eaveY, 1.8, 0.08, ridgeTile, 6)
  k.rod(11.2, top, -5.2, 14.5, eaveY, -8.5, 0.08, ridgeTile, 6)
  k.box(14.52, eaveY - 0.06, -3.35, 0.13, 0.12, 10.3, iron)
  k.box(12.8, eaveY - 0.06, 1.83, 3.5, 0.12, 0.13, iron)
  k.box(10.45, 5.05, 1.8, 1.25, 0.11, 0.12, iron)
  face(k, [9.93, 1.55], [14.25, 1.55], (w) => {
    const at = (u: number) => u - 12.09
    wall(
      k,
      w,
      low,
      2.98,
      [
        { x: at(11.97), w: 1.05, sill: 0.95, head: 2.28, rise: 0.09, look: 'casement', nx: 2, ny: 3 },
        { x: at(13.65), w: 0.55, sill: 0.95, head: 2.28, rise: 0.05, look: 'casement', nx: 1, ny: 3 },
      ],
      { plinth: 0.72 },
      [light(at(10.42), 0.9, 0.32, 2.7, 0.08, 0.1, reveal)]
    )
    fill(k, { x: at(10.42), w: 0.9, sill: 2.7, spring: 2.7, rise: 0.08 }, -0.04, white)
    door(k, at(10.42), 0.32, 0.9, 2.7, black, { fan: 0.36, glazed: 0.45 })
    k.box(at(10.42), 0.02, 0.36, 1.25, 0.34, 0.72, 'stone:#aaa294')
    k.box(at(10.42), -0.06, 0.86, 1.25, 0.24, 0.34, 'stone:#aaa294')
  })
  face(k, [9.93, 1.55], [10.95, 1.55], (w) => {
    k.at(0, 0, 0.02, 0, () =>
      wall(k, w, 2.95, 5.12, [{ x: 0.02, w: 0.8, sill: 4.25, head: 4.86, look: 'casement', nx: 2, ny: 1 }], {
        tint: cast,
      })
    )
  })
  cheek(
    k,
    [10.95, 1.57],
    [10.95, -1.5],
    2.7,
    [
      [0, 5.1],
      [1, top - 0.02],
      [3.07, top - 0.02],
    ],
    cast
  )
  face(k, [14.25, 1.55], [14.28, back], (w) =>
    wall(k, w, low, 2.93, [
      { x: -2.6, w: 0.9, sill: 1.1, head: 2.2, look: 'casement', nx: 2, ny: 3 },
      { x: 1.6, w: 0.9, sill: 1.1, head: 2.2, look: 'casement', nx: 2, ny: 3 },
    ])
  )
  // Flat store towards West Road.
  face(k, [14.28, back], [14.3, -13.5], (w) => wall(k, w, low, 2.95))
  face(k, [14.3, -13.5], [6.45, -13.7], (w) => {
    wall(k, w, low, 2.95, [{ x: 1.7, w: 2.2, sill: 1.05, head: 2.25, look: 'casement', nx: 4, ny: 1 }], {}, [
      light(-1.6, 1, 0.02, 2.15, 0, 0.1, reveal),
    ])
    door(k, -1.6, 0.02, 1, 2.15, '#59666b')
  })
  face(k, [6.45, -13.7], [6.45, back], (w) => {
    wall(k, w, low, 2.95, [{ x: 2, w: 0.8, sill: 1.05, head: 2.25, look: 'casement', nx: 2, ny: 2 }], {}, [
      light(1, 0.95, 0.02, 2.25, 0, 0.1, reveal),
    ])
    door(k, 1, 0.02, 0.95, 2.25, '#3b4246')
  })
  k.tri([6.45, 2.86, -13.7], [14.28, 2.86, -8.25], [14.3, 2.86, -13.5], 'matte:#56585a')
  k.tri([6.45, 2.86, -13.7], [6.45, 2.86, -8.25], [14.28, 2.86, -8.25], 'matte:#56585a')
  for (const [a, b] of [
    [
      [14.28, back],
      [14.3, -13.5],
    ],
    [
      [14.3, -13.5],
      [6.45, -13.7],
    ],
    [
      [6.45, -13.7],
      [6.45, back],
    ],
  ] as [Vec2, Vec2][])
    face(k, a, b, (w) => k.box(0, 2.97, -0.09, w + 0.1, 0.07, 0.3, 'stone:#b8b1a3'))
}

/** Brick store with a tiled roof against the west side. Its door is an estimate. */
function store(k: Kit) {
  const { u0, u1, v0, v1, ridge: top, eave } = annexe,
    at = (u0 + u1) / 2,
    pitch = (top - eave) / (at - u0)
  roof(k, {
    axis: 'v',
    at,
    from: v0 - 0.2,
    to: v1 + 0.2,
    ridge: top,
    tan: pitch,
    low: at - u0 + 0.2,
    high: u1 - at,
  })
  face(k, [u0, v1], [u1, v1], (w) => {
    const line = gable(w, 0, top - 0.03, pitch)
    wall(k, w, low, line, [], { plinth: 0.4 })
    verge(k, line)
  })
  face(k, [u1, v0], [u0, v0], (w) => {
    const line = gable(w, 0, top - 0.03, pitch)
    wall(k, w, low, line, [], {}, [light(0.4, 2.3, 0.02, 2.1, 0, 0.1, reveal)])
    door(k, 0.4, 0.02, 2.3, 2.1, '#4b5a52', { leaves: 2, frame: '#4b5a52' })
    verge(k, line)
  })
  face(k, [u0, v0], [u0, v1], (w) => wall(k, w, low, eave))
}

/** The iron gate to the court, the brick piers and the gravel before the garden front. */
function grounds(k: Kit) {
  for (const [[a, b], open] of [
    [leaf, true],
    [fixed, false],
  ] as [[Vec2, Vec2], boolean][])
    rigid(k, k.ground((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), () => {
      const w = Math.hypot(b[0] - a[0], b[1] - a[1])
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        railing(k, w, 0.08, gateHigh, 0.12)
        for (const x of [0, w]) k.box(x, gateHigh / 2, 0, 0.055, gateHigh + (open ? 0 : 0.14), 0.055, rail)
        if (open) k.rod(0.04, 0.2, 0, w - 0.04, gateHigh - 0.05, 0, 0.014, rail, 4)
      })
    })
  for (const { at, yaw, size, high } of piers)
    rigid(k, k.ground(...at), () =>
      k.at(at[0], 0, at[1], yaw, () => {
        k.box(0, high / 2 - 0.2, 0, size, high, size, red)
        k.box(0, 0.1, 0, size + 0.09, 0.3, size + 0.09, red)
        for (const [y, by, h, tint] of [
          [high - 0.28, 0.06, 0.07, moulded],
          [high - 0.09, 0.14, 0.09, moulded],
          [high, 0.2, 0.1, 'stone:#c4bdb0'],
          [high + 0.09, 0.02, 0.1, 'stone:#c4bdb0'],
        ] as [number, number, number, string][])
          k.box(0, y, 0, size + by, h, size + by, tint)
      })
    )
  terrain(k, () => {
    // Tarmac between the house and West Road.
    k.convexGround(
      [
        [-786.5, 157.9],
        [-786.5, 166.5],
        [-770.3, 165.5],
        [-770.3, 156.6],
      ],
      0.016,
      'asphalt:#8d8d8b'
    )
    k.convexGround(
      [
        [-770.3, 156.6],
        [-770.3, 160],
        [-762.4, 159.8],
        [-762.4, 156],
      ],
      0.016,
      'asphalt:#8d8d8b'
    )
    const gravel = 'aggregate:#d3b887'
    k.convexGround(
      [
        [-786.4, 181.3],
        [-787, 183.5],
        [-764.6, 182.2],
        [-765.4, 179.9],
      ],
      0.018,
      gravel
    )
    k.convexGround(
      [
        [-765.4, 179.9],
        [-764.6, 182.2],
        [-757.4, 177.4],
        [-759.6, 175.4],
      ],
      0.018,
      gravel
    )
  })
  k.at(hostel.at[0], 0, hostel.at[1], hostel.turn, () =>
    terrain(k, () => {
      k.convexGround(
        [
          [-3.3, 3.75],
          [-3.3, 5.35],
          [5.85, 5.35],
          [4.45, 3.75],
        ],
        0.03,
        'flags:#a0604c'
      )
      k.convexGround(
        [
          [-3.3, 5.35],
          [-3.3, 5.65],
          [5.85, 5.65],
          [5.85, 5.35],
        ],
        0.034,
        'flags:#a8a297'
      )
    })
  )
}
