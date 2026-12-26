import { cottages } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 42 Lower Park Street, in the terrace of college cottages of the early 19th century.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417642',
  name: '42 Lower Park Street',
  partOf: 'w100417624',
  view: [226.7, -677.1, 232.9, -673.4, 2.9],
  mass: cottages,
}
export default model
