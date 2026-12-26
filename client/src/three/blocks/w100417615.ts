import { cottages } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 26 and 27 Lower Park Street, in the terrace of college cottages of the early 19th century.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417615',
  name: '26 and 27 Lower Park Street',
  partOf: 'w100417624',
  view: [170.5, -651.9, 175.7, -645.5, 2.9],
  mass: cottages,
}
export default model
