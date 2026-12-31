import { terrainHeight } from '@camwalk/shared'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { along } from '../placeParts'
import { gate } from './plans/gilbertGardens'

// Numbered sale views of Nos. 134, 136 and 142, all on Gilbert Road.
// https://www.rightmove.co.uk/house-prices/cb4-3pb.html
// Each frame starts on the main wall, with +Z towards the pavement.
function plant(k: Kit, x: number, z: number, width: number, high: number, tint: string, base = 0) {
  leafyShrub(k, [x, base, z], width, high, foliage(tint), {
    seed: x * 7 - z * 3 + base,
    size: Math.min(0.25, 0.14 + high * 0.05),
    cards: Math.round(18 + width * 28),
  })
}

function climber(k: Kit) {
  // The woody stems turn around the projecting room above the door.
  // Keep the leafy vine in summer rather than the brief spring blossom.
  const stem = 'weatheredOak:#665344'
  k.rod(3.97, 0, 1.43, 3.86, 1.84, 1.4, 0.044, stem, 6)
  k.rod(3.86, 1.84, 1.4, 4.16, 3.81, 1.4, 0.029, stem, 6)
  k.rod(3.9, 2.15, 1.4, 4.53, 2.96, 1.4, 0.033, stem, 5)
  k.rod(4.53, 2.96, 1.4, 4.56, 3.15, 0.22, 0.029, stem, 5)
  k.rod(4.56, 3.15, 0.22, 6.48, 2.64, 0.18, 0.025, stem, 5)
  for (const [x, h] of [
    [3.94, 0.83],
    [4.14, 1.09],
    [4.07, 1.34],
    [3.73, 1.68],
    [4.24, 1.88],
    [3.91, 2.11],
    [4.19, 2.57],
    [3.63, 2.71],
    [3.94, 2.95],
    [3.82, 3.29],
    [4.19, 3.41],
  ])
    plant(k, x, 1.44, 0.88, 0.91, h < 2 ? '#4d6937' : '#658342', h)
  for (const z of [0.62, 1.03]) plant(k, 4.55, z, 0.89, 0.78, '#607c41', 2.62)
  for (const x of [4.6, 5.13, 5.6, 6.08, 6.48])
    plant(k, x, 0.25, 0.96, 0.8, '#5d7942', 2.29 + (6.48 - x) * 0.26)
}

function pavedFront(k: Kit) {
  // w165622093. Build up the two hedge ends on their existing strips.
  for (const z of [1.49, 2.28, 3.04, 3.83]) plant(k, -1.2, z, 1.39, 2.01, '#435c29')
  for (const z of [1.34, 2.24, 3.09, 3.98, 4.78, 5.63, 6.39]) plant(k, 10.26, z, 1.53, 2.35, '#405e2b')
  for (const [x, z, w, h] of [
    [0.47, 1.68, 0.67, 0.37],
    [1.03, 1.83, 0.62, 0.36],
    [1.78, 2.1, 0.71, 0.46],
    [2.51, 2.14, 0.91, 0.96],
    [3.31, 1.78, 0.78, 0.42],
    [3.92, 1.62, 0.69, 0.35],
    [4.21, 1.28, 0.52, 0.38],
  ])
    plant(k, x, z, w * 1.32, h, z > 2 ? '#42542c' : '#63863d')
  climber(k)
}

function arch(k: Kit) {
  // w165622092. The pale variegated shrub stands at the end of the bed.
  plant(k, -0.44, 2.11, 2.14, 3.27, '#6b893e')
  plant(k, -0.61, 3.55, 1.78, 1.3, '#506d32')
  plant(k, -0.45, 4.89, 1.96, 1.36, '#647f36')
  plant(k, 0.58, 5.63, 1.68, 0.89, '#51723a')
  plant(k, 1.62, 5.86, 1.85, 1.24, '#617d33')
  plant(k, 2.69, 5.98, 1.63, 1.17, '#456731')
  plant(k, 3.89, 5.92, 2.03, 1.55, '#a5ad78')
  plant(k, 4.19, 6.62, 1.47, 1.07, '#969e66')
  k.sign(6.55, 1.47, 0.046, 0.29, 0.15, '136', '#777369', '#f3efe4')
}

function dormers(k: Kit) {
  // w165622084. The two mounds below the bow leave the flag path clear.
  plant(k, 1.56, 4.35, 2.34, 1.33, '#3d552e')
  plant(k, 2.49, 4.56, 1.88, 1.28, '#406134')
  plant(k, 3.77, 4.42, 2.08, 1.39, '#64874f')
  plant(k, 3.66, 4.93, 1.63, 1.3, '#6c8c56')
  plant(k, 7.07, 4.41, 1.75, 1.17, '#738154')
  plant(k, 7.69, 5.18, 1.63, 1.05, '#98a449')
  k.sign(6.23, 1.06, 0.047, 0.31, 0.19, '142', '#e1d6be', '#38291e')
}

export default {
  *paint(k) {
    const iron = 'enamel:#302e2d'
    along(k, gate, 4, (w) => {
      const half = w / 2
      for (const side of [-1, 1]) {
        k.box(side * (half - 0.04), 0.78, 0, 0.077, 1.76, 0.078, iron)
        for (const y of [0.09, 0.77, 0.88, 1.61]) k.box((side * half) / 2, y, 0, half, 0.033, 0.038, iron)
        for (let i = 0; i < 10; i++)
          k.box(side * (0.022 + (i * half) / 10), 0.85, 0, i ? 0.018 : 0.037, 1.55, 0.031, iron)
      }
    })
    k.at(29.12, terrainHeight(29.12, -1929.17), -1929.17, -0.2891, () => arch(k))
    yield
    k.at(2.15, terrainHeight(2.15, -1935.35), -1935.35, -0.2608, () => dormers(k))
    yield
    k.at(38.31, terrainHeight(38.31, -1925.67), -1925.67, -0.3007, () => pavedFront(k))
  },
} satisfies Place
