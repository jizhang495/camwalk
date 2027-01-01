import { salesOffice, larch, render } from '../regional/bidwellsResidential'
import { sales } from '../regional/places/plans/bidwellsResidential'
import type { BuildingDetail } from './types'

export default {
  id: 'w779731104',
  name: 'Bidwells Residential',
  view: [-337.405, 3403.454, -345.903, 3388.716, 1.62],
  wall: render,
  roof: larch,
  eaves: 6.273,
  roofRise: 3.902,
  mass(k) {
    k.at(sales.origin[0], 0.168, sales.origin[1], sales.yaw, () => salesOffice(k))
    return true
  },
} satisfies BuildingDetail
