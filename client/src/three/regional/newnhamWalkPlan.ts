import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidLine, solidPost, solidQuad, solidShrub, type Solid } from './solidSpans'

// Plan of the south side of Newnham Walk: The Pightle with its garage, the
// Newnham Walk Surgery and 3 Newnham Walk, with the walls, hedges and trees
// before them. Nothing here draws, so walkers and routes can read it. Sources
// and estimates stand in the four building files.
//
// Each building has a straight frame. U runs along its street front to the
// east and V runs south, away from Newnham Walk.
const frame = (at: Vec2, yaw: number) => ({ at, yaw, map: frameAt(at, yaw) })

// The outline of The Pightle is good to a hand's breadth, so its walls follow it.
export const pightleId = 'w121517487'
export const pightle = frame([-528.3, 497.3], -0.0431)
/** The north range, the south range and the bay on the garden, by their walls. */
export const pightleWalls = {
  east: 13.9,
  deep: 8.21,
  south: { west: 4.35, east: 21.15, north: 5.55, south: 14.58 },
  bay: [
    [10.85, 14.58],
    [12, 16.1],
    [14.2, 16.1],
    [15.35, 14.58],
  ] as Vec2[],
}

export const garageId = 'w160958920'
export const garage = frame([-536.4, 496.6], -0.09)
/** Garage with a lower store on its west side. */
export const garageWalls = { wide: 5.13, deep: 8.4, store: { west: -1.9, north: 1.4, south: 5.15 } }

// The outline of the surgery follows the edges of its roof and leaves out the
// recess before the entrance. The 1 m surface model shows it.
export const surgeryId = 'w119609784'
export const surgery = frame([-468.1, 499.9], -0.028)
/** Walls: the north block, the spine with the entrance and the south block. */
export const surgeryWalls = {
  north: { west: -12, north: 0.35, south: 8.6 },
  spine: { west: -10.5, east: -2.9 },
  south: { west: -16, north: 13.7, south: 25.1 },
  /** Open bay for the bins in the north-east corner. */
  bins: { back: -1.7, south: 3.1 },
}
const { north, spine, south, bins } = surgeryWalls
const ring = (f: { map: (u: number, v: number) => Vec2 }, points: Vec2[]) => points.map(([u, v]) => f.map(u, v))
export const surgeryRing = ring(surgery, [
  [0, south.south],
  [0, south.north],
  [spine.east, south.north],
  [spine.east, north.south],
  [0, north.south],
  [0, bins.south],
  [bins.back, bins.south],
  [bins.back, north.north],
  [north.west, north.north],
  [north.west, north.south],
  [spine.west, north.south],
  [spine.west, south.north],
  [south.west, south.north],
  [south.west, south.south],
])

// Number 3 has a north wing and a longer east end than its outline.
export const threeId = 'w161911275'
export const three = frame([-428.2, 506.7], -0.0427)
export const threeWalls = {
  main: { east: 14.2, south: 11.4 },
  east: { east: 20.3, north: 2.4, south: 11.1 },
  wing: { west: 12, east: 17.6, north: -5.5 },
}
const { main, east, wing } = threeWalls
/** Porch: middle, half width of its arch, and the piers by their middle and size. The recess behind it holds the door. */
export const porch = {
  u: 3.7,
  half: 1.12,
  out: 1.42,
  pier: { wide: 0.46, deep: 0.86 },
  recess: 0.85,
  deep: 0.9,
}
/** Brick pier on the corner of the north wing. */
export const wingPier = { west: 11.6, south: -4.85 }
export const threeRing = ring(three, [
  [0, 0],
  [0, main.south],
  [main.east, main.south],
  [main.east, east.south],
  [east.east, east.south],
  [east.east, east.north],
  [wing.east, east.north],
  [wing.east, wing.north],
  [wingPier.west, wing.north],
  [wingPier.west, wingPier.south],
  [wing.west, wingPier.south],
  [wing.west, 0],
  [porch.u + porch.recess, 0],
  [porch.u + porch.recess, porch.deep],
  [porch.u - porch.recess, porch.deep],
  [porch.u - porch.recess, 0],
])
export const porchPiers = [-1, 1].map(
  (s): Vec2 => [porch.u + s * (porch.half + porch.pier.wide / 2), -porch.out + porch.pier.deep / 2]
)
export const cupboard = { u: 9.9, v: -0.34, wide: 1.25, deep: 0.62, high: 1.12 }
/** Low hipped range beside number 3, by its walls. The map leaves it out. */
export const range = { west: -11.8, east: -0.35, north: -5.65, south: 2.45 }
const rangeRing = ring(three, [
  [range.west, range.north],
  [range.east, range.north],
  [range.east, range.south],
  [range.west, range.south],
]) as [Vec2, Vec2, Vec2, Vec2]

