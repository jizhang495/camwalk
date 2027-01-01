import { clareTerrace } from '../regional/clareLink'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w192978598',
  name: 'Clare Court, entrance',
  view: [-295.63, 582.13, -302.81, 573.1, 3.69],
  eaves: 6.04,
  roofRise: 1.91,
  mass(k, b) {
    clareTerrace(k, b, true)
    return true
  },
}
export default model
