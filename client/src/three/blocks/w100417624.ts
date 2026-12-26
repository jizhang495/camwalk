import { cottages } from '../regional/lowerPark'
import type { BuildingDetail } from './types'

// 21 and 22 Lower Park Street, in the terrace of college cottages of the early 19th century.
// Drawn by ../regional/lowerPark.ts. The photographs are named in ../regional/lowerParkPlan.ts.
const model: BuildingDetail = {
  id: 'w100417624',
  name: 'Lower Park Street cottages',
  aliases: ['19 to 43 Lower Park Street'],
  view: [152.2, -641.7, 156.3, -638.1, 2.9],
  mass: cottages,
}
export default model
