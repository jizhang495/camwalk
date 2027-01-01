import type { Vec2 } from '../../../../geo'
import { avenueTree, stem } from '../../avenuePlan'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// Grantchester Recreation Ground, raw w4159760, and the w4159720 walk.
// https://grantchester.org.uk/recreation-ground-2/ updated 7 November 2024.
// The September panorama and overlapping equipment details show the August
// refurbishment. The 2022 EA TL4055 surface locates the eastern knoll and
// boundary trees. Positions between these anchors are photographic estimates.
export const yaw = -0.225222
export const lawn = frameAt([-1845.23, 2775.48], yaw)
type Solid = NonNullable<PlacePlan['solids']>[number]
type Spot = [at: Vec2, angle: number]
const spot = (x: number, z: number, turn = 0): Spot => [lawn(x, z), yaw + turn]

// The existing Sladwell Close board fence and mature tree form the west
// side of the picnic lawn. Meet the screen beside No. 1, clear of its drive.
// The northern run stops short of the footway at both ends. The eastern
// return stands back from the separate public footpath w4159723.
export const wire = [
  [lawn(1.98, 5.91), lawn(2.54, 10.53), lawn(3.2, 13.57)],
  [lawn(1.94, 2.77), lawn(1.95, 1.21), lawn(37, 1.04), lawn(68.81, 0.94), lawn(68.2, 5.71)],
  [lawn(67.73, 9.08), lawn(64.73, 30.04)],
]
// The parish confirms a gate at the Stulpfield entrance. Its two leaves
// are estimated and drawn folded inwards to preserve the crossing.
export const gates = [
  [wire[0][0], lawn(3.47, 6.29)],
  [wire[1][0], lawn(3.46, 2.73)],
]
export const boundary = [lawn(64.73, 30.04), lawn(44.92, 30.25), lawn(19.45, 30.93), lawn(2.72, 31.33)]
export const shrubs = [
  [lawn(2.85, 1.68), lawn(13.86, 1.66)],
  [lawn(5.93, 7.1), lawn(12.13, 7.37)],
  [lawn(14.71, 7.48), lawn(16.49, 7.77)],
  [lawn(16.99, 7.37), lawn(22.02, 7.5)],
  [lawn(26.97, 1.56), lawn(29.15, 1.46)],
  [lawn(47.81, 1.38), lawn(51.43, 1.45)],
]
export const boards = [lawn(17.3, 0.61), lawn(49.05, 0.41)]

export const tables = [spot(8.91, 27.13, -0.09), spot(6.61, 24.19, 0.07), spot(48.52, 25.17, 0.37)]
export const pingPong = spot(4.84, 17.16, Math.PI / 2)
export const seats = [spot(21.98, 8.78, -0.04), spot(55.65, 24.83, Math.PI)]
export const bins = [lawn(9.77, 8.56), lawn(23.37, 8.42)]

export const ladder = spot(7.19, 11.54, 0.04)
export const bars = spot(11.03, 11.08)
export const boat = spot(13.25, 12.97)
export const toddlers = spot(18, 12.915)
export const dolphin = spot(20.96, 12.72, 0.79)
export const roundabout = spot(28.28, 11.61)
// There is no step or centre pole. Keep the opening and centre of the
// platform accessible, limiting the guards to the rail and two seats.
const hub = frameAt(...roundabout)
const rail = Array.from({ length: 10 }, (_, i) => {
  const a = ((9 + 2 * i) * Math.PI) / 12
  return hub(0.83 * Math.cos(a), 0.83 * Math.sin(a))
})
export const jumps = [lawn(32.39, 8.963), lawn(36.99, 8.55)]
export const parallel = spot(41.24, 10.74, -0.316)
export const frame = spot(56.83, 9.28, 0.48)
export const hill = spot(61.94, 14)
export const climb = spot(31.26, 28.17, Math.PI - 0.24)
export const goal = spot(29.8, 20.92, -Math.PI / 2)
export const hoops = lawn(30.24, 24.81)
export const bowl = lawn(32.48, 16.84)

export const swings = [
  { kind: 'single', spot: spot(37.52, 16.04, Math.PI / 2), span: 2.04, spread: 1.15, high: 2.68 },
  { kind: 'cradle', spot: spot(34.64, 22.44, -0.758), span: 2.51, spread: 0.77, high: 2.12 },
  { kind: 'basket', spot: spot(43.58, 25.03, 0.11), span: 3.06, spread: 1.04, high: 2.49 },
] as const

// In the west view the mature crown spreads over both tables.
// EA first returns reach 13.8 m here beside the Sladwell fence, and
// the swing photograph shows a broad fork behind the nearest frame.
export const shade = [
  avenueTree(lawn(4.9, 27.68), 13.16, 10.14, 'forked'),
  avenueTree(lawn(39.71, 28.34), 7.69, 7.02, 'forked'),
]
export const banks = [
  [9.8, 7.47, 3.75, 3.59],
  [15.32, 7.6, 1.93, 2.67],
  [23.65, 2.14, 3.77, 2.23],
  [32.67, 1.39, 2.41, 1.81],
  [45.81, 1.46, 1.97, 2.07],
  [51.63, 1.77, 3.29, 2.53],
  [58.88, 1.79, 3.74, 2.16],
  [65.81, 1.77, 3.33, 3.12],
]
const solids: Solid[] = shade.map((tree, i) => ['tree-' + i, stem(tree), tree.h])
for (const [i, [u, v, w, h]] of banks.entries()) {
  solids.push(['undergrowth-' + i, plot(lawn(u, v), yaw, w * 0.67, w * 0.63), h])
}
function block(name: string, place: Spot, w: number, d: number, h: number, x = 0, z = 0) {
  const p = frameAt(...place)
  solids.push([name, plot(p(x, z), place[1], w, d), h])
}

