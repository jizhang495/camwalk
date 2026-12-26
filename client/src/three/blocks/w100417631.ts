import { cottages } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 38 Lower Park Street, in the terrace of college cottages of the early 19th century.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417631',
  name: '38 Lower Park Street',
  partOf: 'w100417624',
  view: [213.8, -667.6, 218.8, -663.1, 2.9],
  mass: cottages,
}
export default model
