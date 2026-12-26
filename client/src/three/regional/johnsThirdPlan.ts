import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import type { OpenFloor } from './homePlan'
import type { Floor } from './placeFloors'
import { frameAt, solidBox, solidLine, type Solid } from './solidSpans'

// Plan of Third Court at St John's College: the open arcade of the west range,
// the passage through the south range and the level walk in front of both. The
// painters, the walkers and the route planner all read it. Nothing here draws.

/** The court level above the Cam. All three ranges count their storeys from here. */
export const courtLevel = 1.75
export const library = 'w158913891',
  westRange = 'w158913894',
  southRange = 'w158913908'

/** A wall line with its unit vector to the right, as seen from outdoors, and the one towards the viewer. */
export type Line = { a: Vec2; b: Vec2; u: Vec2; n: Vec2; w: number }
export function lineOf(a: Vec2, b: Vec2): Line {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const u: Vec2 = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  return { a, b, u, n: [-u[1], u[0]], w }
}
/** Metres along a line and out from it, in map metres. */
export const on = ({ a, u, n }: Line, x: number, out = 0): Vec2 => [
  a[0] + u[0] * x + n[0] * out,
  a[1] + u[1] * x + n[1] * out,
]
/** Where two lines cross, however far they have to be extended. */
export function crossing(p: Line, q: Line): Vec2 {
  const [x, z] = [q.a[0] - p.a[0], q.a[1] - p.a[1]]
  const t = (x * q.u[1] - z * q.u[0]) / (p.u[0] * q.u[1] - p.u[1] * q.u[0])
  return on(p, t)
}

// The library, from its river end to Second Court.
export const libraryFront = lineOf([-102.3, -506.7], [-72.2, -491.2])
/** Its garden side in five double bays, with a buttress between each two. */
export const libraryGarden = lineOf([-67.8, -500.3], [-97.8, -515.1])
export const libraryButtress = { half: 0.36, out: 1.12, at: [1, 2, 3, 4].map((i) => (libraryGarden.w * i) / 5) }
/** Its river end, with a diagonal buttress across each corner. */
export const libraryWest = lineOf([-97.8, -515.1], [-102.3, -506.7])
export const cornerButtress = { half: 0.46, out: 1.72 }
/** Middle line of such a buttress, from the corner outwards. S is -1 at the garden and 1 at the other end. */
export const cornerLine = (s: number): [Vec2, Vec2] => {
  const x = s < 0 ? 0 : libraryWest.w,
    d = cornerButtress.out * Math.SQRT1_2
  return [on(libraryWest, x), on(libraryWest, x + s * d, d)]
}

// The court front of the west range, from the south range to the library. The
// last bay is a screen across the gap that lets light into the library.
const south: Vec2 = [-110.2, -468.3]
const range = lineOf(south, [-97.9, -500.4])
export const westFront = lineOf(south, crossing(range, libraryFront))
/** North end of the storeys above the arcade. */
export const westEnd = range.w
export const westRiver = lineOf([-103.6, -502.6], [-116.1, -471.1])
/** Centre and half width of the frontispiece, and how far it stands out. */
export const middle = { x: 18, half: 2.3, out: 0.42 }
const southPitch = (middle.x - middle.half) / 7,
  northPitch = (westFront.w - middle.x - middle.half) / 7
export type Bay = { x: number; w: number; open: boolean }
/** Seven bays on each side. The arches of six are open, the end ones closed. */
export const westBays: Bay[] = [
  ...Array.from({ length: 7 }, (_, i) => ({ x: southPitch * (i + 0.5), w: southPitch, open: i > 0 })),
  ...Array.from({ length: 7 }, (_, i) => ({
    x: middle.x + middle.half + northPitch * (i + 0.5),
    w: northPitch,
    open: i < 6,
  })),
]
export const arch = { half: 0.76, spring: 2.02, back: -0.42 }
export const centreArch = { half: 0.99, spring: 1.96 }
/** The wall behind the arcade, and the whitewashed end wall in the sixth bay to the north. */
export const walkDeep = 2.45
export const walkEnd = westFront.w - northPitch - 0.35

// The approach to the Bridge of Sighs runs through the range at a slight angle.
export const gallery = lineOf([-103, -484.7], [-109.3, -488.3])
export const galleryHalf = 0.96
const side = (s: number) => lineOf(on(gallery, 0, s * galleryHalf), on(gallery, 5, s * galleryHalf))
const backWall = lineOf(on(westFront, 0, -walkDeep), on(westFront, 10, -walkDeep))
export const gallerySouth = side(-1),
  galleryNorth = side(1)
