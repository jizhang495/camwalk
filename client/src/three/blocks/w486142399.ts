import type { BuildingDetail } from './types'
import { between, top } from './girtonRoofs'
import { eave, houseWall, red, type Schedule } from './girtonHouses'
import { sheet, stack, walls } from '../regional/placeParts'

// The August 2026 aerial on page 8 shows part of a tiled hip and chimney
// above the trees on this side of the bridge. The L and valley are clearer
// in the Environment Agency surface flown on 11 December 2019, P_10771.
// https://www.carterjonas.co.uk/commercial-property/to-rent/cambridge/20018307
const wall = 'stock:#e8d5b3',
  eaves = 6.3,
  peak = 8.9
const openings: Schedule[] = [
  [
    [
      [0.1, 1.82, 3, 1.46],
      [0.334, 1.32, 2, 1.46],
      [0.562, 1.04, 0],
      [0.783, 2.14, 3, 1.46],
    ],
    [
      [0.1, 1.6, 2, 4.27],
      [0.334, 1.36, 2, 4.27],
      [0.562, 1.21, 2, 4.27],
      [0.783, 1.63, 3, 4.27],
    ],
  ],
  [
    [
      [0.197, 1.96, 3, 1.25, 1.62],
      [0.537, 1.29, 0],
      [0.82, 1.58, 2, 1.25, 1.62],
    ],
    [
      [0.197, 1.56, 2, 4.08, 1.55],
      [0.537, 1.05, 2, 4.17, 1.46],
      [0.82, 1.56, 2, 4.08, 1.55],
    ],
  ],
  [
    [
      [0.267, 1.7, 3, 1.15],
      [0.686, 0.96, 2, 1.44, 1.03],
    ],
    [
      [0.267, 1.42, 2, 4.07],
      [0.686, 1.17, 2, 4.27, 1.16],
    ],
  ],
  [
    [
      [0.302, 1.63, 2, 1.02],
      [0.697, 2.1, 3, 1.02],
    ],
    [
      [0.302, 1.58, 2, 4.06],
      [0.697, 1.58, 2, 4.06],
    ],
  ],
  [
    [
      [0.208, 1.68, 2, 0.99],
      [0.726, 1.24, 2, 0.99],
    ],
    [
      [0.208, 1.58, 2, 4.09],
      [0.726, 1.24, 2, 4.09],
    ],
  ],
  [
    [
      [0.102, 1.96, 3, 1.37],
      [0.327, 1.42, 2, 1.37],
      [0.559, 1.65, 2, 1.37],
      [0.716, 1.58, 2, 1.37],
      [0.907, 1.63, 2, 1.37],
    ],
    [
      [0.102, 1.5, 2, 4.16],
      [0.327, 1.42, 2, 4.16],
      [0.603, 1.54, 2, 4.16],
      [0.866, 1.54, 2, 4.16],
    ],
  ],
]
export default {
  id: 'w486142399',
  name: 'Girton Road, western hipped roofs',
  partOf: 'w486142393',
  view: [-2157.3, -3120.8, -2195.106, -3124.428, 4.1],
  eaves,
  roofRise: 2.6,
  wall,
  roof: red,
  mass(k, site) {
    const p = site.points
    const v = p.map((pt) => top(pt, eaves))
    const a = top(between(between(p[1], p[2], 0.5), between(p[0], p[5], 0.258), 0.239), peak)
    const junction = between(p[0], p[3], 0.5)
    const b = top(junction, peak)
    const c = top(between(between(p[4], p[5], 0.5), junction, 0.32), peak)
    const runs = [[a, b], [a], [b, a], [c, b], [c], [b, c]]
    runs.forEach((ridge, i) => {
      sheet(k, [v[i], v[(i + 1) % 6], ...ridge], red)
      k.rod(...v[i], ...ridge[ridge.length - 1], 0.079, '#935845', 6)
    })
    for (const end of [a, c]) k.rod(...b, ...end, 0.09, '#945d48', 7)
    for (const centre of [a, c]) {
      const [x, , z] = centre
      stack(k, x, z, 7.38, 9.67, 'brick:#b88972', 2)
    }
    walls(k, site, eaves, (face, base, i) => {
      houseWall(k, site, face, base, wall, '#334e48', openings[i], 3.54)
      eave(k, face.w, eaves, i === 2 || i === 3 ? undefined : base)
      if (i === 1) {
        const x = face.w * 0.037
        for (const s of [-1, 1]) k.box(x + s * 0.729, 1.41, 0.036, 0.135, 2.46, 0.173, 'stone:#e5d8bf')
      }
    })
    return true
  },
} satisfies BuildingDetail
