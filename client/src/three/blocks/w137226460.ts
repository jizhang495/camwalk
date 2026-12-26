import type { BuildingDetail } from './types'
import { houseDoor, walls } from '../regional/placeParts'
import { deck, dome } from '../regional/observatoryParts'

// https://www.ast.cam.ac.uk/thorrowgood-telescope
// The small instrument east of Northumberland has a separate octagonal
// footprint. Keep the entrance on the path side and both under one pin.
const model: BuildingDetail = {
  id: 'w137226460',
  name: 'Thorrowgood Telescope',
  partOf: 'w23439371',
  view: [-1568.4, -1141.5, -1559.3, -1143.3, 2.8],
  eaves: 2.98,
  roofRise: 2.55,
  mass(k, site) {
    walls(k, site, 2.98, ({ w, h }, bottom, i) => {
      k.box(0, (h + bottom) / 2, -0.09, w + 0.06, h - bottom, 0.18, 'stock:#dbc5a6')
      k.box(0, 0.26, 0, w + 0.09, 0.3, 0.08, 'brick:#996f56')
      k.box(0, h - 0.08, 0, w + 0.11, 0.16, 0.22, 'stone:#c3b59d')
      if (i === 7) houseDoor(k, 0, 0.09, 'enamel:#5a5650', '#ece8dc', false)
      if (i === 1 || i === 5) {
        k.box(0, 1.95, 0.02, 0.68, 0.39, 0.068, 'metal:#484745')
        for (let j = 0; j < 4; j++) k.box(0, 1.815 + j * 0.09, 0.058, 0.61, 0.03, 0.065, 'metal:#a49d8a', 0.32)
      }
    })
    deck(k, site.points, 2.98)
    k.at(-1556.6, 3.19, -1143.53, -0.74, () => dome(k, 2.67, 2.44, 'metal:#edece5', 'metal:#989a96'))
    return true
  },
}
export default model
