import type { Feature, Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { climber } from '../defrevilleParts'
import { arrow, cycle } from '../madingleyFurniture'
import { front, shopDoor, shopGround, shopRoof, upperCorner } from '../catharineShops'
import { coat, panel } from '../homeFinish'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'
import { along, pave, shrub } from '../placeParts'
import { roadSection } from '../roadSection'
import {
  bed,
  beside64,
  bollards,
  corner64,
  court,
  fence,
  kerb,
  lamps,
  marker,
  north,
  on,
  plates,
  pollard,
  sign,
  vent,
  yard,
} from './plans/catharineSouth'

// The things in Catharine Street south of St Philip's Road which are not houses.
//
// Sewer vent in front of 16 and 18, marked bays half on the pavement, lamps at 19
// and 28, and ivy between 30 and 32: https://www.geograph.org.uk/photo/6501988
// (8 June 2020) and https://www.geograph.org.uk/photo/8058106 (27 May 2025).
// Blue plates, and the yard beside 6 with its pollard, fence and marker post:
// https://www.geograph.org.uk/photo/5999612 (13 December 2018), and the lines at Mill
// Road: https://www.geograph.org.uk/photo/6927590 (3 October 2020).
// Yellow lines, cycle mark and lamp by 12:
// https://capturingcambridge.org/romsey/catharine-street/8-catharine-street/ and
// the sign and lamp near 64: .../catharine-street/64-catharine-street/ (both
// online by September 2021). The bed beside 69 follows the one at Sedgwick
// Street in https://www.geograph.org.uk/photo/7638895 (28 October 2023) and a
// tree in the height survey of 11 December 2019.
// Estimated: places along the street within about 2 m, the last lamp on the west
// side, the length of the bays, the size and plants of the bed, and the depth of the
// yard, which is level and open in the height survey.
const steel = '#8f989a',
  yellow = 'marking:#c9ac50',
  chalk = 'marking:#cfcdc4',
  rust = '#8d5a36',
  cream = '#cbb98f'

type Line = [way: string, side: -1 | 1, from: number, to: number]
const double: Line[] = [
  ['w143755554', 1, 9, 51.4],
  ['w143755554', -1, 9, 33],
  ['w582485527', 1, 0, 33],
]
/** Marked bays: side, from and to in metres along the street. */
const bays: [side: -1 | 1, from: number, to: number][] = [
  [1, 41.5, 87.5],
  [1, 92, 135.5],
  [-1, 9.5, 29.5],
  [-1, 33.5, 60],
  [-1, 70, 131.5],
]
/** Tarmac from the back of the pavement to the fronts, which stand up to 60 cm behind it. It lies flush. */
const fronts: [...Line, wall: number][] = [
  ['w143755554', -1, 34.6, 51.42, 5.1],
  ['w582485527', -1, 0, 7, 4.9],
  ['w582485527', -1, 24, 43.85, 4.7],
  ['w582485527', -1, 45.45, 50.15, 4.62],
  ['w582485527', -1, 61.1, 65.25, 4.57],
  ['w582485527', 1, 2.9, 15.85, 4.55],
  ['w582485527', 1, 36.2, 43.75, 4.56],
  ['w582485527', 1, 45, 54, 4.71],
  ['w582485527', 1, 55, 64.45, 4.96],
  ['w582485527', 1, 65.75, 85, 5.11],
  ['w582485527', 1, 86.4, 138.6, 4.87],
  // Passages between the rows
  ['w582485527', -1, 7.1, 8.03, 12],
  ['w582485527', -1, 22.9, 23.93, 12],
  ['w582485527', -1, 43.92, 45.37, 12],
  ['w582485527', -1, 59.7, 61.04, 12],
  ['w582485527', -1, 69.42, 71.59, 12],
  ['w582485527', -1, 85.32, 86.28, 12],
  ['w582485527', 1, 43.82, 44.94, 12],
  ['w582485527', 1, 54.05, 54.93, 12],
  ['w582485527', 1, 64.54, 65.66, 12],
  ['w582485527', 1, 85.09, 86.34, 12],
]
const ids = ['w143755554', 'w582485527']
let ways: Map<string, Feature> | undefined
const way = (id: string) =>
  (ways ??= new Map(region.roads.filter((f) => ids.includes(f.id)).map((f) => [f.id, f]))).get(id)!

/** Paint on the road or the pavement between two offsets from the axis. */
function stripe(k: Kit, id: string, from: number, to: number, l: number, r: number, y: number, finish: string) {
  const { point, d } = roadSection(way(id), 0)
  const [a, b, c, e] = [point(from / d, l, y), point(from / d, r, y), point(to / d, r, y), point(to / d, l, y)]
  k.tri(a, b, c, finish)
  k.tri(a, c, e, finish)
}

function markings(k: Kit) {
  for (const [id, side, from, to, wall] of fronts)
    stripe(
      k,
      id,
      from,
      to,
      Math.min(side * 4.46, side * wall),
      Math.max(side * 4.46, side * wall),
      0.07,
      'asphalt:#aaa6a0'
    )
  for (const [id, side, from, to] of double) {
    const { half } = roadSection(way(id), 0)
    for (const inset of [0.16, 0.31]) {
      const mid = side * (half - inset)
      stripe(k, id, from, to, mid - 0.025, mid + 0.025, 0.002, yellow)
    }
  }
  // In front of the old shop the pavement falls to the crossing.
  stripe(k, 'w582485527', 138.6, 144.15, 4.1, 4.87, 0.036, 'asphalt:#aaa6a0')
  // One line round the corner at 64.
  stripe(k, 'w582485527', 137.5, 143, 2.76, 2.81, 0.002, yellow)
  // Middle of the two-way end
  for (let s = 10; s < 26; s += 3.4) stripe(k, 'w143755554', s, s + 1.9, -0.05, 0.05, 0.002, chalk)
  // Contraflow for cycles in front of 10 and 8.
  const south = Math.atan2(north[0], north[1])
  cycle(k, ...on(10.6, 2.02), south)
  arrow(k, ...on(8.1, 2.02), south, 0)
}

/** White dashes on the road, and on the pavement which each bay shares. */
function* bay(k: Kit, [side, from, to]: (typeof bays)[number]) {
  const id = 'w582485527'
  for (const [off, y] of [
    [1.07, 0.002],
    [3.62, 0.048],
  ]) {
    terrain(k, () => {
      for (let s = from; s < to - 0.6; s += 1.55)
        stripe(k, id, s, s + 0.72, side * off - 0.035, side * off + 0.035, y, chalk)
    })
    yield
  }
}

/** Column against the wall. Its short arm and flat head reach over the pavement. */
function lamp(k: Kit, [s, right]: (typeof lamps)[number]) {
  const [x, z] = on(s, right)
  // Local X points to the road.
  const turn = Math.atan2(north[0] * Math.sign(right), north[1] * Math.sign(right))
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, turn, () => {
      const top = 5.55
      k.cyl(0, 0.62, 0, 0.066, 0.07, 1.36, steel, 10)
      k.cyl(0, (top + 1.25) / 2, 0, 0.034, 0.046, top - 1.25, steel, 10)
      k.box(0.066, 0.72, 0, 0.012, 0.5, 0.072, '#848d8f')
      k.rod(0, top - 0.02, 0, 0.42, top + 0.13, 0, 0.026, steel, 8)
      k.box(0.6, top + 0.17, 0, 0.62, 0.075, 0.2, '#b4babb', 0, 0, 0.12)
      k.box(0.62, top + 0.125, 0, 0.44, 0.03, 0.15, '#e6e5dc', 0, 0, 0.12)
    })
  )
}

