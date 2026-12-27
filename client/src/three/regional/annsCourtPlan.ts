import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { frameOf, solidBox, solidPost, solidQuad, type Solid } from './solidSpans'

// Plan of Ann's Court at Selwyn College, for its two models and for walkers.
// Nothing here draws. The outlines are the mapped ones. Arches and columns were
// scaled from a photograph of 9 April 2022, sources stand in annsCourt.ts.
export const eastId = 'w119880704',
  southId = 'w119880705'

/** Mapped outline of the east range, the stair tower and the pavilion. */
export const east: Vec2[] = [
  [-732.5, 234.7],
  [-731.9, 218.2],
  [-734.3, 218.2],
  [-732.7, 187.9],
  [-730.2, 188],
  [-730, 181.9],
  [-741.2, 181.2],
  [-741.4, 187.5],
  [-744.3, 187.5],
  [-745.8, 217.6],
  [-753.2, 217.1],
  [-754, 233.7],
]
export const south: Vec2[] = [
  [-753.8, 229.6],
  [-753.2, 218.5],
  [-794.9, 215.6],
  [-795.4, 227.2],
]

/** Garden front of the pavilion: metres from its middle, and out from the wall. */
export const garden = frameOf(east[11], east[0])
export const gardenWidth = 21.52
/** The seven arches. The first is the way through to the court. */
export const arch = { first: 1.95, pitch: 2.88, count: 7, wide: 2.2, spring: 2.4, pier: 0.65, deep: 2.6 }
export const archAt = (i: number) => arch.first + i * arch.pitch - gardenWidth / 2
/** East end of the pavilion, where two more arches turn the corner. */
export const eastEnd = frameOf(east[0], east[1])
export const eastEndWidth = 16.51
/** Metres from the south corner to the middle of each, and to the north end of the pavilion. */
export const eastArches = [2.05, 4.93]
/** North side of the pavilion, west to east. The tower stands on its west part. */
export const pavilionNorth: [Vec2, Vec2] = [
  [-753.67, 226.8],
  [-732.23, 227.3],
]

/** The two doorways along the west face of the east range, measured from its north end. */
const pitch = 4.88,
  bays = Array.from({ length: 6 }, (_, i) => 2.7 + i * pitch)
export const eastFront = {
  pitch,
  bays,
  entrances: [bays[1], bays[5] + 1.12],
  width: 1.14,
  depth: 1.2,
}

/** Metres from the east end of the court front to each bay. */
export const southFront = {
  bays: [3.7, 8.6, 13.45, 18.3, 23.2, 28.1, 33, 37.85],
  doors: [1, 6],
  width: 1.3,
  depth: 1.3,
}
const court = frameOf(south[1], south[2])
/** Walk up to the drawn back of an opening, measured along the wall from a. */
function recess(a: Vec2, b: Vec2, along: number, width: number, depth: number) {
  const wall = frameOf(a, b),
    x = along - Math.hypot(a[0] - b[0], a[1] - b[1]) / 2,
    l = x - width / 2,
    r = x + width / 2
  return [wall(l, 0), wall(l, -depth), wall(r, -depth), wall(r, 0)]
}
// The leaves stand just in front of the back wall.
const eastLobbies = eastFront.entrances.flatMap((along) =>
  recess(east[8], east[9], along, eastFront.width, eastFront.depth - 0.09)
)
const southLobbies = southFront.doors.flatMap((i) =>
  recess(south[1], south[2], southFront.bays[i], southFront.width, southFront.depth - 0.09)
)
// The second arch ends at the window wall, one pier deep.
const blindArch = recess(east[0], pavilionNorth[1], eastArches[1], arch.wide, arch.pier)

/** Garden front of the south range. */
export const lawn = frameOf(south[3], south[0])
export const lawnWidth = 41.67
export const cloister = { first: 2.01, pitch: 2.31, count: 17, wide: 1.89, spring: 2.2, deep: 2.85, wall: 0.45 }
export const cloisterAt = (i: number) => cloister.first + i * cloister.pitch - lawnWidth / 2
export const columnRadius = 0.21
/** West gable, and the arch at its south end that opens into the cloister. */
export const gable = frameOf(south[2], south[3])
export const gableWidth = 11.61
export const gableArch = { along: 10, wide: 1.7 }

/**
 * Way through the tower, from the court to the garden. West and east side at the
 * north, then at the south. The mapped paths meet its ends.
 */
export const way = {
  north: [
    [-752.95, 217.12],
    [-750.95, 217.25],
  ] as [Vec2, Vec2],
  south: [
    [-753.15, 233.74],
    [-750.95, 233.84],
  ] as [Vec2, Vec2],
  /** Crown of the plain vault, above the foundation. */
  high: 3.6,
}

