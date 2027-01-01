import { parapet, workshop, workshopRoof } from './scienceParkWorks'
import type { BuildingDetail } from './types'

const wall = 'stock:#947c66'
const model: BuildingDetail = {
  id: 'w33831193',
  name: '31–35 Cambridge Science Park',
  view: [1757.64, -3139, 1748.46, -3135.53, 1.672],
  wall,
  roof: workshopRoof,
  eaves: parapet,
  roofRise: 0,
  mass(k, site) {
    return workshop(k, site.points, 31, wall)
  },
}
export default model
