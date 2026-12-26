import { manorBlock, manorBrick, manorSlate } from '../regional/manorPlaceStreet'
import type { BuildingDetail } from './types'

// Manor Place, flats of 1976 to 1977 by Ivor Smith and Cailey Hutton.
// Fourth block from the west, with the gated way of the mapped path to the court.
// Sources and measurements are with the shared range.
export default {
  id: 'w855161116',
  name: 'Manor Place, King Street, Block 4',
  partOf: 'w855161113',
  view: [470.6, -373.4, 473.5, -380.1, 4],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    const ring = site.points
    const w = Math.hypot(ring[0][0] - ring[5][0], ring[0][1] - ring[5][1])
    manorBlock(k, site, { gate: w - 1, seed: 2 })
    return true
  },
} satisfies BuildingDetail