/** Corners of the way through: at the arcade south and north, then at the river north and south. */
export const throughWest: [Vec2, Vec2, Vec2, Vec2] = [
  crossing(backWall, gallerySouth),
  crossing(backWall, galleryNorth),
  crossing(westRiver, galleryNorth),
  crossing(westRiver, gallerySouth),
]

const rect = (line: Line, l: number, r: number, back: number, front: number): Vec2[] => [
  on(line, l, front),
  on(line, r, front),
  on(line, r, back),
  on(line, l, back),
]
const edges = westBays.slice(1, 13)
const [firstOpen, lastSouth, firstNorth] = [westBays[1], westBays[6], westBays[7]]
/** Each pier between two open arches. */
export const westPiers: [left: number, right: number][] = edges
  .slice(1)
  .flatMap((bay, i): [number, number][] =>
    bay === firstNorth ? [] : [[edges[i].x + arch.half, bay.x - arch.half]]
  )
const westSolid: Vec2[][] = [
  [
    on(westFront, 0),
    on(westFront, firstOpen.x - arch.half),
    on(westFront, firstOpen.x - arch.half, arch.back),
    on(westFront, firstOpen.x - firstOpen.w / 2, arch.back),
    on(westFront, firstOpen.x - firstOpen.w / 2, -walkDeep),
    throughWest[0],
    throughWest[3],
    westRiver.b,
  ],
  [
    throughWest[1],
    on(westFront, walkEnd, -walkDeep),
    on(westFront, walkEnd, arch.back),
    on(westFront, edges[11].x + arch.half, arch.back),
    on(westFront, edges[11].x + arch.half),
    westFront.b,
    libraryFront.a,
    westRiver.a,
    throughWest[2],
  ],
  ...westPiers.map(([l, r]) => rect(westFront, l, r, arch.back, 0.08)),
  rect(westFront, lastSouth.x + arch.half, middle.x - centreArch.half, arch.back, middle.out),
  rect(westFront, middle.x + centreArch.half, firstNorth.x - arch.half, arch.back, middle.out),
]
/** In through one open arch, along behind the piers and out through the last. */
const walk = (from: Bay, to: Bay): Vec2[] => {
  const mid = (arch.back - walkDeep) / 2
  return [
    on(westFront, from.x, 3.4),
    on(westFront, from.x, mid),
    on(westFront, to.x, mid),
    on(westFront, to.x, 3.4),
  ]
}

// The south range, with the older wing by the river. The court front runs from
// Second Court to the river, the other sides from left to right as well.
export const southCourt = lineOf([-89.5, -458.3], [-111.7, -468.9])
export const southRiver = lineOf([-111.7, -468.9], [-115.7, -450.6])
export const southEnd = lineOf([-115.7, -450.6], [-110, -449.2])
export const southWing = lineOf([-110, -449.2], [-108.3, -456.5])
export const southBack = lineOf([-108.3, -456.5], [-94.2, -449.3])
export const southParty = lineOf([-94.2, -449.3], [-89.5, -458.3])
/** Bays of the court front, eight of them, from Second Court. */
export const courtPitch = 2.745
export const passage = { half: 0.86, spring: 2.05, court: 5.5 * courtPitch, back: 1.33 }
const inside = lineOf(on(southBack, passage.back), on(southCourt, passage.court))
const jamb = (s: number) => lineOf(on(inside, 0, s * passage.half), on(inside, 5, s * passage.half))
/** Corners of the passage: at the court east and west, then at the back west and east. */
export const throughSouth: [Vec2, Vec2, Vec2, Vec2] = [
  crossing(southCourt, jamb(1)),
  crossing(southCourt, jamb(-1)),
  crossing(southBack, jamb(-1)),
  crossing(southBack, jamb(1)),
]
const southSolid: Vec2[][] = [
  [southCourt.a, throughSouth[0], throughSouth[3], southParty.a],
  [throughSouth[1], southCourt.b, southRiver.b, southEnd.b, southBack.a, throughSouth[2]],
]

