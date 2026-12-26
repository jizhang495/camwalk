import type { Vec2 } from '../../geo'
import { onFrontMap, overstreamBay, overstreamDeep, overstreamFront, waterman } from './mitchamsPlan'
import { bayRing, frameAt, solidBox, solidLine, solidQuad, type Solid } from './solidSpans'

// Front railings of the tall terrace on Chesterton Road and the garden of
// Overstream House, for walkers and routes. No drawing code here, because the
// route planner loads the solids first. Figures are in the frames of the two
// models: U along the front from the left, V into the plot.
export type Edge = { from: Vec2; to: Vec2; high: number }

/** Railing on a dwarf wall along the areas of the terrace. */
export const areaFront = -1.35
/** The last flight is shorter, because the mapped footway cuts the corner beside it. */
export const lastFlight = { from: 68.2, to: 70.4, front: -1.1 }
const terrace = frameAt([536.4, -1155.9], 0.3244)
const terraceLine: Vec2[] = [
  [0.05, 0],
  [0.05, areaFront],
  [lastFlight.from, areaFront],
  [lastFlight.from, -0.7],
  [lastFlight.to, -0.7],
  [lastFlight.to, 0],
]
const terraceEdges = terraceLine.slice(1).map((to, i): Edge => ({ from: terraceLine[i], to, high: 1.2 }))

/** Railing and low wall before the bay of Overstream House, then the green fence beside the drive. */
export const overstream: { rail: Edge; wall: Edge[]; fence: Edge[] } = {
  rail: { from: [-3.4, 5], to: [-3.4, 1.7], high: 1.1 },
  wall: [
    { from: [-3.4, 1.7], to: [-3.4, -0.2], high: 0.85 },
    { from: [-3.4, -0.2], to: [-0.1, -0.2], high: 0.85 },
  ],
  fence: [
    { from: [0.15, -0.15], to: [1.5, -1.95], high: 1.75 },
    { from: [1.5, -1.95], to: [20.6, -1.95], high: 1.75 },
    { from: [20.6, -1.95], to: [20.7, -0.95], high: 1.75 },
  ],
}
const house = frameAt(...overstreamFront)

const solids = (id: string, frame: typeof house, edges: Edge[], depth: number) =>
  edges.flatMap(({ from, to, high }, i) => solidLine(`${id}-${i}`, [frame(from[0], -from[1]), frame(to[0], -to[1])], depth, high))
/** The bay on the gable of Overstream House, whose wall runs from the back to the front. */
const overstreamBaySolid = (() => {
  const { x, high } = overstreamBay,
    at = onFrontMap(overstreamFront)
  const [a, b, c, d] = bayRing(x, overstreamBay).map(([along, out]) => at(out, overstreamDeep - along))
  return solidQuad('overstream-bay', [a, b, c, d], high)
})()
/** Benches under the windows of The Waterman. */
const benches = waterman.benches.at.map((u, i) => {
  const { out, w, d, high } = waterman.benches
  return solidBox('waterman-bench-' + i, frameAt(...waterman.front), u, out, w, d, high)
})
export const mitchamsEdges: Solid[] = [
  ...solids('mitchams-terrace', terrace, terraceEdges, 0.24),
  ...solids('overstream-front', house, [overstream.rail, ...overstream.wall], 0.2),
  ...solids('overstream-fence', house, overstream.fence, 0.12),
  overstreamBaySolid,
  ...benches,
]
