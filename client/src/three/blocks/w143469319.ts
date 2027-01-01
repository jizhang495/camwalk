import { salaThong } from '../regional/newnhamDining'
import type { BuildingDetail } from './types'

// Sala Thong moved from the corner into No. 37 on 16 June 2026.
const model: BuildingDetail = {
  id: 'w143469319',
  name: 'Sala Thong',
  view: [-275.108, 541.668, -265.85, 545.85, 2.03],
  eaves: 4.11,
  roofRise: 0,
  mass(k, b) {
    salaThong(k, b)
    return true
  },
}
export default model
