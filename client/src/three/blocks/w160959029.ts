import { summerHouse } from '../regional/kennedyWalk'
import { inFrame } from '../regional/newnhamLibrary'
import type { BuildingDetail } from './types'

// Summer house at the south end of the college garden. No photograph was
// found. Eight sides, the eaves at 2.3 m and the point at 4.7 m follow the map
// and the 1 m surface model. Boards, shingles, the open side towards the path
// and the bench are estimates.
const model: BuildingDetail = {
  id: 'w160959029',
  name: 'Newnham summer house',
  partOf: 'w628604790',
  view: [-762.5, 526, -772, 530, 1.6],
  wall: 'matte:#8b7a62',
  roof: 'slate:#b3977f',
  eaves: 2.3,
  roofRise: 2.4,
  mass(k, site) {
    inFrame(k, site, 0, 1, (p, base) => summerHouse(k, p, base))
    return true
  },
}
export default model
