import { forecourt } from '../regional/places/plans/shellTrumpington'
import { station, wall, slates } from '../regional/shellTrumpington'
import type { BuildingDetail } from './types'

export default {
  id: 'w150899993',
  name: 'Shell Trumpington',
  view: [-341.755, 3444.298, -348.363, 3426.074, 1.603],
  wall,
  roof: slates,
  eaves: 3.306,
  roofRise: 1.366,
  mass(k) {
    k.at(forecourt.origin[0], 0, forecourt.origin[1], forecourt.yaw, () => station(k))
    return true
  },
} satisfies BuildingDetail
