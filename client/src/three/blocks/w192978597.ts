import { clareTerrace } from '../regional/clareLink'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w192978597',
  name: 'Clare Court, converted terrace',
  view: [-310.86, 599.39, -310.78, 585.59, 3.69],
  eaves: 6.04,
  roofRise: 1.91,
  mass(k, b) {
    clareTerrace(k, b, false)
    return true
  },
}
export default model
