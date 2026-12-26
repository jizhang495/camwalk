import { cottages } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 39 Lower Park Street, in the terrace of college cottages of the early 19th century.
// With the passage to the garden, w612275854, at its west side.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417584',
  name: '39 Lower Park Street',
  partOf: 'w100417624',
  view: [216.7, -669.3, 222.5, -665.3, 2.9],
  mass: cottages,
}
export default model
