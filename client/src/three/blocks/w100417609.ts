import { cottages } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 30 and 31 Lower Park Street, in the terrace of college cottages of the early 19th century.
// With the passage to the garden at the west side of 31.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417609',
  name: '30 and 31 Lower Park Street',
  partOf: 'w100417624',
  view: [186.3, -657, 191.2, -651.3, 2.9],
  mass: cottages,
}
export default model
