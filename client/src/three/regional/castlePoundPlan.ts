import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { yawOf } from '../roadPlan'
import { frameAt, solidBox, solidPost, type Frame, type Solid } from './solidSpans'

// Porches, steps and rails of the buildings round Pound Hill and St Peter's Street, for the
// painters in blocks/ and for walkers. Metres along one mapped wall from its left end as
// seen from outside, then out of it.
export const ringOf = (id: string) => region.buildings.find((b) => b.id === id)?.points ?? []
/** Frame of one wall of a building, or nothing if the map has changed. */
export function wallOf(id: string, edge: number, corners: number): Frame | undefined {
  const ring = ringOf(id)
  if (ring.length !== corners) return
  return frameAt(ring[edge], yawOf(ring[edge], ring[(edge + 1) % corners]))
}

/** Castle End Mission: level above the sea of its drawing, and the steps at the corner door. */
export const missionLevel = 10.2
export const missionDoor = {
  sill: 0.35,
  rise: 0.15,
  /** Left end of the upper step from the middle of the door, and how far each step comes out. */
  left: 1.05,
  steps: [0.34, 0.66, 0.98],
  pier: { from: 0.95, to: 1.78, out: 1.02, top: 0.5 },
  rail: 0.84,
}
const corner = wallOf('w146205315', 2, 7)
const missionSteps = (at: Frame): Solid[] => {
  const { left, steps, pier } = missionDoor,
    middle = 4.25 / 2
  return [
    solidBox('mission-steps', at, middle + (pier.from - left - 0.45) / 2, steps[2] / 2, pier.from + left + 0.45, steps[2], 1),
    solidBox('mission-pier', at, middle + (pier.from + pier.to) / 2, pier.out / 2, pier.to - pier.from, pier.out, 1),
  ]
}

/** The iron hall. Its porch is narrower than the map shows. */
export const ironHall = {
  id: 'w192248560',
  level: 9.9,
  porch: { from: 3.28, to: 4.97, out: 1.02 },
  steps: 0.62,
}
const iron = ringOf(ironHall.id),
  ironAt = wallOf(ironHall.id, 0, 8)
export const ironRing: Vec2[] = ironAt
  ? [
      iron[0],
      ironAt(ironHall.porch.from, -0.12),
      ironAt(ironHall.porch.from, ironHall.porch.out),
      ironAt(ironHall.porch.to, ironHall.porch.out),
      ironAt(ironHall.porch.to, -0.18),
      ...iron.slice(5),
    ]
  : iron
const ironSteps = (at: Frame): Solid[] => {
  const { from, to, out } = ironHall.porch
  return [solidBox('iron-hall-steps', at, (from + to) / 2, out + ironHall.steps / 2, to - from - 0.1, ironHall.steps, 1)]
}

/** Low walls before Nos. 6 to 9 Haymarket Road, in line with those of the first five houses. */
export const frontGarden: { id: string; edge: number; out: number; walls: Vec2[]; step: Vec2 }[] = [
  { id: 'w147549440', edge: 1, out: 1.32, walls: [[2.35, 5.93]], step: [1.33, 2.37] },
  { id: 'w147549442', edge: 3, out: 1.32, walls: [[0.02, 3.75]], step: [3.89, 4.83] },
  { id: 'w147549445', edge: 1, out: 1.32, walls: [[1.1, 5.45]], step: [0, 0.94] },
  { id: 'w147549438', edge: 3, out: 1.32, walls: [[0.02, 3.35]], step: [3.5, 4.5] },
]
const gardenSolids = frontGarden.flatMap(({ id, edge, out, walls }): Solid[] => {
  const at = wallOf(id, edge, 6)
  return at ? walls.map(([l, r], i) => solidBox(`${id}-front-${i}`, at, (l + r) / 2, out, r - l, 0.26, 0.6)) : []
})

// Garden walls, shrubs and cycle stands on the back of the pavement, in map coordinates.
// Two lines follow the pavement of Pound Hill, 0.3 m behind it.
export type PoundPart = 'mission' | 'hall' | 'shop' | 'four' | 'one' | 'two' | 'eight'
const along = (from: Vec2, by: Vec2) => (d: number): Vec2 => [from[0] + by[0] * d, from[1] + by[1] * d]
/** Before Nos. 1 and 2 from the corner of Haymarket Road, and before the iron hall. */
const homes = along([-354.576, -805.019], [0.462, -0.887]),
  court = along([-340.055, -832.91], [0.467, -0.884])
const rubble = 'stock:#d9d0bd',
  coping = 'stock:#b5a892'
