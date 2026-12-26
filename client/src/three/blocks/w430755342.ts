import { brooksPair, rise, tiles } from './brooksRoadPair'
import type { BuildingDetail } from './types'

// The south half has a red door under a flat hood. The narrow upper
// light and the roof of the projecting window show in the February view.
// https://commons.wikimedia.org/wiki/File:Brooks_Road_in_February_-_geograph.org.uk_-_4358660.jpg
// https://commons.wikimedia.org/wiki/File:Brooks_Road,_ring-road_roadworks_-_geograph.org.uk_-_7928091.jpg
const wall = 'stock:#fbf7da'
const eaves = 5.2
export default {
  id: 'w430755342',
  name: 'Brooks Road interwar semis (south bay)',
  partOf: 'w132571533',
  view: [2711.1, 458.16, 2704.7, 443.85, 2.92],
  wall,
  eaves,
  roof: tiles,
  roofRise: rise,
  mass(k, site) {
    return brooksPair(k, site, -1, wall, eaves)
  },
} satisfies BuildingDetail
