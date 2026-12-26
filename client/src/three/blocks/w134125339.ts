import { length, yawOf } from '../streetPlan'
import { ironLight } from './ironLights'
import type { BuildingDetail } from './types'

// The footprint, pitched roof, upper windows, door and yard return are in
// w111875311. Follow CAMRA's Kingston Street photographs for the three
// arched bar windows and dark fascia. Outline and lettering are estimates.
const ivory = '#ede5cc',
  black = '#242528',
  brass = '#c6a060'

const pub: BuildingDetail = {
  id: 'w134125339',
  name: 'The Kingston Arms',
  view: [1531.4, 406.7, 1524.1, 404.65, 3.05],
  extra(k, site) {
    const a = site.points[2],
      b = site.points[3],
      w = length(a, b)
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      for (const i of [0, 2, 3]) {
        const x = (w * (i + 0.5)) / 4
        ironLight(k, x, 0.7, 2.02, 1.49, 0.65)
        for (const s of [-1, 1]) k.box(x + s * 0.81, 1.38, 0.107, 0.12, 1.42, 0.094, ivory)
        for (let j = 0; j < 12; j++) {
          const t = ((j + 0.5) * Math.PI) / 12
          k.box(
            x + 0.816 * Math.cos(t),
            2.02 + 0.73 * Math.sin(t),
            0.146,
            0.219,
            0.123,
            0.058,
            ivory,
            0,
            0,
            t + Math.PI / 2
          )
        }
      }
      k.box(w / 2, 3.09, 0.093, w - 0.04, 0.48, 0.184, black)
      for (const y of [2.87, 3.31]) k.box(w / 2, y, 0.194, w - 0.08, 0.035, 0.042, brass)
      k.sign(w / 2, 3.09, 0.19, 5.5, 0.346, 'THE KINGSTON ARMS', 'transparent', '#e0bc71', 0, {
        font: 'Georgia,serif',
        border: false,
        tracking: 0.1,
      })
      const x = (w * 3) / 8
      k.box(x, 2.84, 0.27, 0.048, 0.052, 0.56, black)
      k.cyl(x, 2.65, 0.49, 0.127, 0.081, 0.26, 'glass:#f4dfad', 6)
      k.cyl(x, 2.807, 0.49, 0.054, 0.162, 0.073, brass, 6)
      k.cyl(x, 2.51, 0.49, 0.1, 0.042, 0.083, black, 6)
    })
  },
}
export default pub
