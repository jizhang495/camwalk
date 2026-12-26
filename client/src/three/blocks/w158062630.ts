import { oneA } from '../regional/brunswickYards'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w158062630',
  name: '1a Brunswick Terrace',
  view: [886.2, -484.7, 878.4, -478.4, 3],
  mass: (k, site) => oneA(k, site),
}
export default model
