import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'

const northYaw = -1.424,
  southYaw = -1.653
const north = frameAt([-52.368, -3341.128], northYaw)
const south = frameAt([-47.344, -3303.134], southYaw)
const paving: NonNullable<Yard['paving']> = []
const edges: NonNullable<Yard['edges']> = []
const bins: NonNullable<Yard['bins']> = []
const stock = 'gault:#d7c096',
  cap = 'gault:#c9af87'
function yard(f: Frame, a: number, b: number, z: number, back: number, finish: string, y = -0.016) {
  paving.push({ ring: [f(a, z), f(b, z), f(b, back), f(a, back)], finish, y })
}
function fence(...line: Vec2[]) {
  edges.push({ kind: 'board', line, height: 1.783, tint: '#86634a' })
}
function wall(a: Vec2, b: Vec2, tall = true) {
  edges.push({
    kind: tall ? 'wall' : 'rails',
    line: [a, b],
    tint: stock,
    coping: cap,
    height: tall ? 1.241 : 1.034,
    depth: 0.224,
  })
}
const rows = [
  'w868757888',
  'w868757887',
  'w868757886',
  'w868757885',
  'w868757884',
  'w868757889',
  'w868757890',
  'w868757891',
  'w868757892',
  'w868757893',
]
export const depth = 8.814,
  hood = 0.99,
  step = 0.206
export const jamb = 1.142,
  opening = 0.704,
  head = 2.259
export const bridgeWidth = 6.018,
  bridgeDepth = 5.66

