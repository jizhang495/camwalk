import { cottages } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 34 and 35 Lower Park Street, in the terrace of college cottages of the early 19th century.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417603',
  name: '34 and 35 Lower Park Street',
  partOf: 'w100417624',
  view: [200.2, -661.5, 204.7, -656.5, 2.9],
  mass: cottages,
}
export default model
