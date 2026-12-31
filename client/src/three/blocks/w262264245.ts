import { disc } from '../regional/shopProps'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'
import { covering, endWall, face, inPavilion } from './w262226522'

// The west range extends two metres farther towards the playing field.
// The three round lights on its west end are visible from the skate park.
export default {
  id: 'w262264245',
  name: 'Orchard Park Sports Centre · west wing',
  partOf: 'w262226522',
  view: [-173.12, -3399.13, -164.41, -3397.35, 1.997],
  eaves: 3.48,
  roofRise: 1.63,
  wall: 'render:#eeeae2',
  roof: 'ribbedMetal:#c4ced5',
  mass: (k, site) =>
    inPavilion(k, site, () => {
      covering(k, -8.992, 0, 10.441, -1)
      // Continue the same slope over the step in the footprint.
      const angle = 0.1342
      k.box(-5.332, 3.56, 11.465, 7.312, 0.118, 2.089, 'ribbedMetal:#bccbd1', angle)
      for (let i = -16; i < -3; i++) k.box(i * 0.55, 3.618, 11.465, 0.026, 0.044, 2.09, 'metal:#919fa4', angle)
      k.box(-5.333, 3.389, 12.49, 7.315, 0.187, 0.089, 'metal:#919fa4')
      for (const x of [-8.954, -1.697]) k.box(x, 3.523, 11.461, 0.089, 0.209, 2.092, 'metal:#919fa4', angle)
      face(k, -8.773, 0, 0)
      face(k, -8.329, -2.123, 12.048)
      face(k, -2.126, 0, 10.041)
      k.box(-2.111, 1.672, 11.053, 0.142, 3.556, 2.055, 'render:#efece3')
      k.at(-8.758, 0, 0, -Math.PI / 2 + 0.036, () => {
        endWall(k, 0, 12.048)
        for (const x of [2.153, 3.591, 5.032]) {
          disc(k, x, 1.978, 0.024, 0.391, 'metal:#92a1aa', 24)
          disc(k, x, 1.978, 0.027, 0.325, 'glass:#6b848a', 24)
        }
        for (const x of [1.147, 6.31]) k.box(x, 1.717, 0.049, 0.143, 3.49, 0.116, '#424f55')
      })
      k.at(0, 0, 0, Math.PI, () => {
        for (const x of [1.904, 4.076, 6.221]) {
          k.box(x, 2.337, 0.096, 1.339, 0.646, 0.079, '#ced5d6')
          panel(k, x, 2.337, 0.141, 1.219, 0.518, 'glass:#637a84')
          k.box(x, 2.337, 0.166, 0.036, 0.524, 0.034, '#edeae4')
        }
      })
      k.at(-4.296, 0, 12.115, 0, () => {
        k.box(0, 1.046, 0.041, 1.942, 2.13, 0.084, '#647176')
        for (const s of [-1, 1]) {
          k.box(s * 0.46, 1.043, 0.106, 0.902, 2.052, 0.067, '#c5cdce')
          k.box(s * 0.46, 1.073, 0.166, 0.741, 0.049, 0.055, 'metal:#a9adac')
        }
        k.box(-0.027, 2.344, 0.078, 0.368, 0.164, 0.131, '#9fadb2')
      })
    }),
} satisfies BuildingDetail
