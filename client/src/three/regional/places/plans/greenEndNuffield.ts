import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post, type Quad } from '../../yardPlan'

// D10 B185 / B225 / B262. The platform stands between the side roads.
// Positive X is north towards Frank's Lane, positive Z out to the east.
// The cycle lane passes behind the shelter. Preserve the public path
// w244849032 across the road, behind the postbox n489963765.
export const yaw = Math.atan2(18.6, 8.1)
export const at = frameAt([2085.1, -2046.1], yaw)
export const pillar: Vec2 = [2086.16, -2064.83]
export const shelter = at(3.8, 5.96)
export const waiting = at(1.6, 4.53)
export const nose = at(11.4, 4.59)
export const lamp = at(15.07, 10.54)
export const pegs = [at(14.31, 10.73), at(11.5, 10.73)]

// The pelican beyond the two junctions appears in Geograph 4958052,
// 6712148 and 6754197. Locate it by the northbound stop n533791164.
// Its June 2026 survey records a pole without a shelter, seat or bin.
export const bend = Math.atan2(71.3, 19.3)
export const north = frameAt([2101.4, -2089.2], bend)
export const park = frameAt([2120.7, -2160.5], Math.atan2(54.9, 7.3))
export const back = north(4.97, -4.45)
export const lights = [north(11.1, 4.42), north(11.1, -4.42), north(14.95, 4.42), north(14.95, -4.42)]

export default {
  bounds: [2068, -2212, 2134, -2016],
  // Park trees in Geograph 6754197 and 4958052. Species and crown
  // depths are estimates. Leave the walk w4008198 through the trees.
  trees: [
    [...at(1.3, 12.04), 10.1, 7.62, 'Acer'],
    [...at(7.61, 11.97), 13.1, 8.65, 'Tilia'],
    [...north(-9.65, 9.36), 9.43, 6.8, 'Betula'],
    [...north(5.56, 9.61), 11.25, 8.38, 'Acer'],
    [...north(23.71, 7.79), 14.85, 10.08, 'Acer'],
    [...north(30.33, 9.78), 10.91, 7.15, 'Betula'],
    [...north(38.25, 8.72), 16.32, 10.26, 'Tilia'],
    [...north(51.17, 8.28), 14.21, 8.35, 'Acer'],
    [...north(61.45, 11.53), 15.73, 11.41, 'Tilia'],
    [...north(71.17, 7.87), 10.79, 7.34, 'Betula'],
    [...park(9.83, 8.21), 12.76, 8.72, 'Acer'],
    [...park(19.38, 10.34), 16.1, 11.42, 'Tilia'],
    [...park(30.19, 7.54), 11.82, 8.73, 'Acer'],
    [...park(38.84, 9.96), 12.53, 9.31, 'Acer'],
  ],
  solids: [
    ['column', post(lamp, 0.15), 7.63],
    ['pillar', post(pillar, 0.46), 1.41],
    ['shelter', plot(shelter, yaw, 3.24, 0.12), 2.35],
    ['flag', post(waiting), 3.1],
    ['north', post(back), 3.1],
    ['nose', plot(nose, yaw, 0.26, 0.34), 1.09],
    ...pegs.map((p, i): [string, Quad, number] => ['peg-' + i, post(p, 0.14), 0.91]),
    ...lights.map((p, i): [string, Quad, number] => ['light-' + i, post(p), 3.94]),
  ],
} satisfies PlacePlan
