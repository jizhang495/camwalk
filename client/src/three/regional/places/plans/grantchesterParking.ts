import { parkedRow, ruler, solids, type Offsets } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// D04 w3997797, measured south from Barton Road. Use the existing
// 5.9 m carriageway. Both photographs show parking on the west,
// with the Newnham Croft Street corner and the opposite lane open.
// https://www.geograph.org.uk/photo/7191671
// https://www.geograph.org.uk/photo/5054749
export const street = ruler([
  [-490.3, 832.8],
  [-493.4, 887],
  [-496.3, 918.6],
  [-499.4, 976.7],
])
export const east: Offsets = [
  [0, -2.95],
  [street.long, -2.95],
]
export const west: Offsets = [
  [0, 2.95],
  [street.long, 2.95],
]

// Keep mirrors within the carriageway and both junctions clear.
// The cars are illustrative. Leave the middle of the road
// free where a dark car appears in the 2016 southbound view.
const line: Offsets = west.map(([s, r]): [number, number] => [s, r - 0.08])
export const cars = parkedRow(street, line, [
  [68.78, 6, false, 'hatch'],
  [74.24, 4, true, 'estate'],
  [79.63, 6, false, 'saloon'],
  [92.42, 6, false, 'estate'],
  [97.81, 4, true, 'hatch'],
  [106.64, 6, false, 'saloon'],
  [111.82, 4, true, 'hatch'],
  [117.05, 1, true, 'estate'],
  [122.21, 6, false, 'hatch'],
])

// The small blue plate is also visible beyond the cream cottages in
// the winter photograph. Keep its foot clear of the shop ramp.
// https://www.geograph.org.uk/photo/7353944
export const sign = street.at(37.95, 4.38)

export default {
  bounds: [-503, 858, -487, 973],
  solids: [...solids.cars(cars), ...solids.posts('parking', [sign], 0.08, 2.6)],
} satisfies PlacePlan
