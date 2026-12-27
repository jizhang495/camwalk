import type { Kit } from '../kit'
import { pitched, sheet } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Closed run-off roof and hinged south observing panels, 29 September 2026.
// https://commons.wikimedia.org/wiki/File:Institute_of_Astronomy,_Cambridge_2026_08.jpg
// Keep the bearings on the hut. Rails over the lawn need separate solids.
const paint = '#eeeae1',
  rail = 'metal:#766458',
  felt = '#525557'
function grille(k: Kit, x: number, y: number, z: number) {
  k.box(x, y, z, 0.29, 0.211, 0.042, 'metal:#43403c')
  for (let i = -2; i <= 2; i++) k.box(x, y + i * 0.037, z + 0.025, 0.263, 0.014, 0.046, 'metal:#a3a19a', 0.3)
}

export default {
  id: 'w137226454',
  name: 'Three-Mirror Telescope',
  partOf: 'w23439371',
  view: [-1566.4, -1029.4, -1559.48, -1034.56, 2.01],
  eaves: 3.51,
  roofRise: 1.19,
  mass(k) {
    k.at(-1558.5, 0, -1037.3, 0, () => {
      k.box(0, 0, 0, 4.612, 0.426, 5.617, 'stone:#948a76')
      k.box(0, 0.976, 0, 4.6, 1.552, 5.6, paint)
      k.box(0, 0.264, 0, 4.646, 0.077, 5.656, '#d1cfca')
      k.at(0, 0, 0, Math.PI / 2, () =>
        pitched(k, {
          w: 1.79,
          d: 2.31,
          eaves: 3.51,
          ridge: 4.7,
          finish: felt,
          wall: '#484c50',
          over: 0.108,
          verge: 0.07,
          trim: '#5f6261',
        })
      )
      for (const s of [-1, 1]) {
        k.at(s * 2.3, 0, 0, (s * Math.PI) / 2, () => {
          sheet(
            k,
            [
              [-2.8, 1.746, 0.029],
              [2.8, 1.746, 0.029],
              [1.79, 3.51, 0.029],
              [-1.79, 3.51, 0.029],
            ],
            '#e2e2df'
          )
          for (let i = -10; i <= 10; i++) {
            const x = i * 0.246
            const height = Math.min(1.74, (1.74 * (2.8 - Math.abs(x))) / 1.01)
            k.box(x, 1.749 + height / 2, 0.031, 0.017, height, 0.016, '#bdbdb7')
          }
          k.box(0, 3.46, 0.037, 3.687, 0.091, 0.125, '#cacbc3')
          k.box(0, 1.744, 0.032, 5.615, 0.066, 0.099, rail)
          k.box(0, 0.97, 0.012, 0.049, 1.428, 0.043, '#cbccc7')
          // Fixed downpipe and separate upper shoe on the moving roof.
          k.cyl(s * 1.714, 2.613, 0.104, 0.04, 0.04, 1.759, 'metal:#c4c6c1', 8)
          k.cyl(s * 1.714, 0.941, 0.077, 0.04, 0.04, 1.554, 'metal:#cccac3', 8)
        })
        k.at(0, 0, s * 2.8, s > 0 ? 0 : Math.PI, () => {
          const tilt = -Math.atan2(1.01, 1.765)
          const run = Math.hypot(1.765, 1.01)
          k.box(0, 2.626, -0.505, 4.62, run, 0.078, felt, tilt)
          for (const x of [-2.305, 2.305]) {
            k.box(x, 2.654, -0.466, 0.072, run + 0.025, 0.102, s > 0 ? paint : rail, tilt)
            k.box(x, 1.742, 0.036, 0.089, 0.099, 0.245, rail)
          }
          k.box(0, 1.765, 0.045, 4.594, 0.071, 0.095, 'metal:#453e35')
          if (s < 0) {
            grille(k, 0, 4.095, -0.984)
            for (const x of [-1.1, 0, 1.1]) k.box(x, 2.649, -0.459, 0.026, run, 0.026, '#373838', tilt)
            return
          }
          // The upper pair and the narrow lower pair have separate hinges.
          k.box(0, 0.971, 0.022, 1.39, 1.532, 0.058, '#574d43')
          for (const side of [-1, 1]) {
            k.box(side * 0.338, 0.973, 0.054, 0.665, 1.497, 0.061, '#e3dfd4')
            k.box(side * 0.598, 2.662, -0.443, 1.182, run - 0.041, 0.088, '#ece8df', tilt)
            for (const f of [-0.375, 0.16, 0.405]) {
              k.box(
                side * 0.891,
                2.693 + 1.765 * f,
                -0.388 - 1.01 * f,
                0.546,
                0.061,
                0.042,
                'metal:#a5a49c',
                tilt
              )
            }
          }
          k.box(0, 3.594, -0.937, 2.452, 0.112, 0.182, 'metal:#484644')
          k.box(0, 0.964, 0.109, 0.218, 0.058, 0.065, rail)
          k.box(0.047, 0.934, 0.15, 0.067, 0.094, 0.044, 'metal:#363630')
          grille(k, -0.341, 0.65, 0.112)
        })
      }
    })
    return true
  },
} satisfies BuildingDetail
