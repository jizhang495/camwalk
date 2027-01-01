import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, type Yard } from '../../yardPlan'

export const yaw = -3.046
export const origin: Vec2 = [-19.1, -3368.4]
export const axis = frameAt(origin, yaw)
export const centre = 19.426
export const front = -0.718,
  rear = -8.851
export const side = 2.063,
  end = -17.71
export const clear = 4.51,
  head = 2.619
const edge = centre - clear / 2
function wing(west: boolean) {
  const ring = [
    [side, front],
    [4.676, front],
    [4.676, -1.969],
    [7.209, -1.969],
    [7.209, front],
    [edge, front],
    [edge, rear],
    [10.196, rear],
    [10.196, end],
    [side, end],
    [side, -5.866],
    [3.314, -5.866],
    [3.314, -3.331],
    [side, -3.331],
  ].map(([u, v]) => axis(west ? 2 * centre - u : u, v))
  return west ? ring.reverse() : ring
}
export const east = wing(false),
  west = wing(true)
const span = [axis(edge, front), axis(edge + clear, front), axis(edge + clear, rear), axis(edge, rear)]
// One opening under both halves of the balcony. The rear wall seen
// from Chieftain Way is inside the court, beyond the clear driveway.
export const orchardFoxgloveNorthWalls = {
  w262206621: {
    corners: 6,
    ring: east.flat(),
    above: [[head, 11.56, span.flat()]] as [number, number, number[]][],
  },
  w262206619: { corners: 6, ring: west.flat() },
}
const pavers = 'herringbone:#b8a688'
const paving: NonNullable<Yard['paving']> = []
function walk(l: number, r: number, f: number, b: number, finish: string, y = -0.016) {
  paving.push({ ring: [axis(l, f), axis(r, f), axis(r, b), axis(l, b)], finish, y })
}
walk(edge - 0.03, edge + clear + 0.03, 4.068, rear - 0.036, pavers)
walk(10.19, 2 * centre - 10.19, rear, end - 2.517, pavers)
walk(side, 37.047, 4.191, 1.117, 'asphalt:#756d67', -0.023)
walk(3.22, 7.517, 1.159, -2.023, 'flags:#a99a85')
walk(30.925, 34.291, 1.159, -2.023, 'flags:#b1a18e')
walk(0.61, 3.363, -3.321, -5.878, 'flags:#ae9983')
walk(35.469, 40.133, -3.277, -5.946, 'flags:#af9987')
walk(38.292, 41.638, 1.689, end, 'asphalt:#8a7e74')
const edges: NonNullable<Yard['edges']> = []
function bed(...line: Vec2[]) {
  edges.push({ kind: 'rails', line, height: 1.066, tint: 'gault:#c9ae7d', coping: 'gault:#b69e73' })
}
bed(axis(7.24, front), axis(7.24, 1.075), axis(edge - 0.163, 1.075), axis(edge - 0.163, front))
bed(
  axis(edge + clear + 0.16, front),
  axis(edge + clear + 0.16, 1.075),
  axis(30.663, 1.075),
  axis(30.663, front)
)
bed(axis(36.789, -6.164), axis(38.381, -6.164), axis(38.381, -17.681), axis(36.793, -17.681))
edges.push({
  kind: 'wall',
  height: 1.869,
  tint: 'gault:#ceae78',
  coping: 'brick:#8d5943',
  line: [axis(10.215, end), axis(10.215, end - 2.494), axis(28.645, end - 2.494), axis(28.645, end)],
})
export const signs: [Vec2, number][] = [
  [axis(1.859, -2.154), yaw - Math.PI / 2],
  [axis(37.682, -2.74), yaw + Math.PI / 2],
]
export const garden: Yard = {
  paving,
  edges,
  shrubs: [
    [...axis(5.264, 0.279), 0.541, '#607250'],
    [...axis(8.141, 0.568), 0.531, '#657448'],
    [...axis(11.062, 0.291), 0.673, '#547144'],
    [...axis(14.656, 0.331), 0.56, '#596842'],
    [...axis(23.518, 0.387), 0.608, '#596a48'],
    [...axis(28.75, 0.238), 0.615, '#52633e'],
    [...axis(35.461, 0.312), 0.723, '#668144'],
    [...axis(37.151, -1.08), 0.696, '#7d8c48'],
    [...axis(37.617, -2.396), 0.569, '#65483d'],
    [...axis(37.491, -8.12), 0.635, '#657443'],
  ],
  cars: [
    parked(axis(13.487, -13.46), axis(14.803, -13.46), 6, 0.977),
    parked(axis(25.617, -15.793), axis(24.6, -15.76), 2, 0.938),
  ],
}
const { walls, solids } = guards(garden)
for (const [i, [[x, z], angle]] of signs.entries()) {
  const f = frameAt([x, z], angle)
  walls.push(['street-name-' + i, [f(-0.652, 0), f(0.652, 0)], 0.096, 0.823])
}
export default {
  homes: ['w262206621', 'w262206619'],
  walls,
  solids,
  bounds: [-61, -3373, -18, -3345],
  trees: [
    [...axis(41.417, -12.503), 5.59, 3.489],
    [...axis(41.593, -16.861), 5.068, 2.772],
  ],
} satisfies PlacePlan
