import type { Vec2 } from '../../geo'
import { plot, type Floor } from './placeFloors'
import { frameAt, solidBox, solidLine, solidPost, type Solid } from './solidSpans'

// Cambridge University Library, w5n1. Positions that the painters, the walking
// floor and the route planner share. Plans hold no drawing code. The sources
// and the estimates are listed in blocks/r1950099.ts.

// The front range, the porch and the tower are symmetrical about the main
// door. U runs north along the front, V runs east, away from the building.
// The mapped front turns 1.56 degrees from true north.
const turn = Math.atan(0.0273),
  c = Math.cos(turn),
  s = Math.sin(turn)
export const libraryOrigin: Vec2 = [-624.415, -119.35]
export const libraryPoint = (u: number, v: number): Vec2 => [
  libraryOrigin[0] - u * s + v * c,
  libraryOrigin[1] - u * c - v * s,
]

/** Half lengths along the front: tower, porch, recess and the two long blocks. */
export const front = { tower: 6.8, porch: 6.95, recess: 14.05, end: 48.17, wing: 56.2 }
/** Porch face, back of the recess, face of the links, courtyard wall and ridge. */
export const depth = { porch: 6.06, recess: -0.7, link: -1.3, court: -13.4, ridge: -6.7 }

// The survey puts the podium 0.95 m above the drive. Seven risers were counted
// in Michael Behrend's front view of 14 March 2014.
export const podium = { rise: 0.95, head: 11.3, foot: 12.95, half: 13.95, risers: 7 }
/** The drive at the foot of the steps, in metres above the Cam. */
const drive = 4.26
const tread = (podium.foot - podium.head) / (podium.risers - 1)
/**
 * Podium and steps as walking floors, listed in `placedFloors` in bridgeDecks.ts.
 */
export const libraryFloors: Floor[] = (() => {
  const { rise, head, foot, half } = podium,
    toMap = ([u, w]: Vec2) => libraryPoint(u, -w)
  const level = drive + rise
  const flight: Vec2 = [-foot - tread / 2, -head]
  return [
    plot(toMap, 'w133762378', [-half, half], flight, (_, w) => (w === flight[0] ? drive : level), ''),
    plot(toMap, 'w133762385', [-half, half], [-head, -depth.porch], level, ''),
    plot(toMap, 'w133762385', [-half, -front.porch], [-depth.porch, 0], level, ''),
    plot(toMap, 'w133762385', [front.porch, half], [-depth.porch, 0], level, ''),
  ]
})()

// "Ex Libris" by Harry Gray, 2009. Fourteen stacks of bronze books along the
// mapped line w1447179088. The four in front of the door are twisted.
const [first, last]: Vec2[] = [
  [-599.3, -140],
  [-598.3, -103.4],
]
export const bookStacks = Array.from({ length: 14 }, (_, i) => ({
  place: [first[0] + ((last[0] - first[0]) * i) / 13, first[1] + ((last[1] - first[1]) * i) / 13] as Vec2,
  twisted: i > 4 && i < 9,
}))

/**
 * Gravel forecourt between the two lawns. Its east edge runs just outside the
 * stacks. The mapped drive lies about 2 m too far west to show the whole width.
 */
export const gravel: Vec2[] = [
  [-598.75, -143.6],
  [-611.9, -143.6],
  [-611.4, -98.2],
  [-597.5, -98.2],
]

/** Stone walls that screen the two cycle stands, w133763675 and w133762425. */
export const screens: Vec2[][] = [
  [
    [-614.5, -172.8],
    [-614.2, -143.6],
  ],
  [
    [-612.2, -98],
    [-611.6, -68.7],
  ],
]
export const screenTop = 1.25

/** Lamp standards. Placed by eye from the photographs, good to about 2 m. */
export const lamps: Vec2[] = [
  [-603.4, -168.6],
  [-603, -147.4],
  [-602.4, -95.6],
  [-601.6, -72.4],
  [-602.3, -53.6],
  [-713, -61.1],
  [-684.5, -61],
]
/** The red K6 kiosk is a book drop, node 9845615115. */
export const kiosk: Vec2 = [-605.9, -104.1]

/** Benches on the podium, from nodes 9775144681 to 9775144684, in U and V. */
export const podiumBenches: [number, number, number][] = [
  [-13.3, 5.2, 0],
  [-13.3, 7.7, 0],
  [13.3, 5.2, Math.PI],
  [13.3, 7.7, Math.PI],
]
/** Handrails down the steps, in line with the two stone blocks. */
export const handrails = [-7, 7]
/** Stone blocks beside the arch, in U and V. */
export const porchBlock = { u: 6.6, w: 1.66, front: 6.98 }

/** Heading of a wall that faces the drive. Its local X and Z are U and V. */
export const libraryYaw = Math.PI / 2 + turn
const along = frameAt(libraryOrigin, libraryYaw)
export const librarySolids: Solid[] = [
  ...bookStacks.map(({ place }, i) => solidPost('library-books-' + i, place, 0.38, 1.4)),
  ...screens.flatMap((line, i) => solidLine('library-screen-' + i, line, 0.5, screenTop)),
  ...lamps.map((place, i) => solidPost('library-lamp-' + i, place, 0.4, 3)),
  solidPost('library-kiosk', kiosk, 0.95, 2.5),
  ...[-1, 1].map((side) =>
    solidBox(
      'library-block-' + side,
      along,
      side * porchBlock.u,
      (depth.porch + porchBlock.front) / 2,
      porchBlock.w,
      porchBlock.front - depth.porch,
      3.7
    )
  ),
  ...handrails.flatMap((u, i) =>
    // In short pieces, because the top of each is level.
    solidLine(
      'library-handrail-' + i,
      [along(u, podium.head - 0.45), along(u, podium.foot + 0.05)],
      0.06,
      0.95,
      0.6
    )
  ),
  ...podiumBenches.map(([u, v], i) => solidBox('library-bench-' + i, along, u, v, 0.6, 1.7, 1.75)),
]
