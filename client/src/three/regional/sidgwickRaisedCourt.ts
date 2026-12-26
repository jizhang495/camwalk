import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { absolute, type Kit } from '../kit'
import type { Point } from './sidgwickFronts'
import { quad } from './sidgwickFronts'
import { tree, type Species } from './sidgwickPlanting'
import {
  bay,
  bins,
  courtLevel,
  courtTree,
  hallBenches,
  lawn,
  lowWalls,
  onSteps,
  origin,
  parapet,
  passage,
  plan,
  podium,
  ramp,
  sculpture,
  seats,
  stairs,
  stepsLong,
  terraceLevel,
  treadsOf,
  turn,
  wings,
  type Steps,
  type Wing,
} from './sidgwickRaisedPlan'

// Podium, court and steps of the Raised Faculty Building. Each of the three models
// paints the part beside its own wing. Sources stand in blocks/w26378136.ts.
const slabs = 'flags:#d2d8d0',
  setts = 'setts:#9ca9b8',
  grass = 'grass:#78a556',
  pale = 'plaster:#d9d8d8',
  nosing = 'plaster:#efeeec',
  riser = 'plaster:#b3b2b2',
  concrete = 'asphalt:#dadcd4'

/** Paint in the frame of the plan with absolute heights. A single exported building has no grounds. */
function grounds(k: Kit, paint: () => void) {
  if (k.scope === 'building') return
  absolute(k, () => k.at(origin[0], 0, origin[1], turn, paint))
}
type Level = number | ((u: number, v: number) => number)
/** A flat or sloping sheet over [u, u] by [v, v]. Courses run along the walls. */
function sheet(k: Kit, [l, r]: Vec2, [n, s]: Vec2, level: Level, finish: string) {
  const at = (u: number, v: number): Point => [u, typeof level === 'number' ? level : level(u, v), v]
  quad(k, at(l, s), at(r, s), at(r, n), at(l, n), finish, [
    [l, s],
    [r, s],
    [r, n],
    [l, n],
  ])
}
const ground = (u: number, v: number) => terrainHeight(...plan(u, v))

/** Long pale treads in the direction of the flight. The lowest riser meets the sloping ground. */
function flight(k: Kit, steps: Steps, turnLeft = 0, turnRight = 0) {
  const { a, b, risers, top } = steps,
    w = stepsLong(steps),
    tread = treadsOf(steps),
    foot = Math.max(...[0, 0.25, 0.5, 0.75, 1].map((t) => ground(...onSteps(steps, w * t, steps.run)))),
    rise = (top - foot - 0.02) / risers
  const yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
  k.at(a[0], 0, a[1], yaw, () => {
    for (let i = 1; i < risers; i++) {
      const y = top - i * rise,
        z = (i - 0.5) * tread
      // At the turn of the corner the outer treads of both flights share one end.
      const l = turnLeft ? -i * tread * turnLeft : 0,
        r = w + (turnRight ? (i - 1) * tread * turnRight : 0)
      k.box((l + r) / 2, y - 0.3, z, r - l, 0.6, tread, i % 2 ? pale : 'plaster:#cfcecf')
      k.box((l + r) / 2, y - 0.013, z + tread / 2, r - l, 0.046, 0.03, nosing)
    }
    // The nosings stand a centimetre over the treads and the paving.
    k.box(w / 2, top - 0.013, -0.005, w + (turnLeft ? 0.02 : 0), 0.046, 0.05, nosing)
    k.box(w / 2, top - 0.3, -0.05, w, 0.54, 0.1, riser)
  })
}

function parapets(k: Kit, list: typeof lowWalls, high: number, foot = 0.9) {
  for (const [a, b] of list) {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      k.box(0, courtLevel + (high - foot) / 2, 0, w, high + foot, parapet.deep, concrete)
      k.box(0, courtLevel + high + 0.02, 0, w + 0.04, 0.07, parapet.deep + 0.06, 'plaster:#c6c5c5')
    })
  }
}

