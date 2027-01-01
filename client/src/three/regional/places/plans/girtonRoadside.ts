import type { PlacePlan } from '../../places'
import { cornerHedge, on, undergrowth } from './huntingdon'

// The two returns of the Huntingdon Road planting. Keep the exchange access
// clear all the way to its rear block. The service station has a second drive
// between the end of the hedge and the side of the shop.
export const exchange = [on(97, 39.4), on(96.4, 35.2), on(95.1, 23.5), on(95.6, 16.6), undergrowth.at(-1)!]
export const copse = [on(100.2, 61.3), on(98.9, 54.6), on(97.5, 42.3)]
export const station = [on(70.7, -18.8), on(70.4, -13.2), cornerHedge[0]]

export default {
  bounds: [-1908, -2291, -1856, -2197],
  // Lower growth below the existing large crowns. Depth and spread estimated
  // from Geograph 5151517, 1849562 and the Environment Agency 1 m composite.
  trees: [
    [...on(94.3, 15.4), 7.7, 5.7],
    [...on(95.2, 24.9), 8.6, 6],
    [...on(96.3, 34.6), 8.8, 6.8],
    [...on(96.7, 38.9), 5.6, 5.4],
    [...on(98.1, 47.2), 8.6, 6.1],
    [...on(98.4, 51.6), 11.1, 8.6],
    [...on(99.2, 57.7), 6.6, 5.8],
    [...on(71.4, -15.7), 7.2, 5.6],
    [...on(71.1, -19.1), 7.5, 5.8],
  ],
  walls: [
    ['exchange-bank', exchange, 2.1, 3],
    ['exchange-copse', copse, 2.2, 3.6],
    ['station-hedge', station, 1.5, 2.6],
  ],
} satisfies PlacePlan
