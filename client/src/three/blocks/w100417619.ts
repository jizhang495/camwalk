import { cottages } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 25 Lower Park Street, in the terrace of college cottages of the early 19th century.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417619',
  name: '25 Lower Park Street',
  partOf: 'w100417624',
  view: [164.9, -649.7, 169.9, -643.3, 2.9],
  mass: cottages,
}
export default model
