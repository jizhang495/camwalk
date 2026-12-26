import { brick, garages } from '../regional/masonsCourt'
import type { BuildingDetail } from './types'

// Flat-roofed garages. regional/masonsCourt.ts lists the evidence.
const model: BuildingDetail = {
  id: 'w147984444',
  name: 'Garages at Mason’s Court',
  partOf: 'w147984445',
  view: [-362.16, -850.63, -356.59, -845.6, 1.6],
  wall: brick,
  roof: 'asphalt:#6a6c6d',
  eaves: 3.05,
  roofRise: 0,
  mass(k, site) {
    garages(k, site)
    return true
  },
}
export default model
