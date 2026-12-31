import type { Kit } from '../kit'
import { pitched } from '../regional/placeParts'
import { opening, panel, stroke } from './botolphMasonry'
import { run } from './grantchesterCottages'
import { face, iron, pipe } from './grantchesterSchool'
import type { BuildingDetail } from './types'

// The small locked utility building beside the service drive. The
// survey labels this School House. The electricity warnings on both
// doors are clear in https://www.geograph.org.uk/photo/6013606.
const wall = 'brick:#96654a'
const roof = 'agedClay:#5f412d'
const eaves = 2.56,
  ridge = 4.172,
  depth = 11.829

function warning(k: Kit, x: number, y: number, z: number) {
  panel(k, x, y, z, 0.251, 0.343, '#f1eadd')
  panel(k, x, y + 0.048, z + 0.003, 0.231, 0.222, '#f5d641')
  const dark = '#2d2821'
  for (const s of [-1, 1]) stroke(k, x, y + 0.143, x + s * 0.092, y - 0.036, z + 0.009, 0.012, dark)
  panel(k, x, y - 0.036, z + 0.009, 0.18, 0.013, dark)
  stroke(k, x + 0.01, y + 0.09, x - 0.022, y + 0.044, z + 0.011, 0.014, dark)
  stroke(k, x - 0.022, y + 0.044, x + 0.016, y + 0.044, z + 0.011, 0.014, dark)
  stroke(k, x + 0.016, y + 0.044, x - 0.014, y - 0.009, z + 0.011, 0.014, dark)
  for (const h of [-0.095, -0.117]) panel(k, x, y + h, z + 0.011, 0.183, 0.01, '#6f5b49')
}

function doors(k: Kit) {
  const brown = 'matte:#443a33'
  const gate = opening(0.717, 1.236, 0, 2.067, 0.098)
  const main = opening(2.717, 2.481, 0, 2.299, 0.183)
  face(k, 4.355, eaves, [gate, main], wall)
  // Weathered timber pedestrian leaf. Hinges and both locks are shut.
  k.box(gate.x, 1.002, -0.096, gate.w, 2.144, 0.093, '#49433a')
  for (let j = 0; j < 9; j++) {
    k.box(
      gate.x + gate.w * ((j + 0.5) / 9 - 0.5),
      1.011,
      -0.028,
      gate.w / 9 - 0.008,
      2.092,
      0.077,
      j % 4 ? 'weatheredOak:#928574' : 'weatheredOak:#867b70'
    )
  }
  for (const y of [0.151, 1.882]) k.box(0.341, y, 0.023, 0.554, 0.042, 0.044, 'metal:#666862')
  k.box(1.21, 0.977, 0.042, 0.211, 0.055, 0.058, 'metal:#4e4f4e')
  warning(k, 0.997, 1.696, 0.018)
  for (const s of [-1, 1]) {
    const x = main.x + (s * main.w) / 4
    k.box(x, 1.12, -0.171, main.w / 2 - 0.006, 2.358, 0.108, brown)
    for (const y of [0.118, 0.78, 1.536, 2.224])
      k.box(x, y, -0.091, main.w / 2 - 0.01, 0.099, 0.081, 'matte:#443c35')
    for (const d of [-1, 1]) k.box(x + d * (main.w / 4 - 0.064), 1.121, -0.092, 0.11, 2.322, 0.071, brown)
    for (const y of [0.512, 1.807]) k.box(x + s * 0.448, y, -0.081, 0.321, 0.037, 0.096, iron)
  }
  k.box(2.537, 1.069, -0.04, 0.201, 0.052, 0.077, 'metal:#988f76')
  panel(k, 3.288, 1.668, -0.097, 0.578, 0.073, '#e3d7c1')
  warning(k, 3.3, 1.267, -0.074)
  pipe(k, 4.152, eaves - 0.127)
}

export default {
  id: 'w200837878',
  name: 'School House utility building',
  partOf: 'w179316424',
  view: [-1575.079, 2660.922, -1577.51, 2641.32, 1.927],
  wall,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, b) {
    run(k, b.points[3], b.points[0], (w) => {
      doors(k)
      k.at(w, 0, 0, Math.PI / 2, () => face(k, depth, eaves, [], wall))
      k.at(0, 0, -depth, -Math.PI / 2, () => face(k, depth, eaves, [], wall))
      k.at(w, 0, -depth, Math.PI, () => face(k, w, eaves, [], wall))
      k.at(w / 2, 0, -depth / 2, Math.PI / 2, () =>
        pitched(k, {
          w: depth / 2,
          d: w / 2,
          eaves,
          ridge,
          finish: roof,
          wall,
          over: 0.259,
          hips: [2.042, 2.042],
          trim: '#3a332a',
        })
      )
      k.box(w / 2, eaves - 0.199, 0.287, w + 0.578, 0.099, 0.148, iron)
    })
    return true
  },
} satisfies BuildingDetail
