import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { OpenFloor } from './homePlan'
import { plot, type Floor } from './placeFloors'
import { frameAt } from './solidSpans'

// Plan of Chapel Court at St John's College. Nothing here draws anything, so
// that navigation can read the open porch, passage and cloister. Three frames
// follow the surveyed walls. U runs from the viewer's left along the front of
// a range, V out of it into the court.

const site = (id: string): Feature => {
  const f = region.buildings.find((b) => b.id === id)
  if (!f) throw new Error('Missing building ' + id)
  return f
}
export const library = site('w158913951'),
  penroseRange = site('w158913905'),
  northRange = site('w158913901'),
  cloister = site('w158913896')

/** From the south end of the library front towards the north. Penrose's range continues the line. */
export const west = { x: -50.9, z: -497.9, yaw: Math.atan2(0.8828, 0.4698) }
/** The front of the north range, from the corner with the west range. */
export const north = { x: -24.7, z: -541.1, yaw: Math.atan2(-0.4745, 0.8803) }
export const westAt = frameAt([west.x, west.z], west.yaw)
export const northAt = frameAt([north.x, north.z], north.yaw)

/** Front of the cloister below the Chapel, from its north end towards Second Court. */
export const east = { x: -9.4, z: -501.1, yaw: Math.atan2(-22, -11.8) }
export const eastAt = frameAt([east.x, east.z], east.yaw)

const box = (at: (u: number, v: number) => Vec2, u: number, U: number, v: number, V: number): Vec2[] => [
  at(u, v),
  at(U, v),
  at(U, V),
  at(u, V),
]

// ---- Library porch. Distances across are measured from its middle.
export const axis = 13.1
export const porch = {
  front: 8.2,
  back: 2.13,
  /** Half widths: whole porch, its cut corner, the inner side of the corner pier and the paired piers. */
  half: 5.15,
  notch: 4.65,
  corner: 4.17,
  pair: [1.32, 2.68] as const,
  slot: [1.78, 2.23] as const,
  deep: 1.3,
  screen: 1.1,
  /** Walls between the old range and the porch: both faces, measured from the middle. */
  cheek: [2.93, 3.13] as const,
}
/** The lower link to Second Court has a round turret in the garden. */
export const gardenTurret = { u: -2.9, v: -11.2, r: 2.2 }
/** Garden walls of the link and of the low rooms beside the wing, and the back of the old range. */
export const garden = { wall: -11.6, back: -8.85, wing: 5.35 }
/** Base of a pier outside its shaft. */
export const footing = 0.11
export const turret = { u: -2.5, v: -4.2, base: 2.45, shaft: 2.14 }

const sides = [-1, 1]
function porchPiers(): Vec2[][] {
  const { front, half, corner, pair, deep } = porch
  return sides.flatMap((s) => {
    const span = (a: number, b: number): [number, number] =>
      s < 0 ? [axis - b, axis - a] : [axis + a, axis + b]
    return [
      box(westAt, ...span(corner - footing, half + footing), front - deep, front + footing),
      box(westAt, ...span(pair[0] - footing, pair[1] + footing), front - deep, front + footing),
      box(westAt, ...span(4.13, half + footing), 1.95, 4.83 + footing),
    ]
  })
}
const octagon = (u: number, v: number, r: number): Vec2[] =>
  Array.from({ length: 8 }, (_, i) => {
    const t = ((i + 0.5) * Math.PI) / 4,
      d = r / Math.cos(Math.PI / 8)
    return westAt(u + d * Math.cos(t), v + d * Math.sin(t))
  })
const p = library.points
/** The library without its porch and stair turret, whose octagon stands behind the mapped outline. */
const libraryBody: Vec2[] = [
  p[0],
  p[1],
  westAt(-5.76, -4.2),
  westAt(-0.5, -4.2),
  westAt(-0.5, -2.4),
  westAt(0, -2.4),
  p[9],
  westAt(9.98, 0),
  westAt(9.98, porch.screen),
  westAt(15.84, porch.screen),
  p[17],
  ...p.slice(18),
]

// ---- North range. A round arch in the middle leads into North Court.
export const rangeLength = 30.56
export const passage = { half: 1.39, deep: 9.35 }
const middle = rangeLength / 2
const beside = (s: number): Vec2[] => {
  const n = northRange.points,
    [near, far] = [northAt(middle + s * passage.half, 0), northAt(middle + s * passage.half, -passage.deep)]
  return s < 0 ? [n[3], near, far, n[2]] : [near, n[0], n[1], far]
}