/** Paint in the frame of a wing at the level of its paving. */
function beside(k: Kit, wing: Wing, level: number, paint: () => void) {
  k.at(wing.at[0], level, wing.at[1], wing.yaw, paint)
}
/** Black slatted seat with three arm rails, as under the north wing in 2017. */
function slatted(k: Kit, x: number, z: number) {
  const black = 'enamel:#23272a'
  for (let i = 0; i < 6; i++) k.box(x, 0.44, z + (i - 2.5) * 0.085, 1.8, 0.035, 0.06, black)
  for (const s of [-1, 1]) {
    for (const t of [-0.17, 0.17]) k.box(x + s * 0.6, 0.21, z + t, 0.045, 0.42, 0.045, black)
    k.box(x + s * 0.6, 0.4, z, 0.05, 0.04, 0.48, black)
  }
  for (const u of [-0.86, 0, 0.86]) k.box(x + u, 0.53, z, 0.035, 0.05, 0.44, black)
}
/** Brown garden bench with a slatted back and arms, 6 September 2000. */
function gardenBench(k: Kit, x: number, z: number) {
  const wood = 'matte:#6d3f2b'
  for (let i = 0; i < 4; i++) k.box(x, 0.42, z + 0.2 - i * 0.12, 1.6, 0.03, 0.09, wood)
  for (const y of [0.56, 0.88]) k.box(x, y, z - 0.24, 1.6, 0.06, 0.04, wood)
  for (let i = 0; i < 13; i++) k.box(x - 0.72 + i * 0.12, 0.72, z - 0.24, 0.05, 0.3, 0.02, wood)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.79, 0.45, z - 0.24, 0.06, 0.92, 0.06, wood)
    k.box(x + s * 0.79, 0.32, z + 0.24, 0.06, 0.64, 0.06, wood)
    k.box(x + s * 0.79, 0.65, z, 0.07, 0.035, 0.56, wood)
  }
}
function litterBin(k: Kit, [u, v]: Vec2, level: number) {
  k.cyl(u, level + 0.42, v, 0.24, 0.22, 0.84, 'enamel:#24282a', 12)
  k.cyl(u, level + 0.88, v, 0.17, 0.26, 0.08, 'enamel:#2e3335', 12)
}

/** Light tree with sky between the branches, 2017. The kind was not identified. */
const airy: Species = {
  height: courtTree.high,
  clear: 2.4,
  radius: courtTree.crown,
  profile: (t) => Math.sqrt(Math.max(0, 1 - (2 * t - 0.86) ** 2 / 1.34)),
  leaves: 620,
  size: 0.7,
  tints: ['#b6c98d', '#a5bb7d', '#c6d59d', '#93aa6e'],
  bark: 'matte:#a8a295',
  girth: 0.13,
}

/** Podium north of the court with its steps, the ramp, the lawn and what stands on it. */
export function northCourt(k: Kit) {
  grounds(k, () => {
    const { north, east, west, hexagon } = podium,
      wing = wings.north,
      front = wing.at[1],
      y = courtLevel
    sheet(k, [west, east], [north, hexagon], y, slabs)
    sheet(k, [-4.9, west], [ramp.head, hexagon], y, slabs)
    // Paths of the court around the lawn.
    const { west: w, east: e, north: n, south: s } = lawn,
      half = (n + s) / 2
    sheet(k, [-4.9, podium.wall], [hexagon, n], y, slabs)
    sheet(k, [-4.9, w], [n, half], y, slabs)
    sheet(k, [w, e], [n, s], y - 0.012, grass)
    for (const [a, b] of [
      [
        [w, n],
        [e, n],
      ],
      [
        [e, n],
        [e, s],
      ],
      [
        [e, s],
        [w, s],
      ],
      [
        [w, s],
        [w, n],
      ],
    ] as [Vec2, Vec2][]) {
      const long = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1])
      const flat = a[1] === b[1]
      k.box(
        (a[0] + b[0]) / 2,
        y,
        (a[1] + b[1]) / 2,
        flat ? long + 0.1 : 0.1,
        0.05,
        flat ? 0.1 : long,
        'plaster:#86868a'
      )
    }
    settsBetween(k, wing, [2, 6, 10], front)
    sheet(
      k,
      [ramp.west, ramp.east],
      [ramp.foot, ramp.head],
      (u, v) => (v === ramp.head ? y : ground(u, v) + 0.012),
      slabs
    )
    flight(k, stairs.north, 2.9 / 3)
    flight(k, stairs.corner, 0, 3 / 2.9)
    parapets(k, lowWalls.slice(0, 1), parapet.high)
    furnish(k, wing, courtLevel)
    litterBin(k, bins[0], courtLevel)
    for (const { at, w, d, h, yaw } of sculpture)
      k.at(at[0], y - 0.02, at[1], yaw, () => {
        k.box(0, h * 0.46, 0, w, h * 0.92, d, 'enamel:#2f3050')
        k.box(w * 0.1, h * 0.8, d * 0.08, w * 0.62, h * 0.4, d * 0.7, 'enamel:#262742', 0, 0.3)
        k.box(-w * 0.24, h * 0.24, d * 0.3, w * 0.4, h * 0.48, d * 0.7, 'enamel:#393a5c', 0, -0.4)
      })
  })
  if (k.scope !== 'building') tree(k, ...plan(...courtTree.at), airy)
}

