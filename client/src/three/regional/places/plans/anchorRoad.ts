import type { Vec2 } from '../../../../geo'
import { at, houses, kitchenLength, kitchenInset, buttInset, yaw } from '../../anchorPlots'
import { east } from '../../deaconPlots'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, type Edge, type Quad, type Yard } from '../../yardPlan'

const paving: NonNullable<Yard['paving']> = []
const edges: Edge[] = []
const shrubs: NonNullable<Yard['shrubs']> = []
const bins: NonNullable<Yard['bins']> = []
const cars: NonNullable<Yard['cars']> = []
const sheds: NonNullable<Yard['sheds']> = []
const buff = 'gault:#c7a873:#d8c697:0.51'
const stone = 'flags:#c9b690'
const brick = 'herringbone:#c4b5a1'
const board = '#8b725b'

function strip(a: number, b: number, c: number, d: number, finish: string, y = -0.033) {
  paving.push({ ring: [at(a, c), at(b, c), at(b, d), at(a, d)], finish, y })
}
function wall(...line: Vec2[]) {
  edges.push({ kind: 'wall', line, tint: buff, coping: buff, height: 1.962 })
}
function fence(a: Vec2, b: Vec2) {
  edges.push({ kind: 'board', line: [a, b], height: 1.797, tint: board })
}

const rear = 27.317
const corner = 4.636
const gate = 37.781
// Divide the gaps between pairs into side drives. Their front
// edges follow the two segments of w864011510, leaving both
// road and pavement clear where the centre line changes direction.
const limits = [
  -corner,
  corner,
  -20.337,
  19.616,
  -20.337,
  19.616,
  -36.515,
  35.061,
  -36.515,
  35.061,
  -52.307,
  50.553,
]
const front = (d: number) => 53.907 + d * (d < 0 ? 0.03987 : -0.04506) - 4.411

for (const { n, s, far, near, right, depth } of houses) {
  const open = right ? far : near,
    party = right ? near : far
  const sign = right ? 1 : -1,
    side = limits[n - 1]
  const mid = (side + open) / 2
  const apron = (from: number, a: number, b: number) => {
    paving.push({
      ring: [at(from, a), at(front(a), a), at(front(b), b), at(from, b)],
      finish: brick,
      y: -0.025,
    })
  }
  apron(s, near, far)
  apron(gate, open, side)
  // A small bed below the study, leaving the numbered door clear.
  const flower = open - 1.086 * sign
  strip(s + 0.121, s + 0.751, flower - 0.751, flower + 0.751, 'aggregate:#705644', -0.011)
  for (let j = -1; j <= 1; j++)
    shrubs.push([
      ...at(s + 0.415, flower + j * 0.482),
      0.528 + 0.049 * (n % 3),
      j === 0 ? '#677342' : '#7e8850',
    ])
  // Tandem spaces on side streets and timber cycle storage in each
  // garden are in the plan for phases 10–11, sections 8.43 and 8.47.
  // https://democracy.cambridge.gov.uk/documents/s38187/Phases%2010%2011%20S-2646-16-RM%2016-1769-REM.pdf#page=17
  if ([2, 5, 8, 11].includes(n)) {
    cars.push(parked(at(s - 1.473, mid), at(s + 1, mid), n % 6, 0.921))
  }
  if (n === 5) cars.push(parked(at(s - 5.971, mid), at(gate, mid), 2, 0.909))
  if (n % 3 === 1) bins.push([...at(gate + 0.597, mid), yaw + Math.PI / 2, '#434d4d'])
  // Patio strip and a timber gate at the inner end of each drive.
  strip(s - depth - 1.601, s - depth, near, far, stone)
  fence(at(gate, open), at(gate, side))
  if (right) fence(at(s - depth, party), at(rear, party))
  if (n < 3) wall(at(rear, side), at(gate, side))
  else if (right || n === 11) fence(at(rear, side), at(gate, side))
  const inset = 1.194 + 0.126 * (n % 3)
  sheds.push({
    at: at(rear + inset, side - 1.562 * sign),
    yaw: yaw + Math.PI / 2,
    size: [2.361, 1.787, 1.827, n < 3 ? 1.827 : 2.094],
    walls: 'matte:#977961',
    roof: 'metal:#66645a',
    door: board,
  })
}
fence(at(rear, limits[10]), at(rear, -corner))
fence(at(rear, 11.893), at(rear, limits[11]))

// The opposite pair of photographs gives the garden dimensions
// relative to the two end walls and lamp. Keep the step in the
// brickwork, with the side store alongside the bin enclosure.
// https://www.onthemarket.com/details/15996437/#/photos/20
// https://www.onthemarket.com/details/15996437/#/photos/22
const h = east[0]
const outer = -h.d - kitchenLength
const extension: Quad = [
  h.ring[2],
  h.at(-h.w / 2 + kitchenInset, -h.d),
  h.at(-h.w / 2 + kitchenInset, outer),
  h.at(h.w / 2, outer),
]
export const storeAt = at(21.459, 10.367)
export const storeYaw = yaw + Math.PI
export const storeWidth = 2.829
export const storeDepth = 2.227
export const drain = at(22.814, 7.055)

wall(
  h.at(-h.w / 2 + kitchenInset + 0.141, outer),
  at(20.916, corner),
  at(24.613, corner),
  at(25.029, 4.943),
  at(rear, corner),
  at(rear, 11.893)
)
fence(at(16.289, 11.893), at(rear, 11.893))
edges.push({
  kind: 'palings',
  height: 0.964,
  tint: board,
  line: [at(17.419, 9.846), at(19.684, 9.846), at(19.684, 11.893)],
})
bins.push([...at(18.777, 10.756), yaw, '#3b4d47'])
strip(16.131, 19.137, 8.489, 11.3, stone)
strip(19.083, 20.847, 4.389, 8.492, stone, -0.031)
strip(19.091, 22.949, 8.481, 11.675, stone, -0.021)
strip(20.809, 21.421, 5.232, 7.73, stone, -0.019)
strip(20.916, 27.236, 4.842, 11.75, 'grass:#afa058', -0.043)

export const yards: Yard = { paving, edges, shrubs, bins, cars, sheds }
const { walls, solids } = guards(yards)
solids.push(
  ['kitchen', extension, 2.986],
  ['water-butt', plot(h.at(-h.w / 2 + kitchenInset + buttInset, outer - 0.388), h.yaw, 0.708, 0.708), 1.332],
  ['garden-store', plot(storeAt, storeYaw, storeWidth, storeDepth), 2.048]
)
export default {
  bounds: [-765, 4204, -718, 4311],
  homes: houses.map((h) => h.id),
  walls,
  solids,
} satisfies PlacePlan
