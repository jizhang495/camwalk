import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { threshold, walls } from '../regional/placeParts'
import {
  cladding,
  deliveries,
  display,
  frame,
  retailRoof,
  serviceDoor,
  showWall,
  waveFront,
  waveReturn,
} from './henleyPark'
import type { BuildingDetail, Elevation } from './types'

const eaves = 8.3
const rise = 1.1

function linen(k: Kit, i: number, w: number) {
  const tone = ['#a5b2a1', '#d1ad7c', '#859ea0', '#d7d5c7', '#af8277', '#7a6e65']
  const roll = (n: number) => tone[(i + n) % tone.length]
  if (i % 2) {
    k.box(0, 1.85, -0.19, w * 0.8, 0.038, 0.062, frame)
    for (let j = -2; j <= 2; j++) k.box(j * w * 0.146, 1.16, -0.19, w * 0.134, 1.37, 0.134, roll(j + 2))
  } else {
    k.box(0, 0.429, -0.178, w * 0.751, 0.54, 0.347, '#986941')
    for (let j = 0; j < 4; j++)
      k.box(0, 0.758 + j * 0.127, -0.175, w * (0.62 - 0.045 * j), 0.119, 0.285, roll(j))
    for (const s of [-1, 1])
      k.box(s * w * 0.174, 1.479, -0.259, w * 0.291, 0.551, 0.163, roll(s + 3), 0, 0, s * 0.12)
  }
}

function nameBoard(k: Kit, w: number) {
  // The later green board replaced the split green and white opening sign.
  const x = ((w - 4.56) * 5) / 8 + 4.47 - w / 2
  k.at(x, 4.66, 0.246, 0, () => {
    k.box(0, 0, 0, 6.12, 3.32, 0.143, 'enamel:#689540')
    k.sign(-0.1, -0.182, 0.084, 5.37, 1.84, 'Dunelm', 'transparent', '#faffec', 0, {
      font: 'Arial,sans-serif',
      height: 0.946,
      weight: 550,
    })
    k.box(0, -1.022, 0.087, 5.428, 0.058, 0.033, '#f8fbe5')
    k.box(2.69, -0.202, 0.087, 0.057, 1.642, 0.033, '#f8fbe5')
    for (const s of [-1, 1])
      k.box(1.76 + s * 0.466, 0.875, 0.087, 1.091, 0.061, 0.033, '#f8fbe5', 0, 0, -s * 0.518)
  })
}

// The second window is recessed between the tall entrance and Lidl.
// A shallow timber-lined hood replaces the wave on this part of the wall.
function recessedBay(k: Kit, site: Feature, face: Elevation, base: number) {
  const { w, h } = face
  const head = 5.856
  const pitch = (w - 3.61) / 7
  showWall(k, w, h, base)
  cladding(k, w, 9.38, head)
  k.at(-w / 2 + 0.54, 0, 0, 0, () => cladding(k, 1.08, head - 0.041, base))
  k.at(w / 2 - 1.265, 0, 0, 0, () => cladding(k, 2.53, head - 0.041, base))
  const door = w / 2 - 1.21
  serviceDoor(k, door, threshold(k, site, face, door), '#9ea6a3')
  const mid = -0.725
  k.box(mid, (head + 2.53) / 2, -0.031, 7 * pitch, head - 2.53, 0.128, 'glass:#56656a')
  for (let j = 0; j <= 7; j++) {
    const x = mid + (j - 3.5) * pitch
    k.box(x, (head + base) / 2, 0.054, 0.095, head - base, 0.162, frame)
    if (j < 7) display(k, x + pitch / 2, pitch, () => linen(k, j, pitch))
  }
  for (const y of [2.52, 4.55]) k.box(mid, y, 0.089, 7 * pitch, 0.086, 0.127, frame)
  k.box(mid, head + 0.092, 0.545, 7 * pitch + 0.92, 0.14, 1.34, frame)
  k.box(mid, head + 0.012, 0.53, 7 * pitch + 0.86, 0.044, 1.26, '#97633e')
}

export default {
  id: 'w42231370',
  name: 'Dunelm Cambridge',
  aliases: ['Dunelm'],
  view: [1942.557, -592.39, 1958.306, -586.429, 3.735],
  eaves,
  roofRise: rise,
  mass(k, site) {
    retailRoof(k, site, eaves, rise, [1966.3, -579.8], [2006.2, -560.3], [2, 3])
    walls(k, site, eaves, (face, base, i) => {
      if (i === 4) {
        waveFront(k, site, face, base, 1, (j, w) => linen(k, j, w))
        nameBoard(k, face.w)
      } else if (i === 5) waveReturn(k, face.w, base, -1)
      else if (i === 0) recessedBay(k, site, face, base)
      else if (i === 2) deliveries(k, site, face, base, [-7.06, -1.72], 6.23)
      else k.box(0, (base + eaves) / 2, -0.112, face.w + 0.023, eaves - base, 0.224, 'metal:#acb3b4')
    })
    return true
  },
} satisfies BuildingDetail
