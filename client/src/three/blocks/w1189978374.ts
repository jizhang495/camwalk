import { elmStreetGarage } from '../regional/newSquareSouth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1189978374',
  name: 'Garage on Elm Street',
  partOf: 'w171465021',
  view: [666.6, -229.2, 670.3, -233.6, 1.5],
  mass: (k, site) => elmStreetGarage(k, site),
}
export default model
