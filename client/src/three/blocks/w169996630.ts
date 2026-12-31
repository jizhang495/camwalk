import { abbeyStand } from '../regional/abbeyStadium'
import type { BuildingDetail } from './types'

// The terrace behind the goal, seen from the Newmarket Road forecourt.
// https://www.geograph.org.uk/photo/6442443
const model: BuildingDetail = {
  id: 'w169996630',
  name: 'Cledara Abbey Stadium · Newmarket Road End',
  aliases: ['Cambridge United', 'Abbey Stadium'],
  view: [2511.8, -988.9, 2516, -967.5, 4.2],
  wall: 'ribbedMetal:#868d90',
  roof: 'ribbedMetal:#abaeaa',
  eaves: 4.97,
  roofRise: 1.2,
  mass: (k, site) => abbeyStand(k, site, 'north'),
}

export default model
