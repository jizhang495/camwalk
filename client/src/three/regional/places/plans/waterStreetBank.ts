import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, offset, thicketEnds, type Yard } from '../../yardPlan'

// Two detached houses east of the bridge. The EA 1 m tile TL4555
// puts both roof edges further along Water Street than the map.
// Work from the riverside corners. +Z faces the water.
export const corner = {
  origin: frameAt([1937, -1517.3], Math.atan2(5.2, 11.1))(3.5, -0.45),
  yaw: Math.atan2(5.2, 11.1),
  width: 10.67,
  depth: 7.92,
  wing: 5.57,
  length: 15.89,
}
export const gable = {
  origin: frameAt([1952, -1535.9], Math.atan2(4.9, 10.1))(2.77, -0.31),
  yaw: Math.atan2(4.9, 10.1),
  width: 10.08,
  depth: 6.74,
  lean: 3.66,
  out: 1.78,
}
const a = frameAt(corner.origin, corner.yaw)
const b = frameAt(gable.origin, gable.yaw)
export const bankCornerWalls = {
  corners: 6,
  ring: [
    a(0, 0),
    a(corner.width, 0),
    a(corner.width, -4.07),
    a(corner.width + 0.36, -4.07),
    a(corner.width + 0.36, -4.83),
    a(corner.width, -4.83),
    a(corner.width, -corner.depth),
    a(corner.wing, -corner.depth),
    a(corner.wing, -corner.length),
    a(0, -corner.length),
  ].flat(),
}
export const bankGableWalls = {
  corners: 4,
  ring: [
    b(0, gable.out),
    b(gable.lean, gable.out),
    b(gable.lean, 0),
    b(gable.width, 0),
    b(gable.width, -gable.depth),
    b(0, -gable.depth),
  ].flat(),
}
// The path ends follow the back of the raised pavement. Keep the
// broad space between houses and the bank below the hedges open.
const street = (s: number) =>
  offset(
    [
      [1917, -1539.4],
      [1957.1, -1561.5],
    ],
    s,
    4.32
  )
export const bankGardens: Yard = {
  edges: [
    { kind: 'hedge', line: [a(-4.67, 6.39), a(-2.91, 6.35)], height: 5.43, depth: 1.24, tint: '#3a5528' },
    { kind: 'palings', line: [a(0.29, 2.24), a(0.29, 5.71)], height: 1.19, tint: '#81735f' },
    { kind: 'palings', line: [a(8.41, 3.46), a(11.12, 3.46)], height: 1.17, tint: '#79715c' },
    // The mature shrubs follow the garden rather than the waterline.
    {
      kind: 'leaves',
      line: [a(1.35, 2.4), a(4.67, 2.26), a(7.14, 2.32)],
      height: 4.36,
      depth: 1.84,
      tint: '#3a532c',
    },
    { kind: 'leaves', line: [a(6.92, 1.73), a(9.26, 1.46)], height: 3.11, depth: 1.42, tint: '#546832' },
    { kind: 'leaves', line: [b(5.25, 3.59), b(9.68, 3.59)], height: 2.52, depth: 1.23, tint: '#3c532c' },
  ],
  shrubs: [
    [...a(1.1, 4.37), 3.04, '#486230'],
    [...a(2.56, 4.71), 2.41, '#526a35'],
    [...a(3.73, 4.54), 1.97, '#3d5333'],
    [...a(6.12, 3.25), 2.41, '#465b32'],
    [...a(8.36, 2.02), 1.93, '#3c5f31'],
    [...a(10.61, 1.99), 2.14, '#526d39'],
    [...b(1.86, 3.57), 2.14, '#637644'],
    [...b(4.63, 3.34), 2.18, '#657536'],
    [...b(9.12, 5.21), 1.84, '#536434'],
  ],
  paving: [
    {
      ring: [a(1.93, -corner.length), a(2.97, -corner.length), street(14.97), street(13.87)],
      finish: 'flags:#b5ad98',
      y: 0.014,
    },
    {
      ring: [b(4.57, -gable.depth), b(5.61, -gable.depth), street(38.09), street(36.99)],
      finish: 'flags:#aea791',
      y: 0.014,
    },
  ],
}
const { walls, solids } = guards(bankGardens)
export default {
  bounds: [1930, -1557, 1969, -1510],
  homes: ['w135978729', 'w135978718'],
  // The summer and winter photos locate the tree in the gap between
  // the houses. Pruning and seasonal spread are uncertain.
  trees: [[1963.33, -1534.77, 15.1, 13.82, 'Aesculus']],
  walls,
  solids: [...solids, ...bushes(bankGardens), ...thicketEnds(bankGardens)],
} satisfies PlacePlan
