import { brick, pightleHouse, slate } from '../regional/pightle'
import { pightleGrounds } from '../regional/newnhamWalk'
import type { BuildingDetail } from './types'

// The Pightle, 2 Newnham Walk. St John's College let the ground to Professor
// George Liveing in 1864. The house has belonged to Newnham College since 1945.
// The street front, its blank part and the wall under creeper follow
// N Chadwick's view of 28 May 2014. Roofs, stacks and the west gable follow the
// 1 m surface model, and the bay on the garden follows the map.
// Estimates: the door on the drive, the garden front, both other sides and the
// caps and pots of the stacks.
// https://www.geograph.org.uk/photo/4055316
// https://capturingcambridge.org/newnham/church-rate-walk/newnham-walk-church-rate-walk/
const model: BuildingDetail = {
  id: 'w121517487',
  name: 'The Pightle',
  partOf: 'w628604790',
  view: [-512.6, 490.2, -518.6, 497.75, 3.6],
  wall: brick,
  roof: slate,
  eaves: 7.42,
  roofRise: 3.1,
  mass(k, site) {
    pightleHouse(k, site)
    pightleGrounds(k)
    return true
  },
}
export default model
