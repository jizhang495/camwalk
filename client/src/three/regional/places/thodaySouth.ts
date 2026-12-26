import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { broadTree } from '../castleEndTrees'
import { kerbside, walk, type Kerbside } from '../kerbside'
import { parkedCar, streetParking } from '../parking'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import {
  aprons,
  bays,
  bed,
  bollards,
  cabinet,
  cars,
  closed,
  dropped,
  east,
  gates,
  kerbAt,
  lamps,
  lines,
  markers,
  mouths,
  on,
  onto,
  pipe,
  sign,
  trees,
  west,
  type Edge,
} from './plans/thodaySouth'

// The surface of Thoday Street south of St Philip's Road and what stands on it.
// Photographs:
// - tarmac pavements, cars half on them inside white marks, a grey lamp column and the
//   fluted pipe on the kerb before School Court, double yellow lines beside it:
//   https://www.geograph.org.uk/photo/6499520 (5 June 2020)
// - lamp against the front of 20 and the cabinet beside it, marks before 8 to 12:
//   https://capturingcambridge.org/romsey/thoday-street/ (September 2021)
// - name plate on 39:
//   https://www.geograph.org.uk/photo/4956311 (19 February 2016)
// - yellow marker posts beside black bollards with red bands at the crossing, and the
//   no-entry sign of St Philip's Road beside 39: the same photograph and
//   https://www.geograph.org.uk/photo/5688452 (22 February 2018)
// - no-entry sign at the Mill Road corner:
//   https://www.geograph.org.uk/photo/5644223 (5 January 2018)
// Estimated: the other lamps, the ends of bays and yellow lines, which bays are taken, the
// bed before 70 and the boards that close the gaps between the homes.
const way = 'w143755564'
const yellow = 'marking:#cbb057',
  pale = 'marking:#d3d1c8',
  steel = 'metal:#8d9292',
  iron = 'enamel:#99a28d'

const side = (edge: Edge, drives: Vec2[]): Kerbside => ({
  line: edge.map(([s, kerb, back]) => [s, kerb, kerb, back]),
  open: mouths,
  drives,
})

/** Strips along one side, `inset` metres into the road from the kerb, in whatever pieces its line has. */
function along(
  k: Kit,
  which: -1 | 1,
  from: number,
  to: number,
  inset: number,
  wide: number,
  finish: string,
  y = -0.003
) {
  const edge = which > 0 ? west : east
  const f = region.roads.find((road) => road.id === way)!
  let start = 0
  for (let i = 0; i < f.points.length - 1; i++) {
    const section = roadSection(f, i),
      end = start + section.d,
      [a, b] = [Math.max(from, start), Math.min(to, end)]
    const cuts = [a, ...edge.map((p) => p[0]).filter((s) => s > a && s < b), b]
    if (b > a)
      cuts.slice(1).forEach((q, j) => {
        const p = cuts[j],
          t = (p - start) / section.d,
          u = (q - start) / section.d
        const at = (out: number): Vec2 => [which * (kerbAt(edge, p) - out), which * (kerbAt(edge, q) - out)]
        strip(k, section, at(inset - wide / 2), at(inset + wide / 2), finish, y, t, u)
      })
    start = end
  }
}
/** Height of the pavement over the ground, as in kerbside.ts. */
const pavement = (r: number) => (r < 2.95 ? 0.018 : 0.03 + (0.036 * (r - 2.95)) / 1.48)

/** Upright boards from one map point to another. */
function planks(k: Kit, a: Vec2, b: Vec2, high: number, tints: string[]) {
  const w = length(a, b),
    n = Math.max(2, Math.round(w / 0.15))
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < n; i++)
      k.box(
        ((i + 0.5) * w) / n,
        high / 2 - 0.03,
        i % 2 ? 0.012 : 0,
        w / n + 0.01,
        high - (i % 3) * 0.008,
        0.022,
        tints[(i * 5 + (i >> 2)) % tints.length]
      )
  })
}
const boards = [
  ['#6b5a49', '#63533f', '#735f4b'],
  ['#5d4436', '#553d31', '#654b3b'],
  ['#3d4a41', '#384439', '#424f45'],
]

/** Draw something upright at a place in the street. X runs along it to the south, Z to the west. */
function standing(k: Kit, at: Vec2, s: number, draw: () => void) {
  const [dx, dz] = on(s, 0).along
  rigid(k, k.ground(...at), () => k.at(at[0], 0, at[1], Math.atan2(-dz, dx), draw))
}

