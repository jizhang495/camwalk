import type { BuildingDetail } from './types'
import { walls } from '../regional/placeParts'

// https://www.amarch.co.uk/node/33
// Brise soleil on the return round the south court. Keep brackets
// above the paths and out of the link between the two buildings.
const model: BuildingDetail = {
  id: 'w77049143',
  name: 'Kavli Institute for Cosmology',
  partOf: 'w23439161',
  view: [-1600.9, -1080.4, -1589.4, -1089.7, 4.31],
  extra(k, site) {
    walls(k, site, 7.7, ({ w }, _, i) => {
      if (![1, 3, 4, 5, 6, 7].includes(i)) return
      for (const y of [3.14, 6.84]) {
        for (let j = 0; j < 5; j++) k.box(0, y, 0.21 + j * 0.175, w - 0.22, 0.062, 0.143, '#b3895e', 0.22)
        const n = Math.round(w / 2.9)
        for (let j = 0; j <= n; j++) {
          const x = (j / n - 0.5) * (w - 0.6)
          k.box(x, y - 0.104, 0.48, 0.059, 0.094, 0.98, 'metal:#515354')
          k.rod(x, y - 0.12, 0.81, x, y - 0.54, 0.04, 0.028, 'metal:#555352', 6)
        }
      }
    })
  },
}
export default model
