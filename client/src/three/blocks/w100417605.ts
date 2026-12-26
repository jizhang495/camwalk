import { cottages } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 32 and 33 Lower Park Street, in the terrace of college cottages of the early 19th century.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417605',
  name: '32 and 33 Lower Park Street',
  partOf: 'w100417624',
  view: [194.2, -659.6, 198.9, -654.3, 2.9],
  mass: cottages,
}
export default model
