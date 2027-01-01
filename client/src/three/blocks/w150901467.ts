import { gateHouse, wall, tile } from '../regional/cosmexClinic'
import { clinic } from '../regional/places/plans/cosmexClinic'
import type { BuildingDetail } from './types'

export default {
  id: 'w150901467',
  name: 'Cosmex Clinic',
  aliases: ['The Gate House, Anstey Hall', 'Cosmex Vein Clinic'],
  tenantUnverified: true,
  view: [-429.767, 3465.867, -424.574, 3456.875, 2.437],
  wall,
  roof: tile,
  eaves: 3.021,
  roofRise: 3.517,
  mass(k) {
    k.at(clinic.origin[0], 0, clinic.origin[1], clinic.yaw, () => gateHouse(k))
    return true
  },
} satisfies BuildingDetail
