import { cycleStore } from '../regional/franklinStore'
import type { BuildingDetail } from './types'

// Covered cycle store of Newnham College, as it is named on the college map of
// November 2025. The 1 m surface model shows a flat roof at 2.8 m over its
// whole length. No close photograph was found, so the steel posts, the boards,
// the open side towards the lane and the stands are estimates.
// https://newn.cam.ac.uk/sites/default/files/2025-11/college-map.pdf
const model: BuildingDetail = {
  id: 'w160959057',
  name: 'Newnham covered cycle store',
  partOf: 'w628604790',
  view: [-519.4, 447.5, -513.8, 453.5, 1.4],
  wall: 'matte:#6b6357',
  roof: 'enamel:#5d6366',
  eaves: 2.8,
  roofRise: 0,
  mass(k, site) {
    cycleStore(k, site)
    return true
  },
}
export default model