const half = (n: number) => n / 2
/** Back wall of the arcade on both sides of its corner. */
export const arcadeBack: [Vec2, Vec2] = [
  garden(half(-gardenWidth) + 3.05, -arch.deep),
  eastEnd(half(-eastEndWidth) + arch.deep, 0),
]
export const cloisterBack: [Vec2, Vec2] = [
  lawn(half(-lawnWidth), -cloister.deep),
  lawn(half(lawnWidth), -cloister.deep),
]

/** What stands on the ground, and the ways through the arches. The ceilings are listed below. */
export const annsOpen: Record<string, { solid: Vec2[][]; ceilings: Vec2[][]; walks: Vec2[][] }> = {
  [eastId]: {
    solid: [
      [arcadeBack[1], ...blindArch, ...east.slice(1, 9), ...eastLobbies, east[9], way.north[1], arcadeBack[0]],
      // The west wall of the passage between the two ranges.
      [east[10], east[11], [-752.98, 233.7], [-752.94, 217.1]],
    ],
    ceilings: [],
    walks: [
      [
        [-752.7, 236.5],
        [-752.05, 233.8],
        [-752.02, 230],
        [-751.95, 217.2],
        [-752.05, 214.6],
      ],
      [garden(archAt(0) + 0.5, -1.62), garden(archAt(6), -1.62), garden(gardenWidth / 2 + 1.2, -1.75)],
    ],
  },
  [southId]: {
    solid: [[south[1], ...southLobbies, south[2], cloisterBack[0], cloisterBack[1]]],
    ceilings: [],
    walks: [
      [
        gable(gableArch.along - gableWidth / 2, 1.4),
        lawn(1.2 - lawnWidth / 2, -1.61),
        lawn(cloisterAt(16), -1.61),
      ],
    ],
  },
}

/** Lantern posts on the east side of the garden path, from the north. */
export const bollards: Vec2[] = [236.3, 239.4, 242.4, 246, 250.6].map((z) => [
  -752.7 - (1.4 * (z - 233.7)) / 40 + 1.35,
  z,
])

/** Guard rail over the basement lights on the court side: from and to in metres from the east end. */
export const lightWell = { from: 16, to: 26, out: 1 }
const west: Vec2 = [-753.8, 229.6]
export const annsCourtSolids: Solid[] = [
  // Corners of the way through.
  solidQuad(
    'anns-way-corner',
    [[-754, 233.7], [way.south[0][0], way.south[0][1]], [-753.1, 229.65], west],
    3.6
  ),
  solidQuad('anns-way-jamb', [east[10], way.north[0], [-752.97, 218.6], [-753.2, 218.6]], 3.6),
  // Square piers of the pavilion.
  ...Array.from({ length: arch.count - 1 }, (_, i) =>
    solidBox(
      `anns-pier-${i}`,
      garden,
      archAt(i) + arch.pitch / 2,
      half(-arch.pier),
      arch.pitch - arch.wide,
      arch.pier,
      3
    )
  ),
  solidBox('anns-pier-corner', garden, half(gardenWidth) - 0.6, half(-arch.pier), 1.2, arch.pier, 3),
  solidBox(
    'anns-pier-east',
    eastEnd,
    half(-eastEndWidth) + half(eastArches[0] - arch.wide / 2),
    half(-arch.pier),
    eastArches[0] - arch.wide / 2,
    arch.pier,
    3
  ),
  // Round columns of the cloister and the wall at each end.
  ...Array.from({ length: cloister.count - 1 }, (_, i) =>
    solidPost(
      `anns-column-${i}`,
      lawn(cloisterAt(i) + cloister.pitch / 2, half(-cloister.wall)),
      2 * columnRadius,
      3
    )
  ),
  solidBox('anns-cloister-west', lawn, half(-lawnWidth) + 0.53, half(-cloister.wall), 1.06, cloister.wall, 3),
  solidBox('anns-cloister-east', lawn, half(lawnWidth) - 0.88, half(-cloister.wall), 1.76, cloister.wall, 3),
  solidBox('anns-gable-jamb', gable, half(gableWidth) - 2.65, half(-cloister.wall), 0.38, cloister.wall, 3),
  solidBox(
    'anns-light-well',
    court,
    half(lightWell.from + lightWell.to - 41.8),
    half(lightWell.out),
    lightWell.to - lightWell.from,
    lightWell.out,
    0.9
  ),
  ...bollards.map((p, i) => solidPost(`anns-lantern-${i}`, p, 0.16, 0.75)),
]

const over = (roof: Vec2[], low: number, high: number) => {
  const floor = terrainHeight(...roof[0])
  return { roof, low: floor + low, high: floor + high }
}
/** Storeys over the open parts, as ceilings for the camera. */
export const annsCeilings = [
  over([way.north[0], way.north[1], way.south[1], way.south[0]], way.high, 12),
  over([arcadeBack[0], arcadeBack[1], east[0], way.south[1]], 3.75, 12),
  over([cloisterBack[0], cloisterBack[1], south[0], south[3]], 3.4, 11),
]
