import type { Vec2 } from '../../../../geo'
import { at, garageIds, houses, rectangle, yaw } from '../../dovePlots'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, type Edge, type Yard } from '../../yardPlan'

const paving: NonNullable<Yard['paving']> = []
const edges: Edge[] = []
const cars: NonNullable<Yard['cars']> = []
const shrubs: NonNullable<Yard['shrubs']> = []
const bins: NonNullable<Yard['bins']> = []
const tint = 'gault:#c6a978:#d9c396:0.467'
const drive = 'herringbone:#b9aca1'
const flags = 'flags:#cfc4a6'
function wall(...line: Vec2[]) {
  edges.push({ kind: 'wall', line, height: 1.853, tint, coping: tint })
}
function board(...line: Vec2[]) {
  edges.push({ kind: 'board', line, height: 1.791, tint: '#89715a' })
}
function ground(a: number, b: number, from: number, to: number, finish: string, y = -0.029) {
  paving.push({ ring: rectangle(a, b, from, to), finish, y })
}

for (const h of houses) {
  const { n, right, wide, a, width, front, rear, back, bay, parking } = h
  const x = (u: number) => (right ? a + width - u : a + u)
  const limit = wide ? -19.119 : n < 9 ? -22.616 : -20.279
  const outer = x(0.088)
  // The exposed gardens turn short of the service lanes. Leave the
  // through footpaths at the heads of all four lanes unobstructed.
  if (n !== 1) wall(at(outer, back), at(outer, limit))
  if (right) {
    const left = houses.find((other) => other.n === n - 2)!
    board(at(bay, rear), at(bay, limit))
    board(at(n === 3 ? 34.508 : left.a + 0.088, limit), at(outer, limit))
  }
  if (n === 1) {
    wall(at(outer, back), at(outer, -14.593), at(31.128, -18.067), at(34.508, limit))
    ground(a + 0.129, a + width, back, back - 0.946, flags)
    ground(a + 0.89, a + 3.967, back - 0.946, back - 2.195, flags)
    ground(bay, bay + parking, back, limit, drive)
    ground(a + 0.135, bay, back - 0.941, -14.576, 'grass:#798643', -0.048)
    ground(a + 5.192, bay, -14.576, -17.842, 'grass:#798643', -0.048)
  } else {
    ground(a, a + width, back, back - 1.543, flags)
    ground(a + 0.107, a + width - 0.121, back - 1.541, limit + 0.126, 'grass:#94934c', -0.049)
    ground(bay + 0.123, bay + parking - 0.123, front + 0.216, rear, drive, -0.016)
    if (n === 7 || n === 11)
      cars.push(
        parked(at(bay + parking / 2, front - 2.672), at(bay + parking / 2, front), n === 7 ? 1 : 4, 0.924)
      )
    if (n === 5 || n === 9) bins.push([...at(bay + parking - 0.927, rear + 0.682), yaw, '#3b4846'])
  }
  const count = wide ? 6 : 4
  for (let j = 0; j < count; j++)
    shrubs.push([
      ...at(x(0.79 + j * 0.525), front + 0.435),
      0.575 + 0.081 * (j % 3),
      j % 2 ? '#566439' : '#75773c',
    ])
  if (wide) shrubs.push([...at(x(width - 0.274), front + 0.339), 0.71, '#68673e'])
}
// The garage shutter in the reverse view is kept clear of the studio.
// https://www.onthemarket.com/details/20818066/#/photos/20
export const studioAt = at(32.227, -15.041)
export const studioYaw = yaw - Math.PI / 2
export const studioWidth = 4.179
export const studioDepth = 2.627
ground(69.293, 73.99, -24.096, -31.096, drive)
ground(95.531, 105.627, -20.844, -28.113, drive)
cars.push(parked(at(101.037, -26.275), at(104, -26.275), 3, 0.912))

export const yards: Yard = { paving, edges, cars, shrubs, bins }
const { walls, solids } = guards(yards)
solids.push(['studio', plot(studioAt, studioYaw, studioWidth, studioDepth), 2.834])
export default {
  bounds: [-945, 3878, -890, 3956],
  homes: [...houses.map((h) => h.id), ...garageIds],
  walls,
  solids,
} satisfies PlacePlan
