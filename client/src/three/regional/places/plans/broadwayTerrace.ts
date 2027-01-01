import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, thicketEnds, type Edge, type Yard } from '../../yardPlan'

// One mapped façade, a continuous eave and twelve narrow houses.
// East faces Broadway. The side passage beside the Blue Ball stays clear.
export const origin: Vec2 = [-1598.7, 2294.9]
export const yaw = Math.atan2(44.9, 7.7)
export const at = frameAt(origin, yaw)
export const span = Math.hypot(44.9, 7.7),
  bay = span / 12
export const middle = (i: number) => (i + 0.5) * bay
export const entrance = (i: number) => middle(i) + (i % 2 ? -1 : 1) * 1.012
export const frontLevel = 8.027

// The end of the studio row is slightly oblique to Broadway.
export const studio: Vec2 = [-1624.2, 2259.3]
export const along = frameAt(studio, Math.PI / 2)
export const studioLevel = 7.347
export const table = at(14.287, 1.416)
export const barrow = along(14.672, 3.574)

const paving: NonNullable<Yard['paving']> = []
const edges: Edge[] = []
const shrubs: NonNullable<Yard['shrubs']> = []
const stone = 'stone:#967f66'
for (let i = 0; i < 12; i++) {
  const x = middle(i),
    door = entrance(i)
  // The kerb moves away from the frontages towards the bend at No. 87.
  const verge = 3.011 + 0.024 * x + 0.028 * Math.max(0, x - 28.92)
  const side = i % 2 ? -1 : 1,
    outer = x - side * (bay / 2 - 0.122),
    inner = door - side * 0.782
  const stop = verge - 0.406
  const end = door + side * 0.648
  paving.push({
    ring: [at(end, -0.041), at(inner, -0.041), at(inner, verge + 0.196), at(end, verge + 0.196)],
    finish: i % 3 ? 'stone:#998b7a' : 'pavers:#957b62',
    y: 0.018,
  })
  if (i === 3 || i === 11) {
    paving.push({
      ring: [at(inner, -0.034), at(outer, -0.034), at(outer, stop - 0.42), at(inner, stop - 0.42)],
      finish: stone,
      y: 0.018,
    })
  }
  const wall: Edge = {
    kind: 'wall',
    line: [at(inner, stop), at(outer, stop)],
    height: 0.422 + i * 0.012,
    tint: 'gault:#a38d70',
    coping: 'stone:#94816d',
  }
  if (i === 11) edges.push({ kind: 'palings', line: wall.line, height: 0.953, tint: '#948570' })
  else edges.push(wall)
  if (i !== 3 && i !== 6 && i !== 10 && i !== 11)
    edges.push({
      kind: i < 5 ? 'privet' : 'hedge',
      line: [at(inner - side * 0.142, stop - 0.479), at(outer + side * 0.191, stop - 0.479)],
      depth: 0.76,
      height: i < 5 ? 0.857 : 1.293,
      tint: i % 2 ? '#788843' : '#66813f',
    })
}

// The sunny entrance has a metal table and flowers in the sash.
// A tall burgundy shrub, clipped privet and climbing roses distinguish
// the northern gardens in the reverse view.
shrubs.push(
  [...at(0.924, 0.995), 1.004, '#547135'],
  [...at(6.577, 1.091), 1.146, '#42642b'],
  [...at(8.557, 0.848), 0.847, '#4d682b'],
  [...at(14.863, 2.412), 0.747, '#455c2d'],
  [...at(14.945, 0.712), 1.311, '#6d8539'],
  [...at(16.878, 2.314), 1.119, '#7c8f48'],
  [...at(22.857, 2.254), 1.484, '#697331'],
  [...at(24.021, 2.742), 1.246, '#6a8038'],
  [...at(29.35, 2.474), 1.65, '#767d44'],
  [...at(30.558, 1.221), 1.341, '#65813d'],
  [...at(32.116, 2.8), 1.147, '#688c44'],
  [...at(37.615, 1.084), 1.384, '#63773b'],
  [...at(36.499, 2.613), 1.451, '#62823b'],
  [...at(38.502, 2.845), 1.74, '#5d8434'],
  [...at(39.338, 0.939), 1.674, '#68932e'],
  [...at(44.645, 0.664), 0.985, '#5a7128'],
  [...at(16.656, 1.181), 1.345, '#668036'],
  [...at(20.847, 2.833), 0.919, '#526c33'],
  [...at(21.981, 1.359), 1.784, '#384c28'],
  [...at(23.31, 1.288), 1.682, '#497436'],
  [...at(29.441, 1.133), 1.454, '#5d7131'],
  [...at(31.463, 2.047), 2.206, '#733536'],
  [...at(36.546, 2.035), 1.937, '#47732b'],
  [...at(38.58, 1.152), 1.836, '#55762a'],
  [...at(39.3, 2.96), 1.009, '#658139'],
  [...at(44.812, 1.349), 1.424, '#517831'],
  [...at(45.242, 2.653), 2.475, '#5d7e2b'],
  [...at(45.672, 0.847), 1.967, '#476824']
)

// Two pairs of bays meet the low studio range at the ends of
// their gardens. Keep the path to the northern studio open.
paving.push(
  {
    ring: [along(12.243, -0.066), along(14.839, -0.066), along(14.839, 1.537), along(12.243, 1.537)],
    finish: stone,
    y: 0.019,
  },
  {
    ring: [along(12.556, 1.537), along(13.566, 1.537), along(13.578, 5.419), along(12.63, 5.47)],
    finish: 'stone:#8b7b67',
    y: 0.019,
  }
)
edges.push(
  {
    kind: 'wall',
    line: [along(15.123, -0.075), along(15.606, 8.49)],
    height: 2.014,
    depth: 0.197,
    tint: 'painted:#d6d5ca',
    coping: 'brick:#995f4c',
  },
  {
    kind: 'leaves',
    line: [along(11.886, 0.045), along(11.673, 4.995), along(11.473, 7.583)],
    height: 2.283,
    depth: 0.947,
    tint: '#51712d',
  },
  { kind: 'board', line: [along(7.687, 0.05), along(7.356, 5.944)], height: 1.736, tint: '#836847' }
)
shrubs.push(
  [...along(12.149, 0.958), 2.236, '#577435'],
  [...along(12.213, 2.112), 0.81, '#5f7335'],
  [...along(13.978, 1.712), 0.567, '#627539'],
  [...along(14.912, 2.236), 0.597, '#617636'],
  [...along(14.295, 4.191), 0.561, '#567d36'],
  [...along(12.194, 4.586), 0.763, '#477638'],
  [...along(11.906, 3.482), 1.463, '#546a27'],
  [...along(14.473, 1.345), 1.128, '#517144'],
  [...along(14.735, 5.519), 0.982, '#447425']
)
export const yard: Yard = { paving, edges, shrubs }
const fence = guards(yard)
export default {
  homes: ['w179316407', 'w201115571'],
  bounds: [-1626, 2241, -1585, 2297],
  walls: fence.walls,
  trees: [
    [...along(14.984, 4.847), 12.26, 5.116],
    [...at(45.298, 1.422), 5.719, 3.739],
  ],
  solids: [
    ...bushes(yard),
    ...thicketEnds(yard),
    ['table', plot(table, yaw, 0.933, 0.871), 0.706],
    ['wheelbarrow', plot(barrow, Math.PI / 2, 0.758, 1.468), 0.856],
  ],
} satisfies PlacePlan
