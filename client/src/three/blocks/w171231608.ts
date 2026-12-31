import type { Kit } from '../kit'
import { glazed, pitched } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Old Leysian 44, 2020, p.19. Pale posts and a shallow dark gable
// beside the cricket nets. The 2023 sports map marks this as no. 4.
// https://www.theleys.net/wp-content/uploads/2022/10/Old-Leysian-44.pdf#page=19
// https://www.theleys.net/wp-content/uploads/2023/11/Sports-Visitors-Information.pdf#page=5
const white = '#f1ecdf'
const dark = '#372d28'
const boards = 'weatheredOak:#724837'
const glass = 'glass:#4b5352'

// Small openings and door positions under the canopy are estimates.
// The frontage remains closed to match the school footprint.
function door(k: Kit, x: number) {
  k.box(x, 1.132, 0.027, 1.06, 2.116, 0.108, '#997453')
  k.box(x, 1.101, 0.089, 0.92, 2.025, 0.049, '#433638')
  for (let j = -3; j <= 3; j++) k.box(x + j * 0.127, 0.787, 0.113, 0.119, 1.35, 0.019, 'weatheredOak:#674536')
  k.at(x, 0, 0.112, 0, () => glazed(k, 0, 1.49, 0.876, 0.592, { lights: 1, frame: dark, glass, sill: '' }))
  k.box(x + 0.36, 1.029, 0.137, 0.048, 0.187, 0.027, 'metal:#cfcebe')
  k.box(x + 0.313, 1.073, 0.18, 0.137, 0.026, 0.047, 'metal:#cfcebe')
}

function veranda(k: Kit) {
  k.box(0, -0.036, 3.152, 9.58, 0.244, 1.438, 'castConcrete:#a29581')
  k.box(0, 2.694, 3.24, 9.58, 0.079, 1.61, '#68523e')
  k.box(0, 2.635, 3.787, 9.73, 0.171, 0.142, white)
  for (let i = -3; i <= 3; i++) {
    const x = i * 1.574
    k.box(x, 1.324, 3.783, 0.105, 2.49, 0.105, white)
    k.box(x, 0.154, 3.783, 0.124, 0.144, 0.124, 'metal:#999795')
    k.box(x, 2.58, 3.106, 0.086, 0.137, 1.332, '#ab9982')
  }
  k.at(0, 0, 2.461, 0, () => {
    for (const s of [-1, 1]) {
      door(k, s * 2.361)
      glazed(k, s * 3.93, 1.214, 1.124, 0.815, { lights: 2, frame: dark, glass, sill: '#a48061' })
    }
    glazed(k, 0, 1.084, 2.346, 0.951, { lights: 3, frame: dark, glass, sill: '#a48061' })
    for (const y of [0.319, 0.674]) k.box(0, y, 0.026, 2.81, 0.068, 0.07, dark)
    k.box(0, 0.468, 0.251, 2.791, 0.062, 0.336, 'weatheredOak:#936448')
    for (const x of [-1.13, 0, 1.13]) k.box(x, 0.263, 0.225, 0.091, 0.356, 0.211, dark)
  })
}

export default {
  id: 'w171231608',
  name: 'Latham Pavilion',
  aliases: ['The Leys Playing Fields Pavilion'],
  view: [-5.25, 1573.45, -4.99, 1562.53, 1.82],
  eaves: 2.819,
  roofRise: 0.607,
  mass(k) {
    // 9.58 by 7.72 m. The TL4055 composite gives a 3.4 m crest and
    // 2.8–3.0 m shoulders a little south of the mapped outline.
    k.at(-3.56, 0, 1559.09, -Math.atan2(3.77, 8.81), () => {
      k.box(0, 1.239, -0.7, 9.58, 3.15, 6.32, boards)
      k.box(0, 0.004, -0.7, 9.61, 0.317, 6.34, 'brick:#654735')
      for (const s of [-1, 1]) {
        k.at(s * 4.79, 0, -0.7, (s * Math.PI) / 2, () => {
          for (const x of [-3.116, 3.116]) k.box(x, 1.477, 0.019, 0.102, 2.648, 0.085, dark)
          for (let i = 0; i < 14; i++) k.box(0, 0.289 + 0.177 * i, 0.004, 6.231, 0.019, 0.02, '#4f362b')
          glazed(k, 0, 1.962, 1.66, 0.379, { frame: dark, glass, lights: 3, sill: '#836047' })
        })
        k.cyl(s * 4.67, 1.342, -3.932, 0.047, 0.047, 2.945, 'metal:#45403b', 7)
        k.rod(s * 4.67, 2.527, -3.932, s * 4.67, 2.777, -4.16, 0.047, 'metal:#45403b', 7)
      }
      k.at(0, 0, -3.86, Math.PI, () => {
        door(k, 0)
        for (const x of [-3.17, 3.17])
          glazed(k, x, 1.951, 1.83, 0.404, { frame: dark, glass, lights: 3, sill: '#846048' })
      })
      veranda(k)
      pitched(k, {
        w: 4.79,
        d: 3.86,
        eaves: 2.819,
        ridge: 3.426,
        finish: 'felt:#493d37',
        wall: boards,
        over: 0.232,
        verge: 0.203,
        trim: white,
      })
    })
    return true
  },
} satisfies BuildingDetail
