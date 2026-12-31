import { apartments, eaves, gault } from '../regional/croftGardensParts'
import type { BuildingDetail } from './types'

// Eastern apartment building, May 2023:
// https://cambridge2000.com/cambridge2000/html/2023/P5203136o.html
const model: BuildingDetail = {
  id: 'w997797827',
  name: 'Stephen Taylor Court · Building B',
  partOf: 'w997797829',
  view: [-805.5, 861.4, -789, 847.8, 4.5],
  wall: gault,
  eaves,
  roofRise: 4.81,
  mass: (k, site) => apartments(k, site, false),
}
export default model
