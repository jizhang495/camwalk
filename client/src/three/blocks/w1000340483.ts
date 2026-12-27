import type { BuildingDetail } from './types'
import { williamSmithCourt } from './williamSmithCourt'

// North end of William Smith Close. Footways w1000340473 and w1000340474
// meet opposite sides of the stair between this wing and w1000340482.
// https://www.openstreetmap.org/way/1000340483
// Pocock & Shaw, July 2021, cover. Apply the court's red brick surrounds
// to paired lights on the long elevation. The bay positions are estimated.
// https://media.onthemarket.com/properties/10683867/1361446908/document-0.pdf#page=1
export default {
  id: 'w1000340483',
  name: 'William Smith Close, north court',
  view: [1624.3, 809, 1613.3, 802.6, 3.8],
  ...williamSmithCourt({
    front: 5,
    ground: 2.62,
    eaves: 7.95,
    ridge: 10.3,
    bars: [
      { edge: 5, deep: 8.12, ridges: 'along' },
      { edge: 1, deep: 5.1, ridges: 'across', ridge: 8.96 },
    ],
    walls: {
      0: ['g', 'D'],
      1: ['.'],
      2: ['g', 'D'],
      3: ['sw'],
      4: ['W.'],
      5: ['WnnW.Wn'],
      6: ['.'],
      7: ['wsw'],
    },
    widths: {
      3: [1.91, 2.8],
      4: [5.09, 2.97],
      5: [2.42, 2.5, 3.4, 2.29, 0.71, 2.31, 2.27],
      7: [2.96, 1.86, 3.03],
    },
    clad: { 5: ['r..r.r.', '.......'] },
  }),
} satisfies BuildingDetail
