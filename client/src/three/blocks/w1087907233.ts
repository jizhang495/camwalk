import type { Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { paintGround } from '../regional/ramanujanGround'
import { ramanujanId } from '../regional/ramanujanPlan'
import { paintWalls } from '../regional/ramanujanWork'
import type { BuildingDetail } from './types'

// Ramanujan House, 20 Park Street: rooms of Trinity College over a shop on the corner of Round
// Church Street, built with the works of the Cambridge Union and finished in 2021. The front shows
// two brick gables with a glazed stair between them, the long sides pairs of tall windows in stone
// frames under a metal storey with pointed dormers. How it was measured stands in ramanujanPlan.ts.
const ramanujan: BuildingDetail = {
  id: ramanujanId,
  name: 'Ramanujan House',
  aliases: ['20 Park Street'],
  view: [165.5, -545.5, 153.4, -546.6, 6],
  mass(k, site) {
    const foot = (a: Vec2, b: Vec2) =>
      k.scope === 'building' ? -0.4 : wallProfile(a, b, foundationLevel(site), -0.12).base
    paintWalls(k, foot)
    paintGround(k, site)
    return true
  },
}
export default ramanujan
