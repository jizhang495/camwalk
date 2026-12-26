import { cottages } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 40 and 41 Lower Park Street, in the terrace of college cottages of the early 19th century.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417644',
  name: '40 and 41 Lower Park Street',
  partOf: 'w100417624',
  view: [221.8, -672.8, 227.8, -669.3, 2.9],
  mass: cottages,
}
export default model
