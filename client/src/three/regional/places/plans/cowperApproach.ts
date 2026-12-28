import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset, plot, post } from '../../yardPlan'

// North side of Cherry Hinton Road. John Sutton, 8 January 2022.
// https://www.geograph.org.uk/photo/7063913
// Metres west from Cowper Road on w436110096, then north of its centre.
export const axis: Vec2[] = [
  [2073.3, 1831.5],
  [1989.8, 1810.8],
]
export const at = (s: number, r: number) => offset(axis, s, r)
export const pole = at(16.68, 3.65)
export const wall = [at(11.44, 8.48), at(13.74, 8.48)]
// Stacked against the display with no doorway, clear of the return pavement.
export const pallets = at(6.7, 12.28)
export const bins = [11.9, 12.56, 13.22].map((s, i) => ({
  at: at(s, 9.08),
  yaw: -0.243,
  kind: i === 1 ? 1 : 0,
}))

// Keep the 3.2 m shared pavement open. The cycles face into the apron,
// leaving a gap opposite the door at about 8.16 m along the road.
export const cycles = [
  { at: at(9.88, 7.23), yaw: 1.46 },
  { at: at(9.05, 7.41), yaw: 1.44 },
  { at: at(7.14, 7.32), yaw: 1.48 },
]
export const tree = at(6.3, 6.58)
type Solid = NonNullable<PlacePlan['solids']>[number]

export default {
  bounds: [2054, 1816, 2071, 1829],
  // Pale bark and a narrow dark evergreen in the photo. Kinds, summer
  // crown sizes, post position and the garden boundary are estimates.
  trees: [
    [...tree, 10.85, 7.1, 'Betula'],
    [...at(12.91, 10.36), 4.18, 3.18, 'Taxus'],
  ],
  walls: [['garden', wall, 0.23, 0.67]],
  solids: [
    ['crossing', post(pole, 0.15), 3.95],
    ['pallets', plot(pallets, -0.243, 1.1, 0.74), 0.3],
    ...bins.map(({ at, yaw }, i): Solid => ['bin-' + i, plot(at, yaw, 0.56, 0.66), 1.04]),
    ...cycles.map(({ at, yaw }, i): Solid => ['cycle-' + i, plot(at, yaw, 1.74, 0.49), 1]),
  ],
} satisfies PlacePlan
