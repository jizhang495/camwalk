import { ranges } from '../regional/girtonWaterhouse'
import type { BuildingDetail } from './types'

// Tall glazed hall over the lower walk of Cloister Court. Do not mirror
// the windows on the service side shared with Pear Trees.
// https://historicengland.org.uk/listing/the-list/list-entry/1331334
export default {
  id: 'w155223757',
  name: 'Girton College Dining Hall',
  partOf: 'w155223719',
  view: [-2292, -2733, -2278.95, -2753.75, 8.4],
  eaves: 9.9,
  roofRise: 5.9,
  mass(k, site) {
    return ranges(k, site, {
      eaves: 9.9,
      ridge: 15.8,
      hall: true,
      bays: { 0: 1, 2: 2, 4: 1, 13: 6 },
      roofs: [
        [13, 15.88, 0.16, 0.23],
        [2, 8.2, 0, 0, 0, 3.53],
      ],
      side(k, f, base, i) {
        if (i === 13) {
          // Sills originally hidden by the pitched roof of the cloister.
          // The short roof returns leave the upper part of each bay visible.
          for (let j = 1; j < 6; j++) k.box((j / 6 - 0.5) * f.w, 8.63, 0.082, 0.33, 1.68, 0.34, 'brick:#b4684d')
        }
        return false
      },
    })
  },
} satisfies BuildingDetail