export const poundWalls: { part: PoundPart; id: string; line: Vec2[]; h: number; depth: number; tint: string; cap: string }[] = [
  // Tall brick wall round the corner of Haymarket Road
  { part: 'one', id: 'corner', line: [[-359.71, -809.03], [-355.4, -805.37], [-354.87, -805.1], homes(0.35), homes(2.2)], h: 1.5, depth: 0.24, tint: 'stock:#cbbfa3', cap: 'stock:#a89b80' },
  { part: 'one', id: 'low', line: [homes(2.2), homes(5.9)], h: 0.5, depth: 0.3, tint: rubble, cap: coping },
  { part: 'two', id: 'low', line: [homes(7.3), homes(14.3), [-349.0, -821.2]], h: 0.5, depth: 0.3, tint: rubble, cap: coping },
  { part: 'hall', id: 'court', line: [[-342.65, -834.45], court(0.1), court(5.9)], h: 0.68, depth: 0.3, tint: rubble, cap: coping },
  { part: 'hall', id: 'pier', line: [court(5.9), court(6.3)], h: 0.8, depth: 0.4, tint: 'brick:#a2684f', cap: coping },
  { part: 'hall', id: 'side', line: [[-336.45, -839.8], [-338.4, -843.35]], h: 0.42, depth: 0.28, tint: 'brick:#a2684f', cap: coping },
  { part: 'eight', id: 'front', line: [[-309.62, -843.35], [-306.43, -840.7]], h: 0.5, depth: 0.26, tint: 'stock:#b3a588', cap: coping },
]
const yellow = ['#8a8f45', '#7d8a48', '#6f7f45', '#97984f'],
  grey = ['#7c8a68', '#6d7c5c', '#8b9676', '#5f6f50'],
  dusk = ['#5a6540', '#4e5a38', '#67704a', '#75694a'],
  lavender = ['#8d9a80', '#7f8a86', '#9aa58c']
export const poundShrubs: { part: PoundPart; at: Vec2; r: number; h: number; tints: string[] }[] = [
  { part: 'one', at: [-357.3, -808.7], r: 1.35, h: 3.2, tints: yellow },
  { part: 'one', at: [-356.5, -811.2], r: 1.15, h: 2.2, tints: grey },
  { part: 'one', at: [-354.9, -809.9], r: 0.9, h: 1.7, tints: dusk },
  { part: 'two', at: [-353.0, -816.1], r: 1.75, h: 2.9, tints: dusk },
  { part: 'two', at: [-350.9, -818.3], r: 1.25, h: 2, tints: grey },
  { part: 'two', at: [-351.9, -813.2], r: 0.55, h: 0.6, tints: lavender },
  { part: 'two', at: [-350.4, -814.6], r: 0.6, h: 0.7, tints: lavender },
  { part: 'hall', at: [-339.1, -842.2], r: 0.6, h: 0.75, tints: dusk },
  { part: 'eight', at: [-308.2, -841.45], r: 0.6, h: 1.05, tints: grey },
]
/** Rows of cycle stands: both ends and how many. */
export const hoops: { from: Vec2; to: Vec2; n: number }[] = [
  { from: [-342.0, -843.75], to: [-339.95, -843.3], n: 4 },
  { from: [-343.9, -836.4], to: [-343.2, -836.0], n: 2 },
]
const span = (id: string, a: Vec2, b: Vec2, depth: number, h: number): Solid => solidBox(id, frameAt([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], yawOf(a, b)), 0, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), depth, h)
/** No. 2: the boxed bay, and the rear corner that the map leaves out. */
const twoFront = wallOf('w192248561', 0, 8),
  twoLow = wallOf('w192248561', 2, 8)
const twoSolids = [...(twoLow ? [solidBox('pound-two-bay', twoLow, 2.33, 0.2, 1.5, 0.42, 2.4)] : []), ...(twoFront ? [solidBox('pound-two-corner', twoFront, 9.58, -7.25, 0.95, 1.6, 5)] : [])]
const boundary: Solid[] = [
  ...twoSolids,
  ...poundWalls.flatMap(({ part, id, line, h, depth }) => line.slice(1).map((b, i) => span(`pound-${part}-${id}-${i}`, line[i], b, depth, h))),
  ...poundShrubs.map(({ part, at, r, h }, i) => solidPost(`pound-${part}-shrub-${i}`, at, 1.7 * r, h)),
  ...hoops.map(({ from, to }, i) => span(`pound-stands-${i}`, from, to, 0.56, 0.76)),
]

export const poundRings: [string, Vec2[]][] = ironAt ? [[ironHall.id, ironRing]] : []
export const poundSolids: Solid[] = [...(corner ? missionSteps(corner) : []), ...(ironAt ? ironSteps(ironAt) : []), ...gardenSolids, ...boundary]