/** Cast iron sewer vent, cream paint over rust, with a small crown at its top. */
function stenchPipe(k: Kit) {
  const [x, z] = vent
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      const top = 7.35
      k.cyl(0, 0.3, 0, 0.125, 0.15, 0.72, cream, 14)
      k.cyl(0, 0.68, 0, 0.135, 0.14, 0.07, rust, 14)
      k.cyl(0, 2.3, 0, 0.098, 0.115, 3.3, cream, 14)
      k.cyl(0, 3.94, 0, 0.112, 0.116, 0.09, rust, 14)
      k.cyl(0, 5.55, 0, 0.078, 0.095, 3.2, cream, 14)
      // Runs of rust below the joints.
      for (const [y, h, a] of [
        [3.5, 0.7, 0.4],
        [1.6, 0.9, 2.6],
        [5.9, 0.6, 4.4],
        [2.7, 0.5, 5.4],
        [6.6, 0.5, 1.4],
        [4.6, 0.8, 3.4],
      ]) {
        const r = y > 3.94 ? 0.083 : 0.104
        k.box(Math.cos(a) * r, y, Math.sin(a) * r, 0.02, h, 0.045, rust, 0, -a)
      }
      k.cyl(0, top - 0.17, 0, 0.11, 0.08, 0.12, rust, 14)
      k.cyl(0, top - 0.02, 0, 0.125, 0.11, 0.18, '#7a4c2f', 14)
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2
        k.box(Math.cos(a) * 0.115, top + 0.11, Math.sin(a) * 0.115, 0.03, 0.13, 0.055, '#7a4c2f', 0, -a)
      }
    })
  )
}

