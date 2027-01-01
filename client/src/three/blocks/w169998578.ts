import { abbeyStand } from '../regional/abbeyStadium'
import type { BuildingDetail } from './types'

// The broad gable behind the shop is the north end of the East (Main) Stand.
// https://www.geograph.org.uk/photo/7345160
const model: BuildingDetail = {
  id: 'w169998578',
  name: 'Cledara Abbey Stadium · Main Stand',
  partOf: 'w169996630',
  view: [2581.2, -922.5, 2560.8, -913, 5.98],
  wall: 'ribbedMetal:#868d90',
  roof: 'ribbedMetal:#abaeaa',
  eaves: 8.36,
  roofRise: 2.68,
  mass: (k, site) => abbeyStand(k, site, 'main'),
}

export default model
