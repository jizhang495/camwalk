import { cottages } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 36 and 37 Lower Park Street, in the terrace of college cottages of the early 19th century.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417636',
  name: '36 and 37 Lower Park Street',
  partOf: 'w100417624',
  view: [208.9, -664.6, 213.6, -660.6, 2.9],
  mass: cottages,
}
export default model
