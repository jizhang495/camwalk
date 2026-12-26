import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import type { Floor } from './placeFloors'

// The Norfolk Building and chapel use the same local axes. Keep these data
// independent of the painters so the floors and walls exist before streaming.
export const collegeYaw = Math.atan2(-0.324, 0.946)
const c = Math.cos(collegeYaw),
  s = Math.sin(collegeYaw)
const frame =
  (x: number, z: number) =>
  ([u, v]: Vec2): Vec2 => [x + c * u + s * v, z - s * u + c * v]
export const atLodge = frame(-584.5, -1035.6)
export const atChapel = frame(-605.3, -1010)
// Foundation medians in metres above the Cam, checked against both outlines
// in regionalStEdmunds.test.ts. The college guards load before the map.
const lodgeLevel = 13.464
export const chapelLevel = 12.904
export const stEdmundsFloors: Floor[] = []
type Point = Floor['corners'][number]

// The porch under the Okinaga Tower. The 2009 photographs and the college's
// 11 November 2024 view show the columns in front of the glazed doors. Their
// centres and the screen depth are estimates. See w60375445.json.
export const towerX = 57.6,
  towerZ = 37.9,
  towerFace = 3.7,
  towerEaves = 18.6,
  porchHeight = 2.8
const half = (r: number) => r * Math.tan(Math.PI / 8)
const apron = (r: number, z: number): Vec2[] => [
  [towerX, z + r],
  [towerX + half(r), z + r],
  [towerX + r, z + half(r)],
  [towerX + r, z - half(r)],
  [towerX + half(r), z - r],
  [towerX, z - r],
]
// The single step follows the mapped outline. The soffit follows the tower.
export const lodgeApron = apron(4.1, 37.5)
export const lodgeSoffit = apron(towerFace, towerZ)
export const lodgeColumns = [-1, 1].flatMap((side): Vec2[] => [
  [towerX + half(towerFace) - 0.1, towerZ + side * (towerFace - 0.27)],
  [towerX + towerFace - 0.27, towerZ + side * (half(towerFace) - 0.1)],
  [towerX + 0.36, towerZ + side * (towerFace - 0.27)],
])
// Only replace the projecting octagon. The return, door handles and stair
// block remain solid. A resurvey falls back to the original outline.
export function lodgeOpening(outline: Vec2[]) {
  if (outline.length !== 18) return
  for (const [i, p] of lodgeApron.entries()) {
    const [x, z] = atLodge(p),
      [u, v] = outline[i + 2]
    if (Math.hypot(x - u, z - v) > 0.35) return
  }
  return [
    ...outline.slice(0, 2),
    atLodge([towerX + 0.16, towerZ + towerFace]),
    atLodge([towerX + 0.16, towerZ - towerFace]),
    atLodge([57.5, towerZ - towerFace]),
    ...outline.slice(7),
  ]
}

export const lodgeCeilings: { roof: Vec2[]; low: number; high: number }[] = []
for (const [a, b, c, d] of [
  [0, 1, 4, 5],
  [1, 2, 3, 4],
]) {
  const point = (i: number): Point => {
    const [x, z] = atLodge(lodgeApron[i])
    return [x, lodgeLevel, z]
  }
  stEdmundsFloors.push({
    way: 'st-edmunds-lodge',
    corners: [point(a), point(b), point(c), point(d)],
    rails: 0,
  })
  lodgeCeilings.push({
    roof: [a, b, c, d].map((i) => atLodge(lodgeSoffit[i])),
    low: lodgeLevel + porchHeight,
    high: lodgeLevel + towerEaves,
  })
}
// The hanging lights leave standing room, but a jump can reach them.
export const lodgeLights = [-1.75, 1.75]
for (const side of lodgeLights) {
  const at = (u: number, v: number) => atLodge([towerX + 2.2 + u, towerZ - side + v])
  const r = 0.11
  lodgeCeilings.push({
    roof: [at(-r, r), at(r, r), at(r, -r), at(-r, -r)],
    low: lodgeLevel + 2.26,
    high: lodgeLevel + porchHeight,
  })
}

// South face of the chapel and curved flight on w147318854, after the
// autumn 2019 Main Court photograph. See w147318813.json. The caps project
// 3 cm beyond the brickwork. The ground falls towards the west end.
export const floor = 0.27,
  axis = 5.95,
  porchFace = 20.3,
  riser = 0.145
export const treads: Vec2[] = [
  [3.8, 2.32],
  [4.15, 2.65],
  [4.5, 2.98],
  [4.86, 3.31],
]
const chapelPoint = (u: number, v: number, y: number): Point => {
  const [x, z] = atChapel([u, v])
  return [x, chapelLevel + y, z]
}
const centre = chapelPoint(axis, porchFace, floor)
const count = 16
const arc = ([a, b]: Vec2, y: number) =>
  Array.from({ length: count + 1 }, (_, i) => {
    const t = Math.PI * (1 - i / count)
    return chapelPoint(axis + a * Math.cos(t), porchFace + b * Math.sin(t), y)
  })
// The capsule cannot settle on individual 33 cm treads. Slope through their
// centres and keep the landing flat right up to the closed door.
const midway = (i: number): Vec2 => {
  const [a, b] = treads[i],
    [p, q] = treads[i + 1]
  return [(a + p) / 2, (b + q) / 2]
}
const [a, b] = treads[0],
  [p, q] = midway(0)
const top = arc([2 * a - p, 2 * b - q], floor)
const middle = arc(midway(1), floor - 2 * riser)
const foot = arc(treads[3], floor - 3.5 * riser)
// Meet the terrain at the sides, where the last brick riser varies in
// height. Leave a single step onto the gradient from the drive.
for (const pt of foot) {
  const ground = terrainHeight(pt[0], pt[2])
  pt[1] = Math.max(ground + 0.032, Math.min(pt[1], ground + 0.21))
}
function flight(corners: Floor['corners']) {
  stEdmundsFloors.push({ way: 'w147318854', corners, rails: 0 })
}
for (let i = 0; i < count; i++) {
  if (i % 2 === 0) flight([centre, top[i], top[i + 1], top[i + 2]])
  flight([top[i], middle[i], middle[i + 1], top[i + 1]])
  flight([middle[i], foot[i], foot[i + 1], middle[i + 1]])
}

// Unmapped ramp behind the planter. Use the same diagonal as the flag
// paving on the long slope. Keep its walls and both end piers separate.
// Estimate the bend with a metre between copings. The earlier bed pinched
// the slope to about 60 cm here.
export const rampBend: Vec2 = [11.2, 17.9]
const rampFoot = (u: number, v: number): Point => [u, terrainHeight(...atChapel([u, v])) - chapelLevel, v]
export const chapelRamp: Point[] = [
  [8.15, floor - 0.004, 20.3],
  [9.75, floor - 0.004, 20.35],
  [10.6, floor - 0.004, 19.9],
  rampFoot(16.43, 16.73),
  rampFoot(16.03, 15.23),
  [rampBend[0], floor - 0.004, rampBend[1] - 0.05],
  [8.15, floor - 0.004, 18.95],
]
const ramp = chapelRamp.map(([u, y, v]) => chapelPoint(u, v, y))
const mid = ramp[5].map((x, i) => (x + ramp[6][i]) / 2) as Point
for (const corners of [
  [ramp[0], ramp[1], mid, ramp[6]],
  [ramp[1], ramp[2], ramp[5], mid],
  [ramp[3], ramp[4], ramp[5], ramp[2]],
] as Floor['corners'][]) {
  stEdmundsFloors.push({ way: 'st-edmunds-chapel-ramp', corners, rails: 0 })
}
