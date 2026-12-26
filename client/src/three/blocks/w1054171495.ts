import { walls } from '../regional/placeParts'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// The linked street study w148114056 supplies the pitched hall, 2002
// extension and openings. The projecting courses carry pairs of flint
// studs. The flint spacing and the proportions of the heads are estimates.
const model: BuildingDetail = {
  id: 'w1054171495',
  name: 'Ibberson Building',
  partOf: 'w148113995',
  view: [1175.3, 1988.5, 1189.3, 1996.2, 5.4],
  extra(k, site, h) {
    walls(k, site, h, ({ w }, _, i) => {
      if (w < 5 || i === 6) return
      k.box(0, 3.57, 0.044, w, 0.36, 0.135, 'brick:#9b5647')
      for (const y of [3.36, 3.77]) k.box(0, y, 0.067, w + 0.04, 0.066, 0.19, 'brick:#743d36')
      const pairs = Math.floor(w / 0.82)
      for (let n = 0; n < pairs; n++) {
        const x = w * ((n + 0.5) / pairs - 0.5)
        panel(k, x, 3.63, 0.12, 0.14, 0.091, 'stone:#4e443e')
        panel(k, x + 0.18, 3.51, 0.12, 0.13, 0.096, 'stone:#574c46')
      }
      if (i === 2 || i === 11) {
        const bays = i === 2 ? 5 : 4
        for (let j = 0; j <= bays; j++) {
          const x = (w - 0.46) * (j / bays - 0.5)
          k.box(x, h / 2, 0.055, 0.31, h, 0.17, 'brick:#88453b')
          k.box(x, h - 0.58, 0.11, 0.42, 0.14, 0.24, 'brick:#ad6651')
        }
      }
    })
  },
}
export default model
