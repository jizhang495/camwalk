import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, post, type Edge, type Yard } from '../../yardPlan'

// The public face is the one on the green. The aerial view and TL4060
// agree on a shallower row slightly north of the mapped outer rectangle.
export const yaw = Math.atan2(1.6, -4.9)
const f = frameAt([-212.9, -3213.4], yaw)
const depth = 9.339
const front = 1.176
const rear = front - depth
const foot = front + 1.403
const fence = -14.719
const wall = 'gault:#d8bd94'
const coping = 'brick:#9c5642'

function bay(a: number, b: number, hand: -1 | 1, colour: string, edge?: 'left' | 'right') {
  const middle = (a + b) / 2
  const ring = [f(a, front), f(b, front), f(b, rear), f(a, rear)]
  return { ring, a, b, middle, door: middle + hand * 0.932, hand, colour, edge }
}
export const row: Record<string, ReturnType<typeof bay>> = {
  w552133306: bay(-10.218, -5.06, 1, 'enamel:#172e4b', 'left'),
  w868696704: bay(-5.06, 0, -1, 'enamel:#263457'),
  w868696703: bay(0, 5.155, 1, 'enamel:#2c5448'),
  w868696702: bay(5.155, 10.243, -1, 'enamel:#5d2f62', 'right'),
  w868696701: bay(11.381, 16.57, 1, 'enamel:#445468', 'left'),
  w868696700: bay(16.57, 21.724, -1, 'enamel:#486159'),
  w868696699: bay(21.724, 26.91, 1, 'enamel:#3c4c5e'),
  w868696698: bay(26.91, 32.19, -1, 'enamel:#3d5553', 'right'),
}
export const orchardCranesbillWalls = Object.fromEntries(
  Object.entries(row).map(([id, p]) => [id, { corners: 4, ring: p.ring.flat() }])
)

const edges: Edge[] = []
const paving: NonNullable<Yard['paving']> = []
function low(...line: Vec2[]) {
  edges.push({ kind: 'wall', line, height: 0.986, depth: 0.263, tint: wall, coping })
}
const run = (a: number, b: number) => [f(a, rear), f(a, fence), f(b, fence), f(b, rear)]
function flags(a: number, b: number, z: number, end: number, finish: string, y: number) {
  paving.push({ ring: [f(a, z), f(b, z), f(b, end), f(a, end)], finish, y })
}
for (const { a, b, door, edge, hand } of Object.values(row)) {
  const l = door - 0.953,
    r = door + 0.953
  if (hand === 1) {
    low(f(l, foot), f(l - 0.343, foot))
    low(f(r, foot), f(b - 0.01, foot))
  } else {
    low(f(a + 0.01, foot), f(l, foot))
    low(f(r, foot), f(r + 0.363, foot))
  }
  const back = hand === 1 ? l : r
  low(f(back, foot), f(back, front + 0.013))
  flags(door - 0.702, door + 0.702, front - 0.075, foot + 0.401, 'flags:#c9bb9e', -0.005)
  flags(a + 0.08, b - 0.08, rear + 0.046, rear - 1.611, 'flags:#b8a992', -0.008)
  if (edge !== 'right')
    edges.push({ kind: 'board', line: [f(b, rear), f(b, fence)], height: 1.774, tint: '#917358' })
}
// Short returns flank the paired doors. Leave gravel forecourts open
// at the lower windows and keep both ends of the passage clear.
for (const [a, b] of [
  [-10.191, 10.183],
  [11.427, 32.109],
]) {
  edges.push({ kind: 'board', line: run(a, b), height: 1.804, tint: '#82664f' })
  flags(a, b, front + 0.011, foot + 0.36, 'aggregate:#bcac8e', -0.017)
  flags(a, b, fence + 0.044, -24.111, 'herringbone:#999182', -0.018)
}
flags(10.411, 11.219, foot + 0.15, -18.049, 'flags:#c1b599', -0.008)
// The oblique rear view picks out the side passage, two paved parking
// spaces and the narrow timber shade in the next garden.
export const shade = f(13.563, -10.708)
export const uprights: Vec2[] = []
for (const x of [-1.652, 1.652]) for (const z of [-1.295, 1.295]) uprights.push([x, z])
flags(11.81, 15.34, -9.773, -12.143, 'flags:#a99576', -0.007)
flags(5.573, 7.899, -9.781, -12.114, 'flags:#a5957b', -0.01)
export const garden: Yard = {
  edges,
  paving,
  sheds: [
    {
      at: f(1.471, -12.752),
      yaw,
      size: [2.115, 3.224, 1.928, 2.278],
      walls: 'matte:#557e92',
      roof: 'slate:#858984',
      door: '#456372',
    },
    {
      at: f(-3.59, -17.951),
      yaw: yaw + Math.PI,
      size: [5.417, 6.136, 2.343, 3.927],
      walls: wall,
      roof: 'slate:#626264',
      door: '#766d60',
    },
  ],
  cars: [
    parked(f(8.989, -18.288), f(8.994, -22.316), 2, 0.96),
    parked(f(20.457, -18.631), f(20.479, -22.476), 6, 0.96),
  ],
  shrubs: [
    [...f(-2.123, 1.767), 0.453, '#686338'],
    [...f(15.132, -11.711), 1.211, '#6d7c3b'],
    [...f(3.683, -11.858), 0.466, '#637444'],
  ],
}
const { walls, solids } = guards(garden)
for (const [i, [u, z]] of uprights.entries())
  solids.push(['shade-' + i, post(f(13.563 + u, -10.708 + z), 0.088), 2.242])
export default {
  homes: Object.keys(row),
  bounds: [-254, -3229, -201, -3185],
  walls,
  solids,
} satisfies PlacePlan
