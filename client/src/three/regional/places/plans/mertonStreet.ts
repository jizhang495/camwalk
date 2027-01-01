import { parkedRow, ruler, solids, type Offsets, type Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { residentialKerbs } from '../../residentialKerbs'
import study from '../../streets/w3997874'
import type { Edge } from '../../sturtonEdges'

// Measure east from West View, looking toward Grantchester Street.
// The way w3997874 itself runs west. Positions and colours of vehicles
// are illustrative. The two photographs agree on parking to the south.
// https://www.geograph.org.uk/photo/6013654
// https://www.geograph.org.uk/photo/6504484
export const street = ruler([
  [-606.9, 994.8],
  [-499.4, 976.7],
])
// The lamps, lines and parked cars follow the same fit as both pavements.
const fit = residentialKerbs.w3997874!
const profile: [number, number, number, number?][] = [
  [0, ...fit.kerbs[0]!],
  ...fit.bends![0],
  [street.long, ...fit.kerbs[1]!],
]
const left: Edge = profile.map(([s, l]) => [s, 2.95 - l, 2.95 - l + study.footway])
const right: Edge = profile.map(([s, , r, extra = 0]) => [s, 2.95 + r, 2.95 + r + study.footway + extra])
export const south: Offsets = left.map(([s, k]): [number, number] => [street.long - s, k]).reverse()
export const north: Offsets = right.map(([s, k]): [number, number] => [street.long - s, -k]).reverse()

// A small red hatch in both directions, with the taller white car
// and its roof rails nearest the entry in Geograph 6017269.
export const cars = parkedRow(street, south, [
  [35.1, 4, true, 'hatch'],
  [40.16, 0, false, 'hatch'],
  [45.27, 6, true, 'saloon'],
  [50.27, 1],
  [55.36, 4],
  [60.38, 2, false, 'estate'],
  // Keep the entrance to Derby Street (w3997816) open.
  [70.42, 4],
  [75.56, 0, true, 'hatch'],
  [90.26, 2, false, 'estate'],
])

const { at } = street
const yaw = street.yaw(0)
const cycle = (s: number, r: number, kind: number, angle = 0): Thing => ({
  at: at(s, r),
  yaw: yaw + angle,
  kind,
})
export const cycles = [
  cycle(26.15, 1.54, 1, -0.03),
  cycle(32.21, 1.68, 5, 3.1),
  cycle(36.4, -5.28, 3),
  cycle(53.24, -5.34, 2, 3.09),
  cycle(56.23, -5.34, 0),
  cycle(70.23, 1.85, 4, 3.13),
  cycle(77.44, 1.891, 3, 0.067),
  cycle(94.08, -6.2, 1),
]
export const parkingSign = at(94.48, -4.44)

// The kerb posts and the painted road use the same offsets, in the
// direction of the mapped way. The north pavement widens at the fence.
export default {
  bounds: [-606, 972, -504, 996],
  kerbs: { w3997874: { [-1]: left, 1: right } },
  solids: [...solids.cars(cars), ...solids.bikes(cycles), ...solids.posts('sign', [parkingSign], 0.08, 2.6)],
} satisfies PlacePlan
