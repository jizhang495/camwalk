import { paintShop } from '../regional/beehiveShed'
import type { BuildingDetail } from './types'

// Go Outdoors, and B&M at the east end of the same shed. B&M has no outline of its own on this map, so it
// is drawn here. Its walls follow the outline w48425605 of OpenStreetMap and the height survey.
// Sources and estimates are in regional/beehiveShed.ts.
const model: BuildingDetail = {
  id: 'w48425606',
  name: 'Go Outdoors',
  aliases: ['GO Outdoors Cambridge', 'B&M', 'B&M Home Store'],
  view: [1789.4, -98.8, 1792.98, -82.03, 5.2],
  mass(k, site) {
    paintShop(
      k,
      site,
      'bm',
      {
        sign: 'bm',
        edge: '#2b3166',
        blade: '#2c2b63',
        name: '#b9d4d2',
        film: '#9dcbc7',
        floor: '#8f8c86',
        wall: '#a9a6a0',
        goods: 'racks',
      },
      [0, 1, 2, 3, 4]
    )
    return paintShop(
      k,
      site,
      'outdoors',
      {
        sign: 'outdoors',
        edge: '#1f4a93',
        blade: '#1f4a93',
        name: '#1d3f80',
        strip: '#27539e',
        floor: '#6e6a63',
        wall: '#8d8a84',
        goods: 'racks',
      },
      [11]
    )
  },
}
export default model