// Keep the diagonal gaps between the table benches, the exercise bars
// and the fully open ground under the overhead ladder free to walk.
for (const [i, table] of tables.entries()) {
  block('table-' + i, table, 1.11, 2.44, 0.91)
  block('across-' + i, table, 2.44, 1.08, 0.89)
}
block('ping-pong', pingPong, 2.74, 1.53, 0.91)
for (const [i, place] of seats.entries()) block('bench-' + i, place, 1.69, 0.61, 0.91)
for (const [i, p] of bins.entries()) solids.push(['bin-' + i, post(p, 0.56), 0.88])
for (const side of [-1, 1]) {
  block('ladder-' + side, ladder, 1.04, 0.116, 2.35, 0, side * 1.72)
  block('bar-' + side, parallel, 1.94, 0.065, 0.94, 0, side * 0.31)
}
for (const i of [-1, 0, 1]) block('chin-' + i, bars, 0.112, 0.112, i === 1 ? 1.91 : 2.27, i * 1.04)

block('boat', boat, 1.01, 2.59, 0.47)
block('mast', boat, 0.095, 0.094, 1.47)
block('tower', toddlers, 1.34, 1.32, 2.91)
block('stairs', toddlers, 0.55, 0.66, 0.99, 0.32, 0.94)
block('small-slide', toddlers, 0.52, 1.55, 0.94, -0.3, -1.39)
block('dolphin', dolphin, 0.396, 0.76, 0.82)
for (const i of [13, 23]) {
  const angle = (i * Math.PI) / 12
  block('seat-' + i, [roundabout[0], yaw - angle], 0.325, 0.535, 0.461, 0.626)
}
block('log-deck', frame, 1.49, 1.47, 3.24)
block('rope', frame, 0.74, 0.69, 1.34, -1.04, -0.34)
block('steps', hill, 1.27, 1.48, 2.52, -3.64, -2.8)
block('bridge', hill, 1.22, 1.32, 2.84, -2.51, -0.82)

// The small knoll falls below the terrain grid's resolution. Three strips
// stop a walker entering the steep turf under the slide and landing.
block('grass-bank', hill, 7.08, 3.49, 1.82)
block('grass-north', hill, 5.23, 2.02, 1.32, 0, -2.74)
block('grass-south', hill, 5.23, 2.02, 1.32, 0, 2.74)
block('chute', hill, 2.04, 1.51, 0.67, -3.65, 1.58)
block('climber', climb, 1.21, 1.19, 3.43)
block('ramp', climb, 0.81, 1.19, 1.33, 0, 1.16)
block('arch', climb, 3.56, 0.69, 1.42)
for (const end of [-1, 1]) block('goal-' + end, goal, 0.074, 0.076, 1.95, end * 1.584)
solids.push(['hoops', post(hoops, 0.132), 2.47], ['bowl', post(bowl, 0.78), 0.44])
for (const { kind, spot, span, spread, high } of swings) {
  for (const side of [-1, 1]) {
    const offset = kind === 'cradle' ? 0.094 : 0
    block(kind + '-end-' + side, spot, 0.117 + offset, 2 * spread + 0.072, high, side * (span / 2 + offset))
    if (kind === 'single') block('leg-' + side, spot, 0.81, 0.072, high, side * (span / 2 + 0.37))
    if (kind === 'cradle') block('cradle-' + side, spot, 0.44, 0.37, high, side * 0.51)
  }
  if (kind === 'single') block(kind, spot, 0.47, 0.33, high)
  if (kind === 'basket') block(kind, spot, 1.12, 1.12, high)
}

export default {
  bounds: [-1854, 2774, -1775, 2823],
  ways: ['w4159720'],
  walls: [
    ...wire.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['mesh-' + i, line, 0.071, 2.43]),
    ...shrubs.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['bush-' + i, line, 0.77, 1.94]),
    ['gate-left', gates[0], 0.059, 1.19],
    ['gate-right', gates[1], 0.059, 1.19],
    ['platform', rail, 0.04, 0.85],
    ['hedge', boundary, 1.12, 2.16],
    ['board', boards, 0.09, 1.3],
  ],
  trees: [
    [...lawn(7.08, 21.8), 4.83, 3.81],
    [...lawn(8.48, 22.32), 5.16, 4.21],
    [...lawn(37.18, 29.7), 5.84, 4.52],
    [...lawn(18.55, 2.37), 3.34, 4.28],
    [...lawn(28.27, 1.88), 3.72, 4.13],
    [...lawn(55.05, 1.97), 5.14, 4.83],
    [...lawn(64.41, 2.39), 5.32, 5.12],
    [...lawn(63.54, 29.82), 4.93, 4.5],
    [...lawn(10.84, 7.54), 4.74, 5.17],
    [...lawn(46.68, 23.34), 5.21, 5.63],
    [...lawn(50.22, 28.63), 8.13, 6.42],
    [...lawn(54.17, 29.09), 10.94, 6.88],
    [...lawn(58.36, 29.33), 6.72, 5.39],
  ],
  solids,
} satisfies PlacePlan
