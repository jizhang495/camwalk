import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, post, type Edge, type Yard } from '../../yardPlan'

// Both rows step forward from the mapped rear enclosures. The passage
// between them and the footway at No. 87 reach different parking courts.
export const yaw = Math.atan2(-4.5, -1.5)
const f = frameAt([-290.2, -3269.6], yaw)
const edges: Edge[] = []
const paving: NonNullable<Yard['paving']> = []
const wall = 'gault:#d4b68a',
  coping = 'brick:#974833'
function low(a: Vec2, b: Vec2) {
  edges.push({ kind: 'wall', height: 0.996, depth: 0.233, tint: wall, coping, line: [a, b] })
}
function fence(...line: Vec2[]) {
  edges.push({ kind: 'board', height: 1.762, tint: '#866749', line })
}
function slab(a: number, b: number, z: number, back: number, finish: string, y = -0.01) {
  paving.push({ ring: [f(a, z), f(b, z), f(b, back), f(a, back)], finish, y })
}

function bay(a: number, b: number, hand: number, edge?: 'left' | 'right') {
  const second = a > 10
  const front = second ? 3.794 : 2.315,
    back = front - 9.316
  const ring = [f(a, front), f(b, front), f(b, back), f(a, back)]
  const door = (a + b) / 2 + 0.932 * hand
  const foot = front + 1.285
  const returnAt = door - hand * 0.963
  low(f(door + hand * 0.956, foot), f(hand === 1 ? b : a, foot))
  low(f(returnAt, foot), f(returnAt, front + 0.006))
  low(f(returnAt, foot), f(returnAt - hand * 0.417, foot))
  slab(door - 0.626, door + 0.626, foot + 0.273, front - 0.033, 'flags:#c9b996', -0.006)
  slab(a + 0.136, b - 0.136, back + 0.024, back - 1.271, 'flags:#b5a38a')
  if (edge !== 'left') fence(f(a, back), f(a, -13.716))
  return { a, b, ring, door, hand, edge, darkFrames: true }
}
export const row: Record<string, ReturnType<typeof bay>> = {
  w552133304: bay(-9.799, -4.887, 1, 'left'),
  w721087502: bay(-4.887, 0, -1),
  w721087501: bay(0, 4.913, 1),
  w721087500: bay(4.913, 9.471, -1, 'right'),
  w721087503: bay(11.274, 15.823, 1, 'left'),
  w721087499: bay(15.823, 20.724, -1),
  w721087498: bay(20.724, 25.738, 1),
  w721087497: bay(25.738, 30.746, -1, 'right'),
}
export const orchardCranesbillWestWalls = Object.fromEntries(
  Object.entries(row).map(([id, t]) => [id, { corners: 4, ring: t.ring.flat() }])
)
for (const [a, b, z] of [
  [-9.799, 9.471, 2.315],
  [11.274, 30.746, 3.794],
]) {
  fence(f(a, z - 9.316), f(a, -13.716), f(b, -13.716), f(b, z - 9.316))
  slab(a, b, z + 1.483, z - 0.015, 'aggregate:#817365', -0.022)
  slab(a, b, -13.727, -19.821, 'herringbone:#979189', -0.014)
}
slab(9.612, 11.132, 3.861, -20.627, 'flags:#cec1a5')
export const lights = [f(-4.693, 4.038), f(19.16, 5.233)]
const shrubs: NonNullable<Yard['shrubs']> = []
function cluster(u: number, v: number, c: string, d: string) {
  shrubs.push(
    [...f(u - 0.623, v + 0.126), 0.563, c],
    [...f(u + 0.107, v + 0.167), 0.437, d],
    [...f(u + 0.871, v + 0.066), 0.779, c]
  )
}
cluster(-1.492, 3.373, '#735344', '#6e594a')
cluster(1.513, 3.168, '#648045', '#80824b')
cluster(8.154, 3.195, '#567437', '#526f39')
cluster(12.528, 4.743, '#7f8838', '#6d863f')
cluster(16.864, 4.889, '#647630', '#795444')
cluster(21.864, 4.841, '#634930', '#78603d')
cluster(28.788, 4.653, '#486229', '#476837')
shrubs.push([...f(25.54, 5.379), 0.612, '#68873f'])
export const garden: Yard = {
  edges,
  paving,
  shrubs,
  sheds: [
    {
      at: f(23.085, -21.293),
      yaw,
      size: [5.618, 6.187, 2.385, 4.391],
      walls: wall,
      roof: 'slate:#64666a',
      door: '#745a44',
    },
  ],
  cars: [
    parked(f(5.241, -16.583), f(5.22, -20.347), 6, 0.921),
    parked(f(16.176, -16.682), f(16.183, -13.44), 2, 0.968),
  ],
}
const { walls, solids } = guards(garden)
for (let i = 0; i < lights.length; i++) solids.push(['lamp-' + i, post(lights[i], 0.139), 5.211])
export default {
  homes: Object.keys(row),
  walls,
  solids,
  bounds: [-306, -3281, -268, -3233],
} satisfies PlacePlan
