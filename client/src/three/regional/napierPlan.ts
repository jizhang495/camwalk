import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { yawOf } from '../roadPlan'
import { solidPost, solidQuad, type Solid } from './solidSpans'

// Plans of the buildings between Napier Street and Wellington Street. Each runs along its
// front (u, from the left as seen by a visitor) and into the plot (v). Shapes follow the map,
// and heights and roof lines the Environment Agency 1 m survey of 11 December 2019.
export type Site = { id: string; left: Vec2; right: Vec2 }
export const row: Site = { id: 'w172137382', left: [1119.9, -419.4], right: [1123.2, -387.9] },
  north: Site = { id: 'w137144585', left: [1160.9, -400.1], right: [1143.4, -398] },
  court: Site = { id: 'w137144591', left: [1147.3, -415], right: [1148.1, -406.5] },
  mews: Site = { id: 'w137144578', left: [1128, -430.6], right: [1128.9, -421.6] },
  eight: Site = { id: 'w137144588', left: [1191.7, -410.9], right: [1190.1, -426] },
  ten: Site = { id: 'w137144592', left: [1193.4, -394.4], right: [1191.6, -409.3] },
  corner: Site = { id: 'w137144557', left: [1204.2, -431.1], right: [1206.6, -417.6] },
  opposite: Site = { id: 'w137144564', left: [1202.2, -408.3], right: [1204.2, -400.4] }
export const yaw = ({ left, right }: Site) => yawOf(left, right)
/** Map position of a point of the plan. */
export function on(site: Site, u: number, v: number): Vec2 {
  const [x, z] = site.left,
    a = yaw(site)
  return [x + u * Math.cos(a) - v * Math.sin(a), z - u * Math.sin(a) - v * Math.cos(a)]
}

// Napier Street: the bridge over Tredgold Lane, the painted cottages with the arch
// to Cobble Yard, and the brick house at the end.
export const lane = { from: 0.45, to: 3.5, deep: 7.35, high: 2.5 },
  room = { front: 1.7, to: 5.5 },
  cottage = { from: 7.4, step: 16.9, house: 22.4, deep: 7.3 },
  arch = { from: 17.05, to: 19.75, spring: 2.02, crown: 2.36, ceiling: 2.5, deep: 10 },
  end = 31.55,
  yards = [
    { u: [6.3, 9.05] as Vec2, to: 11.2 },
    { u: [10.4, 13.75] as Vec2, to: 11.4 },
  ]
const at = (points: Vec2[]) => points.map(([u, v]) => on(row, u, v))
/** North range of Cobble Yard. The survey shows it shallower than the map does. */
export const northDeep = 4.5,
  northRing = [[0, 0], [17.6, 0], [17.6, northDeep], [7, northDeep], [7, 9.2], [0.1, 9.3]].map(([u, v]) => on(north, u, v)) // prettier-ignore
/** Walls on the ground between the two passages. The house beyond the arch is a solid below. */
export const rowRing = at([
  [lane.to, room.front],
  [room.to, room.front],
  [room.to, 0],
  [arch.from, 0],
  [arch.from, arch.deep],
  [cottage.step, arch.deep],
  [cottage.step, cottage.deep],
  [yards[1].u[1], cottage.deep],
  [yards[1].u[1], yards[1].to],
  [yards[1].u[0], yards[1].to],
  [yards[1].u[0], cottage.deep],
  [yards[0].u[1], cottage.deep],
  [yards[0].u[1], yards[0].to],
  [yards[0].u[0], yards[0].to],
  [yards[0].u[0], lane.deep],
  [lane.to, lane.deep],
])
const quad = (points: Vec2[]) => at(points) as [Vec2, Vec2, Vec2, Vec2]
/** Round posts under the eaves of Cobble Yard: along and across, on the plan of its west front. */
export const posts: Vec2[] = [[9.2, 5.6], [9.2, 9.2], [9.2, 12.55], [13.4, 12.55], [17.6, 12.55], [21.8, 12.55]] // prettier-ignore
export const napierSolids: Solid[] = [
  solidQuad('napier-house', quad([[arch.to, 0], [end, 0], [end, arch.deep], [arch.to, arch.deep]]), 7), // prettier-ignore
  solidPost('napier-pier', on(row, 0.26, 0.22), 0.38, 2.6, yaw(row)),
  solidPost('napier-pier-middle', on(row, lane.to + 0.2, 0.24), 0.42, 2.6, yaw(row)),
  ...posts.map(([u, v], i) => solidPost('cobble-post' + i, on(court, u, v), 0.16, 3, yaw(court))),
]
/** Rooms over the two passages, as ceilings for the camera. */
export const napierCeilings = [
  { ring: quad([[0, 0], [7.4, 0], [7.4, lane.deep], [0, lane.deep]]), low: lane.high }, // prettier-ignore
  { ring: quad([[arch.from, 0], [arch.to, 0], [arch.to, arch.deep], [arch.from, arch.deep]]), low: arch.ceiling }, // prettier-ignore
].map(({ ring, low }) => {
  const floor = terrainHeight(...ring[0])
  return { roof: ring as Vec2[], low: floor + low, high: floor + 6.5 }
})
