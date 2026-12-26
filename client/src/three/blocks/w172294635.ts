import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// North entrance, 190–196 Cherry Hinton Road. The hotel's own photograph
// shows the cream canopy, a scalloped valance and projecting white bays.
// The bays and the double doors belong to regional/streets/w766248716.
// Estimate the pitch, sign colours and brackets. Leave the paving clear.
// https://sorrentohotel.co.uk/
// https://sorrentohotel.co.uk/location
export default {
  id: 'w172294635',
  name: 'Sorrento Hotel',
  view: [1976.2, 1811.6, 1968.56, 1820.04, 3.18],
  extra(k, { points: p }) {
    k.at(p[7][0], 0, p[7][1], yawOf(p[7], p[8]), () => {
      const centre = 10.454
      const canvas = '#f2e4c9'
      const brass = 'metal:#9b7541'
      // Short ties support a falling canvas roof over the glass doors.
      k.box(centre, 3.081, 0.782, 4.158, 0.097, 1.677, canvas, 0.241)
      for (const side of [-1, 1]) {
        const x = centre + side * 1.926
        k.box(x, 3.205, 0.697, 0.044, 0.052, 1.642, brass, 0.442)
        k.box(x, 3.336, 0.052, 0.091, 0.614, 0.108, brass)
      }
      k.box(centre, 2.716, 1.581, 4.158, 0.411, 0.064, canvas)
      // The lower arcs sit in the plane of the valance. Stop above
      // head height at both ends of the canopy.
      const step = 4.158 / 14
      for (let i = 0; i < 14; i++)
        k.cyl(centre + (i - 6.5) * step, 2.524, 1.575, step / 2, step / 2, 0.053, canvas, 12, Math.PI / 2)
      k.box(centre, 2.912, 1.624, 4.205, 0.041, 0.043, brass)
      k.sign(centre, 2.706, 1.622, 3.397, 0.308, 'SORRENTO HOTEL', 'transparent', '#65452e', 0, {
        font: 'Georgia,serif',
        weight: 600,
        tracking: 0.078,
      })
      for (const side of [-1, 1]) {
        const x = centre + side * 1.045
        k.box(x, 1.975, 0.14, 0.103, 0.357, 0.236, brass)
        k.box(x, 1.99, 0.244, 0.094, 0.247, 0.077, '#efdeaf')
      }
    })
  },
} satisfies BuildingDetail
