import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { opening, onPlot, wall, type Plot } from '../regional/millRoadWork'
import { veranda } from '../regional/places/plans/barnwellScout'
import type { BuildingDetail } from './types'

// The two views along the path and from the lawn constrain the openings,
// setback and spacing of the posts. The 2013 scheme predates the hall
// opened in 2015. Use the built metal edge and cream band from the photos.
// https://vioperso.wixsite.com/29thcambridgescouts/site
const red = coat('brick:#975648:#793927:0.37')
const cream = coat('render:#ede2ca')
const steel = 'metal:#595558'
const edge = 'metal:#717481'
const charcoal = 'metal:#363436'

function wallBand(plot: Plot, p: Vec2, q: Vec2, high: number, low: number, front = false) {
  const holes = front
    ? [
        opening(2.72, 1.85, 0.063, 2.29, 0.096),
        opening(7.28, 1.85, 0.063, 2.29, 0.096),
        opening(10.7, 1.02, 1.2, 2.29, 0.093),
        opening(14.78, 1.39, 0.064, 2.63, 0.46),
        opening(18.49, 1.02, 1.2, 2.29, 0.093),
      ]
    : []
  wall(plot, { p, q, tops: 2.63, paint: red, holes })
  wall(plot, {
    p,
    q,
    from: 2.63,
    tops: [
      [0, high],
      [Math.hypot(q[0] - p[0], q[1] - p[1]), low],
    ],
    paint: cream,
  })
}

function returns(plot: Plot) {
  wallBand(plot, [0, 0], [21, 0], 3.79, 3.79, true)
  wallBand(plot, [21, 0], [21, 10.14], 3.79, 2.87)
  wallBand(plot, [21, 10.14], [0, 10.14], 2.87, 2.87)
  wallBand(plot, [0, 10.14], [0, 0], 2.87, 3.79)
}

function doors(k: Kit) {
  // Paired emergency exits with opaque curtains and horizontal push bars.
  for (const x of [2.72, 7.28]) {
    k.box(x, 1.17, -0.11, 1.88, 2.26, 0.056, steel)
    for (const s of [-1, 1]) {
      const cx = x + 0.423 * s
      k.box(cx, 1.17, -0.076, 0.782, 1.985, 0.025, 'glass:#adb9b5')
      for (let i = 0; i < 4; i++)
        k.box(cx - 0.274 + i * 0.167, 1.16, -0.054, 0.035, 1.92, 0.014, 'glass:#a5afac')
      k.box(cx, 1.105, -0.037, 0.747, 0.049, 0.049, 'metal:#6c4f48')
      k.box(cx + 0.337 * s, 1.105, -0.019, 0.103, 0.083, 0.062, steel)
    }
    k.box(x, 0.048, 0.01, 1.91, 0.093, 0.19, 'stone:#b7ad9f')
  }
  for (const x of [10.7, 18.49]) {
    k.box(x, 1.742, -0.12, 1.037, 1.122, 0.067, steel)
    for (const s of [-1, 1]) k.box(x + 0.225 * s, 1.731, -0.08, 0.374, 0.913, 0.039, 'glass:#38404a')
    k.box(x, 1.198, 0.034, 1.086, 0.076, 0.18, edge)
  }
  k.box(14.78, 1.338, -0.481, 1.444, 2.64, 0.067, charcoal)
  k.box(14.79, 1.099, -0.439, 1.11, 2.12, 0.051, steel)
  k.box(14.82, 1.311, -0.392, 0.301, 1.297, 0.059, 'glass:#28262b')
  k.box(14.79, 2.358, -0.437, 1.12, 0.308, 0.055, 'glass:#514d50')
  k.box(14.367, 1.144, -0.377, 0.035, 0.55, 0.067, 'metal:#d8c8ac')
  k.box(14.79, 1.206, -0.353, 0.268, 0.33, 0.031, '#ebe8e2')
  k.box(14.79, 1.308, -0.334, 0.258, 0.095, 0.016, '#a43b3b')
  k.box(14.78, 0.041, -0.184, 1.42, 0.071, 0.59, 'stone:#b3ac9b')
}

// A small white lily on the violet roundel, drawn in relief.
function roundel(k: Kit) {
  k.at(17.217, 1.52, 0.042, 0, () => {
    k.rod(0, 0, -0.031, 0, 0, 0.025, 0.664, 'enamel:#53468b', 28)
    const white = 'enamel:#f4f1ed'
    k.box(0, -0.062, 0.051, 0.109, 0.735, 0.019, white)
    k.box(0, -0.261, 0.059, 0.438, 0.079, 0.026, white)
    k.tri([-0.179, 0.151, 0.072], [0.179, 0.151, 0.072], [0, 0.492, 0.072], white)
    k.tri([-0.179, 0.151, 0.072], [0, -0.173, 0.072], [0.179, 0.151, 0.072], white)
    for (const s of [-1, 1]) {
      k.ball(0.314 * s, -0.052, 0.055, 0.128, 0.15, 0.024, white)
      k.box(0.228 * s, -0.136, 0.059, 0.084, 0.262, 0.024, white, 0, 0, -s * 0.586)
      k.ball(0.349 * s, -0.097, 0.089, 0.068, 0.105, 0.019, '#53468b')
    }
  })
}

function roof({ k, floor }: Plot) {
  // The last-return survey (P_10771, 11 December 2019) places the
  // back eaves below the canopy. The surface above is unseen.
  const pitch = Math.atan2(1.039, 11.63)
  k.box(10.82, 3.467, -4.527, 22.06, 0.447, 11.69, 'metal:#777573', -pitch)
  k.box(10.82, 3.953, 1.227, 22.13, 0.467, 0.118, edge)
  k.box(10.82, 4.152, 1.294, 22.15, 0.077, 0.059, 'metal:#d1cdcd')
  k.box(10.82, 3.736, 0.693, 22.07, 0.061, 1.359, '#938d80')
  for (const x of veranda) {
    const y = floor(x, -1.02)
    k.cyl(x, (3.72 + y) / 2, 1.02, 0.044, 0.044, 3.83 - y, 'metal:#a2a1a9', 10)
    k.cyl(x, 3.692, 1.02, 0.11, 0.11, 0.064, charcoal, 10)
  }
  for (const x of [2.72, 4.78, 8.97, 12.16, 16.16, 19.12]) {
    k.box(x, 2.847, 0.071, 0.315, 0.297, 0.177, steel)
    k.box(x, 2.816, 0.173, 0.263, 0.257, 0.051, 'glass:#f1eada', -0.21)
  }
  for (const x of [13.14, 19.89])
    for (const s of [-1, 1]) k.box(x + s * 0.089, 2.67, 0.181, 0.142, 0.102, 0.297, charcoal, 0.64, s * 0.426)
}

export default {
  id: 'w613056120',
  name: 'East Barnwell Scout Centre',
  aliases: ['29th Cambridge (East Barnwell)'],
  // Arrive on Thorleye Road before the private drive. The reference
  // photograph was taken from inside the enclosed Scout lawn.
  view: [2910.2, -610.05, 2889.9, -620.1, 2.89],
  eaves: 3.21,
  roofRise: 0.97,
  wall: 'brick:#975648',
  roof: 'metal:#777573',
  mass(k, site) {
    onPlot(k, site, site.points[0], site.points[1], (plot) => {
      returns(plot)
      doors(k)
      roundel(k)
      roof(plot)
    })
    return true
  },
} satisfies BuildingDetail
