import type { Vec2 } from '../../geo'
import { type Kit, rigid, terrain } from '../kit'
import { tiles } from '../regional/selwynRange'
import { fill, light } from '../regional/selwynStone'
import { bush, leaves } from '../regional/rayDolbyPlants'
import { hedge } from '../regional/placeParts'
import { brown, brownPlan, streetHedge } from '../regional/westRoadHousesPlan'
import {
  apron,
  bayFace,
  black,
  bright,
  casement,
  door,
  eave,
  eavesBand,
  face,
  flat,
  gable,
  hung,
  iron,
  lead,
  moulded,
  type Pane,
  pipe,
  reveal,
  ridgeTile,
  roof,
  scallops,
  type Skin,
  stack,
  tile,
  under,
  verge,
  wall,
  white,
} from '../regional/westRoadHouses'
import type { Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 21 West Road, a Selwyn College house called Brown Hostel since 2007 in the
// college archive, which holds deeds of the site from 1892. Brick below and red
// tiles above, with three gables towards Ann's Court. The garden side follows
// a wide view in the college brochure of 2025,
// https://www.sel.cam.ac.uk/alumni/anns-court-north, and the west and north
// roofs a view from the air, https://www.sel.cam.ac.uk/node/5626 (2017 by its
// file name). Heights are those of the 2022 surface. The fronts towards West
// Road and West-Bye Lane and all places of the stacks along the ridges are
// estimates. A small plate beside the garden door cannot be read, so it is left out.
const low = -0.35,
  floor = 3
const garden = { at: 3.1, ridge: 7.8, tan: 0.8 },
  street = { at: -1.3, ridge: 7.9, tan: 0.92 },
  wing = { at: 0.9, ridge: 6.7, tan: 0.95, eave: 2.57 }
const front = 6.3,
  back = -4.79
const gables = [-3.55, 1.2, 5.95],
  peak = { top: 7.3, tan: 0.9 }
const dormers = [1.5, 6.7],
  small = { top: 6.95, tan: 1.05, half: 1.5 }
const tiled = (from = floor): Skin => ({ upper: { from, tint: hung, out: 0.07 }, plinth: 0.45 })
const light2 = (x: number, w: number, sill: number, head: number, nx = 2, ny = 4): Pane => ({
  x,
  w,
  sill,
  head,
  look: 'casement',
  nx,
  ny,
})

const model: BuildingDetail = {
  id: brown.id,
  name: 'Brown Hostel',
  aliases: ['21 West Road'],
  view: [-750.7, 187.5, -748.5, 174.6, 4.2],
  eaves: 5,
  roofRise: 2.8,
  mass(k) {
    k.at(brown.at[0], 0, brown.at[1], brown.turn, () => {
      roofs(k)
      gardenFront(k)
      westWing(k)
      northSide(k)
      eastSide(k)
      stack(k, -4.55, 3.1, 7.2, 10.2, 0.85, 0.75, [2, 1], 'plain')
      stack(k, -7.25, 1.5, 5.6, 9.1, 0.95, 0.7, [2, 1], 'plain')
      stack(k, 4, -1.15, 7.2, 9.9, 1.35, 0.65, [4, 1], 'plain')
      stack(k, -1.9, -1.8, 6.9, 9.4, 0.8, 0.65, [2, 1], 'plain')
    })
    if (k.scope !== 'building') planting(k)
    return true
  },
}
export default model

const reachS = front - garden.at,
  reachN = street.at - back
function roofs(k: Kit) {
  const { at, ridge, tan } = garden
  roof(k, {
    axis: 'u',
    at,
    from: -6.05,
    to: 10.05,
    ridge,
    tan,
    low: 2.6,
    high: reachS,
    gutters: [false, false],
  })
  roof(k, {
    axis: 'u',
    at: street.at,
    from: -4.95,
    to: 11.8,
    ridge: street.ridge,
    tan: street.tan,
    low: reachN,
    high: 3.25,
    gutters: [false, false],
  })
  roof(k, {
    axis: 'v',
    at: 4,
    from: -1.2,
    to: 3,
    ridge: 7.7,
    tan: 0.9,
    low: 1.9,
    high: 1.9,
    gutters: [false, false],
  })
  for (const u of gables)
    roof(k, {
      axis: 'v',
      at: u,
      from: 3.5,
      to: front + 0.36,
      ridge: peak.top,
      tan: peak.tan,
      low: 2.37,
      high: 2.37,
      gutters: [false, false],
    })
  eave(k, 'u', 8.32, 10.05, front, ridge - tan * reachS, tan, 1)
  const wallN = street.ridge - street.tan * reachN
  for (const u of dormers)
    roof(k, {
      axis: 'v',
      at: u,
      from: back - 0.34,
      to: -2,
      ridge: small.top,
      tan: small.tan,
      low: small.half + 0.22,
      high: small.half + 0.22,
      gutters: [false, false],
    })
  for (const [a, b] of [
    [-4.95, dormers[0] - small.half],
    [dormers[0] + small.half, dormers[1] - small.half],
    [dormers[1] + small.half, 11.8],
  ])
    eave(k, 'u', a, b, back, wallN, street.tan, -1)
  eave(k, 'u', 9.76, 11.8, 1.65, street.ridge - street.tan * 2.95, street.tan, 1)
}

function gardenFront(k: Kit) {
  face(k, [-5.75, front], [9.75, front], (w) => {
    const at = (u: number) => u - 2
    const top: Vec2[] = (
      [
        [-5.75, 5.29],
        [gables[0], peak.top - 0.03],
        [-1.175, 5.13],
        [gables[1], peak.top - 0.03],
        [3.575, 5.13],
        [gables[2], peak.top - 0.03],
        [8.32, 5.13],
        [9.75, 5.2],
      ] as Vec2[]
    ).map(([u, y]) => [at(u), y])
    const panes = [
      light2(at(gables[0]) + 0.1, 1.15, 4.3, 5.75, 3),
      light2(at(gables[1]), 0.8, 4.3, 5.65),
      light2(at(gables[2]) + 0.1, 1, 4.3, 5.65),
    ]
    wall(k, w, low, top, [...panes, { x: at(3.4), w: 0.9, sill: 0.95, head: 2.55, nx: 2, ny: 2 }], tiled())
    for (const y of [3.55, 5.15]) scallops(k, w, y, top, panes, 0.075)
    // Black boards and a pipe in every valley.
    for (const u of gables)
      k.at(at(u), 0, 0.3, 0, () => {
        const line = gable(4.5, 0, peak.top - 0.02, peak.tan)
        verge(k, line, 0, black)
      })
    for (const u of [-1.175, 3.575, 9.4]) {
      k.box(at(u), 5.02, 0.3, 0.36, 0.2, 0.24, iron)
      pipe(k, at(u), 5, low, 0.15)
    }
    pipe(k, at(-5.45), 5, low, 0.15)
  })
  // Two white bay windows under tiled roofs.
  for (const [from, lights] of [
    [3, [1, 5, 1]],
    [7, [1, 3, 1]],
  ] as [number, number[]][]) {
    const line = brownPlan.slice(from, from + 4)
    lights.forEach((n, i) => face(k, line[i], line[i + 1], (w) => bayFace(k, w, low, 0.88, 2.62, n, 3)))
    const [p, q, r, s] = line,
      out = 0.18
    apron(
      k,
      [
        [p[0] - out * 1.3, front],
        [q[0] - out, q[1] + out],
        [r[0] + out, r[1] + out],
        [s[0] + out * 1.3, front],
      ],
      [
        [q[0] + 0.35, front + 0.05],
        [r[0] - 0.35, front + 0.05],
      ],
      2.93,
      from === 3 ? 0.95 : 0.8,
      tile
    )
  }
}

function westWing(k: Kit) {
  const { at, ridge, tan, eave: foot } = wing,
    p = (u: number, y: number, v: number): Point => [u, y, v]
  const n = at - 4.35,
    s = at + 4.35,
    y = (d: number) => ridge - tan * d
  // Hipped below and gabled above at the west end.
  const slopes: Point[][] = [
    ...[-1, 1].flatMap((d) => [
      [
        p(-10.7, y(3.35), at + d * 3.35),
        p(-5.6, y(3.35), at + d * 3.35),
        p(-5.6, ridge, at),
        p(-10.7, ridge, at),
      ],
      [
        p(-11.7, foot, at + d * 4.35),
        p(-5.6, foot, at + d * 4.35),
        p(-5.6, y(3.35), at + d * 3.35),
        p(-10.7, y(3.35), at + d * 3.35),
      ],
    ]),
    [p(-11.7, foot, n), p(-11.7, foot, s), p(-10.35, y(3), at + 3), p(-10.35, y(3), at - 3)],
  ]
  for (const ring of slopes) {
    tiles(k, ring, tile)
    under(k, ring)
  }
  k.rod(-10.72, ridge, at, -5.6, ridge, at, 0.085, ridgeTile, 6)
  for (const d of [-1, 1]) k.rod(-11.7, foot, at + d * 4.35, -10.7, y(3.35), at + d * 3.35, 0.075, ridgeTile, 6)
  k.box(-11.7, foot - 0.07, at, 0.13, 0.12, 8.7, iron)
  k.box(-9.9, foot - 0.07, s, 3.6, 0.12, 0.13, iron)
  face(k, [-10.4, at - 3.1], [-10.4, at + 3.1], (w) => {
    const top = gable(w, 0, ridge - 0.03, tan)
    wall(k, w, y(3.1) - 0.1, top, [light2(0, 1.35, 4.2, 5.2, 3, 3)], { tint: hung })
    k.at(0, 0, 0.27, 0, () => verge(k, top, 0, black))
  })
  face(k, [-11.4, 4.95], [-5.75, 5], (w) => {
    const u = (x: number) => x + 8.575
    wall(
      k,
      w,
      low,
      [
        [-w / 2, 2.8],
        [u(-8.22), 2.8],
        [u(-8.2), 3.05],
        [w / 2, 3.05],
      ],
      [{ x: u(-6.4), w: 0.52, sill: 0.98, head: 2.5, nx: 1, ny: 3, rise: 0.05 }],
      { plinth: 0.3 },
      [light(u(-9.15), 1.42, 0.04, 2.36, 0.13, 0.1, reveal)]
    )
    const x = u(-9.15)
    fill(k, { x, w: 1.42, sill: 2.36, spring: 2.36, rise: 0.13 }, -0.03, white)
    door(k, x, 0.04, 1.42, 2.36, white, { leaves: 2, glazed: 0.66 })
    pipe(k, u(-7.35), 3)
    k.rod(u(-8.15), 2.5, 0.12, u(-7.35), 2.25, 0.12, 0.045, iron, 6)
  })
  face(k, [-11.4, -2.92], [-11.4, 4.95], (w) => {
    wall(k, w, low, 2.82, [
      { x: -0.6, w: 0.5, sill: 1.05, head: 2.2, nx: 1, ny: 2 },
      { x: 2.2, w: 0.5, sill: 1.05, head: 2.2, nx: 1, ny: 2 },
    ])
  })
  // The tile-hung box over the passage, under a lead flat.
  const box = { u0: -8.2, u1: -5.75, v: 5.02, top: 5.28 }
  face(k, [box.u0, 2.3], [box.u0, box.v], (w) => wall(k, w, 2.7, box.top, [], { tint: hung }))
  face(k, [box.u0, box.v], [box.u1, box.v], (w) => {
    const panes = [light2(-0.62, 0.95, 4.2, 4.95, 2, 2), light2(0.72, 0.42, 4.15, 4.95, 1, 2)]
    k.at(0, 0, 0.04, 0, () => {
      wall(k, w, floor, box.top, panes, { tint: hung })
      scallops(k, w, 3.4, box.top, panes)
      k.box(0, floor - 0.02, 0, w + 0.04, 0.09, 0.12, hung)
    })
    pipe(k, 0.25, 5.2, floor, 0.16)
  })
  flat(k, box.u0 - 0.12, box.u1, 1.6, box.v + 0.2, box.top + 0.07, lead)
  k.box((box.u0 + box.u1) / 2 - 0.05, box.top + 0.02, box.v + 0.17, box.u1 - box.u0 + 0.2, 0.13, 0.12, iron)
  k.box(box.u0 - 0.1, box.top + 0.02, 3.6, 0.1, 0.13, 3.2, iron)
  // West gable of the garden range.
  face(k, [-5.75, -0.2], [-5.75, front], (w) => {
    const top = gable(w, garden.at - 3.05, garden.ridge - 0.03, garden.tan)
    wall(k, w, low, top, [], tiled())
    k.at(0, 0, 0.27, 0, () => verge(k, top, 0, black))
    scallops(k, w, 5.15, top, [], 0.075)
    pipe(k, 0.5, 7, 4.9, 0.16)
  })
}

function northSide(k: Kit) {
  face(k, [11.5, back], [-4.66, back], (w) => {
    const at = (u: number) => 3.42 - u,
      foot = street.ridge - street.tan * reachN - 0.03
    const rise = small.top - 0.03,
      line: Vec2[] = [[11.5, foot]]
    for (const u of dormers.slice().reverse())
      line.push(
        [u + small.half + 0.01, foot],
        [u + small.half, rise - small.tan * small.half],
        [u, rise],
        [u - small.half, rise - small.tan * small.half],
        [u - small.half - 0.01, foot]
      )
    line.push([-4.66, foot])
    const panes = [
      ...dormers.map((u) => light2(at(u), 1.3, 4.1, 5.4, 3, 3)),
      light2(at(4.1), 0.8, 3.45, 4.3, 2, 2),
      light2(at(9.6), 1.1, 3.4, 4.4, 3, 2),
      light2(at(-1.8), 1.1, 3.4, 4.4, 3, 2),
    ]
    wall(
      k,
      w,
      low,
      line.map(([u, y]) => [at(u), y]),
      [
        ...panes,
        { x: at(1.2), w: 1.6, sill: 1, head: 2.5, look: 'casement', nx: 3, ny: 3 },
        { x: at(6.7), w: 1.6, sill: 1, head: 2.5, look: 'casement', nx: 3, ny: 3 },
        { x: at(9.8), w: 0.9, sill: 1.1, head: 2.4, look: 'casement', nx: 2, ny: 3 },
        { x: at(-2.4), w: 0.9, sill: 1.1, head: 2.4, look: 'casement', nx: 2, ny: 3 },
      ],
      tiled(2.95),
      [light(at(4.05), 1.05, 0.05, 2.35, 0, 0.1, reveal)]
    )
    door(k, at(4.05), 0.05, 1.05, 2.35, '#2f4a3f', { fan: 0.35 })
    // A plain tiled hood on brackets shelters the front door.
    k.box(at(4.05), 2.62, 0.42, 1.7, 0.07, 0.95, tile, 0.32)
    for (const s of [-1, 1])
      k.rod(at(4.05) + s * 0.7, 1.9, 0.08, at(4.05) + s * 0.7, 2.5, 0.75, 0.035, white, 5)
    for (const u of dormers)
      k.at(at(u), 0, 0.28, 0, () =>
        verge(k, gable(2 * small.half + 0.4, 0, small.top - 0.02, small.tan), 0, black)
      )
    for (const u of [-4.3, 10.9]) pipe(k, at(u), 4.4)
  })
  face(k, [-4.66, back], [-4.66, 0.8], (w) => {
    const top = gable(w, street.at + 1.995, street.ridge - 0.03, street.tan)
    wall(k, w, low, top, [], tiled())
    k.at(0, 0, 0.27, 0, () => verge(k, top, 0, black))
  })
  // Square turret under bright tiles, and the low link to the west wing.
  const turret = { u0: -10.18, u1: -4.66, v0: -8.35, v1: -5.1, top: 4.45 }
  const { u0, u1, v0, v1, top } = turret
  roof(k, {
    axis: 'u',
    at: (v0 + v1) / 2,
    from: u0 - 0.28,
    to: u1 + 0.28,
    ridge: 6.05,
    tan: 0.95,
    low: 1.9,
    high: 1.9,
    tint: bright,
    hip: [1.9, 1.9],
  })
  face(k, [u1, v0], [u0, v0], (w) => {
    wall(k, w, low, top, [
      { x: -1.2, w: 0.9, sill: 1.1, head: 2.35, look: 'casement', nx: 2, ny: 3 },
      { x: 1.3, w: 0.9, sill: 3.05, head: 4.05, look: 'casement', nx: 2, ny: 2 },
    ])
    eavesBand(k, w, top - 0.14, false)
  })
  face(k, [u0, v0], [u0, v1], (w) => {
    wall(k, w, low, top)
    eavesBand(k, w, top - 0.14, false)
  })
  face(k, [u0, v1], [u1, v1], (w) => wall(k, w, 3, top))
  face(k, [u1, back], [u1, v0], (w) =>
    wall(k, w, low, top, [{ x: 0.3, w: 0.7, sill: 1.1, head: 2.3, look: 'casement', nx: 2, ny: 2 }])
  )
  face(k, [u1, v1], [u1, back], (w) => wall(k, w, 3, top))
  face(k, [u0, v1], [u0, -2.92], (w) => {
    wall(k, w, low, 3.2, [], {}, [light(0, 0.9, 0.05, 2.2, 0, 0.1, reveal)])
    door(k, 0, 0.05, 0.9, 2.2, black)
    k.box(0, 3.2, 0.02, w, 0.1, 0.16, moulded)
  })
  face(k, [u1, -2.92], [-11.4, -2.92], (w) => wall(k, w, low, 3.03, []))
  flat(k, u0, u1, v1, -2.6, 3.17, lead)
  // Gabled link above it, with one window to the west.
  const link = { at: -6.6, half: 1.25, top: 6 }
  roof(k, { axis: 'v', at: link.at, from: v1 - 0.2, to: 2.5, ridge: link.top, tan: 1, low: 1.5, high: 1.5 })
  face(k, [link.at - link.half, v1], [link.at - link.half, 0.5], (w) => {
    wall(k, w, 3.1, 4.72, [], { tint: hung })
    k.at(-w / 2 + 1.1, 0, 0.09, 0, () => casement(k, 0, 3.55, 4.45, 0.85, 2, 3, -0.06))
  })
  face(k, [link.at + link.half, 0.5], [link.at + link.half, v1], (w) =>
    wall(k, w, 3.1, 4.72, [], { tint: hung })
  )
  face(k, [link.at + link.half, v1], [link.at - link.half, v1], (w) =>
    wall(k, w, 3.1, gable(w, 0, link.top - 0.03, 1), [], { tint: hung })
  )
}

function eastSide(k: Kit) {
  face(k, [9.75, front], [9.75, 0.8], (w) => {
    const top = gable(w, 3.55 - garden.at, garden.ridge - 0.03, garden.tan),
      panes = [light2(0.45, 1.3, 4.2, 5.5, 3, 4)]
    wall(
      k,
      w,
      low,
      top,
      [...panes, { x: 0.1, w: 1.5, sill: 0.95, head: 2.5, look: 'casement', nx: 3, ny: 3 }],
      tiled()
    )
    k.at(0, 0, 0.27, 0, () => verge(k, top, 0, black))
    scallops(k, w, 5.15, top, panes, 0.075)
  })
  face(k, [9.75, 1.65], [11.5, 1.65], (w) => wall(k, w, low, 5.15, [], tiled()))
  face(k, [11.5, 1.65], [11.5, back], (w) => {
    const top = gable(w, -0.27, street.ridge - 0.03, street.tan),
      panes = [light2(-0.27, 1.3, 4.2, 5.5, 3, 4)]
    wall(
      k,
      w,
      low,
      top,
      [
        ...panes,
        { x: -1.5, w: 1, sill: 0.95, head: 2.5, look: 'casement', nx: 2, ny: 3 },
        { x: 1.4, w: 1, sill: 0.95, head: 2.5, look: 'casement', nx: 2, ny: 3 },
      ],
      tiled()
    )
    k.at(0, 0, 0.27, 0, () => verge(k, top, 0, black))
    scallops(k, w, 5.15, top, panes, 0.075)
  })
}

/** Evergreen shrubs below the garden windows, low enough to brush past, and the hedge towards West Road. */
function planting(k: Kit) {
  const [x, z] = brown.at,
    c = Math.cos(brown.turn),
    s = Math.sin(brown.turn)
  const beds: [number, number, number][] = [
    [-7.4, 5.75, 1.3],
    [-6.35, 6, 1.45],
    [0.3, 6.95, 1.3],
    [1.5, 7, 1.45],
    [4.6, 6.95, 1.45],
    [5.8, 7, 1.3],
  ]
  beds.forEach(([u, v, size], i) => {
    const px = x + u * c + v * s,
      pz = z - u * s + v * c
    rigid(k, k.ground(px, pz), () => bush(k, px, -0.03, pz, size, i * 7 + 2, i % 3 ? leaves.dark : leaves.sage))
  })
  hedge(k, streetHedge.line, streetHedge.high, streetHedge.deep, '#5f7f45')
  // Stone paving runs past the shrubs.
  k.at(x, 0, z, brown.turn, () =>
    terrain(k, () =>
      k.convexGround(
        [
          [-12.2, 8.1],
          [-12.2, 9.4],
          [10.6, 9.4],
          [10.6, 8.1],
        ],
        0.02,
        'flags:#b3a78f'
      )
    )
  )
}
