import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { east, south } from './annsCourtPlan'
import { frameAt, frameOf, solidBox, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Plan of the Bartlam Library at Selwyn College and of the ground round it, for
// the model and for walkers. Nothing here draws. The outline is the mapped one,
// arches and piers were scaled from the views named in annsLibrary.ts.
export const libraryId = 'w970679163'
export const library: Vec2[] = [
  [-813.9, 198.9],
  [-814.3, 205.3],
  [-812, 205.4],
  [-812.1, 206.2],
  [-804.1, 206.6],
  [-804.1, 206],
  [-799.9, 206.2],
  [-799.6, 202.6],
  [-795.9, 202.8],
  [-795.3, 191.4],
  [-794.8, 191.4],
  [-794.6, 185.2],
  [-799.5, 184.9],
  [-799.3, 181.7],
  [-812.7, 181],
  [-813.3, 190.5],
  [-813.8, 190.4],
  [-814.4, 198.9],
]
/** Where the back wall of the loggia meets the tower. */
export const loggiaBack: Vec2 = [-799.55, 191.12]

/** Four arches towards the court, in metres from the south corner. */
export const loggia = {
  wide: 11.42,
  first: 2.2,
  pitch: 2.6,
  count: 4,
  open: 2.2,
  spring: 2.75,
  deep: 0.55,
  column: 0.22,
  ceiling: 4.3,
}
export const loggiaFront = frameOf(library[8], library[9])
export const loggiaAt = (i: number) => loggia.first + i * loggia.pitch - loggia.wide / 2
/** The arch in its south end, in metres from the west. */
export const loggiaEnd = frameOf(library[7], library[8])
export const endArch = { along: 1.52, wide: 3.71 }

const [, , , , , , , a, b, c] = library
export const libraryOpen: { solid: Vec2[][]; ceilings: Vec2[][]; walks: Vec2[][] } = {
  solid: [[...library.slice(0, 8), loggiaBack, ...library.slice(10)]],
  ceilings: [],
  walks: [
    [loggiaFront(loggiaAt(0), 1.2), loggiaFront(loggiaAt(0), -1.9), loggiaFront(loggiaAt(3), -1.9)],
    [loggiaFront(loggiaAt(3), 1.2), loggiaFront(loggiaAt(3), -1.9)],
    [loggiaEnd(endArch.along - endArch.wide / 2, 1.2), loggiaFront(loggiaAt(0), -1.9)],
  ],
}
const floor = terrainHeight(...a)
/** The terrace over the loggia, as a ceiling for the camera. */
export const libraryCeilings = [{ roof: [a, b, c, loggiaBack], low: floor + loggia.ceiling, high: floor + 6 }]

/** Ann's Court Gate: middles of the three piers, from the north. */
export const gatePiers: Vec2[] = [
  [-820.85, 206.75],
  [-820.98, 211.05],
  [-821.06, 212.95],
]
export const pierSize = 0.75
/** Leaves stand open into the court: hinge, yaw and width. */
export const gateLeaves: { hinge: Vec2; yaw: number; w: number; h: number }[] = [
  { hinge: [-820.6, 207.17], yaw: 0.02, w: 1.72, h: 1.95 },
  { hinge: [-820.7, 210.63], yaw: 0.03, w: 1.72, h: 1.95 },
  { hinge: [-820.8, 212.53], yaw: 0.02, w: 1.1, h: 1.95 },
]
/** Railing and clipped hedge towards Grange Road, from the gate to the corner of West Road. */
export const rail: Vec2[] = [
  [-820.83, 206.3],
  [-820.2, 199],
  [-819.4, 188],
  [-818.45, 175],
  [-817.6, 163.4],
]
export const railHigh = 1.45
export const hedgeOf = (line: Vec2[], out: number): Vec2[] =>
  line.map(([x, z], i) => {
    const [p, q] = line[Math.max(0, i - 1)],
      [u, v] = line[Math.min(line.length - 1, i + 1)],
      l = Math.hypot(u - p, v - q)
    return [x - ((v - q) * out) / l, z + ((u - p) * out) / l]
  })
export const streetHedge = hedgeOf(rail, 0.62)
/** Hedge between the forecourt and the car park, and the boarded fence south of the gate. */
export const carHedge: Vec2[] = [
  [-819.6, 214.35],
  [-809, 214.75],
  [-798.6, 215.1],
]
export const carFence: Vec2[] = [
  [-821.1, 213.5],
  [-821.75, 223.4],
]

/** Planted beds: north of the lawn, and beside the main door. Corners in order. */
export const beds: { ring: [Vec2, Vec2, Vec2, Vec2]; high: number; seed: number }[] = [
  {
    ring: [
      [-787, 184.3],
      [-772.5, 183.4],
      [-772.5, 189.3],
      [-787, 188.2],
    ],
    high: 0.8,
    seed: 3,
  },
  {
    ring: [
      [-771.2, 183.3],
      [-754.2, 182.7],
      [-754.2, 190.7],
      [-771.2, 189.4],
    ],
    high: 0.8,
    seed: 11,
  },
  {
    ring: [
      [-812, 206.7],
      [-809.3, 206.85],
      [-809.35, 208.1],
      [-812.05, 207.95],
    ],
    high: 0.6,
    seed: 23,
  },
  {
    ring: [
      [-806.2, 207],
      [-800.6, 206.9],
      [-800.7, 208.05],
      [-806.25, 208.25],
    ],
    high: 0.6,
    seed: 31,
  },
]
/** Clipped shrubs against the two ranges, clear of the doors and the light well: place and radius. */
const against = (a: Vec2, b: Vec2, along: number[]): [x: number, z: number, r: number][] =>
  along.map((d, i) => {
    const r = [0.8, 0.7, 0.85][i % 3]
    return [...frameOf(a, b)(d - Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, r + 0.12), r] as [
      number,
      number,
      number,
    ]
  })
export const shrubs = [
  ...against(east[8], east[9], [2.4, 4.9, 10.4, 12.7, 17.2, 19.6, 22.2, 25]),
  ...against(south[1], south[2], [2.4, 4.7, 11.3, 13.6, 28.8, 36.6, 39.6]),
]

/** What stands in front of the mapped walls: the stone front, the north gable and the seat. */
export const streetFront = { out: 0.35, base: 0.07 }
export const northGable = { half: 4, out: 0.18, foot: 0.06 }
export const seat = { along: 4.6, w: 1.3, d: 0.5 }
const street = frameOf(library[16], library[17]),
  streetWide = Math.hypot(library[17][0] - library[16][0], library[17][1] - library[16][1]),
  northFace = frameOf(library[13], library[14]),
  back = frameOf(library[7], loggiaBack),
  backWide = Math.hypot(loggiaBack[0] - library[7][0], loggiaBack[1] - library[7][1])
const pier = (i: number) => solidPost(`anns-gate-${i}`, gatePiers[i], pierSize, 2.6)
export const annsLibrarySolids: Solid[] = [
  // Corner pier of the loggia, the jamb at the tower and the columns between.
  solidBox('library-corner', loggiaFront, 0.55 - loggia.wide / 2, -loggia.deep / 2, 1.1, loggia.deep, 3),
  solidBox('library-jamb', loggiaFront, loggia.wide / 2 - 0.16, -loggia.deep / 2, 0.32, loggia.deep, 3),
  solidBox(
    'library-end-east',
    loggiaEnd,
    endArch.wide / 2 - (endArch.wide - endArch.along - 1.1) / 2,
    -loggia.deep / 2,
    endArch.wide - endArch.along - 1.1,
    loggia.deep,
    3
  ),
  solidBox('library-end-west', loggiaEnd, 0.21 - endArch.wide / 2, -loggia.deep / 2, 0.42, loggia.deep, 3),
  ...[0, 1, 2].map((i) =>
    solidPost(
      `library-column-${i}`,
      loggiaFront(loggiaAt(i) + loggia.pitch / 2, -loggia.deep / 2),
      2 * loggia.column,
      3
    )
  ),
  solidBox(
    'library-front',
    street,
    0,
    (streetFront.out + streetFront.base) / 2 - 0.1,
    streetWide + 0.08,
    streetFront.out + streetFront.base + 0.2,
    4.5
  ),
  solidBox(
    'library-north',
    northFace,
    0,
    (northGable.out + northGable.foot) / 2 - 0.1,
    2 * northGable.half,
    northGable.out + northGable.foot + 0.2,
    6
  ),
  solidBox('library-seat', back, seat.along - backWide / 2, seat.d / 2, seat.w, seat.d, 0.5),
  ...[0, 1, 2].map(pier),
  ...gateLeaves.map(({ hinge, yaw, w, h }, i) =>
    solidBox(`anns-leaf-${i}`, frameAt(hinge, yaw), w / 2, 0, w, 0.06, h)
  ),
  ...solidLine('anns-rail', rail, 0.08, railHigh),
  ...solidLine('anns-hedge', streetHedge, 0.8, 1.5),
  ...solidLine('anns-car-hedge', carHedge, 0.7, 1.3),
  ...solidLine('anns-car-fence', carFence, 0.1, 1.2),
  ...beds.map(({ ring, high }, i) => solidQuad(`anns-bed-${i}`, ring, high)),
  ...shrubs.map(([x, z, r], i) => solidPost(`anns-shrub-${i}`, [x, z], 1.5 * r, 1.1)),
]