/** Solid parts of the ground floor by building, and the ways through them. */
export const thirdCourtOpen: Record<string, OpenFloor> = {
  [westRange]: {
    solid: westSolid,
    // The camera ceilings of the arcade are in `arcadeRoofs`, clear of the bridge.
    ceilings: [],
    walks: [walk(firstOpen, lastSouth), walk(firstNorth, edges[11])],
  },
  [southRange]: {
    solid: southSolid,
    ceilings: [throughSouth],
    walks: [[on(inside, inside.w + 1.4), on(inside, -1.4)]],
  },
}
// Along the river stands a low range on the old foot-wharf, from the library to the bridge, with
// a raking buttress across the corner above it. On the other side low stone walls stand beside
// the ramp from the arcade up to the bridge.
/** Both ends of the low range along the river front, its depth and its height above the court. */
export const wharf = { from: -3.7, to: 14.05, out: 2.25, high: 2 }
const northEnd = lineOf(on(westFront, westEnd), westRiver.a).n
export const raking = {
  half: 0.5,
  out: 2.7,
  yaw: Math.atan2(northEnd[0] + westRiver.n[0], northEnd[1] + westRiver.n[1]),
}
/** A wall of the ramp, from the arcade to the way through the range, and its thickness. */
export const rampWall = (s: number): [Vec2, Vec2] => [
  on(westFront, middle.x + s * 0.99, arch.back),
  throughWest[s < 0 ? 0 : 1],
]
export const rampThick = 0.14
const buttressEnds = libraryButtress.at.map((x): [Vec2, Vec2] => [
  on(libraryGarden, x),
  on(libraryGarden, x, libraryButtress.out),
])
export const thirdCourtSolids: Solid[] = [
  ...buttressEnds.flatMap((line, i) =>
    solidLine('johns-library-buttress-' + i, line, 2 * libraryButtress.half, 3)
  ),
  ...[-1, 1].flatMap((s) => solidLine('johns-library-corner' + s, cornerLine(s), 2 * cornerButtress.half, 3)),
  ...solidLine(
    'johns-wharf',
    [on(westRiver, wharf.from, wharf.out / 2), on(westRiver, wharf.to, wharf.out / 2)],
    wharf.out,
    3
  ),
  solidBox('johns-raking', frameAt(westRiver.a, raking.yaw), 0, raking.out / 2, 2 * raking.half, raking.out, 3),
  ...[-1, 1].flatMap((s) => solidLine('johns-ramp' + s, rampWall(s), rampThick, 0.95, 0.6)),
]

/** Clear height of the arcade, above the court. The storeys overhead are solid. */
export const arcadeHead = 3.62
export const arcadeRoofs: { roof: Vec2[]; low: number; high: number }[] = [
  [firstOpen.x - firstOpen.w / 2, middle.x - middle.half + 0.9],
  [middle.x + middle.half - 0.4, walkEnd],
].map(([l, r]) => ({
  roof: rect(westFront, l, r, -walkDeep, 0),
  low: courtLevel + arcadeHead,
  high: courtLevel + 10.3,
}))

// The survey dips to the river below the range. The real arcade is level with
// the court, so its flags stand on a low terrace with cobbles sloping away.
const levels: Vec2[] = [
  [0, 1.46],
  [7, 1.64],
  [14, 1.72],
  [22, 1.72],
  [30, 1.66],
  [westFront.w, 1.55],
]
/** Level of the arcade floor along the front. */
export function arcadeLevel(x: number) {
  const i = Math.max(
    1,
    levels.findIndex(([at]) => at >= x)
  )
  const [a, y] = levels[i - 1],
    [b, v] = levels[i]
  return y + ((v - y) * (x - a)) / (b - a)
}
export const terrace = { flat: 1.15, foot: 3.6 }
const floor = (l: number, r: number, back: number, front: number, high: (x: number, out: number) => number) => {
  const corner = (x: number, out: number): [number, number, number] => {
    const [u, v] = on(westFront, x, out)
    return [u, high(x, out), v]
  }
  return {
    way: 'johns-third-court-arcade',
    corners: [corner(l, back), corner(l, front), corner(r, front), corner(r, back)],
    rails: 0,
  } satisfies Floor
}
/** Level of the paving in front of the arcade. */
export const terraceHeight = (x: number, out: number) =>
  out > terrace.flat ? terrainHeight(...on(westFront, x, out)) + 0.012 : arcadeLevel(x)
const stops = [0.03, 3.5, 7, 10.5, 14, 17.01, 18.99, 22, 26, 30, 34, westFront.w - 0.03]
/** The flagged floor of the arcade and the slope in front of it, south to north. */
export const arcadeFloors: Floor[] = stops.slice(1).flatMap((r, i) => {
  const l = stops[i]
  // The approach to the bridge has its own ramp behind the frontispiece.
  const back = l === 17.01 ? 0.86 : -walkDeep
  return [
    floor(l, r, back, terrace.flat, terraceHeight),
    floor(l, r, terrace.flat, terrace.foot, terraceHeight),
  ]
})
