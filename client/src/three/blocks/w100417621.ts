import { cottages } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 23 and 24 Lower Park Street, in the terrace of college cottages of the early 19th century.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417621',
  name: '23 and 24 Lower Park Street',
  partOf: 'w100417624',
  view: [159.4, -646.2, 164, -641.1, 2.9],
  mass: cottages,
}
export default model
