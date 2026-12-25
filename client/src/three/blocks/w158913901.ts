import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pavePassage } from '../regional/chapelCourtGround'
import { north, passage, rangeLength } from '../regional/chapelCourtPlan'
import { block } from '../regional/chapelCourtStone'
import { archwayArms } from '../regional/johnsArms'
import {
  archHole,
  brickCornice,
  brickStack,
  casement,
  copperDormer,
  gutter,
  lanternPipe,
  maufeBrick,
  maufeStone,
  maufeTile,
  opening,
  plinthStone,
  roundArch,
  steel,
  steelLight,
  type Casement,
  type RoundArch,
  type Slope,
} from '../regional/maufe'
import { both, light, panel, pierced, pitch, quad, type Point } from '../regional/selwynStone'
import type { BuildingDetail } from './types'

// North range of Chapel Court, St John's College, by Edward Maufe, 1938 to 1940.
// Three storeys of brown brick below a steep tiled roof with copper dormers.
// A round stone arch under the carved college arms opens into North Court.
// Widths and heights were measured on the first photograph.
// https://www.geograph.org.uk/photo/7110295
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_chapel_court_03.JPG

const L = rangeLength,
  mid = L / 2,
  depth = 9.3
const eave = 9.62,
  slope: Slope = { z: 0.26, y: eave + 0.06, rise: 1.16 }
const ridge = { v: -depth / 2, y: slope.y + (slope.z + depth / 2) * slope.rise }
const pale = 'plaster:#cfc6b4'

/** Distances from the middle of the range. Both halves are alike. */
const end = 13.99,
  second = 10.12,
  stair = 7.05,
  first = 4.02
const wideLights = [1, 2.1, 1]
function windows(court: boolean): Casement[] {
  const rows: [number, number][] = [
    [1.52, 3.03],
    [4.6, 6.08],
    [7.5, 8.86],
  ]
  return rows.flatMap(([sill, head], floor) => [
    ...both.flatMap((s): Casement[] => [
      { x: mid + s * end, w: 2.38, sill, head },
      { x: mid + s * second, w: 3.04, sill, head, lights: wideLights },
      { x: mid + s * (s < 0 && floor ? first - 0.24 : first), w: 3.0, sill, head, lights: wideLights },
      // The back has small windows at the stairs instead of doors.
      ...(court
        ? []
        : [
            {
              x: mid + s * stair,
              w: 0.86,
              sill: sill + (floor ? -0.9 : 0.1),
              head: head - (floor ? 0.9 : 0),
              lights: [1],
            },
          ]),
    ]),
    ...(floor === 2
      ? [{ x: mid, w: 2.24, sill, head }]
      : court || !floor
        ? []
        : [{ x: mid, w: 2.24, sill, head }]),
  ])
}

const stairWindow = (x: number) => light(x, 1.38, 3.3, 8.86, 0, 0)
/** Stair window over a door in a moulded stone frame. */
function staircase(k: Kit, x: number) {
  const w = 1.42,
    low = 3.3,
    high = 8.88
  for (const s of both)
    k.box(x + s * (w / 2 - 0.055), (low + high) / 2, -0.06, 0.11, high - low, 0.18, maufeStone)
  k.box(x, high - 0.055, -0.057, w, 0.11, 0.19, maufeStone)
  steelLight(k, x - w / 2 + 0.11, x + w / 2 - 0.11, low, high - 0.11, -0.12, 2, 15, 1)
  // Door case with a thin slab for a hood.
  const half = 0.55,
    face = 0.34,
    top = 2.62
  for (const s of both) {
    const [l, r] = s < 0 ? [x - half - face, x - half] : [x + half, x + half + face]
    block(k, l, r, -0.35, 0.06, -0.12, top, maufeStone)
    block(k, s < 0 ? l : l + 0.06, s < 0 ? r - 0.06 : r, 0.05, 0.1, -0.12, top + 0.06, maufeStone)
    block(k, l - 0.02, r + 0.02, 0, 0.12, -0.12, 0.38, plinthStone)
  }
  block(k, x - half - face, x + half + face, -0.35, 0.06, top, 3.02, maufeStone)
  block(k, x - half - face + 0.06, x + half + face - 0.06, 0, 0.1, top + 0.12, top + 0.3, maufeStone)
  block(k, x - half - face - 0.06, x + half + face + 0.06, -0.1, 0.24, 3.0, 3.08, maufeStone)
  block(k, x - half - face - 0.14, x + half + face + 0.14, -0.1, 0.34, 3.08, 3.2, maufeStone)
  // Two glazed leaves with steel bars above a kicking plate.
  const z = -0.3
  panel(k, x - half, x + half, 0.02, top, z - 0.03, steel)
  for (const s of both) {
    const u = x + (s * half) / 2
    steelLight(k, u - half / 2 + 0.02, u + half / 2 - 0.02, 0.36, 2.1, z, 1, 5, s + 2)
    k.box(u, 0.2, z + 0.01, half - 0.06, 0.28, 0.05, '#3a2c22')
    k.box(x + s * 0.06, 1.1, z + 0.06, 0.03, 0.4, 0.05, 'metal:#9c8a5e')
  }
  steelLight(k, x - half + 0.02, x + half - 0.02, 2.16, top - 0.03, z, 3, 1, 3)
  k.box(x, 0, -0.1, 2 * half + 0.1, 0.1, 0.66, plinthStone)
}

const gate: RoundArch = {
  x: mid,
  w: passage.half * 2,
  foot: -0.4,
  spring: 3.36,
  face: 0.5,
  depth: 0.75,
}

