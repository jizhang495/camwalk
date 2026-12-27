import type { BuildingDetail } from './types'
import { between } from './girtonRoofs'
import { buff, cover, office } from './wellbrookCourt'

// The mapped wall cuts the second roof and its lobby in half. The hips
// and pitch on either side of that cut share absolute levels with w925236194.
// Carter Jonas and BTG Eddisons, August 2026, pp. 3, 5, 7–8.
// https://www.carterjonas.co.uk/commercial-property/to-rent/cambridge/20018307
const eaves = 6.23
export default {
  id: 'w166255485',
  name: 'Wellbrook Court, north end of the eastern offices',
  partOf: 'w166255486',
  view: [-2112.87, -3131.498, -2092.393, -3137.918, 3.06],
  eaves,
  roofRise: 1.38,
  wall: buff,
  roof: cover,
  mass(k, site) {
    const p = site.points
    const front = between(p[9], p[0], 0.68),
      rear = between(p[4], p[3], 0.54)
    const join = between(p[0], p[1], 0.772)
    office(k, site, [p[9], front, rear, p[8]], eaves, ['entry', 'party', 'back', 'end'], [0.4, 0.4])
    office(k, site, [front, p[0], join, rear], eaves, ['finish', 'party', 'ribbon', 'party'], [0.72, 0], 'end')
    office(k, site, [p[5], p[6], p[7], p[4]], 3.12, ['ribbon', 'ribbon', 'party', 'ribbon'], [0.32, 0.32])
    office(k, site, [p[1], p[2], p[3], join], 3.12, ['ribbon', 'ribbon', 'party', 'party'], [0, 0.7])
    return true
  },
} satisfies BuildingDetail
