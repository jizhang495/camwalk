import type { Kit } from '../kit'
import { drain } from './garretWindows'
import type { BuildingDetail } from './types'

// No. 70, the timber-framed end on Sherlock Court. The footprint traces
// the projecting ground-floor window, not the wall behind the sliding sash.
// https://historicengland.org.uk/listing/the-list/list-entry/1402090
// https://www.cambridge2000.com/cambridge2000/html/0006/P6171366.html
const lime = 'plaster:#eee6d5',
  wood = '#302820',
  paint = '#f2f1df',
  clay = 'slate:#ad7555',
  lead = 'metal:#858783',
  glass = 'glass:#46535b'

function casement(k: Kit, x: number, y: number, w: number, h: number, n: number) {
  k.box(x, y, 0.051, w + 0.155, h + 0.146, 0.143, wood)
  k.box(x, y, 0.133, w, h, 0.047, glass)
  for (let i = 0; i <= n * 3; i++)
    k.box(x + w * (i / (n * 3) - 0.5), y, 0.163, i % 3 ? 0.027 : 0.063, h + 0.049, 0.038, paint)
  for (let i = 0; i <= 4; i++)
    k.box(x, y + h * (i / 4 - 0.5), 0.168, w + 0.063, i % 4 ? 0.028 : 0.061, 0.039, paint)
  k.box(x, y - h / 2 - 0.073, 0.114, w + 0.204, 0.087, 0.247, wood)
}

function frenchWindow(k: Kit) {
  // Four long rectangular leaves with the short rails staggered on each
  // narrow side strip. The two returns are on the mapped lower bay.
  k.box(0, 1.383, 0.295, 2.413, 2.784, 0.607, wood)
  for (const s of [-1, 1])
    k.at(s * 1.203, 0, 0.335, (s * Math.PI) / 2, () => casement(k, 0, 1.347, 0.435, 2.331, 1))
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.563
    k.box(x, 1.375, 0.619, 0.538, 2.521, 0.055, paint)
    k.box(x, 1.399, 0.653, 0.447, 2.323, 0.034, 'glass:#354448')
    k.box(x, 2.256, 0.683, 0.475, 0.101, 0.05, paint)
    for (const s of [-1, 1]) {
      k.box(x + s * 0.137, 1.251, 0.68, 0.027, 1.95, 0.038, paint)
      k.box(x + s * 0.166, 1.186 + s * 0.357, 0.682, 0.128, 0.031, 0.043, paint)
    }
    for (const y of [0.728, 1.719]) k.box(x, y, 0.68, 0.298, 0.029, 0.039, paint)
  }
  k.box(0, 2.792, 0.342, 2.676, 0.096, 0.867, lead)
  k.tri([-1.327, 2.834, 0.766], [1.327, 2.834, 0.766], [0, 3.123, 0.034], lead)
  for (const s of [-1, 1]) {
    k.tri([s * 1.327, 2.834, 0.766], [s * 1.327, 2.834, -0.04], [0, 3.123, 0.034], lead)
    k.rod(s * 1.327, 2.842, 0.768, 0, 3.13, 0.037, 0.016, 'metal:#afa798', 5)
  }
}

function garden(k: Kit, w: number, h: number) {
  k.at(0.607, 0, 0, 0, () => frenchWindow(k))
  k.box(-1.172, 1.347, 0.066, 0.926, 2.744, 0.157, wood)
  k.box(-1.172, 1.412, 0.149, 0.634, 2.337, 0.052, glass)
  for (let i = 1; i < 6; i++) k.box(-1.172, 0.242 + i * 0.391, 0.183, 0.654, 0.042, 0.038, wood)
  casement(k, 0.014, 4.274, 2.914, 1.259, 3)
  drain(k, -w / 2 + 0.166, h)
  k.box(0, h - 0.061, 0.127, w + 0.159, 0.217, 0.327, wood)
  for (const s of [-1, 1]) {
    k.box(0, h + 1.639, -1.941 + s * 1.071, w + 0.277, 3.987, 0.132, clay, -s * 0.571)
    k.tri([(s * w) / 2, h, -4.113], [(s * w) / 2, h, 0.191], [(s * w) / 2, h + 3.315, -1.941], lime, [
      [s * 4.113, h],
      [-s * 0.191, h],
      [s * 1.941, h + 3.315],
    ])
    k.box((s * w) / 2, 3.252, 0.025, 0.082, 4.648, 0.096, wood)
  }
  const x = w / 2 - 0.069
  k.box(x, 2.11, -1.922, 0.561, 4.26, 0.824, lime)
  k.box(x, 6.918, -1.922, 0.561, 5.436, 0.824, 'stock:#ac9274')
  k.box(x, 9.628, -1.922, 0.667, 0.131, 0.958, 'stone:#94816a')
  k.cyl(x, 9.938, -1.922, 0.17, 0.212, 0.503, 'brick:#be8062', 8)
}

// The seventeenth-century range runs east to the shop. Two distinct
// pitches turn through a right angle behind the garden gable.
function mansard(k: Kit, w: number, h: number) {
  const width = w - 3.318
  k.at(1.659, h, -3.064, 0, () => {
    for (const s of [-1, 1]) {
      k.box(0, 1.179, s * 2.709, width, 2.631, 0.136, clay, -s * 0.365)
      k.box(0, 2.899, s * 1.138, width, 2.588, 0.148, clay, -s * 1.174)
      k.box(0, 2.425, s * 2.229, width, 0.087, 0.205, lead)
      const end = -width / 2
      k.tri([end, 0, s * 3.177], [end, 0, 0], [end, 2.435, s * 2.23], lime, [
        [s * 3.177, 0],
        [0, 0],
        [s * 2.23, 2.435],
      ])
      k.tri([end, 2.435, s * 2.23], [end, 0, 0], [end, 3.39, 0], lime, [
        [s * 2.23, 2.435],
        [0, 0],
        [0, 3.39],
      ])
    }
    k.box(0, 3.417, 0, width, 0.094, 0.218, 'brick:#b5765c')
  })
}

export default {
  id: 'w157588881',
  name: 'Sherlock Court timber-framed garden wing',
  view: [-23.164, 160.743, -14.351, 160.255, 4.117],
  wall: lime,
  eaves: 5.542,
  roof: clay,
  roofRise: 0,
  shell: (b) => ({ ...b, points: b.points.filter((_, i) => i < 3 || i > 6) }),
  facade(k, { w, h, yaw }) {
    if (Math.sin(yaw) < -0.89) garden(k, w, h)
    if (w > 12) {
      const south = Math.cos(yaw) > 0.9
      if (south) mansard(k, w, h)
      else casement(k, w / 2 - 1.876, 4.116, 1.935, 1.341, 3)
      const centre = south ? 1.521 : 1.044
      const n = south ? 3 : 2
      for (let i = 0; i < n; i++) {
        const x = centre + (i - (n - 1) / 2) * 2.995
        casement(k, x, 1.718, 1.346, 1.339, 2)
        casement(k, x, 4.165, 1.359, 1.289, 2)
      }
      k.box(centre, 6.489, -0.724, 1.846, 1.815, 1.496, lime)
      k.box(centre, 7.394, -0.677, 2.037, 0.108, 1.723, lead)
      casement(k, centre, 6.607, 1.449, 1.205, 2)
      k.box(south ? 1.646 : -1.646, h - 0.041, 0.068, w - 3.304, 0.156, 0.209, wood)
      drain(k, south ? -w / 2 + 3.581 : w / 2 - 3.672, h)
    }
    return true
  },
} satisfies BuildingDetail
