import { cottages } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 28 and 29 Lower Park Street, in the terrace of college cottages of the early 19th century.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417611',
  name: '28 and 29 Lower Park Street',
  partOf: 'w100417624',
  view: [178.4, -654.8, 183.4, -648.4, 2.9],
  mass: cottages,
}
export default model