/** Small setts on the court side between two piers, with the seats on them. */
function settsBetween(k: Kit, wing: Wing, bays: number[], front: number) {
  for (const n of bays) {
    const x = wing.at[0] + n * bay(wing),
      half = bay(wing) - 0.45
    sheet(k, [x - half, x + half], [front - 3.3, front - 1.15], courtLevel + 0.004, setts)
  }
}
function furnish(k: Kit, wing: Wing, level: number) {
  for (const seat of seats)
    if (seat.wing === wing) beside(k, wing, level, () => slatted(k, seat.at[0], seat.at[1]))
}

/** East half of the court, the garden steps and the low wall towards Criminology. */
export function eastCourt(k: Kit) {
  grounds(k, () => {
    const { wall } = podium,
      { west: w, east: e, north: n, south: s } = lawn
    const start = wings.south.at[1] - wings.south.deep
    sheet(k, [e, wall], [n, start], courtLevel, slabs)
    sheet(k, [w, e], [s, start], courtLevel, slabs)
    sheet(k, [-4.9, w], [(n + s) / 2, start], courtLevel, slabs)
    flight(k, stairs.garden)
    parapets(k, lowWalls.slice(1), parapet.high)
  })
}

/** Terrace towards Sidgwick Avenue with its steps, and the way down beside Lecture Block A. */
export function southTerrace(k: Kit) {
  grounds(k, () => {
    const wing = wings.south,
      end = wing.at[1],
      start = end - wing.deep,
      t = terraceLevel
    sheet(k, [-4.3, podium.wall], [start, end], (_, v) => (v === end ? t : courtLevel), slabs)
    // The slabs of the covered way of Lecture Block A begin at this line.
    const way = 79.605
    sheet(k, [-4.2, way], [end, 60.2], t, slabs)
    sheet(k, [-4, 18.72], [60.2, 71.5], t, slabs)
    sheet(k, [33.1, 76.8], [60.2, 71.5], t, slabs)
    sheet(k, [76.8, 86.2], [60.2, 67.1], t, slabs)
    // They end on this strip and stay above it.
    sheet(k, [way, 86.2], [58.4, 60.2], (_, v) => (v === 58.4 ? t - 0.025 : t), slabs)
    sheet(
      k,
      [passage.west, passage.east],
      [passage.foot, passage.head],
      (u, v) => (v === passage.head ? t : ground(u, v) + 0.012),
      slabs
    )
    // A channel of rough stone runs along the terrace, as on the photograph of 2000.
    sheet(k, [-3.6, 76.2], [end + 2.6, end + 3.05], t + 0.004, setts)
    for (const part of [stairs.west, stairs.south, stairs.east]) flight(k, part)
    settsBetween(k, wing, [9, 13], end)
    furnish(k, wing, terraceLevel)
    for (const [x, z] of hallBenches) beside(k, wing, terraceLevel, () => gardenBench(k, x, z))
    litterBin(k, bins[1], terraceLevel)
  })
}
