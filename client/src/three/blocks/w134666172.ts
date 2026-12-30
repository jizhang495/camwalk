import { yawOf } from '../streetPlan'
import { bar, breweryMirror, cornerRoom, pendant, roundTable, settle } from './petersfieldBars'
import type { BuildingDetail } from './types'

// The Devonshire Arms, former Midland Tavern. Preserve w3217814's
// chamfered shop shell and fit the bar between the two high side lights.
// https://www.individualpubs.co.uk/devonshire/
// https://www.geograph.org.uk/photo/5889687
export default {
  id: 'w134666172',
  name: 'The Devonshire Arms',
  view: [1482.2, 563, 1477, 565.3, 2.6],
  extra(k, { points }) {
    const [a, b] = points
    k.at(a[0], 0.08, a[1], yawOf(a, b), () => {
      cornerRoom(
        k,
        [
          [0.06, -0.03],
          [3.18, -0.03],
          [5.15, -2.14],
          [4.33, -11.5],
          [0.06, -11.05],
        ],
        3,
        2.87,
        '#d4ad7e',
        '#77503a'
      )
      k.at(0.2, 0, -4.72, Math.PI / 2, () => bar(k, 3.24, '#664031', 6, 'MILTON'))
      k.at(0.19, 0, -1.43, Math.PI / 2, () => settle(k, 2.26, '#633034'))
      k.at(0.12, 1.77, -1.43, Math.PI / 2, () => breweryMirror(k, 1.78, 'MILTON'))
      k.at(2.22, 0, -1.28, 0.16, () => roundTable(k, '#364937'))
      k.at(4.53, 0, -5.55, -Math.PI / 2, () => settle(k, 3.24, '#633034'))
      for (const z of [-3.82, -6.24]) {
        k.at(3.44, 0, z, Math.PI / 2, () => roundTable(k, '#704135'))
        pendant(k, 3.44, z, 2.87, '#345641')
      }
      k.at(2.48, 0, -10.66, 0, () => settle(k, 3.38, '#633034'))
      for (const x of [1.2, 3.4]) k.at(x, 0, -9.31, 0, () => roundTable(k, '#364937'))
      pendant(k, 1.68, -0.77, 2.87, '#345641')
    })
  },
} satisfies BuildingDetail
