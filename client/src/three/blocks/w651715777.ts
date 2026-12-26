import { millRoadBlock } from '../regional/montrealMews'
import type { BuildingDetail } from './types'

export default {
  id: 'w651715777',
  name: 'Montreal Mews',
  view: [2521.4, 858.2, 2511.8, 864.4, 4.2],
  mass: (k) => {
    millRoadBlock(k)
    return true
  },
} satisfies BuildingDetail
