import { montrealRoadRange } from '../regional/montrealMews'
import type { BuildingDetail } from './types'

export default {
  id: 'w651715778',
  name: 'Montreal Mews, Montreal Road range',
  partOf: 'w651715777',
  view: [2519.6, 888.5, 2509.9, 882.4, 4],
  mass: (k) => {
    montrealRoadRange(k)
    return true
  },
} satisfies BuildingDetail