/** No entry for cars from the north. Its plate stands low on a grey post against the wall. */
function noEntry(k: Kit) {
  const [x, z] = sign
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(north[0], north[1]), () => {
      k.cyl(0, 1.62, 0, 0.038, 0.042, 3.34, '#7f8688', 10)
      k.cyl(0, 3.36, 0, 0.09, 0.075, 0.1, '#8d9496', 12)
      k.box(0, 2.86, 0.045, 0.62, 0.6, 0.012, '#b9bdbb')
      const disc = (r: number, out: number, tint: string) =>
        k.cyl(0, 2.86, out, r, r, 0.006, tint, 32, Math.PI / 2)
      disc(0.29, 0.055, '#f3f1e8')
      disc(0.275, 0.0585, 'enamel:#c3222b')
      k.box(0, 2.86, 0.063, 0.44, 0.095, 0.004, '#f3f1e8')
      k.box(0, 2.38, 0.05, 0.4, 0.26, 0.012, '#26282a')
      for (const [text, y] of [
        ['Except', 2.435],
        ['cycles', 2.325],
      ] as const)
        k.sign(0, y, 0.058, 0.36, 0.105, text, '#f3f1e8', '#1f2022', 0, {
          border: false,
          height: 0.95,
          weight: 700,
          font: 'Arial,sans-serif',
          pixelsPerMetre: 640,
        })
    })
  )
}

/** One way for cars and two for cycles, as at the corner of 66. The plate reaches out from its post at the wall. */
function oneWay(k: Kit, [s, right]: (typeof plates)[number]) {
  const [x, z] = on(s, right)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(-north[0], -north[1]), () => {
      const white = '#f1f0ea'
      const out = -Math.sign(right) * 0.24
      k.cyl(0, 1.4, 0, 0.03, 0.034, 2.9, '#7f8688', 8)
      k.box(out, 2.58, 0.04, 0.5, 0.4, 0.012, white)
      k.box(out, 2.58, 0.047, 0.47, 0.37, 0.006, 'enamel:#1f55a5')
      // Shaft and head of an arrow pointing up or down
      const arrow = (u: number, low: number, high: number, wide: number, up: 1 | -1) => {
        k.box(u, (low + high) / 2, 0.052, wide * 0.3, high - low, 0.004, white)
        const tip = up > 0 ? high : low
        const base: [number, number, number][] = [
          [u - wide * 0.55, tip, 0.055],
          [u + wide * 0.55, tip, 0.055],
        ]
        k.tri(
          ...((up > 0 ? base : [base[1], base[0]]) as [(typeof base)[0], (typeof base)[0]]),
          [u, tip + up * wide * 0.9, 0.055],
          white
        )
      }
      arrow(out - 0.12, 2.46, 2.65, 0.1, 1)
      arrow(out + 0.11, 2.52, 2.56, 0.055, -1)
      // Cycle above the arrow down
      for (const du of [-0.055, 0.055])
        k.cyl(out + 0.11 + du, 2.65, 0.052, 0.034, 0.034, 0.004, white, 12, Math.PI / 2)
      k.box(out + 0.11, 2.685, 0.052, 0.1, 0.012, 0.004, white)
    })
  )
}

/** Yard beside 6 with a tree cut back to a round head behind a low fence. */
function sideYard(k: Kit) {
  pave(k, court, -0.03, 'asphalt:#a5a29d')
  pave(k, yard, 0.012, 'asphalt:#a5a29d')
  const [x, z] = pollard,
    bark = '#6b6155'
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.75, z, 0.12, 0.17, 1.7, bark, 9)
    // Shoots stand on a ring of fists and on one in the middle.
    for (let i = 0; i < 7; i++) {
      const a = i * 1.0472 + (i % 2) * 0.12,
        out = i ? 0.86 + (i % 3) * 0.08 : 0,
        high = i ? 2.05 + (i % 3) * 0.17 : 2.5
      const u = x + out * Math.cos(a),
        v = z + out * Math.sin(a)
      k.rod(x, 1.5, z, u, high + 0.25, v, 0.055, bark, 6)
      leafyShrub(k, [u, high, v], i ? 1.45 : 1.75, i ? 1.7 : 1.95, foliage(i % 2 ? '#6b8a48' : '#74934f'), {
        seed: i * 1.7,
        size: 0.42,
        cards: 88,
      })
    }
  })
  along(k, fence, 1.4, (size, _, last) => {
    const dark = 'matte:#4a4239'
    for (const u of last ? [-size / 2, size / 2] : [-size / 2]) k.box(u, 0.44, 0, 0.08, 0.98, 0.08, dark)
    for (const y of [0.25, 0.7]) k.box(0, y, -0.02, size, 0.06, 0.03, dark)
    const n = Math.round(size / 0.13)
    for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * size, 0.47, 0.01, 0.08, 0.84, 0.02, dark)
  })
  terrain(k, () => {
    const [u, v] = marker
    k.cyl(u, 0.46, v, 0.055, 0.055, 1, 'matte:#b9c24a', 10)
  })
}

