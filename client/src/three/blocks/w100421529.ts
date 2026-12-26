import { paintHouse } from '../regional/parkParadeOne'
import type { BuildingDetail } from './types'

// 1 Park Parade, the corner house of the terrace towards Lower Park Street, late 19th century.
// A gable with round shoulders and a ball on top stands over a square bay of stone. Its side and
// back are painted white, and a garage with a roof terrace behind tall posts closes the yard.
// Photographs, measurements and what is estimated: regional/parkParadeOnePlan.ts and the site record.
const model: BuildingDetail = {
  id: 'w100421529',
  name: '1 Park Parade',
  view: [217.3, -684, 208.3, -674.3, 4],
  mass: paintHouse,
}
export default model
