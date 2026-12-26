import { wingA } from '../regional/newParkCorner'
import type { BuildingDetail } from './types'

// 15 to 19 Portugal Street, the corner of the 1996 houses by Barber Casanovas Ruffles. This is the wing
// on New Park Street with the forecourt. The inner corner and the wing on Portugal Street are
// w172403409 and w172403407. Sources are in regional/newParkCorner.ts.
const model: BuildingDetail = {
  id: 'w172403410',
  name: '15–19 Portugal Street',
  aliases: ['15 Portugal Street', '17 Portugal Street', '19 Portugal Street'],
  view: [114.6, -676.4, 105.2, -686.9, 5],
  mass: wingA,
}
export default model
