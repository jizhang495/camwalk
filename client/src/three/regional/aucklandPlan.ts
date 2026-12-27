import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { foundationLevel } from '../foundations'
import { on, yaw, type Site } from './napierPlan'
import { solidBox, solidLine, solidPost, solidQuad, solidShrub, type Solid } from './solidSpans'

// Plans of Bailey Mews, Auckland Court and their neighbours on Auckland Road. Each runs along its
// front (u, from the left as seen by a visitor) and into the plot (v). Shapes follow the map, and
// heights and roof lines the Environment Agency 1 m survey of 11 December 2019.
const along = (id: string, left: Vec2, [du, dv]: Vec2): Site => ({
  id,
  left,
  right: [left[0] + 10 * du, left[1] + 10 * dv],
})
/** Flats on the north side of Bailey Mews, on the corner of Auckland Road, and above the common. */
export const north = along('w171887771', [1020.2, -526.4], [0.9571, -0.2897]),
  corner = along('w171887773', [1076.2, -543.7], [0.9517, -0.307]),
  common: Site = { id: 'w171887775', left: [1051.5, -584.6], right: [1071.3, -590.1] },
  shelter: Site = { id: 'w171887784', left: [1059.7, -568], right: [1077, -573.5] },
  /** A second shelter between the town houses and the flats. The map leaves it out, the survey shows it. */
  longShelter: Site = { id: 'w171887771', left: [1040.6, -512.9], right: [1063.3, -520] }
/** The six town houses from No 45 in the south to No 40. */
export const houses: Site[] = [
  { id: 'w877670321', left: [1036, -490.8], right: [1034.4, -495.8] },
  { id: 'w877670322', left: [1034.4, -495.8], right: [1032.8, -500.8] },
  { id: 'w877670323', left: [1032.8, -500.8], right: [1031.2, -505.8] },
  { id: 'w877670324', left: [1031.2, -505.8], right: [1029.6, -510.8] },
  { id: 'w877670325', left: [1029.6, -510.8], right: [1028.1, -515.8] },
  { id: 'w171887770', left: [1028.1, -515.8], right: [1026.5, -520.8] },
]
/** The older ranges of Auckland Court, from the common, and the two newer blocks on Auckland Road. */
export const court = along('w171887758', [1104.1, -613.9], [-0.9554, 0.2954]),
  courtNorth: Site = { id: 'w877670338', left: [1083.2, -588.4], right: [1087.5, -574.8] },
  courtSouth: Site = { id: 'w171887783', left: [1087.5, -570.9], right: [1089.9, -563.2] }
export const shalom: Site = { id: 'w171887755', left: [1096.5, -564.2], right: [1099, -555.7] },
  hairy: Site = { id: 'w1226229355', left: [1097, -502.8], right: [1095.1, -509.5] },
  armstrong: Site = { id: 'w171887779', left: [1096.2, -510.4], right: [1089.2, -532.1] }

const quad = (site: Site, points: Vec2[]) => points.map(([u, v]) => on(site, u, v)) as [Vec2, Vec2, Vec2, Vec2]
const box = (site: Site, [a, b]: Vec2, [c, d]: Vec2) => quad(site, [[a, c], [b, c], [b, d], [a, d]]) // prettier-ignore

// The way through the north flats, two storeys high. The solid east of it stands beside the
// ring, so that a walker can pass.
export const deep = 10.76
/** Estimated rear door positions in the western half. Both treads stand
 * clear of the falling ground here. At the two eastern doors the bottom
 * tread is buried and the threshold stands at most 13 cm above ground. */
export const westDoors = [19.5, 6.7]
export const doorSteps = {
  projection: 0.12,
  width: 1.6,
  // From the projecting door outwards. The drop is from the floor of the flats.
  treads: [
    { from: 0, to: 0.52, drop: 0 },
    { from: 0.52, to: 0.81, drop: 0.15 },
  ],
}
/** Fronts of the four bays and the walls between them: from, to and the line of the front. */
export const bays: [from: number, to: number, front: number][] = [
  [3.69, 9.73, -3.65],
  [16.48, 22.53, -3.24],
  [31.53, 37.09, -3.4],
  [43.95, 50, -3.93],
]
export const recesses: [from: number, to: number, front: number][] = [
  [0, 3.69, 0.02],
  [9.73, 16.48, 0.27],
  [22.53, 31.53, 0.59],
  [37.09, 43.95, 0.22],
  [50, 53.53, -0.47],
]
export const way = { from: 26.2, to: 27.9, high: 4.95 },
  /** The wall between the two halves, where the roof steps up. */
  step = 28.1
