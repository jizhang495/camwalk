import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'
import { hawkes } from './gisborneCorners'

// What the house kit cannot draw at the west ends of Perne Avenue and Langham Road and
// across the road at 8 Gisborne Road. ../gisborneFronts.ts draws it and names the photographs.
export type Panels = { line: Vec2[]; bay: number; boards: number; low: number; high: number }
/** Boards with a waved lattice on top, between concrete posts, beside 69 Perne Avenue. */
export const screen: Panels = {
  line: [[2166.99, 1485.48], [2158.87, 1495.85], hawkes(-1.5, 5.6)],
  bay: 1.83,
  boards: 1.3,
  low: 1.42,
  high: 1.78,
}
/** Two low brown panels in front of 61. In the photograph they stand further to the right, across the way to the door. */
export const panels: Panels = {
  line: [
    [2208.92, 1487.09],
    [2206.18, 1486.14],
  ],
  bay: 1.45,
  boards: 0.34,
  low: 0.44,
  high: 0.72,
}
/** Louvred cabinet at the corner fence of 56 Langham Road. */
export const cabinet = {
  at: [2251.36, 1389.26] as Vec2,
  yaw: Math.atan2(-0.3525, 0.9358),
  wide: 1.15,
  deep: 0.42,
  high: 1.2,
}
/** Big loose shrub before the bay of 8 Gisborne Road. */
export const shrub: [at: Vec2, size: number] = [[2167.75, 1463.65], 1.3]

/** A point beside one straight of a road: metres along it and to the right. */
const beside =
  ([x, z]: Vec2, [p, q]: Vec2) =>
  (along: number, right: number): Vec2 => {
    const d = Math.hypot(p - x, q - z),
      [u, v] = [(p - x) / d, (q - z) / d]
    return [x + u * along - v * right, z + v * along + u * right]
  }
/** Young trees on the grass: Perne Avenue in 2025, Langham Road in 2023. */
export const saplings = {
  perne: beside([2375.1, 1541.7], [2174, 1467.3])(153, 3.75),
  langham: beside([2241.4, 1391.3], [2346.1, 1430.8])(38.4, 3.75),
}

/** Boards from the hedge of Hawkes House to the low building. An estimate: something has to part the road from the gardens. */
export const close: Vec2[] = [hawkes(11.1, 5.7), [2140.4, 1515.5]]

export default {
  bounds: [2139, 1387, 2279, 1517],
  trees: [
    [...saplings.perne, 3.4, 1.9],
    [...saplings.langham, 3.8, 1.7],
    // Broad old tree and a smaller one behind the fence of 69.
    [2166.6, 1500.8, 4.5, 4.8, 'Malus'],
    [2162.4, 1493.4, 3.4, 3, 'Malus'],
    // Behind the end of the road, from the height survey of 2019. Kinds unknown.
    [2098.6, 1482.6, 8.2, 4.4],
    [2100, 1489.8, 6.4, 4.8],
    [2104.2, 1493.2, 5.8, 4.4],
    [2109.6, 1495.6, 4.8, 4],
    [2115, 1498.8, 4.6, 4],
    [2115.4, 1514, 4.9, 3.4],
    [2108.2, 1511.2, 12, 8],
    [2155.6, 1528.4, 10.4, 6],
  ],
  walls: [
    ['screen', screen.line, 0.12, 1.8],
    ['panels', panels.line, 0.1, 0.72],
    ['close', close, 0.1, 1.7],
  ],
  solids: [
    ['cabinet', plot(cabinet.at, cabinet.yaw, cabinet.wide, cabinet.deep), cabinet.high],
    ['shrub', plot(shrub[0], 0.6, 1.1, 1.1), 1.2],
  ],
} satisfies PlacePlan
