import { onFront } from '../regional/gwydirParts'
import { yardHome } from '../regional/stoneStreetYard'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w37654930',
  name: '26C Ainsworth Street',
  partOf: 'w37654923',
  view: [1713.2, 110.8, 1716.8, 106.3, 1.6],
  mass(k, building) {
    onFront(k, building, 3, (s) =>
      yardHome(k, s, { top: 3.42, way: 4.1, windows: [1.6], paint: '#6a3a34', closed: 9 })
    )
    return true
  },
}
export default model