/** Low walls of the front gardens: points along them and their height over the ground. */
export const patio = -2.95
export const patioWalls: { line: Vec2[]; high: number; hedge?: number }[] = [
  { line: [[9.84, patio], [15.3, patio]], high: 1.12 }, // prettier-ignore
  { line: [[37.2, patio], [42.75, patio]], high: 1.12 }, // prettier-ignore
  { line: [[25.95, 0.5], [25.95, patio], [24.1, patio]], high: 1.05, hedge: 0.75 }, // prettier-ignore
  { line: [[28.3, 0.5], [28.3, patio], [31.4, patio]], high: 1.05, hedge: 0.75 }, // prettier-ignore
  { line: [[53.35, -0.55], [53.35, -3.2]], high: 1.5 }, // prettier-ignore
]
export const patioGates: Vec2[] = [[15.3, 16.4], [42.75, 43.85], [22.62, 24.1]] // prettier-ignore

const northRing = quad(north, [
  [0, 0.02],
  [3.69, 0.02],
  [3.69, -3.65],
  [9.73, -3.65],
  [9.73, 0.27],
  [16.48, 0.27],
  [16.48, -3.24],
  [22.53, -3.24],
  [22.53, 0.59],
  [way.from, 0.59],
  [way.from, deep],
  [0, deep],
]) as Vec2[]

/** Back and end walls of the parking shelter, which is open to the mews. */
export const cover = { w: 18.15, d: 5.4, wall: 0.24, posts: [0.22, 4.65, 9.08, 13.5, 17.93], pier: 0.44 }
export const longCover = {
  w: 23.6,
  d: 5.4,
  wall: 0.24,
  posts: [0.22, 4.86, 9.5, 14.1, 18.74, 23.38],
  pier: 0.44,
}
const shelterRing = quad(shelter, [
  [0, 0],
  [cover.wall, 0],
  [cover.wall, cover.d - cover.wall],
  [cover.w - cover.wall, cover.d - cover.wall],
  [cover.w - cover.wall, 0],
  [cover.w, 0],
  [cover.w, cover.d],
  [0, cover.d],
]) as Vec2[]

// Auckland Court. The survey shows the south end of its east wing narrower than the map,
// with a covered way between it and the rest.
export const link = { from: 32.6, to: 34.75, high: 3.1 },
  south = { u: [-3.7, 2.9] as Vec2, to: 43.4 }
const courtRing = quad(court, [
  [27.46, 0],
  [27.46, 17.54],
  [18.42, 17.54],
  [18.42, 9.98],
  [16.89, 9.98],
  [16.89, 11.65],
  [15.02, 11.65],
  [15.02, 13.05],
  [11.5, 13.05],
  [11.5, 11.85],
  [9.42, 11.85],
  [9.42, 10.16],
  [7.02, 10.16],
  [7.02, 17.6],
  [4.38, 17.6],
  [4.38, 24.6],
  [3.2, 24.6],
  [3.2, 25.9],
  [4.38, 25.9],
  [4.38, link.from],
  [-4.77, link.from],
  [-4.77, 25.9],
  [-3.3, 25.9],
  [-3.3, 24.6],
  [-4.77, 24.6],
  [-4.77, 17.78],
  [-2, 17.78],
  [-2, 10.15],
  [0, 10.15],
  [0, 0],
]) as Vec2[]
/** Things in the court: steel ball, seat, tree and shrubs with their width and height. */
export const ball: Vec2 = [10.4, 27.6],
  seat: Vec2 = [6.6, 28.6],
  maple: Vec2 = [8.9, 22.6]
export const shrubs: [u: number, v: number, wide: number, high: number][] = [
  [5.3, 26.9, 1, 0.75],
  [5.1, 28.2, 1.1, 1.75],
  [5.2, 29.6, 1.2, 0.9],
  [5.1, 30.9, 1.2, 1.85],
  [5.2, 31.9, 1, 0.8],
  [5.3, 23.9, 1.1, 0.8],
]

// The southern of the newer blocks stands on posts along its north side, over an open place for cars.
export const under = { u: 5.2, v: 2.6, high: 2.55, posts: [8.6, 14.8, 21.3] }
const underRing = quad(courtSouth, [[0, 0], [8.07, 0], [8.07, 21.57], [under.u, 21.57], [under.u, under.v], [0, under.v]]) as Vec2[] // prettier-ignore

/** Garden wall and gates before the Hairy House. */
export const yard = {
  v: -1.25,
  from: -1.6,
  back: 1.2,
  gate: [3.75, 6.35] as Vec2,
  to: 7.05,
  high: 2.75,
  thick: 0.34,
}

/** Glass, boards and brick of the synagogue stand back under its upper floor. */
export const porch = { from: 3.4, to: 8.86, deep: 1.5, high: 2.75 }
const shalomRing = quad(shalom, [
  [0, 0],
  [porch.from, 0],
  [porch.from, porch.deep],
  [8.66, porch.deep],
  [8.66, 0],
  [8.86, 0],
  [8.72, 20.9],
  [4.4, 20.85],
  [4.4, 17.15],
  [0, 17.1],
]) as Vec2[]
/** Hoops for bicycles and steel posts on its forecourt, along the front and out from it. */
export const stands: Vec2[] = [[6.35, -1.35], [7.55, -1.35], [0.4, -1.1]], // prettier-ignore
  bollards: Vec2[] = [[1.7, -1.2], [4.05, -1.2]] // prettier-ignore

