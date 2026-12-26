import type { Vec2 } from '../../geo'
import { yawOf } from '../roadPlan'
import { plot, type Floor } from './placeFloors'
import { frameAt, solidBox, solidLine, solidPost, solidShrub, type Solid } from './solidSpans'
import { wallRing, type Wall } from './wallRing'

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
/** Stone-footed blocks beside the podium: outer side, front, and the seat before it. */
export const flank = { outer: 18.6, front: 13, seat: 0.9 }
/** The way in below the arch: half its width, half the open door, and the glazed screen and inner doors behind the porch face. */
export const doorway = { half: 2.33, door: 0.9, screen: 0.62, inner: 1.62 }
/** Stone blocks beside the arch, in U and V. */
export const porchBlock = { u: 6.6, w: 1.66, front: 6.98, back: depth.porch - 0.6 }
/** The drive at the foot of the steps, in metres above the Cam. */
const drive = 4.26
const tread = (podium.foot - podium.head) / (podium.risers - 1)
/**
 * Podium and steps as walking floors, listed in `placedFloors` in bridgeDecks.ts.
 */
export const libraryFloors: Floor[] = (() => {
  const { rise, head, foot, half } = podium,
    toMap = ([u, w]: Vec2) => libraryPoint(u, -w)
  const level = drive + rise,
    beside = porchBlock.u - porchBlock.w / 2 - 0.05
  const flight: Vec2 = [-foot - tread / 2, -head]
  return [
    plot(toMap, 'w133762378', [-half, half], flight, (_, w) => (w === flight[0] ? drive : level), ''),
    plot(toMap, 'w133762385', [-half, half], [-head, -depth.porch], level, ''),
    // Both sides reach under the whole of their stone block.
    plot(toMap, 'w133762385', [-half, -beside], [-depth.porch, -depth.recess], level, ''),
    plot(toMap, 'w133762385', [beside, half], [-depth.porch, -depth.recess], level, ''),
    plot(
      toMap,
      'w133762385',
      [-doorway.half, doorway.half],
      [-depth.porch, doorway.inner - depth.porch],
      level,
      ''
    ),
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
/** End piers of the screens: length along the wall and depth. */
export const screenPier: Vec2 = [0.62, 0.56]
/** Clipped shrubs on the lawn side of the screens: place and size. */
export const screenShrubs = screens.flatMap(([[x, z], [u, v]]) =>
  [0, 1, 2, 4, 5, 6, 8].map((i) => {
    const t = 0.08 + i * 0.105
    return {
      place: [x + (u - x) * t + 1.3, z + (v - z) * t] as Vec2,
      size: 0.95 + ((i * 5) % 4) * 0.12,
      tint: i % 3 ? '#47663a' : '#5b7440',
    }
  })
)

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

// Walls of the lower wings, the side ranges, the west extension and the flat links
// between those two. Each runs with outdoors on the right.
export const northWing: Vec2[] = [
  [-614.1, -187.4],
  [-678.8, -187.7],
  [-678.7, -175.9],
  [-614, -175.6],
]
export const southWing: Vec2[] = [
  [-675.3, -51.8],
  [-610.9, -51.7],
  [-610.9, -63.5],
  [-675.4, -64.1],
]
export const southPorch: Vec2[] = [
  [-648.3, -46.6],
  [-637.4, -46.8],
  [-637.4, -51.7],
  [-648.2, -51.7],
]
export const sideWalls = {
  north: [
    [-638.6, -166.5],
    [-675, -166.64],
  ],
  south: [
    [-675, -73.33],
    [-638.5, -73],
  ],
} satisfies Record<string, Vec2[]>
/** West corners of the front range, which show beside the links. */
export const rangeCorners: Record<'north' | 'south', { x: number; z: Vec2 }> = {
  south: { x: -638.4, z: [-73.05, -70.78] },
  north: { x: -639.6, z: [-167.1, -166.45] },
}
export const flatLinks = {
  north: [
    [-674.9, -166.1],
    [-682.1, -166.15],
  ],
  south: [
    [-682.1, -73.9],
    [-674.9, -73.85],
  ],
} satisfies Record<string, Vec2[]>
export const extensionWalls: Vec2[] = [
  [-682, -166.66],
  [-719.3, -166.8],
  [-719, -149],
  [-716.5, -149.1],
  [-716.5, -144.9],
  [-718.9, -144.9],
  [-717.3, -90.6],
  [-715.2, -90.6],
  [-715.2, -86.3],
  [-717.3, -86.2],
  [-717.1, -73.7],
  [-682, -73.4],
]
/** End of each link in U. The mapped north wing lies further out than the south one. */
export const linkEnd = (side: number) => side * (front.wing + (side > 0 ? 0.75 : 0))
/** Back walls of the links. */
export const linkBack = depth.court - 0.1

/** How far the stone feet stand before the walls: wings, long ranges, extension, arched porch and the rest. */
const foot = { wing: 0.32, range: 0.25, extension: 0.34, arch: 0.44, small: 0.12 }
/**
 * The library as walkers meet it. The mapped outline follows the eaves, and passes the front
 * and the back of the north link by 1.5 m. This one follows the walls on their stone feet.
 */
export const libraryRing: Vec2[] = (() => {
  const { wing, range, extension, arch, small } = foot
  const seat = flank.front + flank.seat,
    screen = depth.porch - doorway.screen,
    inner = depth.porch - doorway.inner
  /** The front between a link and the middle of the main door. */
  const half = (side: 1 | -1) => {
    // Corners in U and V, each with the foot of the wall up to the next one.
    const corners: [u: number, v: number, foot: number][] = [
      [side * linkEnd(side), depth.link, wing],
      [front.end, depth.link, small],
      [front.end, 0, range],
      [flank.outer, 0, small],
      [flank.outer, seat, small],
      [podium.half, seat, 0],
      [podium.half, depth.recess, 0],
      [front.porch, depth.recess, 0],
      [front.porch, depth.porch, small],
      [doorway.half, depth.porch, 0],
      [doorway.half, screen, small],
      [doorway.door, screen, 0],
      [doorway.door, inner, 0],
      [0, inner, 0],
    ]
    const at = (i: number) => libraryPoint(side * corners[i][0], corners[i][1])
    const walls = corners
      .slice(1)
      .map((_, i): Wall => (side < 0 ? [at(i), at(i + 1), corners[i][2]] : [at(i + 1), at(i), corners[i][2]]))
    return side < 0 ? walls : walls.reverse()
  }
  /** Back of a link, and the end of the front range beside it. */
  const link = (side: 1 | -1): [back: Wall, end: Wall] => {
    const [outer, near, far] = [
      libraryPoint(linkEnd(side), linkBack),
      libraryPoint(side * front.end, linkBack),
      libraryPoint(side * front.end, linkBack - 1),
    ]
    return side > 0
      ? [
          [outer, near, wing],
          [near, far],
        ]
      : [
          [near, outer, wing],
          [far, near],
        ]
  }
  const corner = ({ x, z }: { x: number; z: Vec2 }): Wall => [[x, z[0]], [x, z[1]], small]
  /** Side walls of a recess between two ranges, from the front to the back or out again. */
  const jamb = (x: number, z: number, way: number): Wall => [[x, z], [x, z + way], 0.15]
  const [north, south] = [flatLinks.north, flatLinks.south],
    [toNorth, endNorth] = link(1),
    [toSouth, endSouth] = link(-1)
  return wallRing([
    ...half(-1),
    ...half(1),
    // North wing, the back of its link, the north range and the extension.
    [northWing[2], northWing[3], wing],
    [northWing[3], northWing[0], wing],
    [northWing[0], northWing[1], wing],
    [northWing[1], northWing[2], wing],
    [northWing[2], northWing[3], wing],
    toNorth,
    endNorth,
    corner(rangeCorners.north),
    [sideWalls.north[0], sideWalls.north[1], range],
    jamb(north[0][0], north[0][1], 1),
    [north[0], north[1], small],
    jamb(north[1][0], north[1][1], -1),
    ...extensionWalls
      .slice(1)
      .map((b, i): Wall => [extensionWalls[i], b, [2, 4, 6, 8].includes(i) ? small : extension]),
    jamb(south[0][0], south[0][1], -1),
    [south[0], south[1], small],
    jamb(south[1][0], south[1][1], 1),
    [sideWalls.south[0], sideWalls.south[1], range],
    corner(rangeCorners.south),
    endSouth,
    toSouth,
    // South wing with the arched porch.
    [southWing[2], southWing[3], wing],
    [southWing[3], southWing[0], wing],
    [southWing[0], southWing[1], wing],
    [southPorch[3], southPorch[0], wing],
    [southPorch[0], southPorch[1], arch],
    [southPorch[1], southPorch[2], wing],
    [southWing[0], southWing[1], wing],
    [southWing[1], southWing[2], wing],
    [southWing[2], southWing[3], wing],
  ])
})()

/** Heading of a wall that faces the drive. Its local X and Z are U and V. */
export const libraryYaw = Math.PI / 2 + turn
const along = frameAt(libraryOrigin, libraryYaw)
export const librarySolids: Solid[] = [
  ...bookStacks.map(({ place }, i) => solidPost('library-books-' + i, place, 0.38, 1.4)),
  ...screens.flatMap((line, i) => solidLine('library-screen-' + i, line, 0.5, screenTop)),
  ...screens.flatMap(([a, b], i) =>
    [a, b].map((place, j) =>
      solidBox(`library-screen-pier-${i}-${j}`, frameAt(place, yawOf(a, b)), 0, 0, ...screenPier, 1.4)
    )
  ),
  ...screenShrubs.flatMap(({ place, size }, i) =>
    solidShrub('library-shrub-' + i, place, 1.2 * size, 0.95 * size)
  ),
  ...lamps.map((place, i) => solidPost('library-lamp-' + i, place, 0.4, 3)),
  solidPost('library-kiosk', kiosk, 0.95, 2.5),
  ...[-1, 1].map((side) =>
    solidBox(
      'library-block-' + side,
      along,
      side * porchBlock.u,
      (porchBlock.back + porchBlock.front) / 2,
      porchBlock.w,
      porchBlock.front - porchBlock.back,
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
