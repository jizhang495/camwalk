import { abbeyStand } from '../regional/abbeyStadium'
import type { BuildingDetail } from './types'

// Family stand with a continuous raised deck, high rear masts and a suspended roof.
// https://www.geograph.org.uk/photo/7658822
const model: BuildingDetail = {
  id: 'w169998575',
  name: 'Cledara Abbey Stadium · South Stand',
  partOf: 'w169996630',
  view: [2384.94, -836.82, 2457.8, -838.3, 6.7],
  wall: 'ribbedMetal:#868d90',
  roof: 'ribbedMetal:#abaeaa',
  eaves: 9.12,
  roofRise: 0.71,
  mass: (k, site) => abbeyStand(k, site, 'south'),
}

export default model
