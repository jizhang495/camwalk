import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { yawOf } from '../roadPlan'
import type { Floor } from './placeFloors'
import { frameAt, solidBox, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// The open car ports of the Castle Row flats, w127766208, with the deck and the
// flight behind them, the tables of The Architect and the garden wall of 13 St
// Peter's Street. The painters, the walkers and the route planner read these figures.

/** Front to Castle Row from left to right. Figures below run along it, then out to the street. */
export const flats = 'w127766208'
export const flatsFront: [Vec2, Vec2] = [
  [-323.2, -914.4],
  [-310.4, -929.2],
]
export const row = {
  /** Three storeys end here, and the car ports there. */
  tall: 7.1,
  port: 12.9,
  arches: [
    [0.7, 3.3],
    [4.1, 6.8],
    [7.5, 9.95],
    [10.55, 12.5],
  ] as Vec2[],
  wall: 0.4,
  /** Height of the arches and of the ceiling over the level of the car ports. */
  crown: 2.5,
  ceiling: 2.68,
  eaves: 4.95,
  /** Bay whose rear arch the mapped path uses. The others have a low wall there. */
  way: 1,
  sill: 0.72,
}
const at = frameAt(flatsFront[0], yawOf(...flatsFront))
export const flatsAt = at
/** Line of the rear wall. */
export const rear = (x: number) => -7.96 - (x + 0.27) * 0.0362
export const portLevel = () => terrainHeight(...at(6.45, 0.6))

/** The deck before the upper doors. The mapped path passes at the foot of the flight. */
export const deck = { l: 2.7, r: 14.2, out: -9.45, level: 2.78, land: [7.3, 9] as Vec2, wide: 1.25, foot: 12.5 }
// None stands beside the head of the flight, where a route turns on to the deck.
export const deckPosts = [2.76, 4.1, 6.62, 9.9, 12, 14.14]
type High = [number, number, number]
const lift = (x: number, z: number, y: number): High => {
  const [u, v] = at(x, z)
  return [u, y, v]
}
export const flatsFloors: Floor[] = (() => {
  const { l, r, out, land, wide, foot } = deck,
    y = portLevel() + deck.level,
    under = { soffit: y - 0.3 },
    far = out - wide,
    ground = terrainHeight(...at(foot, out - wide / 2))
  const way = 'w1125751253',
    wall = (x: number) => lift(x, rear(x), y),
    edge = (x: number) => lift(x, out, y)
  // Each arm has its end first and is closed on both sides, so that a route can keep to its middle.
  // The corners run so that every floor faces up.
  return [
    { way, corners: [edge(l), wall(l), wall(land[0]), edge(land[0])], rails: 7, ...under },
    { way, corners: [wall(r), edge(r), edge(land[1]), wall(land[1])], rails: 7, ...under },
    { way, corners: [wall(land[0]), wall(land[1]), edge(land[1]), edge(land[0])], rails: 4, ...under },
    {
      way: 'w1125751252',
      corners: [lift(land[1], far, y), lift(land[0], far, y), lift(land[0], out, y), lift(land[1], out, y)],
      // Closed below like the flight, so that nobody walks in under the treads.
      rails: 6,
    },
    {
      way: 'w1125751252',
      corners: [lift(foot, out, ground), lift(foot, far, ground), lift(land[1], far, y), lift(land[1], out, y)],
      rails: 3,
    },
  ]
})()

const toward = ([x, z]: Vec2, [u, v]: Vec2, step = 0.2): Vec2 => {
  const long = Math.hypot(u - x, v - z)
  return [x + ((u - x) / long) * step, z + ((v - z) / long) * step]
}
/** The rooms beside the car ports. Walls and piers round the ports are solids of their own. */
export const flatsRing = (points: Vec2[]): Vec2[] => [
  at(row.port, 0),
  points[1],
  points[2],
  // The mapped path squeezes past this corner, so a walker may brush it by 0.1 m.
  toward(points[3], points[2], 0.9),
  toward(points[3], at(row.port, rear(row.port))),
  at(row.port, rear(row.port)),
]
const ports: Vec2[] = [at(-0.27, rear(-0.27)), at(0, 0), at(row.port, 0), at(row.port, rear(row.port))]
export const flatsCeilings = (() => {
  const y = portLevel()
  return [{ roof: ports, low: y + row.ceiling - 0.05, high: y + 9 }]
})()
const piers = [0, ...row.arches.map((a) => a[1])].map((from, i): Vec2 => [from, row.arches[i]?.[0] ?? row.port])
export const portCars = [
  { x: 2, z: -2.6, paint: 3 },
  { x: 8.7, z: -4.2, paint: 0 },
  { x: 11.45, z: -4.4, paint: 1 },
]
/** Bed with a low wall under the windows beside the car ports. */
export const flatsBed = { l: 15, r: 18.7, out: 1.25, high: 0.5 }
/** Shrubs between the deck and the path of the court: along the front, out from it, radius, height. */
export const courtShrubs: [number, number, number, number][] = [
  [3.4, -10.25, 0.45, 1.5],
  [16.9, -9.75, 0.42, 1.25],
  [18.2, -9.7, 0.5, 1.6],
]
const flatsEdges: Solid[] = [
  ...courtShrubs.map(([x, z, r, h], i) => solidPost('castle-row-shrub-' + i, at(x, z), r * 1.3, h)),
  solidQuad('castle-row-port', [at(-0.27, -7.96), at(0, 0), at(0.34, 0), at(0.1, -7.97)], 6),
  ...piers.flatMap(([l, r], i) => [
    solidBox('castle-row-pier-a' + i, at, (l + r) / 2, -row.wall / 2, r - l, row.wall, 2.2),
    solidBox('castle-row-pier-b' + i, at, (l + r) / 2, rear((l + r) / 2) + row.wall / 2, r - l, row.wall, 2.2),
  ]),
  ...row.arches.flatMap(([l, r], i) =>
    i === row.way
      ? []
      : [
          solidBox(
            'castle-row-sill-' + i,
            at,
            (l + r) / 2,
            rear((l + r) / 2) + row.wall / 2,
            r - l,
            0.24,
            row.sill
          ),
        ]
  ),
  ...portCars.map(({ x, z }, i) => solidBox('castle-row-car-' + i, at, x, z, 1.72, 4.1, 1.4)),
  // Each post runs from the ground through the deck to the roof, so it stands on both floors.
  ...deckPosts.flatMap((x, i) => {
    const place = at(x, deck.out + 0.06),
      yaw = yawOf(...flatsFront),
      under = portLevel() + deck.level - 0.2 - terrainHeight(...place)
    return [
      solidPost('castle-row-post-' + i, place, 0.14, 2.2, yaw),
      { ...solidPost('castle-row-post-low-' + i, place, 0.14, under, yaw), level: 'ground' as const },
    ]
  }),
  solidBox('castle-row-bay', at, 13.98, 0.2, 1.4, 0.4, 2.2),
  solidBox('castle-row-bed', at, (flatsBed.l + flatsBed.r) / 2, flatsBed.out / 2, flatsBed.r - flatsBed.l, flatsBed.out, 1.1), // prettier-ignore
]

/** Tables before The Architect, along the front and out from it. Two stood on each side of the door in April 2024. */
export const pubFront: [Vec2, Vec2] = [
  [-308.3, -883.8],
  [-294.5, -891.6],
]
export const pubLine: [Vec2, Vec2] = [
  [-294.5, -891.6],
  [-300.2, -901.7],
]
const pub = frameAt(pubLine[0], yawOf(...pubLine))
export const pubAt = pub
export const tables = [
  { x: 1.35, z: 1.05 },
  { x: 3.45, z: 1.05 },
  { x: 9.25, z: 1.05 },
  { x: 11.35, z: 1.05 },
]
export const breast = { from: -6.15, to: -3.55, out: 0.42 }
const pubEdges: Solid[] = [
  ...tables.map(({ x, z }, i) => solidBox('architect-table-' + i, pub, x, z, 1.35, 1.45, 0.95)),
  solidBox('architect-breast', pub, -breast.out / 2, (breast.from + breast.to) / 2, breast.out, breast.to - breast.from, 5), // prettier-ignore
]

/** Planters at the front of 45 to 47 Castle Street: along the front, width, depth. */
export const shopLine: [Vec2, Vec2] = [
  [-300.2, -901.7],
  [-307.5, -915.5],
]
const shop = frameAt(shopLine[0], yawOf(...shopLine))
export const shopAt = shop
export const tubs: [x: number, w: number, d: number][] = [
  [6.55, 3.3, 0.38],
  [9.35, 0.6, 0.6],
  [11.55, 0.6, 0.6],
]
/** Hoops for cycles on the pavement, set askew: along the front, out from it, and whether one is in use. */
export const hoops: [x: number, z: number, used: boolean][] = [
  [10.9, 2.75, true],
  [12.3, 2.8, true],
  [13.7, 2.85, false],
  [15.1, 2.9, true],
]
export const hoopYaw = yawOf(...shopLine) + 0.95
const shopEdges: Solid[] = [
  ...tubs.map(([x, w, d], i) => solidBox('castle-45-tub-' + i, shop, x, 0.04 + d / 2, w, d, 1)),
  ...hoops.map(
    ([x, z, used], i) =>
    solidBox('castle-45-hoop-' + i, frameAt(shop(x, z), hoopYaw), 0, 0, used ? 1.6 : 0.78, used ? 0.42 : 0.07, used ? 1 : 0.78) // prettier-ignore
  ),
]

/** Wall of the garden beside 13 St Peter's Street, on the mapped line w146202985, with its gate shut. */
export const gardenWall: Vec2[] = [
  [-316.75, -859.02],
  [-311.2, -853.3],
  [-310.3, -852.8],
  [-309.1, -852.9],
  [-305.1, -855.5],
  [-304, -853.5],
]
export const gardenWallHigh = 1.85

export const castleRowEdges: Solid[] = [
  ...flatsEdges,
  ...pubEdges,
  ...shopEdges,
  ...solidLine('st-peters-13-wall', gardenWall, 0.24, gardenWallHigh),
]

/** Paving from these fronts to the pavement of the named roads, which the photographs show without grass. */
type Apron = { line: Vec2[]; roads: string[] }
const castleStreet = ['w431083497', 'w1011198772', 'w1426200051'],
  stPeters = ['w1113776312', 'w148815880'],
  castleRow = ['w3994556', 'w3994558']
export const aprons = {
  pub: { line: [pubLine[0], pubLine[1], shopLine[1]], roads: castleStreet },
  no53: { line: [[-312.3, -938.3], [-315.2, -947.7]], roads: castleStreet }, // prettier-ignore
  row: { line: [[-328.4, -907], [-323.1, -914.5], flatsFront[1]], roads: castleRow },
  garbett: { line: [[-325, -866.3], [-316.9, -859.3]], roads: stPeters }, // prettier-ignore
  pair: { line: [[-340.2, -879.4], [-329, -869.9]], roads: stPeters }, // prettier-ignore
} satisfies Record<string, Apron>
