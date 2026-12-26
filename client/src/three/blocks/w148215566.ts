import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { climber, deck, edge } from './queensWest'
import type { BuildingDetail } from './types'

// The College's account specifies the same brick as Fisher (w148215558).
const brick = 'brick:#f3d9bd'
const header = 'brick:#c2a288'
const coping = 'stone:#c6af93'
const gate = 'enamel:#34473e'
const iron = 'metal:#423d35'
const outline: Vec2[] = [
  [0, 0],
  [8.612, 0],
  [8.716, -5.215],
  [-0.052, -5.222],
]

function screen(k: Kit, w: number) {
  k.box(0, 0.786, -0.142, w + 0.016, 2.871, 0.292, brick)
  k.box(0, 0.108, -0.132, w + 0.032, 0.366, 0.306, 'brick:#dec7a1')
  k.box(0, 2.185, -0.132, w + 0.042, 0.192, 0.316, header)
}

function pier(k: Kit, x: number) {
  k.box(x, 0.829, -0.122, 0.429, 2.97, 0.524, brick)
  k.box(x, 2.278, -0.123, 0.448, 0.144, 0.549, header)
}

function drive(k: Kit, w: number) {
  const opening = 2.79
  for (const s of [-1, 1]) {
    k.at((s * (w + opening)) / 4, 0, 0, 0, () => screen(k, (w - opening) / 2))
    pier(k, s * (opening / 2 + 0.164))
    const x = s * (opening / 4 - 0.012)
    k.box(x, 1.268, -0.086, 1.389, 2.045, 0.081, gate)
    for (let j = -4; j <= 4; j++) k.box(x + j * 0.147, 1.268, -0.04, 0.022, 1.988, 0.019, '#212e29')
    for (const y of [0.382, 1.08, 2.178]) k.box(x, y, -0.016, 1.373, 0.073, 0.054, iron)
    for (const u of [-0.637, 0.637]) k.box(x + u, 1.264, -0.016, 0.081, 2.07, 0.066, gate)
    for (const y of [0.496, 1.98]) k.box(s * 1.283, y, 0.042, 0.425, 0.077, 0.078, iron)
  }
  k.box(0, -0.162, -0.12, opening, 0.764, 0.46, header)
  k.box(0, 0.226, -0.105, opening, 0.067, 0.51, coping)
  k.box(0.084, 1.119, 0.047, 0.345, 0.087, 0.078, 'metal:#988d77')
  k.box(0.196, 1.065, 0.098, 0.09, 0.134, 0.062, iron)
  // Small enamel warning plate. No conjectural lettering.
  k.box(0.731, 1.568, -0.015, 0.392, 0.34, 0.051, '#e1ded0')
  k.tri([0.56, 1.434, 0.014], [0.902, 1.434, 0.014], [0.731, 1.722, 0.014], iron)
  k.tri([0.596, 1.456, 0.019], [0.866, 1.456, 0.019], [0.731, 1.686, 0.019], '#ead145')
  k.tri([0.746, 1.652, 0.025], [0.685, 1.536, 0.025], [0.754, 1.566, 0.025], iron)
  k.tri([0.689, 1.555, 0.025], [0.765, 1.585, 0.025], [0.719, 1.48, 0.025], iron)
}

function airBrick(k: Kit, x: number, y: number) {
  k.box(x, y, 0.025, 0.599, 0.222, 0.054, header)
  for (const h of [-0.057, 0, 0.057]) k.box(x, y + h, 0.057, 0.483, 0.027, 0.017, '#543e32')
  for (const s of [-1, 0, 1]) k.box(x + s * 0.133, y, 0.072, 0.022, 0.174, 0.017, header)
}

// The 2014 College Record photograph from Queens’ Green shows the
// creeper swept up towards the outside pier and a single hooded vent.
function green(k: Kit, w: number) {
  for (const s of [-1, 1]) pier(k, s * (w / 2 - 0.146))
  k.box(0.234, 1.783, 0.061, 0.254, 0.167, 0.126, iron)
  k.box(0.234, 1.837, 0.132, 0.272, 0.046, 0.187, iron, 0.314)
  climber(k, [
    [-0.14, -1.929, -1.795],
    [0.193, -1.963, -1.77],
    [0.427, -1.84, -1.797],
  ])
}

export default {
  id: 'w148215566',
  name: 'Fisher substation enclosure, Queens’ College',
  view: [-298.72, 258.34, -292.95, 261.09, 1.45],
  wall: brick,
  eaves: 2.28,
  roofRise: 0,
  mass(k) {
    k.at(-291.66, 0, 263.36, Math.atan2(4.18, 7.53), () => {
      // The site plan marks an enclosure. No roof plane is apparent in
      // the surface survey. Keep the terminal hedge and drain untouched.
      deck(k, outline, 0.167, 'aggregate:#968f85')
      outline.forEach((a, i) => {
        edge(k, a, outline[(i + 1) % outline.length], (w) => {
          if (i === 1) return drive(k, w)
          screen(k, w)
          if (i === 3) green(k, w)
          if (i === 2) {
            pier(k, -w / 2 + 0.16)
            climber(k, [
              [-0.33, 0.66, 2.184],
              [0.33, 0.472, 2.52],
              [0.92, 0.631, 2.912],
              [1.49, 0.325, 3.42],
              [2.17, 0.49, 3.955],
            ])
            for (const x of [-3.12, -1.87]) airBrick(k, x, 0.643)
          }
          if (i === 0) {
            pier(k, w / 2 - 0.16)
            pier(k, -0.528)
            for (const x of [-2.5, 1.79]) airBrick(k, x, 1.892)
          }
        })
      })
    })
    return true
  },
} satisfies BuildingDetail
