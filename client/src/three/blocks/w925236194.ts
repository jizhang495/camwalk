import type { BuildingDetail } from './types'
import { between } from './girtonRoofs'
import { buff, cover, office } from './wellbrookCourt'

// A single tenancy spans two roof bays on the August 2026 plan. The second
// stair has its own pod. Match the split roofs of w166255485 at the north.
// https://www.carterjonas.co.uk/commercial-property/to-rent/cambridge/20018307
const eaves = 5.949
export default {
  id: 'w925236194',
  name: 'Wellbrook Court, eastern stair bays',
  partOf: 'w166255486',
  view: [-2097.726, -3102.644, -2082.943, -3107.368, 3.14],
  eaves,
  roofRise: 1.38,
  wall: buff,
  roof: cover,
  mass(k, site) {
    const p = site.points
    const join = between(p[10], p[9], 0.772),
      rear = between(p[7], p[6], 0.54)
    office(k, site, [p[10], p[0], rear, join], eaves, ['start', 'party', 'ribbon', 'party'], [0, 0.66], 'start')
    office(k, site, [p[0], p[1], p[2], rear], eaves, ['stair', 'abut', 'back', 'party'], [0.4, 0.4])
    office(k, site, [p[8], p[9], join, p[7]], 2.839, ['ribbon', 'party', 'party', 'ribbon'], [0.64, 0])
    office(k, site, [p[4], p[5], p[6], p[3]], 2.839, ['ribbon', 'ribbon', 'party', 'ribbon'], [0.34, 0.34])
    return true
  },
} satisfies BuildingDetail