/** Middle of the carriageway of Newnham Walk. */
const road = (x: number) => 495.5 + ((x + 404.5) * 9.8) / 174.4
/** A point on the south side, by its distance from the middle of the road. */
const beside = (x: number, out: number): Vec2 => [x, road(x) + out]

/** Clipped hedges on the back of the pavement, with a gap for the drive of The Pightle. */
export const hedge = { height: 0.86, depth: 0.86 }
export const hedges: [Vec2, Vec2][] = [
  [beside(-530, 5.25), beside(-514.2, 5.25)],
  [beside(-510.3, 5.25), beside(-496.8, 5.25)],
  [beside(-496.8, 5.25), beside(-483.2, 5.3)],
]
/** Garden wall between the garage and The Pightle, and the one east of the drive. */
export const gardenWalls = { height: 2.2, depth: 0.3 }
export const gardenLines: [Vec2, Vec2][] = [
  [garage.map(garageWalls.wide, 1.1), pightle.map(-0.02, 0.95)],
  [
    [-509.9, 499],
    [-501.4, 499.4],
  ],
]

/** Round shrub before the window in the recess. */
export const shrub = { u: -1.15, v: 12.65, wide: 1.7, high: 1.5 }
/** The old wall before the surgery and the thick end of it, which carries the plaque. */
export const surgeryWall = { height: 1.85, depth: 0.36 }
export const surgeryLine: [Vec2, Vec2] = [beside(-482.6, 5.75), beside(-460.7, 5.75)]
export const plaquePier = { at: beside(-460.55, 6.3), wide: 0.5, long: 1.48, height: 1.9, yaw: -0.056 }
/** Boarded screen for the bins beside the car park. */
export const screen: [Vec2, Vec2] = [
  [-460, 501.35],
  [-456.1, 501.15],
]
export const screenSize = { height: 1.52, depth: 0.55 }
/** Low rail on posts between the car park and Wordsworth Grove. */
export const kneeRail: [Vec2, Vec2] = [
  [-452.45, 502.6],
  [-452.95, 518.6],
]
/** Street name of Wordsworth Grove on two short posts. */
export const plate = { at: [-453.2, 501.4] as Vec2, yaw: 2.5, wide: 1.24 }
/** Cars at rest: middle, turn and paint. They are only here to give the yard its scale. */
export const cars: { at: Vec2; yaw: number; paint: number }[] = [
  { at: [-456.2, 504.1], yaw: Math.PI / 2 - 0.03, paint: 0 },
  { at: [-456.1, 506.9], yaw: Math.PI / 2 - 0.02, paint: 2 },
]

/** Tall wall of number 3 with its gateway, and the hedge beside Wordsworth Grove. */
export const tall = { height: 2.55, depth: 0.34 }
export const tallLines: [Vec2, Vec2][] = [
  [beside(-440.6, 4.85), beside(-424.7, 4.85)],
  [beside(-420.1, 4.85), beside(-409.2, 4.85)],
]
export const tallPiers: Vec2[] = [beside(-440.8, 4.85), beside(-424.5, 4.85), beside(-420.3, 4.85)]
export const tallPier = { width: 0.52, height: 2.72 }
export const sideHedge: [Vec2, Vec2] = [
  [-441.35, 499.6],
  [-442.1, 524.5],
]
export const sideHedgeSize = { height: 1.75, depth: 0.95 }

