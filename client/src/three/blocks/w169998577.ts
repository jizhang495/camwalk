import { abbeyStand } from '../regional/abbeyStadium'
import type { BuildingDetail } from './types'

// The long covered terrace and the seated corner beside the southern gate.
// https://www.geograph.org.uk/photo/7658822
const model: BuildingDetail = {
  id: 'w169998577',
  name: 'Cledara Abbey Stadium · Habbin Stand',
  partOf: 'w169996630',
  view: [2422.6, -883, 2455.8, -891.5, 4.4],
  wall: 'ribbedMetal:#868d90',
  roof: 'ribbedMetal:#abaeaa',
  eaves: 5.3,
  roofRise: 1.28,
  mass: (k, site) => abbeyStand(k, site, 'habbin'),
}

export default model
