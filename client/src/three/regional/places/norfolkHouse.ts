import { column, stand } from '../parkerFurniture'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { lamp, permit, pole, yaw } from './plans/norfolkHouse'

// Thin flag apron continues around the two gables. The permit signs are
// visible at Nos 57, 65 and 67. Their restrictions may change.
// https://capturingcambridge.org/petersfield/norfolk-street/57-norfolk-street-norfolk-house/
// https://capturingcambridge.org/petersfield/norfolk-street/67-norfolk-street-the-tailors-arms/
// https://www.zoopla.co.uk/for-sale/details/67100658/
export default {
  paint(k) {
    pave(
      k,
      [
        [1302.4, -70.5],
        [1265, -79],
        [1263.1, -72.2],
        [1262.005, -72.449],
        [1264.227, -80.756],
        [1279.658, -77.239],
        [1289.063, -74.986],
        [1303.618, -71.576],
        [1301.998, -63.529],
        [1301.1, -63.7],
      ],
      -0.009,
      'flags:#c6b8a4'
    )
    column(k, lamp, yaw, 6.55)
    for (const at of [lamp, pole, permit]) {
      stand(k, at, yaw, () => {
        const z = at === lamp ? 0.095 : 0.053
        if (at !== lamp) k.cyl(0, 1.15, 0, 0.033, 0.034, 2.42, 'metal:#989b99', 8)
        k.box(0, 2.27, z, 0.367, 0.331, 0.027, '#dfdbcd')
        k.sign(-0.103, 2.332, z + 0.017, 0.106, 0.117, 'P', '#285781', '#e7e6db', 0, { border: false })
        for (let i = 0; i < 5; i++)
          k.box(i < 3 ? 0.073 : 0, 2.367 - i * 0.048, z + 0.016, i < 3 ? 0.139 : 0.26, 0.013, 0.005, '#393937')
      })
    }
  },
} satisfies Place
