import { paintWest } from '../regional/lichfieldWest'
import type { BuildingDetail } from './types'

// Set back behind a lawn, between 93–103 and the houses 117–121. The stair side
// looks north to the gardens. No photograph shows this block closely. It follows
// 81–91, which stands the same way.
const model: BuildingDetail = {
  id: 'w173044325',
  name: '105–115 Lichfield Road',
  partOf: 'w173044319',
  view: [2266.8, 1592.6, 2263.4, 1578.2, 3],
  eaves: 5.4,
  roofRise: 1.5,
  mass: (k, site) => paintWest(k, site, { numbers: [105, 115], short: true }),
}
export default model
