import { threeGrounds } from '../regional/newnhamWalk'
import { brick, tile, walkThree } from '../regional/walkThree'
import type { BuildingDetail } from './types'

// 3 Newnham Walk, also listed as 1 Wordsworth Grove. Cambridge 2000 dates it to
// 1898. It is on the map of 1901 but not on that of 1885.
// The front follows Cambridge 2000 (25 July 2000). The surface model has its
// dormer on the slope towards Newnham Walk, so the pictured side is the north
// one. The tall wall and its gateway follow a Geograph view of 28 May 2014.
// Roofs, the north wing, the long east end and the low range on the west side
// follow the 1 m surface model. The map leaves the last three out.
// Estimates: the walls and windows of those three, the garden front, both ends,
// the stack above its foot, and the exact place of the gateway. The date in the
// head of the dormer cannot be read and is left out.
// https://cambridge2000.com/cambridge2000/html/0007/P7251852.html
// https://www.geograph.org.uk/photo/4055276
// https://capturingcambridge.org/newnham/church-rate-walk/newnham-walk-church-rate-walk/
const model: BuildingDetail = {
  id: 'w161911275',
  name: '3 Newnham Walk',
  view: [-421.8, 498.6, -420.9, 507, 4],
  wall: brick,
  roof: tile,
  eaves: 6.5,
  roofRise: 4.8,
  mass(k, site) {
    walkThree(k, site)
    threeGrounds(k)
    return true
  },
}
export default model
