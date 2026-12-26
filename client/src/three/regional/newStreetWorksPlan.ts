import type { Vec2 } from '../../geo'
import { solidLine, solidPost, solidQuad, type Frame, type Solid } from './solidSpans'

// Mackay's works on East Road and New Street, the flats beside them, and the church hall and
// vicarage of St Matthew's: everything that stands outside the outlines on the map. The painters
// in blocks/ use the same figures. This file holds no drawing code, because the route planner
// loads it. Heights and places of the roofs are measured in the 1 m height survey of the
// Environment Agency, flown on 11 December 2019.

export const mackayId = 'w134638374',
  warehouseId = 'w134636570',
  laconId = 'w134636568',
  flatsId = 'w103374902',
  falconId = 'w103374899',
  hutId = 'w134641511',
  hallId = 'w134638372',
  vicarageId = 'w52116758'

/** U runs from A to B, left to right as seen from outside, and v into the plot. */
const front = ([x, z]: Vec2, [p, q]: Vec2): Frame => {
  const w = Math.hypot(p - x, q - z),
    [c, s] = [(p - x) / w, (q - z) / w]
  return (u, v) => [x + u * c - v * s, z + u * s + v * c]
}
/** The same with v counted away from the street. */
const plot = (a: Vec2, b: Vec2): Frame => {
  const at = front(a, b)
  return (u, v) => at(u, -v)
}
const quad = (at: Frame, [l, r]: Vec2, [f, b]: Vec2): [Vec2, Vec2, Vec2, Vec2] => [
  at(l, f),
  at(r, f),
  at(r, b),
  at(l, b),
]

// Mackay's ------------------------------------------------------------------------------

/** Front on East Road, from the showroom at the north end to the white wall in the south. */
export const mackayAt = plot([1354.3, -383.7], [1332.9, -361.3])
/** Recess of the shop door, in metres along the front, and its depth. */
export const recessAt: Vec2 = [18.015, 20.485],
  recessDeep = 1.25
const mackayOutline: Vec2[] = [
  [1345.5, -349.4],
  [1357.8, -335.1],
  [1376.7, -344.3],
  [1370.3, -357.8],
  [1380.6, -363.1],
  [1371.2, -378.1],
  [1366.1, -375.2],
  [1362.6, -379],
  [1367, -384.1],
  [1360.1, -391.5],
  [1353.2, -384.9],
  [1354.3, -383.7],
]
export const mackayRing: Vec2[] = [
  ...mackayOutline,
  mackayAt(recessAt[0], 0),
  mackayAt(recessAt[0], recessDeep),
  mackayAt(recessAt[1], recessDeep),
  mackayAt(recessAt[1], 0),
  [1332.9, -361.3],
]
/** Brick wall of the yard on the corner of New Street, up to its grey gates. */
export const yardWall: Vec2[] = [mackayAt(31.1, 3), [1345.5, -349.4], [1354.356, -339.104]]
export const yardPier: Vec2 = [1357.43, -335.53]
/** Fence of the yard on New Street, with its gates standing open on the mapped drive. */
export const yardFence = { high: 2.3, blue: [1377.9, -344.6] as Vec2, mesh: [1406.2, -357.7] as Vec2 }
const fence = front(yardFence.blue, yardFence.mesh)
export const yardLength = 31.2
export const yardGate = { from: 10.3, to: 16.9, leaf: 3.1 }
export const fenceAt = (u: number, v = 0) => fence(u, -v)
export const fenceLines: Vec2[][] = [
  [fenceAt(0), fenceAt(yardGate.from)],
  [fenceAt(yardGate.to), fenceAt(yardLength)],
]
/** Open leaves, swung into the yard. */
export const gateLeaves: Vec2[][] = [
  [fenceAt(yardGate.from), fenceAt(yardGate.from - 0.5, yardGate.leaf)],
  [fenceAt(yardGate.to), fenceAt(yardGate.to + 0.5, yardGate.leaf)],
]
/** White hut in the yard: its middle and its size along New Street and across. */
export const hut = { u: 5.4, v: 13.4, wide: 3.6, deep: 2.4, high: 2.35 }
/** Hoops before the yard wall on East Road. */
export const hoops: Vec2[] = [6, 7.7, 9.4, 11.1, 12.8].map((v) => mackayAt(32.35, v))

// 75 New Street ---------------------------------------------------------------------------

export const flatsAt = plot([1459.4, -384.4], [1467.6, -387.3])
/** Bronze frame of the balconies: its depth, its four posts and the garden wall before it. */
export const balconies = { out: 1.55, posts: [0.12, 2.94, 5.76, 8.56], wall: 2.3, high: 0.75 }
export const patio: Vec2[] = [
  flatsAt(0.05, -0.1),
  flatsAt(0.05, -balconies.wall),
  flatsAt(8.58, -balconies.wall),
]

// St Matthew's Church Hall --------------------------------------------------------------------

/** From the north corner of the west front to the south, and east. */
export const hallAt = plot([1383.5, -216.8], [1384.4, -208.4])
/** The low link runs on to the north gable of the church. */
export const link = { from: 8.45, to: 17.97, end: 21.25, v: [11.4, 14.38] as Vec2 }
export const hedge: Vec2[] = [hallAt(9.9, 0.65), hallAt(14, 1.4), hallAt(20.5, 3.3)]

// The vicarage ------------------------------------------------------------------------------

/** From the east end of the front on Geldart Street to the west. */
export const vicarageAt = plot([1441.1, -193.8], [1423.8, -191.5])
/** The garage stands outside the outline, beside the east wall. */
export const garage = { u: [-4.35, 0.25] as Vec2, v: [2.7, 7.3] as Vec2, high: 2.75 }

/** Walls of the house and its west wing, which stand back from the outline on the map. */
export const vicarageRing: Vec2[] = (
  [
    [0, 0.95],
    [12.5, 0.95],
    [12.5, 2.95],
    [17.1, 2.95],
    [17.1, 5.95],
    [12.5, 5.95],
    [12.5, 9.98],
    [3.04, 9.98],
    [3.04, 7.36],
    [0, 7.36],
  ] as Vec2[]
).map((p) => vicarageAt(...p))

const post = (id: string, at: Vec2, size: number, high: number): Solid => solidPost(id, at, size, high)
export const newStreetWorksSolids: Solid[] = [
  ...fenceLines.flatMap((line, i) => solidLine('mackay-fence-' + i, line, 0.12, yardFence.high)),
  ...gateLeaves.flatMap((line, i) => solidLine('mackay-gate-' + i, line, 0.1, 2.1)),
  solidQuad(
    'mackay-hut',
    quad(fenceAt, [hut.u - hut.wide / 2, hut.u + hut.wide / 2], [hut.v - hut.deep / 2, hut.v + hut.deep / 2]),
    hut.high
  ),
  ...solidLine('mackay-yard', yardWall, 0.26, 2.5),
  ...[yardWall[0], yardWall[2], yardPier].map((at, i) => post('mackay-pier-' + i, at, 0.5, 2.7)),
  ...hoops.map((at, i) => post('mackay-hoop-' + i, at, 0.7, 0.8)),
  ...balconies.posts.map((u, i) => post('flats-post-' + i, flatsAt(u, -balconies.out), 0.2, 8.4)),
  ...solidLine('flats-patio', patio, 0.24, balconies.high),
  solidQuad('hall-link', quad(hallAt, [link.to - 0.1, link.end], link.v), 3.4),
  ...solidLine('hall-hedge', hedge, 0.7, 1.6),
  solidQuad('vicarage-garage', quad(vicarageAt, garage.u, garage.v), garage.high),
]