function lamp(k: Kit, s: number, r: number) {
  const over = (v: number) => -Math.sign(r) * v
  standing(k, on(s, r).at, s, () => {
    k.cyl(0, 0.6, 0, 0.066, 0.07, 1.28, '#98a1a4', 10)
    k.cyl(0, 3.4, 0, 0.036, 0.046, 4.5, '#98a1a4', 10)
    k.box(0, 5.72, over(0.3), 0.17, 0.075, 0.74, '#a9b1b2')
    k.box(0, 5.675, over(0.38), 0.12, 0.02, 0.46, '#e8e6da')
    k.cyl(0, 5.79, over(0.12), 0.03, 0.03, 0.07, '#33363a', 7)
  })
}

/** Stump of a ventilating pipe of the sewers: a moulded foot, flutes and a collar. */
function stench(k: Kit) {
  standing(k, pipe, 109, () => {
    k.cyl(0, 0.06, 0, 0.19, 0.2, 0.2, iron, 14)
    k.cyl(0, 0.19, 0, 0.15, 0.185, 0.07, iron, 14)
    k.cyl(0, 0.25, 0, 0.165, 0.165, 0.05, iron, 14)
    k.cyl(0, 0.63, 0, 0.113, 0.128, 0.74, 'enamel:#7f8874', 12)
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6,
        [x, z] = [Math.cos(a), Math.sin(a)]
      k.rod(x * 0.128, 0.27, z * 0.128, x * 0.113, 1, z * 0.113, 0.016, iron, 5)
    }
    k.cyl(0, 1.02, 0, 0.15, 0.125, 0.06, iron, 14)
    k.cyl(0, 1.09, 0, 0.165, 0.165, 0.05, iron, 14)
    k.cyl(0, 1.15, 0, 0.13, 0.15, 0.07, iron, 14)
    k.cyl(0, 1.187, 0, 0.1, 0.1, 0.01, '#3a3d38', 12)
  })
}

/** Ribbed steel box with a lid. */
function box(k: Kit) {
  const { s, r, wide, high } = cabinet,
    deep = Math.abs(r[1] - r[0])
  standing(k, on(s, (r[0] + r[1]) / 2).at, s, () => {
    k.box(0, high / 2 - 0.04, 0, wide - 0.03, high, deep - 0.03, 'enamel:#85776c')
    k.box(0, high - 0.03, 0, wide, 0.05, deep, 'enamel:#8f8176')
    k.box(0, 0.02, 0, wide, 0.12, deep, 'enamel:#6f635a')
    // The doors with their slats face the road, to the west.
    for (const x of [-1, 1])
      for (let i = 0; i < 6; i++)
        k.box(
          (x * wide) / 4 - x * 0.006,
          0.17 + i * 0.105,
          deep / 2 - 0.008,
          wide / 2 - 0.06,
          0.05,
          0.02,
          '#94867b'
        )
  })
}

function noEntry(k: Kit) {
  const [dx, dz] = on(196, 0).along
  // The disc faces Mill Road.
  rigid(k, k.ground(...sign), () =>
    k.at(sign[0], 0, sign[1], Math.atan2(dx, dz), () => {
      k.cyl(0, 1.35, 0, 0.038, 0.038, 2.75, steel, 8)
      k.cyl(0, 2.42, 0.05, 0.31, 0.31, 0.012, '#c0262b', 24, Math.PI / 2)
      k.box(0, 2.42, 0.06, 0.46, 0.1, 0.006, '#f3f4f4')
    })
  )
}

/** Marker posts, bollards and the sign at the crossing. The posts are flat, with a point at the foot. */
function crossing(k: Kit) {
  const amber = 'enamel:#d99a1c',
    black = 'enamel:#1e2122'
  // The first faces up and down St Philip's Road, the second the cars that come from the east.
  for (const [i, [x, z]] of markers.entries())
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, i ? 1.28 : 0.5, () => {
        k.box(0, 0.02, 0, 0.42, 0.08, 0.26, '#8f918d')
        k.cyl(0, 0.16, 0, 0.05, 0.07, 0.26, black, 8)
        for (const [from, to, wide] of [
          [0.22, 0.34, 0.16],
          [0.34, 0.46, 0.27],
          [0.46, 1.02, 0.36],
          [1.02, 1.1, 0.29],
          [1.1, 1.15, 0.17],
        ]) {
          k.box(0, (from + to) / 2, 0, wide + 0.03, to - from, 0.1, black)
          k.box(0, (from + to) / 2, 0, wide - 0.02, to - from, 0.13, amber)
        }
      })
    )
  for (const [x, z] of bollards)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, 0, () => {
        k.cyl(0, 0.36, 0, 0.082, 0.1, 0.84, black, 10)
        k.cyl(0, 0.84, 0, 0.084, 0.084, 0.13, '#b8322c', 10)
        k.cyl(0, 0.94, 0, 0.1, 0.1, 0.09, black, 10)
        k.cyl(0, 1.0, 0, 0.055, 0.095, 0.05, black, 10)
      })
    )
  const [x, z] = closed
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 1.28, () => {
      k.cyl(0, 1.35, 0, 0.038, 0.038, 2.75, steel, 8)
      k.box(0, 2.42, 0.045, 0.66, 0.66, 0.012, '#eceded')
      k.cyl(0, 2.42, 0.054, 0.3, 0.3, 0.008, '#c0262b', 24, Math.PI / 2)
      k.box(0, 2.42, 0.062, 0.46, 0.1, 0.006, '#f3f4f4')
    })
  )
}

