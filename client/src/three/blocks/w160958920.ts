import { footing, pightleGarage } from '../regional/newnhamWalk'
import type { BuildingDetail } from './types'

// Garage on the west side of The Pightle. The map gives its outline and its use
// and the 1 m surface model gives its roof. No photograph shows it, so the
// brick, the tiles and the doors are estimates.
const model: BuildingDetail = {
  id: 'w160958920',
  name: 'Garage beside The Pightle',
  partOf: 'w628604790',
  view: [-532.6, 490, -534, 497, 1.7],
  wall: 'stock:#dccdae',
  roof: 'slate:#a08a7e',
  eaves: 2.35,
  roofRise: 1.3,
  mass(k, site) {
    pightleGarage(k, site, footing(k, site, site.points))
    return true
  },
}
export default model