/** Raised bed with granite edges and low evergreen shrubs round the tree. */
function planting(k: Kit) {
  const soil = bed.map(([x, z], i): Vec2 => {
    const [u, v] = bed[(i + 2) % 4]
    const d = Math.hypot(u - x, v - z)
    return [x + ((u - x) / d) * 0.18, z + ((v - z) / d) * 0.18]
  })
  pave(k, soil, kerb - 0.02, 'aggregate:#6b5846')
  terrain(k, () =>
    bed.forEach(([x, z], i) => {
      const [u, v] = bed[(i + 1) % 4]
      const long = Math.hypot(u - x, v - z)
      k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () =>
        k.box(0, kerb / 2 - 0.05, 0, long + 0.14, kerb + 0.1, 0.15, 'pavement:#b4b0a6')
      )
    })
  )
  const along = (t: number, across: number): Vec2 => [
    bed[0][0] + (bed[1][0] - bed[0][0]) * t + (bed[3][0] - bed[0][0]) * across,
    bed[0][1] + (bed[1][1] - bed[0][1]) * t + (bed[3][1] - bed[0][1]) * across,
  ]
  for (const [t, across, size, tint] of [
    [0.09, 0.45, 0.6, '#6d8a48'],
    [0.22, 0.6, 0.68, '#5d7a42'],
    [0.36, 0.4, 0.72, '#7b8f4c'],
    [0.5, 0.62, 0.6, '#5a7840'],
    [0.71, 0.42, 0.7, '#74904a'],
    [0.84, 0.58, 0.66, '#5f7d44'],
    [0.94, 0.42, 0.5, '#7b8f4c'],
  ] as const)
    shrub(k, ...along(t, across), size, tint)
}

/** Black posts with a red band and a white reflector. */
function posts(k: Kit) {
  terrain(k, () => {
    for (const [x, z] of bollards) {
      k.cyl(x, 0.4, z, 0.085, 0.1, 0.9, 'matte:#232527', 10)
      k.cyl(x, 0.8, z, 0.1, 0.1, 0.1, 'enamel:#b6332c', 10)
      k.cyl(x, 0.92, z, 0.1, 0.1, 0.14, 'matte:#232527', 10)
    }
  })
}

/** Ivy from the pavement to the gutter where 30 and 32 meet. */
function ivy(k: Kit) {
  const [x, z] = on(74.7, 4.98)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(north[1], -north[0]), () =>
      climber(
        k,
        [
          [0.1, 0.1],
          [-0.05, 1.6],
          [0.1, 3.4],
          [0, 5.3],
        ],
        0.95,
        150,
        ['#5d7c3a', '#6d8d44', '#4f6d33'],
        0.2,
        0.05
      )
    )
  )
}

/** Front of 64, once a shop: lead roof, white door in the cut corner, and the bricks above and behind it. */
function shop(k: Kit) {
  const brick = 'gault:#ab996f'
  shopGround(k, 'w133636150', 0, 'asphalt:#aaa6a0', 0.036)
  // From the end wall and the yard behind it to the pavement of St Philip's Road.
  pave(k, beside64, 0.025, 'asphalt:#aaa6a0')
  front(k, 'w133636150', (plan) => {
    const { wide } = plan
    upperCorner(k, plan, 2.86, brick)
    shopRoof(k, 0, wide, [0.14, wide - 0.12], [0.42, 0], [3.12, 2.94])
    shopDoor(k, plan, false)
    // Along St Philip's Road, from the back to the corner. The bricks begin behind the window.
    const wall = plan.main.edges.find((e) => e.face === 'left')!
    alongEdge(k, wall.p, [0, 0], (long) => {
      const shop = long - 3.35,
        door = 0.53 * (long - corner64)
      k.at(shop, 0, 0, 0, () => shopRoof(k, 0, 3.35, [0.1], [0, 0], [3.12, 2.94]))
      for (const [a, b, low] of [
        [0, door - 0.6, -0.3],
        [door + 0.6, shop, -0.3],
        [door - 0.6, door + 0.6, 2.6],
      ])
        panel(k, a, b, low, 2.87, 0.014, coat(brick))
    })
  })
}

const place: Place = {
  *paint(k) {
    terrain(k, () => markings(k))
    yield
    for (const item of bays) yield* bay(k, item)
    for (const item of lamps) lamp(k, item)
    yield
    stenchPipe(k)
    noEntry(k)
    for (const item of plates) oneWay(k, item)
    yield
    sideYard(k)
    yield
    planting(k)
    posts(k)
    yield
    ivy(k)
    yield
    shop(k)
  },
}
export default place
