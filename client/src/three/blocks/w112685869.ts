import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { fill, light, quad } from '../regional/selwynStone'
import { tiles } from '../regional/selwynRange'
import { forty, fortyPlan } from '../regional/westRoadHousesPlan'
import {
  apron,
  bayFace,
  between,
  black,
  cast,
  door,
  face,
  flat,
  gable,
  lead,
  moulded,
  type Pane,
  pipe,
  reveal,
  ridgeTile,
  roof,
  type Skin,
  stack,
  studs,
  timber,
  under,
  verge,
  wall,
  white,
} from '../regional/westRoadHouses'
import type { Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 40 Grange Road, a Selwyn College house. Red brick below, pale roughcast above
// and black studs in the gables. The entrance side and the west front follow a
// view from the air on https://www.sel.cam.ac.uk/node/5626 (2017 by its file
// name), the roof over Grange Road https://www.geograph.org.uk/photo/5011040
// (30 April 2016). Heights are those of the 2022 surface. The south and east
// sides were not photographed and are estimates. No source for the architect or
// the date was found.
const tile = 'slate:#a3827a',
  low = -0.35,
  up = 3.55
const main = { at: -2.2, ridge: 9.9, tan: 1.18 },
  rear = [
    { at: -2.8, ridge: 9.88, tan: 1.4 },
    { at: 2, ridge: 9.88, tan: 1.25 },
  ],
  west = { at: -1.05, ridge: 8.5, tan: 1.35 }
const skin: Skin = { upper: { from: up, tint: cast, out: 0.04 }, plinth: 0.55 }
const above = (x: number, w = 1.1, nx = 2): Pane => ({
    x,
    w,
    sill: 3.78,
    head: 5.05,
    look: 'casement',
    nx,
    ny: 3,
  }),
  below = (x: number, w = 1.1, nx = 2): Pane => ({ x, w, sill: 1, head: 2.45, look: 'casement', nx, ny: 3 })

/** Black studs and boards over the head of a wall. */
function timbered(k: Kit, line: Vec2[], foot: number, reach = 0.27) {
  studs(k, line, foot, 0.04)
  k.at(0, 0, reach, 0, () => verge(k, line, 0, black))
}

const model: BuildingDetail = {
  id: forty.id,
  name: '40 Grange Road',
  view: [-825.4, 233.5, -815.1, 237.2, 4.5],
  eaves: 5.1,
  roofRise: 4.8,
  mass(k) {
    k.at(forty.at[0], 0, forty.at[1], forty.turn, () => {
      roofs(k)
      north(k)
      front(k)
      southAndEast(k)
      kitchen(k)
      stack(k, 1.2, -2.35, 9.1, 12.4, 1.5, 0.85, [4, 1])
      stack(k, 1.2, 1.7, 9.2, 12.6, 1.6, 0.85, [4, 1])
      stack(k, 6.1, -2.9, 9.2, 11.9, 0.65, 1, [1, 3])
      stack(k, -4.3, 1.75, 6.9, 10.3, 0.7, 0.6, [2, 1])
    })
    return true
  },
}
export default model

function roofs(k: Kit) {
  const { at, ridge, tan } = main
  roof(k, {
    axis: 'v',
    at,
    from: -6.07,
    to: 7.08,
    ridge,
    tan,
    low: 4.37,
    high: 3.35,
    tint: tile,
    gutters: [true, false],
  })
  // The south gable reaches farther east than the rest.
  roof(k, {
    axis: 'v',
    at,
    from: 5.3,
    to: 7.08,
    ridge: ridge - 0.004,
    tan,
    low: 0.01,
    high: 4.3,
    tint: tile,
    gutters: [false, true],
  })
  const [n, s] = rear
  roof(k, {
    axis: 'u',
    at: n.at,
    from: at,
    to: 7.52,
    ridge: n.ridge,
    tan: n.tan,
    low: 3.13,
    high: 1.3,
    valley: 3.48,
    tint: tile,
    gutters: [false, false],
  })
  roof(k, {
    axis: 'u',
    at: s.at,
    from: at,
    to: 7.52,
    ridge: s.ridge,
    tan: s.tan,
    low: 1.3,
    high: 4.05,
    tint: tile,
    gutters: [false, true],
  })
  k.box(4.45, n.ridge - n.tan * 3.13 - 0.07, n.at - 3.13, 6.1, 0.12, 0.13, 'metal:#252725')
  // Green copper flat between the two rear ridges.
  flat(k, -0.8, 7.3, -1.85, 0.85, 8.5, 'matte:#64897c')
  for (let i = 1; i < 9; i++) k.box(-0.8 + i * 0.9, 8.52, -0.5, 0.035, 0.04, 2.6, 'matte:#56796d')
  roof(k, {
    axis: 'u',
    at: west.at,
    from: -7.27,
    to: -3,
    ridge: west.ridge,
    tan: west.tan,
    low: 2.73,
    high: 2.73,
    tint: tile,
  })
}

function north(k: Kit) {
  face(k, [7.22, -5.65], [-6.27, -5.75], (w) => {
    const at = (u: number) => 0.475 - u,
      eave = rear[0].ridge - rear[0].tan * 2.85 - 0.03,
      foot = main.ridge - main.tan * 4.07 - 0.03
    const join = main.at + (main.ridge - 0.03 - eave) / main.tan
    const top: Vec2[] = (
      [
        [7.22, eave],
        [join, eave],
        [main.at, main.ridge - 0.03],
        [-6.27, foot],
      ] as Vec2[]
    ).map(([u, y]) => [at(u), y])
    wall(
      k,
      w,
      low,
      top,
      [
        above(at(-4.55), 1.2),
        above(at(-1.05), 1.2),
        { x: at(-2.6), w: 2.35, sill: 5.78, head: 6.5, look: 'casement', nx: 5, ny: 2 },
        { x: at(2.9), w: 1.75, sill: 1.05, head: 2.5, rise: 0.18, look: 'casement', nx: 3, ny: 3 },
        { x: at(-0.35), w: 0.6, sill: 1.35, head: 2.2, look: 'casement', nx: 1, ny: 2 },
        { x: at(-5.3), w: 0.75, sill: 1.1, head: 2.3, look: 'casement', nx: 2, ny: 2 },
      ],
      skin,
      [light(at(-2.75), 2.1, 0.06, 2.4, 0, 0.12, reveal)]
    )
    // Front door between two side lights, under a flat hood.
    const x = at(-2.75)
    k.box(x, 1.23, -0.11, 2.1, 2.34, 0.03, white)
    door(k, x, 0.06, 1.08, 2.4, black, { glazed: 0.35 })
    for (const s of [-1, 1]) {
      k.box(x + s * 0.8, 1.55, -0.075, 0.36, 1.35, 0.02, 'glass:#39444c')
      for (const y of [1.2, 1.65]) k.box(x + s * 0.8, y, -0.06, 0.36, 0.025, 0.02, white)
      k.box(x + s * 1.02, 1.23, -0.04, 0.07, 2.34, 0.1, white)
      k.rod(x + s * 1.12, 2.12, 0.04, x + s * 1.12, 2.5, 0.6, 0.035, white, 5)
    }
    k.box(x, 2.58, 0.42, 2.7, 0.1, 0.92, white)
    k.box(x, 2.64, 0.42, 2.78, 0.03, 1, lead)
    k.at(at(main.at), 0, 0, 0, () => {
      timbered(k, between(0, main.ridge - 0.03, main.tan, main.at - join, 4.3), 6.72)
      k.box(0, up + 1.68, 0.06, 7.7, 0.13, 0.08, timber)
    })
    pipe(k, at(1.75), 5.7)
    pipe(k, at(-1.95), 5.2, 2.7)
  })
}

function front(k: Kit) {
  face(k, [-6.27, -5.75], [-6.27, 6.76], (w) => {
    const at = (v: number) => v - 0.505
    wall(
      k,
      w,
      low,
      main.ridge - main.tan * 4.07 - 0.08,
      [{ ...above(at(4.2), 0.95), head: 4.92 }, below(at(-4.6), 0.7)],
      skin
    )
    pipe(k, at(6.5), 4.8)
    pipe(k, at(-3.75), 4.8)
  })
  face(k, [-6.95, -3.5], [-6.95, 1.4], (w) => {
    const top = gable(w, 0, west.ridge - 0.03, west.tan)
    wall(k, w, low, top, [above(-1.3, 1), above(1.3, 1), below(-1.45, 0.6, 1), below(0.75, 0.8)], skin)
    timbered(k, top, 5.35)
  })
  for (const [a, b] of [
    [
      [-6.27, -3.5],
      [-6.95, -3.5],
    ],
    [
      [-6.95, 1.4],
      [-6.27, 1.4],
    ],
  ] as [Vec2, Vec2][])
    face(k, a, b, (w) => wall(k, w, low, 5.15, [], skin))
  // White bay window under a lead roof at the south end.
  const bay = fortyPlan.slice(1, 5)
  ;[1, 3, 1].forEach((n, i) => face(k, bay[i], bay[i + 1], (w) => bayFace(k, w, low, 0.8, 2.85, n, 3)))
  apron(
    k,
    [
      [-6.3, 2.55],
      [-7.05, 2.98],
      [-7.05, 5.42],
      [-6.3, 5.85],
    ],
    [
      [-6.29, 2.6],
      [-6.29, 5.8],
    ],
    3.16,
    0.3,
    lead
  )
}

function southAndEast(k: Kit) {
  face(k, [-6.27, 6.76], [1.8, 6.76], (w) => {
    const top = gable(w, main.at + 2.235, main.ridge - 0.03, main.tan)
    wall(
      k,
      w,
      low,
      top,
      [
        above(-1.9),
        above(1.8),
        { x: 0, w: 1.4, sill: 5.78, head: 6.5, look: 'casement', nx: 3, ny: 2 },
        below(-1.9, 1.7, 3),
        below(1.9, 1.1),
      ],
      skin
    )
    timbered(k, top, 6.72)
  })
  face(k, [1.8, 6.76], [1.8, 5.75], (w) => wall(k, w, low, 5.1, [], skin))
  face(k, [1.8, 5.75], [7.22, 5.75], (w) => {
    wall(k, w, low, 5.15, [above(-1.2), above(1.4), below(1.3, 1.6, 3)], skin, [
      light(-1.4, 1.35, 0.06, 2.35, 0, 0.1, reveal),
    ])
    door(k, -1.4, 0.06, 1.35, 2.35, white, { leaves: 2, glazed: 0.66 })
    pipe(k, 2.5, 4.7)
  })
  face(k, [7.22, 5.75], [7.22, -5.65], (w) => {
    const at = (v: number) => 0.05 - v,
      [n, s] = rear
    const top: Vec2[] = (
      [
        [5.75, s.ridge - s.tan * 3.75],
        [s.at, s.ridge],
        [0.9, 8.52],
        [-1.8, 8.52],
        [n.at, n.ridge],
        [-5.65, n.ridge - n.tan * 2.85],
      ] as Vec2[]
    ).map(([v, y]) => [at(v), y - 0.03])
    wall(
      k,
      w,
      low,
      top,
      [
        above(at(3.4)),
        above(at(0.9)),
        above(at(-3)),
        { x: at(2), w: 1.1, sill: 6.4, head: 7.4, look: 'casement', nx: 2, ny: 3 },
        { x: at(-2.8), w: 1.1, sill: 6.4, head: 7.4, look: 'casement', nx: 2, ny: 3 },
        below(at(3.3), 1.6, 3),
      ],
      skin
    )
    // The boards of the two gables meet in the valley.
    for (const [r, l, e] of [
      [s, 5.75, 0.62],
      [n, -1.52, -5.65],
    ] as [typeof n, number, number][]) {
      studs(k, between(at(r.at), r.ridge - 0.03, r.tan, at(r.at) - 3, at(r.at) + 3), 7.6, 0.04)
      k.at(0, 0, 0.27, 0, () => verge(k, between(at(r.at), r.ridge - 0.03, r.tan, at(l), at(e)), 0, black))
    }
  })
}

/** Low kitchen wing with tiles round a flat roof light. */
function kitchen(k: Kit) {
  const [u0, u1, v0, v1] = [5.5, 11.88, -7.6, -0.58],
    out = 0.25,
    eave = 2.72,
    inset = 1.5,
    top = 3.75
  const p = (u: number, y: number, v: number): Point => [u, y, v]
  const outer = [
      [u0 - out, v0 - out],
      [u1 + out, v0 - out],
      [u1 + out, v1 + out],
      [u0 - out, v1 + out],
    ],
    inner = [
      [u0 + inset, v0 + inset],
      [u1 - inset, v0 + inset],
      [u1 - inset, v1 - inset],
      [u0 + inset, v1 - inset],
    ]
  outer.forEach(([a, b], i) => {
    const j = (i + 1) % 4,
      ring = [
        p(a, eave, b),
        p(outer[j][0], eave, outer[j][1]),
        p(inner[j][0], top, inner[j][1]),
        p(inner[i][0], top, inner[i][1]),
      ]
    tiles(k, ring, tile)
    under(k, ring)
    k.rod(a, eave, b, inner[i][0], top, inner[i][1], 0.07, ridgeTile, 6)
  })
  flat(k, inner[0][0], inner[1][0], inner[0][1], inner[2][1], top + 0.02, 'matte:#dadcd7')
  for (const [a, b] of [
    [inner[0], inner[1]],
    [inner[1], inner[2]],
    [inner[2], inner[3]],
    [inner[3], inner[0]],
  ])
    k.rod(a[0], top + 0.04, a[1], b[0], top + 0.04, b[1], 0.06, 'matte:#8d9493', 4)
  face(k, [u1, v0], [u0, v0], (w) => {
    wall(k, w, low, 2.78, [below(-0.6, 0.9)], { plinth: 0.45 }, [light(1.9, 0.92, 0.05, 2.2, 0, 0.1, reveal)])
    door(k, 1.9, 0.05, 0.92, 2.2, '#d9b8ae')
    fill(k, { x: -2.3, w: 0.6, sill: 1.5, spring: 2.1, rise: 0 }, 0.012, moulded)
  })
  face(k, [u0, v0], [u0, -5.65], (w) => wall(k, w, low, 2.78))
  face(k, [7.22, v1], [u1, v1], (w) => wall(k, w, low, 2.78, [below(0.4, 1.5, 3)]))
  face(k, [u1, v1], [u1, v0], (w) => wall(k, w, low, 2.78, [below(-1.7, 1.1), below(1.7, 1.1)]))
  // Lead where the tiles meet the taller wall.
  quad(k, [7.24, 3.6, -0.4], [7.24, 3.6, -5.6], [7.24, 3.85, -5.6], [7.24, 3.85, -0.4], lead)
}