/** One long front with its cornice, dormers, stacks and half of the roof. */
function front(k: Kit, foot: number, court: boolean) {
  const holes = windows(court)
  const doors = court ? both.map((s) => mid + s * stair) : []
  pierced(k, 0, L, foot, eave - 0.1, maufeBrick, [
    ...holes.map(opening),
    ...doors.map(stairWindow),
    ...doors.map((x) => light(x, 1.7, foot, 3.04, 0, 0)),
    archHole(gate),
  ])
  for (const w of holes) casement(k, w)
  for (const x of doors) staircase(k, x)
  roundArch(k, { ...gate, foot })
  // Rounded stones guard the feet of the arch.
  for (const s of both) k.cyl(mid + s * (passage.half - 0.08), 0.18, 0.1, 0.1, 0.19, 0.92, plinthStone, 12)
  if (court) archwayArms(k, mid, 4.76, 0.05, maufeStone, 'stone:#c4b28d')
  else k.box(mid, 4.98, 0.1, 0.36, 0.62, 0.16, maufeStone)
  // Stone band above two courses of brick, broken at the doors.
  const breaks = [
    ...doors.map((x) => [x - 0.89, x + 0.89]),
    [mid - passage.half - 0.53, mid + passage.half + 0.53],
  ]
  let from = 0
  for (const [a, b] of [...breaks.sort((p, q) => p[0] - q[0]), [L, L]]) {
    k.box((from + a) / 2, 0.52, 0.02, a - from, 0.29, 0.07, plinthStone)
    k.box((from + a) / 2, (foot + 0.38) / 2, 0.01, a - from, 0.38 - foot, 0.05, maufeBrick)
    from = b
  }
  brickCornice(k, 0, L, eave - 0.6)
  gutter(k, 0, L, eave + 0.02, slope.z + 0.08)
  quad(k, [L, eave - 0.05, 0.2], [0, eave - 0.05, 0.2], [0, eave - 0.05, 0], [L, eave - 0.05, 0], '#4b3830')
  for (const s of both) lanternPipe(k, mid + s * 12.25, 0, 8.72)
  // Roof, with the valleys towards both neighbouring ranges.
  const a: Point = [0, slope.y, slope.z],
    b: Point = [L, slope.y, slope.z],
    c: Point = [L, ridge.y, ridge.v],
    d: Point = [0, ridge.y, ridge.v],
    run = slope.z - ridge.v
  pitch(k, a, b, c, d, maufeTile)
  const up = Math.hypot(run, ridge.y - slope.y)
  k.tri(b, [L + run, ridge.y, ridge.v], c, maufeTile, [
    [L, 0],
    [L + run, up],
    [L, up],
  ])
  k.tri(a, d, [-run, ridge.y, ridge.v], maufeTile, [
    [0, 0],
    [0, up],
    [-run, up],
  ])
  for (const s of both)
    for (const [x, w] of [
      [13.45, 2.32],
      [9.72, 2.66],
      [6.5, 1.32],
      [3.34, 2.6],
    ])
      copperDormer(k, mid + s * x, w, 10.28, 11.72, slope)
  copperDormer(k, mid, 2.08, 10.28, 11.72, slope)
}

function archway(k: Kit) {
  const { half } = passage
  const [l, r] = [mid - half, mid + half],
    spring = gate.spring,
    n = 10
  // Brick sides and a plastered barrel vault.
  const deep = depth - 1.5
  k.at(l, 0, -depth / 2, Math.PI / 2, () => panel(k, -deep / 2, deep / 2, -0.4, spring, 0, maufeBrick))
  k.at(r, 0, -depth / 2, -Math.PI / 2, () => panel(k, -deep / 2, deep / 2, -0.4, spring, 0, maufeBrick))
  const at = (i: number, z: number): Point => {
    const t = Math.PI * (1 - i / n)
    return [mid + half * Math.cos(t), spring + half * Math.sin(t), z]
  }
  for (let i = 0; i < n; i++)
    for (const [from, to] of [
      [-0.7, -depth / 2],
      [-depth / 2, 0.7 - depth],
    ]) {
      const lit = (z: number) => (z === -depth / 2 ? 0.5 : 0.8)
      quad(k, at(i + 1, from), at(i, from), at(i, to), at(i + 1, to), pale, undefined, [lit(from), lit(to)])
    }
  k.box(mid, spring + half - 0.22, -depth / 2, 0.24, 0.3, 0.24, 'light:#f3e3bd')
}

export default {
  id: 'w158913901',
  name: "Chapel Court, St John's College",
  partOf: 'w158913951',
  view: [-20, -517.7, -11.2, -533.8, 5.5],
  mass(k) {
    const foot = k.scope === 'building' ? -0.12 : -0.45
    if (k.scope === 'district') pavePassage(k)
    k.at(north.x, 0, north.z, north.yaw, () => {
      front(k, foot, true)
      archway(k)
      k.at(L, 0, -depth, Math.PI, () => front(k, foot, false))
      k.box(mid, ridge.y + 0.02, ridge.v, L + 2 * (slope.z - ridge.v), 0.12, 0.24, '#5f5048')
      for (const s of both) {
        brickStack(k, mid + s * 11.18, ridge.v + 0.15, 1.02, 2.1, ridge.y, 17.5, slope)
        brickStack(k, mid + s * 1.7, ridge.v + 0.3, 0.84, 1.5, ridge.y, 17.5, slope)
        // Party walls, seen where a neighbour stands lower.
        k.at(s < 0 ? 0 : L, 0, 0, (s * Math.PI) / 2, () => {
          const [l, r] = s > 0 ? [0, depth] : [-depth, 0]
          pierced(
            k,
            l,
            r,
            foot,
            [
              [l, eave],
              [(l + r) / 2, ridge.y - 0.1],
              [r, eave],
            ],
            maufeBrick
          )
        })
      }
    })
    return true
  },
} satisfies BuildingDetail
