import { oneA } from '../regional/brunswickYards'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w158062630',
  name: '1a Brunswick Terrace',
  view: [887, -473.5, 878.2, -476, 2.4],
  mass: (k, site) => oneA(k, site),
}
export default model