/** Trees: place, height, spread, clear stem and girth. Pines are dark. */
export const trees: {
  at: Vec2
  h: number
  r: number
  clear: number
  girth: number
  kind: 'plane' | 'pine' | 'lime'
}[] = [
  // prettier-ignore
  { at: [-453.9, 505.1], h: 13, r: 6.6, clear: 3.1, girth: 0.37, kind: 'plane' },
  { at: [-486.6, 506.4], h: 14.6, r: 4.4, clear: 5, girth: 0.28, kind: 'pine' },
  { at: [-405.4, 507.2], h: 19, r: 4.6, clear: 3.4, girth: 0.36, kind: 'lime' },
]

const car = ({ at, yaw }: (typeof cars)[number], i: number) => {
  // The length of a car runs along the local Z of its painter.
  const f = frameAt(at, yaw)
  return solidQuad(`walk-car-${i}`, [f(-0.9, -2.15), f(0.9, -2.15), f(0.9, 2.15), f(-0.9, 2.15)], 1.42)
}
export const newnhamWalkSolids: Solid[] = [
  ...hedges.flatMap((l, i) => solidLine('walk-hedge-' + i, l, hedge.depth, hedge.height)),
  ...gardenLines.flatMap((l, i) => solidLine('walk-garden-' + i, l, gardenWalls.depth, gardenWalls.height)),
  ...solidLine('walk-surgery', surgeryLine, surgeryWall.depth, surgeryWall.height),
  solidQuad(
    'walk-plaque',
    ring({ map: frameAt(plaquePier.at, plaquePier.yaw) }, [
      [-plaquePier.wide / 2, -plaquePier.long / 2],
      [plaquePier.wide / 2, -plaquePier.long / 2],
      [plaquePier.wide / 2, plaquePier.long / 2],
      [-plaquePier.wide / 2, plaquePier.long / 2],
    ]) as [Vec2, Vec2, Vec2, Vec2],
    plaquePier.height
  ),
  ...solidLine('walk-screen', screen, screenSize.depth, screenSize.height),
  solidBox('walk-name', frameAt(plate.at, plate.yaw), 0, 0, plate.wide, 0.14, 0.85),
  ...solidLine('walk-knee', kneeRail, 0.12, 0.6),
  ...solidShrub('walk-shrub', surgery.map(shrub.u, shrub.v), shrub.wide, shrub.high),
  solidQuad(
    'walk-bins',
    ring(surgery, [
      [bins.back, 0.6],
      [-0.4, 0.6],
      [-0.4, 2.7],
      [bins.back, 2.7],
    ]) as [Vec2, Vec2, Vec2, Vec2],
    1.07
  ),
  ...cars.map(car),
  ...tallLines.flatMap((l, i) => solidLine('walk-tall-' + i, l, tall.depth, tall.height)),
  ...tallPiers.map((p, i) => solidPost('walk-pier-' + i, p, tallPier.width, tallPier.height)),
  ...solidLine('walk-side', sideHedge, sideHedgeSize.depth, sideHedgeSize.height),
  ...trees.map(({ at, girth }, i) => solidPost('walk-tree-' + i, at, 2 * girth, 3)),
  // Number 3: its porch, the cupboard for the meters and the low range.
  ...porchPiers.map(([u, v], i) => {
    const { wide: w, deep: d } = porch.pier
    return solidQuad(
      'walk-porch-' + i,
      [three.map(u - w / 2, v - d / 2), three.map(u + w / 2, v - d / 2), three.map(u + w / 2, v + d / 2), three.map(u - w / 2, v + d / 2)], // prettier-ignore
      2.3
    )
  }),
  solidQuad(
    'walk-cupboard',
    ring(three, [
      [cupboard.u - cupboard.wide / 2, cupboard.v - cupboard.deep / 2],
      [cupboard.u + cupboard.wide / 2, cupboard.v - cupboard.deep / 2],
      [cupboard.u + cupboard.wide / 2, cupboard.v + cupboard.deep / 2],
      [cupboard.u - cupboard.wide / 2, cupboard.v + cupboard.deep / 2],
    ]) as [Vec2, Vec2, Vec2, Vec2],
    cupboard.high
  ),
  solidQuad('walk-range', rangeRing, 2.6),
]