// ---- Cloister. Five arches stand on a floor three steps above the court.
export const walk = {
  long: 24.95,
  /** Middle of each arch along the front, and half its clear width. */
  arches: [3.1, 8.93, 12.38, 15.83, 21.4],
  half: 1.12,
  wall: 0.6,
  /** Distance of the inner wall. The buttresses of the Chapel stand behind it. */
  back: 4.4,
  /** Absolute level, 8.25 m above the national datum in the survey. */
  floor: 3,
  steps: [0.9, 24.3] as const,
  tread: 0.42,
  first: 0.3,
}
/** The end of the cloister beside Second Court, which stands out into the court. */
const wing = [
  [24.95, 4.8],
  [27.9, 4.8],
  [27.9, -6.3],
  [24.95, -6.3],
].map(([u, v]) => eastAt(u, v))
/** Outer edge of the lowest step. */
export const stepFoot = walk.first + 3 * walk.tread
/** Level of the court along the foot of the steps, just above its paving. */
export const stepBase = (u: number) => terrainHeight(...eastAt(u, stepFoot)) + 0.035
const cloisterPiers = [0.02, ...walk.arches, walk.long].slice(1).map((u, i, list): Vec2[] => {
  const from = i ? list[i - 1] + walk.half : 0.02,
    to = i < walk.arches.length ? u - walk.half : u
  return box(eastAt, from, to, -walk.wall, 0)
})
// Seen along the front from the south, so that U and V turn the same way as in the other plans.
const mirrored = ([s, v]: Vec2) => eastAt(-s, v)
const stations = [0, 1, 2, 3, 4].map((i) => walk.steps[0] + ((walk.steps[1] - walk.steps[0]) * i) / 4)
export const chapelWalkFloors: Floor[] = [
  plot(mirrored, 'chapel-court-cloister', [-walk.long, -0.02], [-walk.back, 0], walk.floor, ''),
  ...stations
    .slice(1)
    .map((u, i) =>
      plot(
        mirrored,
        'chapel-court-cloister-steps',
        [-u, -stations[i]],
        [0, stepFoot],
        (s, v) => (v > 0 ? stepBase(-s) : walk.floor),
        ''
      )
    ),
]

/** Open ground floors which a walker can enter, for navigation. */
export const chapelCourtOpen = new Map<Feature, OpenFloor>([
  [
    library,
    {
      solid: [
        libraryBody,
        octagon(turret.u, turret.v, turret.base),
        ...porchPiers(),
        ...sides.map((s) => {
          const [a, b] = porch.cheek.map((d) => axis + s * d)
          return box(westAt, Math.min(a, b), Math.max(a, b), 0, porch.back)
        }),
        octagon(gardenTurret.u, gardenTurret.v, gardenTurret.r),
        // The map leaves a corner beside that turret and a slot next to the wing open.
        box(westAt, gardenTurret.u, 0, garden.wall, garden.back),
        box(westAt, axis + 2, axis + garden.wing - 0.02, garden.wall, garden.back),
      ],
      ceilings: [
        box(westAt, axis - porch.half, axis + porch.half, porch.back, porch.front),
        box(westAt, 9.98, 15.84, porch.screen, porch.back),
      ],
      walks: [[westAt(axis, porch.front + 2.4), westAt(axis, porch.screen + 0.6)]],
    },
  ],
  [
    northRange,
    {
      solid: sides.map(beside),
      ceilings: [box(northAt, middle - passage.half, middle + passage.half, -passage.deep, 0)],
      walks: [[northAt(middle, 1.6), northAt(middle, -passage.deep - 1.6)]],
    },
  ],
  [
    cloister,
    {
      solid: [...cloisterPiers, box(eastAt, 0.02, walk.long, -6.2, -walk.back), wing],
      ceilings: [box(eastAt, 0.02, walk.long, -walk.back, 0)],
      walks: [
        ...walk.arches.map((u) => [eastAt(u, stepFoot + 0.8), eastAt(u, -2.5)]),
        [eastAt(walk.arches[0], -2.5), eastAt(walk.arches[4], -2.5)],
      ],
    },
  ],
])