export const aucklandRings: [string, Vec2[]][] = [
  [north.id, northRing],
  [shelter.id, shelterRing],
  [court.id, courtRing],
  [shalom.id, shalomRing],
  [courtSouth.id, underRing],
]
const post = (site: Site) => (u: number, v: number) => on(site, u, v)
// Site furniture in the courtyard. Register each tread on its own so
// walkers can climb the lower stone where it is only 27 cm high.
const northFloor = foundationLevel(region.buildings.find((b) => b.id === north.id)!)
export const westDoorSteps = westDoors.flatMap((u, i) =>
  doorSteps.treads.map(({ from, to, drop }, j) => {
    const a = deep + (from ? doorSteps.projection + from : 0)
    const b = deep + doorSteps.projection + to
    const v = (a + b) / 2
    const high = northFloor - drop - terrainHeight(...on(north, u, v))
    const half = doorSteps.width / 2
    return { id: 'step-' + i + '-' + j, points: box(north, [u - half, u + half], [a, b]), height: high }
  })
)
export const aucklandSolids: Solid[] = [
  solidQuad('bailey-east', quad(north, [[way.to, 0.59], [37.09, 0.59], [37.09, deep], [way.to, deep]]), 9), // prettier-ignore
  solidQuad('bailey-end', quad(north, [[37.09, 0.22], [53.53, 0.22], [53.53, deep], [37.09, deep]]), 9), // prettier-ignore
  ...bays.slice(2).map(([a, b, v], i) => solidQuad('bailey-bay' + i, box(north, [a, b], [v, 0.6]), 9)),
  solidQuad('bailey-door', box(north, [50, 53.53], [-0.47, 0.3]), 8),
  ...patioWalls.flatMap(({ line, high, hedge = 0 }, i) =>
    solidLine('bailey-patio' + i, line.map(([u, v]) => on(north, u, v)), hedge ? 0.5 : 0.24, high + hedge)), // prettier-ignore
  ...patioGates.flatMap(([a, b], i) =>
    solidLine('bailey-gate' + i, [on(north, a, patio), on(north, b, patio)], 0.1, 1.1)
  ),
  ...cover.posts.map((u, i) => solidPost('bailey-pier' + i, on(shelter, u, 0.24), cover.pier, 2.7, yaw(shelter))), // prettier-ignore
  ...longCover.posts.map((u, i) => solidPost('bailey-long' + i, on(longShelter, u, 0.24), longCover.pier, 2.7, yaw(longShelter))), // prettier-ignore
  solidQuad(
    'bailey-long-back',
    box(longShelter, [0, longCover.w], [longCover.d - longCover.wall, longCover.d]),
    4
  ),
  solidQuad('bailey-long-west', box(longShelter, [0, longCover.wall], [0, longCover.d]), 4),
  solidQuad(
    'bailey-long-east',
    box(longShelter, [longCover.w - longCover.wall, longCover.w], [0, longCover.d]),
    4
  ),
  solidQuad('auckland-south', box(court, south.u, [link.to, south.to]), 8),
  ...under.posts.map((v, i) => solidPost('auckland-post' + i, on(courtSouth, 0.2, v), 0.34, 2.5, yaw(courtSouth))), // prettier-ignore
  solidPost('auckland-ball', on(court, ...ball), 1, 1.2),
  solidBox('auckland-seat', post(court), ...seat, 0.6, 1.8, 0.85),
  solidPost('auckland-tree', on(court, ...maple), 0.3, 3),
  ...shrubs.flatMap(([u, v, w, h], i) => solidShrub('auckland-shrub' + i, on(court, u, v), w, h)),
  ...solidLine('hairy-wall', [[0, yard.back], [yard.from, yard.back], [yard.from, yard.v], [yard.to, yard.v]].map(([u, v]) => on(hairy, u, v)), yard.thick, yard.high), // prettier-ignore
  ...stands.map(([u, v], i) => solidBox('shalom-stand' + i, post(shalom), u, v, 0.75, 0.08, 0.8)),
  ...bollards.map(([u, v], i) => solidPost('shalom-post' + i, on(shalom, u, v), 0.12, 1)),
]
const ceiling = (roof: Vec2[], low: number, high: number) => {
  const floor = terrainHeight(...roof[0])
  return { roof, low: floor + low, high: floor + high }
}
/** Rooms over the open ways, as ceilings for the camera. */
export const aucklandCeilings = [
  ceiling(box(north, [way.from, way.to], [0.59, deep]), way.high, 10),
  ceiling(box(shelter, [0, cover.w], [0, cover.d]), 2.75, 4.5),
  ceiling(box(longShelter, [0, longCover.w], [0, longCover.d]), 2.75, 4.5),
  ceiling(box(court, [-3.5, 3.4], [link.from, link.to]), link.high - 1, 8.5),
  ceiling(box(courtSouth, [0, under.u], [under.v, 21.57]), under.high, 8),
  ceiling(box(shalom, [porch.from, porch.to], [-0.5, porch.deep]), porch.high, 6.6),
]
