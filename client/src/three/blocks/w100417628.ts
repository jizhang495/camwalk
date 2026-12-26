import { cottages } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 19 and 20 Lower Park Street, in the terrace of college cottages of the early 19th century.
// The west end of the row, with a hipped roof and a blank wall to Park Street.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417628',
  name: '19 and 20 Lower Park Street',
  partOf: 'w100417624',
  view: [145.1, -637.2, 148.5, -635.2, 2.9],
  mass: cottages,
}
export default model
