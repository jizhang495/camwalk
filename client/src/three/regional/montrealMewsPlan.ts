import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { on, yaw, type Site } from './napierPlan'
import { solidPost, solidQuad, type Solid } from './solidSpans'

// Plans of Montreal Mews, the corner shop at 1 Brookfields and Ashtead Court. Each runs along its front
// (u, from the left as seen by a visitor) and into the plot (v). Shapes follow the map, and heights,
// roof lines and the ends of the Mews the Environment Agency 1 m survey of 11 December 2019.
export const mill: Site = { id: 'w651715777', left: [2513.1, 859.1], right: [2496.1, 853.9] },
  range: Site = { id: 'w651715778', left: [2507.4, 895.3], right: [2512, 872.6] },
  shop: Site = { id: 'w132851012', left: [2532.6, 862.6], right: [2523.7, 860.4] },
  court: Site = { id: 'w132830976', left: [2510.5, 845.2], right: [2531.1, 850.2] },
  back: Site = { id: 'w132837262', left: [2517.5, 813.6], right: [2544.3, 820.1] }

const quad = (site: Site, points: Vec2[]) => points.map(([u, v]) => on(site, u, v)) as [Vec2, Vec2, Vec2, Vec2]
const box = (site: Site, [a, b]: Vec2, [c, d]: Vec2) => quad(site, [[a, c], [b, c], [b, d], [a, d]]) // prettier-ignore

// Mill Road block. Its gable on Montreal Road stands a little askew to the front, and a lower part
// behind it leans on the range. The corner is cut off under the first floor, behind a shop window.
export const gable: [Vec2, Vec2] = [[-0.6, 9.35], [0, 0]], // prettier-ignore
  low: Vec2[] = [[-0.45, 11.71], [7.22, 12.98], [8.2, 9.41], [-0.3, 9.35]], // prettier-ignore
  corner = { from: 3.3, cut: 1.25, to: 3.65, high: 2.2 }
/** Point on the line of the gable, `v` metres behind the front, moved out by `by`. */
export const onGable = (v: number, by = 0): Vec2 => [(-0.6 * v) / 9.35 - by, v]
const millRing = quad(mill, [
  onGable(corner.cut),
  [corner.cut, 0],
  [17.78, 0],
  [18.15, 10.05],
  low[2],
  low[1],
  low[0],
  low[3],
  gable[0],
]) as Vec2[]

// The range on Montreal Road: a room over the drive to the houses behind, two houses, and a lower
// part with a carriage way. It fills the gap which the map leaves before the Mill Road block.
export const drive = { from: -2.3, wall: 0.35, v: [2.6, 11.6] as Vec2, high: 2.75 },
  houses = { from: 2.2, joint: 9, to: 17.1, deep: 10.3 },
  north = { to: 24.87, v: [0.15, 8] as Vec2 },
  way = { from: 19.5, to: 23.3, high: 2.5 }
const rangeRing = quad(range, [
  [houses.from, 0],
  [houses.to, 0],
  [houses.to, north.v[0]],
  [way.from, north.v[0]],
  [way.from, north.v[1]],
  [houses.to, north.v[1]],
  [houses.to, houses.deep],
  [houses.from, houses.deep],
]) as Vec2[]

// 1 to 6 Ashtead Court stand on both sides of the drive to their car park.
export const under = { from: 9.1, to: 14.4, high: 2.85, wall: 0.35 },
  courtSize = { w: 21.2, d: 11.9, step: 14.6 }
/** The stair between the two ranges of 7 to 10, which runs on behind them. */
export const stair = { from: 12.5, to: 15.7, front: 0.6, back: 11.4 },
  backSize = { w: 27.58, d: 8.74 }

/** Bollard and cabinet at the corner of Mill Road, as seen in 2018, at the back of the pavement. */
export const bollard = on(mill, -0.7, -0.35),
  cabinet = { v: 2.55, out: 0.95, w: 0.98, d: 0.42, high: 1.05 }

export const montrealRings: [string, Vec2[]][] = [
  [mill.id, millRing],
  [range.id, rangeRing],
  [court.id, box(court, [0, under.from], [0, courtSize.d])],
  // The door of the stair stands back between the two gables.
  [back.id, quad(back, [[0, 0], [stair.from, 0], [stair.from, stair.front], [stair.to, stair.front], [stair.to, 0], [backSize.w, 0], [backSize.w, backSize.d], [stair.to, backSize.d], [stair.to, stair.back], [stair.from, stair.back], [stair.from, backSize.d], [0, backSize.d]])], // prettier-ignore
]
export const montrealSolids: Solid[] = [
  solidQuad('mews-pier', quad(range, [[way.to, north.v[0]], [north.to, north.v[0]], [north.to, 2.4], [way.to, 2.4]]), 6), // prettier-ignore
  solidQuad('mews-gap', quad(range, [[way.to, 2.3], [north.to, 2.3], [north.to - 0.2, north.v[1]], [way.to, north.v[1]]]), 6), // prettier-ignore
  solidQuad('mews-drive', box(range, [drive.from, drive.from + drive.wall], drive.v), 5),
  solidQuad('ashtead-east', box(court, [under.to, courtSize.w], [0, courtSize.d]), 8),
  solidPost('mews-bollard', bollard, 0.2, 1),
  solidQuad('mews-cabinet', box(mill, [onGable(cabinet.v, cabinet.out + cabinet.d)[0], onGable(cabinet.v, cabinet.out)[0]], [cabinet.v - cabinet.w / 2, cabinet.v + cabinet.w / 2]), cabinet.high), // prettier-ignore
]
const ceiling = (roof: Vec2[], low: number, high: number) => {
  const floor = terrainHeight(...roof[0])
  return { roof, low: floor + low, high: floor + high }
}
/** Rooms over the open ways, as ceilings for the camera. */
export const montrealCeilings = [
  ceiling(box(range, [drive.from + drive.wall, houses.from], drive.v), drive.high, 6),
  ceiling(box(range, [way.from, way.to], north.v), way.high, 7),
  ceiling(box(court, [under.from, under.to], [0, courtSize.d]), under.high, 9),
]
export { on, yaw }