// Twin rows face the same road. The roofs turn across the entrances
// into the court. Both upper rooms bridge private gated parking pairs.
function house(i: number) {
  const first = i < 5,
    j = i % 5
  const f = first ? north : south,
    yaw = first ? northYaw : southYaw
  const w = first ? 4.581 : 4.56,
    hand = first ? 1 : -1
  const a = w * j,
    b = a + w
  const gable = j === (first ? 4 : 0),
    end = j === (first ? 0 : 4)
  const porch = (a + b) / 2 + hand * 0.843
  const shell = [f(a, 0), f(b, 0), f(b, -depth), f(a, -depth)]
  const ring = [
    f(a, 0),
    f(porch - jamb, 0),
    f(porch - jamb, hood),
    f(porch - opening, hood),
    f(porch - opening, step),
    f(porch + opening, step),
    f(porch + opening, hood),
    f(porch + jamb, hood),
    f(porch + jamb, 0),
    f(b, 0),
    shell[2],
    shell[3],
  ]
  const garageStart = first ? -5.84 : b,
    garageWidth = first ? 5.84 : 6.626
  const gate = first ? b : a - bridgeWidth
  const parts: number[][] = []
  if (gable)
    parts.push(
      [f(gate, 0), f(gate + bridgeWidth, 0), f(gate + bridgeWidth, -bridgeDepth), f(gate, -bridgeDepth)].flat()
    )
  if (end) {
    const r = garageStart + garageWidth
    parts.push([f(garageStart, 0), f(r, 0), f(r, -5.32), f(garageStart, -5.32)].flat())
    yard(f, garageStart, r, 5.02, -0.098, 'herringbone:#988c7d')
  }
  const canopy = [
    f(porch - opening, hood),
    f(porch + opening, hood),
    f(porch + opening, step),
    f(porch - opening, step),
  ]
  const above: [number, number, number[]][] = [[head, 5.538, canopy.flat()]]
  const cut = { corners: gable ? 6 : 4, ring: ring.flat(), parts, above }
  // The side piers shelter the bin recesses. Keep a 1.38 m path to every door.
  const front = 2.856
  const near = porch + hand * 0.802,
    far = porch - hand * 0.802
  const l = hand === 1 ? a : b,
    r = hand === 1 ? b : a
  wall(f(near, front), f(r, front), false)
  wall(f(far, front), f(far - hand * 0.804, front))
  wall(f(far - hand * 0.804, front), f(l, front), false)
  wall(f(far - hand * 0.804, front), f(far - hand * 0.804, front - 1.083))
  yard(f, porch - 0.692, porch + 0.692, front + 0.157, step - 0.022, 'herringbone:#ac9a85', -0.006)
  yard(f, a + 0.107, b - 0.107, front - 0.095, -0.012, 'flags:#908c78', -0.013)
  if ([0, 1, 3, 4, 5, 7, 9].includes(i))
    bins.push([...f(porch - hand * 2.05, front - 0.811), yaw, i === 0 || i === 9 ? '#373b36' : '#344d70'])
  if (i === 2 || i === 8) bins.push([...f(porch - hand * 1.355, front + 0.506), yaw - 0.14, '#3c5682'])
  if (j !== 0) fence(f(a, -depth), f(a, -13.226))
  yard(f, a + 0.023, b - 0.023, -depth + 0.018, -depth - 1.35, 'flags:#c4b095')
  return { shell, hand, gable, end, garageWidth, cut }
}
export const plots = Object.fromEntries(rows.map((id, i) => [id, house(i)]))
export const orchardFoxgloveRingWalls = Object.fromEntries(rows.map((id) => [id, plots[id].cut]))
fence(north(0, -depth), north(0, -13.226), north(22.905, -13.226), north(22.905, -depth))
fence(south(0, -depth), south(0, -13.226), south(22.8, -13.226), south(22.8, -depth))
fence(south(0, -13.226), south(-3.384, -13.226), [-28.828, -3304.802])
fence(north(22.905, -13.226), north(26.83, -13.226), [-29.748, -3315.02])
yard(north, -0.328, 28.964, 5.224, 2.843, 'asphalt:#8e8176', -0.026)
yard(south, -6.089, 22.862, 5.414, 2.841, 'asphalt:#8d8073', -0.026)
yard(north, 22.88, 28.95, 2.91, -0.066, 'herringbone:#897f71')
yard(south, -6.06, 0.031, 2.91, -0.064, 'herringbone:#958570')
paving.push({
  ring: [north(28.907, 5.206), south(-6.006, 5.4), south(-6.006, -5.78), north(28.907, -5.78)],
  finish: 'herringbone:#978c7e',
  y: -0.024,
})
paving.push({
  ring: [
    north(22.914, -5.68),
    north(28.907, -5.68),
    south(-6.006, -5.68),
    south(0, -5.68),
    south(-0.04, -13.18),
    [-28.794, -3304.849],
    [-29.762, -3315],
    north(22.99, -13.213),
  ],
  finish: 'herringbone:#a38d7a',
  y: -0.017,
})
export const lamps: [Vec2, number][] = [
  [north(9.913, 5.818), northYaw],
  [south(13.719, 6.964), southYaw],
]
export const stop = north(3.116, 5.818)
export const garden: Yard = {
  paving,
  edges,
  bins,
  shrubs: [
    [...north(24.89, 1.133), 0.715, '#675135'],
    [...north(26.27, 1.317), 0.683, '#68623e'],
    [...south(-1.714, 0.957), 0.739, '#637146'],
    [...south(12.01, 1.649), 0.917, '#567046'],
    [...south(23.43, 0.94), 0.784, '#7d8b47'],
    [...south(24.68, 1.092), 0.824, '#889346'],
  ],
}
const { walls, solids } = guards(garden)
solids.push(['flag', post(stop, 0.144), 3.649])
for (const [i, [p]] of lamps.entries()) solids.push(['lamp-' + i, post(p, 0.164), 7.461])
export default {
  homes: rows,
  bounds: [-61, -3349, -25, -3270],
  solids,
  walls,
  trees: [
    [...north(12.39, 5.879), 6.419, 4.217],
    [...north(21.051, 6.149), 6.098, 3.716],
    [...south(8.907, 6.991), 6.115, 4.37],
    [...south(17.651, 7.019), 7.287, 5.203],
    [...south(23.681, 7.04), 6.231, 4.698],
  ],
} satisfies PlacePlan
