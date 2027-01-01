import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { panel } from '../../wallPanel'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { lamp, origin, plant, turn } from './plans/revolutionFitness'

const steel = 'metal:#858c88',
  mesh = 'metal:#66706f'

// North end, on the left of the Science Centre directions photograph.
// The screened equipment wraps round the corner in the TL4560 returns.
// https://www.cambridgesciencecentre.org/directions/
function condenser(k: Kit, w: number, d: number, h: number) {
  k.box(0, 0.028, 0, w, 0.108, d, 'castConcrete:#bab8ad')
  const n = Math.floor(w / 1.41)
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5)
    k.box(x, 0.534, 0, 1.29, 0.906, 0.643, 'enamel:#bbbeb6')
    k.cyl(x - 0.132, 0.542, 0.331, 0.332, 0.332, 0.03, mesh, 12, Math.PI / 2)
    for (let j = -4; j <= 4; j++)
      panel(k, x - 0.132, 0.542 + j * 0.068, 0.351, 0.65 - 0.011 * j * j, 0.019, '#a0a7a0')
    k.box(x + 0.365, 0.581, 0.341, 0.201, 0.741, 0.087, 'ribbedMetal:#959891')
  }
  for (let i = 0; i < 4; i++) {
    const span = i % 2 ? d : w
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      const z = (i % 2 ? w : d) / 2
      k.box(-span / 2, h / 2, z, 0.043, h, 0.044, mesh)
      for (const y of [0.128, h - 0.02]) k.box(0, y, z, span, 0.04, 0.039, steel)
      const count = Math.ceil(span / 0.109)
      for (let j = 1; j < count; j++)
        panel(k, span * (j / count - 0.5), h / 2 + 0.064, z, 0.013, h - 0.128, mesh)
    })
  }
}

function approach(k: Kit) {
  // Foot of the entrance path and the apron at the end of w613126638.
  // End the path on the two 1.8 m offsets at the bend in w4013827.
  pave(
    k,
    [
      [13.505, -0.017],
      [16.575, -0.017],
      [16.23, 3.54],
      [16.55, 10],
      [15.198, 9.075],
      [13.58, 8.705],
      [13.75, 3.58],
    ],
    0.018,
    'flags:#bcb6a8'
  )
  pave(
    k,
    [
      [24.59, -1.534],
      [28.55, -1.534],
      [28.53, 6.92],
      [24.17, 6.92],
    ],
    0.013,
    'asphalt:#928f84'
  )
  pave(
    k,
    [
      [28.55, 1.49],
      [34.95, 1.48],
      [35.58, -1.533],
      [36.56, -1.533],
      [36.56, 2.81],
      [28.55, 2.81],
    ],
    0.018,
    'flags:#bebbb0'
  )
  const [x, z] = lamp
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 1.975, z, 0.041, 0.062, 4.01, steel, 8)
    k.cyl(x, 3.988, z, 0.302, 0.193, 0.128, 'metal:#434849', 10)
    k.cyl(x, 4.089, z, 0.103, 0.313, 0.097, 'metal:#42494a', 10)
    k.cyl(x, 3.921, z, 0.181, 0.151, 0.028, '#f7f1e5', 10)
  })
}

function borders(k: Kit) {
  // Small pockets of greenery on the gym side of w373425468. Keep
  // the central lawn and sight line towards the colonnade open.
  for (const [x, z, h, w] of [
    [38.21, 1.025, 0.55, 1.29],
    [37.13, 1.152, 0.419, 1.07],
    [39.47, 0.866, 0.776, 1.57],
    [39.67, -0.298, 0.694, 1.31],
    [40.32, -3.97, 1.045, 1.53],
    [40.12, -5.91, 1.239, 1.36],
    [34.42, -0.607, 0.53, 1.088],
    [33.57, -0.41, 0.669, 1.243],
    [25.67, -17.68, 1.022, 1.67],
    [27.61, -17.95, 1.334, 1.59],
  ]) {
    rigid(k, k.ground(x, z), () => {
      leafyShrub(k, [x, 0.062, z], w, h, foliage('#637840'), { cards: 79, size: 0.21, seed: x })
      clump(k, [x, 0.015, z + 0.343], 0.215, w * 0.45, '#718043', { cards: 13, seed: z })
    })
  }
}

export default {
  *paint(k) {
    k.at(origin[0], 0, origin[1], turn, () => approach(k))
    yield
    k.at(origin[0], 0, origin[1], turn, () => {
      plant.forEach(({ x, z, w, d, h }, i) => {
        rigid(k, k.ground(x, z), () =>
          k.at(x, 0, z, i ? Math.PI / 2 : 0, () => condenser(k, i ? d : w, i ? w : d, h))
        )
      })
    })
    yield
    k.at(origin[0], 0, origin[1], turn, () => borders(k))
  },
} satisfies Place