/** Street name on the front of 39 beside the corner, between the red courses. */
function name(k: Kit) {
  const [a, b]: Vec2[] = [
      [1992.2, 610.9],
      [2015.1, 553.3],
    ],
    d = length(a, b),
    at = 1 - 0.73 / d,
    [x, z] = [a[0] + (b[0] - a[0]) * at, a[1] + (b[1] - a[1]) * at]
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(a, b), () => {
      k.box(0, 3, 0.02, 1.3, 0.16, 0.024, '#e9e7df')
      k.sign(0, 3, 0.034, 1.26, 0.14, 'THODAY STREET', '#efeee8', '#1f2021', 0, { border: false })
    })
  )
}

/** Kerbed bed with low shrubs round its tree. */
function planter(k: Kit) {
  const {
    s: [s0, s1],
    r: [r0, r1],
  } = bed
  const corners = [on(s0, r1).at, on(s1, r1).at, on(s1, r0).at, on(s0, r0).at]
  terrain(k, () => {
    k.convexGround(corners, 0.13, 'soil:#6a5a49')
    corners.forEach((a, i) => {
      const b = corners[(i + 1) % 4],
        w = length(a, b)
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        const n = Math.round(w / 0.9)
        for (let j = 0; j < n; j++)
          k.box(((j + 0.5) * w) / n, 0.08, 0, w / n - 0.012, 0.2, 0.14, j % 2 ? '#a7a299' : '#9e998f')
      })
    })
  })
  const greens = [foliage('#46613a'), foliage('#5d7a3a')]
  ;[
    [0.4, 0.36],
    [0.4, 0.76],
    [1.8, 0.36],
    [1.8, 0.76],
  ].forEach(([s, r], i) => {
    const [x, z] = on(s0 + s, r0 - r).at
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0.1, z], 0.86, 0.5 + (i % 3) * 0.07, greens[i % 2], {
        size: 0.27,
        cards: 48,
        seed: i * 1.7,
      })
    )
  })
}

const place: Place = {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, 1, side(west, dropped.west))
    kerbside(k, f, index, section, -1, side(east, dropped.east))
    streetParking(k, f.id, index)
  },
  *paint(k) {
    terrain(k, () => {
      for (const [which, from, to] of lines)
        for (const inset of [0.2, 0.33]) along(k, which, from, to, inset, 0.05, yellow)
      for (const [which, from, to] of bays) {
        const over = which > 0 ? onto.west : onto.east
        for (let s = from; s < to - 0.5; s += 2) {
          along(k, which, s, s + 0.95, 2.05 - over, 0.07, pale)
          // The inner edge of each bay is marked on the pavement.
          const r = kerbAt(which > 0 ? west : east, s) + over + 0.12
          along(k, which, s + 0.2, s + 0.75, -over - 0.12, 0.06, pale, pavement(r) + 0.004)
        }
      }
      // Where the kerb ends, the pavement meets the road without it.
      for (const [from, to] of mouths)
        for (const which of [-1, 1] as const) along(k, which, from, to, -0.065, 0.16, walk, -0.02)
      for (const corners of aprons) k.convexGround(corners, 0.025, walk)
    })
    yield
    for (const car of cars) {
      terrain(k, () => parkedCar(k, car))
      yield
    }
    planter(k)
    for (const tree of trees) {
      broadTree(k, {
        ...tree,
        clear: 2.6,
        limbs: 14,
        sprays: 44,
        size: 0.8,
        tints: ['#6f8a48', '#5f7a3e', '#7c9652', '#557038'],
        bark: '#75695a',
      })
      yield
    }
    for (const [s, r] of lamps) lamp(k, s, r)
    stench(k)
    box(k)
    noEntry(k)
    crossing(k)
    name(k)
    yield
    terrain(k, () =>
      gates.forEach(([, from, to, high], i) =>
        planks(k, on(...from).at, on(...to).at, high, boards[i % boards.length])
      )
    )
  },
}
export default place
