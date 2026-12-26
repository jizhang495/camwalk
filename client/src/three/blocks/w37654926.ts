import { onFront } from '../regional/gwydirParts'
import { yardHome } from '../regional/stoneStreetYard'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w37654926',
  name: '26B Ainsworth Street',
  partOf: 'w37654923',
  view: [1708, 110.4, 1711.7, 105.8, 1.6],
  mass(k, building) {
    onFront(k, building, 3, (s) =>
      yardHome(k, s, { top: 3.3, way: 1, windows: [3.4], paint: '#35505a', closed: 2 })
    )
    return true
  },
}
export default model
