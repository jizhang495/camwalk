import { parapet, workshop, workshopRoof } from './scienceParkWorks'
import type { BuildingDetail } from './types'

const wall = 'brick:#604f45'
const model: BuildingDetail = {
  id: 'w33831195',
  name: '28 Cambridge Science Park',
  view: [1782.95, -3128.3, 1770.51, -3128.12, 1.592],
  wall,
  roof: workshopRoof,
  eaves: parapet,
  roofRise: 0,
  mass(k, site) {
    return workshop(k, site.points, 28, wall)
  },
}
export default model
