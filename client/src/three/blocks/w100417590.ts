import { tallCottage } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 43 Lower Park Street, in the terrace of college cottages of the early 19th century.
// Taller than the row, with a white doorcase. It makes a pair with 44.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417590',
  name: '43 Lower Park Street',
  partOf: 'w100417624',
  view: [230.6, -680.4, 237, -676.8, 3.2],
  mass: tallCottage,
}
export default model
