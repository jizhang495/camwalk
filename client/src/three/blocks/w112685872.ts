import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { light } from '../regional/selwynStone'
import { tiles } from '../regional/selwynRange'
import { thirtyEight, thirtyEightPlan } from '../regional/westRoadHousesPlan'
import {
  bayFace,
  between,
  black,
  cast,
  door,
  face,
  flat,
  gable,
  lead,
  type Pane,
  pipe,
  reveal,
  roof,
  type Skin,
  stack,
  studs,
  under,
  verge,
  wall,
  white,
} from '../regional/westRoadHouses'
import type { Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 38 Grange Road, a Selwyn College house beside no. 40 and built like it. Two
// views from the air show only parts: roughcast over brick, black studs, white
// casements and dark red tiles, https://www.sel.cam.ac.uk/contact/college-plan-and-directions
// (undated) and https://www.sel.cam.ac.uk/node/5626 (2017 by its file name).
// The plan with its bay and bow comes from the map and the heights from the 2022
// surface. Most openings, the doors and the stacks are estimates. No source for the
// architect or the date was found.
const tile = 'slate:#a3827a',
  low = -0.35,
  up = 3.4
const main = { at: -1.9, ridge: 9.8, tan: 1.16 },
  rear = [
    { at: -2.75, ridge: 9.78, tan: 1.2 },
    { at: 2.8, ridge: 9.78, tan: 1.4 },
  ]
const skin: Skin = { upper: { from: up, tint: cast, out: 0.04 }, plinth: 0.55 }
const above = (x: number, w = 1.1, nx = 2): Pane => ({
    x,
    w,
    sill: 3.72,
    head: 5,
    look: 'casement',
    nx,
    ny: 3,
  }),
  below = (x: number, w = 1.1, nx = 2): Pane => ({ x, w, sill: 0.95, head: 2.45, look: 'casement', nx, ny: 3 })
function timbered(k: Kit, line: Vec2[], foot: number) {
  studs(k, line, foot, 0.04)
  k.at(0, 0, 0.27, 0, () => verge(k, line, 0, black))
}

const model: BuildingDetail = {
  id: thirtyEight.id,
  name: '38 Grange Road',
  view: [-826.4, 257, -812.6, 259, 4.2],
  eaves: 5.35,
  roofRise: 4.45,
  mass(k) {
    k.at(thirtyEight.at[0], 0, thirtyEight.at[1], thirtyEight.turn, () => {
      roofs(k)
      walls(k)
      bays(k)
      lowWing(k)
      stack(k, 0.3, -2.75, 9.1, 12.2, 1.5, 0.85, [4, 1])
      stack(k, 1.4, 2.6, 9.1, 12.4, 1.5, 0.85, [4, 1])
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
    from: -6.6,
    to: 6.92,
    ridge,
    tan,
    low: 4.1,
    high: 3.27,
    tint: tile,
    gutters: [true, true],
  })
  // The north gable comes down farther to the east than the rest.
  roof(k, {
    axis: 'v',
    at,
    from: -6.6,
    to: -5,
    ridge: ridge - 0.004,
    tan,
    low: 0.01,
    high: 3.7,
    tint: tile,
    gutters: [false, false],
  })
  const [n, s] = rear
  roof(k, {
    axis: 'u',
    at: n.at,
    from: at,
    to: 5.88,
    ridge: n.ridge,
    tan: n.tan,
    low: 3.83,
    high: 1.3,
    valley: 3.65,
    tint: tile,
    gutters: [false, false],
  })
  roof(k, {
    axis: 'u',
    at: s.at,
    from: at,
    to: 5.88,
    ridge: s.ridge,
    tan: s.tan,
    low: 1.3,
    high: 3.2,
    tint: tile,
    gutters: [false, true],
  })
  k.box(3.9, n.ridge - n.tan * 3.83 - 0.07, n.at - 3.83, 4, 0.12, 0.13, 'metal:#252725')
  flat(k, -0.5, 5.66, -1.75, 1.9, 8.55, 'matte:#7c8283')
}

function walls(k: Kit) {
  const west = main.ridge - main.tan * 3.8 - 0.03
  face(k, [5.58, -6.28], [-5.7, -6.28], (w) => {
    const at = (u: number) => -0.06 - u,
      eave = rear[0].ridge - rear[0].tan * 3.53 - 0.03
    const join = main.at + (main.ridge - 0.03 - eave) / main.tan
    const top: Vec2[] = (
      [
        [5.58, eave],
        [join, eave],
        [main.at, main.ridge - 0.03],
        [-5.7, west],
      ] as Vec2[]
    ).map(([u, y]) => [at(u), y])
    wall(
      k,
      w,
      low,
      top,
      [
        above(at(-3.7), 1.15),
        above(at(-0.2), 1.15),
        above(at(3.4), 1),
        { x: at(main.at), w: 1.5, sill: 5.75, head: 6.55, look: 'casement', nx: 3, ny: 2 },
        below(at(-3.9), 0.9),
        below(at(3.3), 1.5, 3),
        { x: at(0.4), w: 0.6, sill: 1.3, head: 2.2, look: 'casement', nx: 1, ny: 2 },
      ],
      skin,
      [light(at(-1.6), 1.1, 0.06, 2.4, 0, 0.1, reveal)]
    )
    door(k, at(-1.6), 0.06, 1.1, 2.4, black, { fan: 0.3, glazed: 0.35 })
    k.box(at(-1.6), 2.58, 0.36, 1.8, 0.1, 0.8, white)
    for (const s of [-1, 1])
      k.rod(at(-1.6) + s * 0.75, 2.1, 0.04, at(-1.6) + s * 0.75, 2.5, 0.55, 0.035, white, 5)
    k.at(at(main.at), 0, 0, 0, () =>
      timbered(k, between(0, main.ridge - 0.03, main.tan, main.at - join, 4.05), 6.7)
    )
    pipe(k, at(1.75), 5.4)
  })
  face(k, [-5.7, -6.28], [-5.7, 6.6], (w) => {
    const at = (v: number) => v - 0.16
    wall(
      k,
      w,
      low,
      west - 0.05,
      [above(at(-3.4), 1.3, 3), above(at(2.25), 1.7, 3), above(at(5.4), 0.8), below(at(-3.4), 1.6, 3)],
      skin
    )
    pipe(k, at(-0.3), 5.1)
  })
  face(k, [-5.7, 6.6], [1.07, 6.6], (w) => {
    const top = gable(w, main.at + 2.315, main.ridge - 0.03, main.tan)
    wall(
      k,
      w,
      low,
      top,
      [
        above(-1.6, 1.15),
        above(1.7, 1.15),
        { x: 0.4, w: 1.5, sill: 5.75, head: 6.55, look: 'casement', nx: 3, ny: 2 },
        below(0.2, 2.1, 4),
      ],
      skin
    )
    timbered(k, top, 6.7)
  })
  face(k, [1.07, 6.6], [1.07, 5.7], (w) => wall(k, w, low, 6.3, [], skin))
  face(k, [1.07, 5.7], [5.58, 5.7], (w) => {
    wall(k, w, low, 5.68, [above(-0.85, 1.5, 3), above(1.45, 0.8)], skin)
    pipe(k, 2.05, 5.2)
  })
  face(k, [5.58, 5.7], [5.58, -6.28], (w) => {
    const at = (v: number) => -0.29 - v,
      [n, s] = rear
    const top: Vec2[] = (
      [
        [5.7, s.ridge - s.tan * 2.9],
        [s.at, s.ridge],
        [1.92, 8.55],
        [-1.72, 8.55],
        [n.at, n.ridge],
        [-6.28, n.ridge - n.tan * 3.53],
      ] as Vec2[]
    ).map(([v, y]) => [at(v), y - 0.03])
    wall(
      k,
      w,
      low,
      top,
      [
        above(at(3.4), 1.3, 3),
        above(at(0.5), 0.8),
        above(at(-3), 0.9),
        { x: at(2.8), w: 1.1, sill: 6.2, head: 7.2, look: 'casement', nx: 2, ny: 3 },
        { x: at(-2.75), w: 1.1, sill: 6.2, head: 7.2, look: 'casement', nx: 2, ny: 3 },
        below(at(3), 1.6, 3),
      ],
      skin
    )
    // The boards of the two gables meet in the valley.
    for (const [r, l, e] of [
      [s, 5.7, 1.65],
      [n, -1.45, -6.28],
    ] as [typeof n, number, number][]) {
      studs(k, between(at(r.at), r.ridge - 0.03, r.tan, at(r.at) - 2.5, at(r.at) + 2.5), 7.5, 0.04)
      k.at(0, 0, 0.27, 0, () => verge(k, between(at(r.at), r.ridge - 0.03, r.tan, at(l), at(e)), 0, black))
    }
  })
}

/** The canted bay towards Grange Road and the round bow on the south side. */
function bays(k: Kit) {
  const p = thirtyEightPlan
  const west = [p[19], p[20], p[21], p[22], p[0], p[1], p[2]],
    south = p.slice(5, 12)
  for (const [line, sill, head] of [
    [west, 0.75, 2.75],
    [south, 0.45, 2.7],
  ] as [Vec2[], number, number][]) {
    line.slice(1).forEach((b, i) => face(k, line[i], b, (w) => bayFace(k, w, low, sill, head, 1, 3)))
    // A lead roof in facets, falling from the wall.
    const a = line[0],
      z = line[line.length - 1],
      mid: Vec2 = [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2]
    const out = ([u, v]: Vec2): Vec2 => {
      const d = Math.hypot(u - mid[0], v - mid[1])
      return [u + ((u - mid[0]) / d) * 0.14, v + ((v - mid[1]) / d) * 0.14]
    }
    line.slice(1).forEach((b, i) => {
      const [c, d] = [out(line[i]), out(b)]
      k.tri([c[0], head + 0.31, c[1]], [d[0], head + 0.31, d[1]], [mid[0], head + 0.6, mid[1]], lead)
      k.rod(d[0], head + 0.33, d[1], mid[0], head + 0.61, mid[1], 0.02, 'matte:#59626a', 4)
    })
  }
}

function lowWing(k: Kit) {
  const q = (u: number, y: number, v: number): Point => [u, y, v]
  // Lean-to beside the house, and a hipped range behind it.
  const lean = [q(5.6, 4.25, -6.5), q(8, 2.9, -6.5), q(8, 2.9, -0.32), q(5.6, 4.25, -0.32)]
  tiles(k, lean, tile)
  under(k, lean)
  roof(k, {
    axis: 'u',
    at: -1.78,
    from: 6.4,
    to: 11.35,
    ridge: 3.95,
    tan: 0.72,
    low: 1.49,
    high: 1.49,
    tint: tile,
    hip: [0, 1.5],
  })
  k.box(8.02, 2.83, -4.9, 0.13, 0.12, 3.2, 'metal:#252725')
  face(k, [7.78, -6.28], [5.58, -6.28], (w) =>
    wall(
      k,
      w,
      low,
      [
        [-w / 2, 2.98],
        [w / 2, 4.2],
      ],
      [below(-0.1, 0.9)],
      { plinth: 0.45 }
    )
  )
  face(k, [7.78, -3.02], [7.78, -6.28], (w) => {
    wall(k, w, low, 2.98, [], { plinth: 0.45 }, [light(0.2, 0.92, 0.05, 2.15, 0, 0.1, reveal)])
    door(k, 0.2, 0.05, 0.92, 2.15, '#3f5147')
  })
  face(k, [11.1, -3.02], [7.78, -3.02], (w) => wall(k, w, low, 2.98, [below(0, 1.1)], { plinth: 0.45 }))
  face(k, [11.1, -0.54], [11.1, -3.02], (w) => wall(k, w, low, 2.98, [below(0, 0.9)], { plinth: 0.45 }))
  face(k, [5.58, -0.54], [11.1, -0.54], (w) =>
    wall(
      k,
      w,
      low,
      [
        [-w / 2, 4.2],
        [-w / 2 + 2.2, 2.98],
        [w / 2, 2.98],
      ],
      [below(-0.3, 1.1), below(1.6, 1.1)],
      { plinth: 0.45 }
    )
  )
}
