import type { Kit } from '../kit'
import {
  arch,
  between,
  downpipe,
  edge,
  gault,
  granaryDoor,
  iron,
  lead,
  light,
  pitch,
  quay,
  sash,
  stock,
  stone,
  strip,
  tie,
  tile,
  wall,
} from './darwinCollege'
import type { BuildingDetail } from './types'

const chamber = 8.015
const gallery = 4.381
const ridge = 6.214

function vent(k: Kit, x: number, y = 1.277) {
  arch(k, x, y + 0.351, 0.658, 0.106)
  k.box(x, y, 0.046, 0.641, 0.692, 0.104, sash)
  k.box(x, y, 0.11, 0.512, 0.509, 0.049, '#69625b')
  k.box(x, y - 0.397, 0.061, 0.804, 0.103, 0.18, stone)
}

function waterDoor(k: Kit, x: number) {
  arch(k, x, 2.032, 1.838, 0.711, 0.246)
  k.box(x, 1.003, 0.01, 1.85, 2.067, 0.047, 'stock:#d6c3a7')
  k.box(x, 0.966, 0.053, 1.32, 2.17, 0.094, sash)
  k.box(x, 1.048, 0.105, 1.024, 1.742, 0.046, '#534f48')
  for (let i = -6; i <= 6; i++) strip(k, x + i * 0.08, 1.047, 0.139, 0.031, 1.741, sash)
  for (let i = -10; i <= 10; i++) strip(k, x, 1.047 + i * 0.084, 0.14, 1.018, 0.037, sash)
  k.box(x, 2.104, 0.072, 1.418, 0.13, 0.184, stone)
}

// The oriel's two front lights have cusped heads. The shorter returns are
// canted back to the gault wall, above the small lower river grille.
function oriel(k: Kit) {
  const dress = 'stone:#c9b08b'
  const left: [number, number] = [-0.681, 0.542],
    right: [number, number] = [0.681, 0.542]
  k.cyl(0, 2.955, 0.089, 0.817, 0.466, 0.312, dress, 6)
  for (const [a, b, n] of [
    [[-0.929, 0], left, 1],
    [left, right, 2],
    [right, [0.929, 0], 1],
  ] as const) {
    edge(k, [a[0], a[1]], [b[0], b[1]], (w) => {
      k.box(0, 4.266, -0.145, w + 0.091, 2.264, 0.306, dress)
      for (const y of [3.154, 5.3, 5.504]) k.box(0, y, 0.034, w + 0.145, 0.096, 0.204, stone)
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5 - n / 2) * w) / n,
          r = w / n / 2 - 0.111
        k.box(x, 4.296, 0.037, r * 2, 0.967, 0.069, 'glass:#263038')
        k.tri([x - r, 4.775, 0.071], [x + r, 4.775, 0.071], [x, 5.146, 0.071], 'glass:#263038')
        for (const j of [-1, 0, 1]) strip(k, x + (j * r) / 2, 4.334, 0.078, 0.013, 1.058, iron)
        for (const side of [-1, 1]) {
          k.rod(x + side * r, 4.568, 0.074, x + side * r, 4.859, 0.074, 0.039, stone, 5)
          k.rod(x + side * r, 4.859, 0.074, x, 5.139, 0.074, 0.049, stone, 5)
        }
      }
    })
  }
  pitch(k, left, right, 5.563, [-0.934, 0], [0.934, 0], 5.63, lead)
}

function waterGallery(k: Kit, w: number) {
  wall(k, w, gallery, gault)
  quay(k, w)
  k.box(0, gallery - 0.058, 0.083, w + 0.11, 0.128, 0.221, iron)
}

const model: BuildingDetail = {
  id: 'w138164884',
  name: 'Pointed Room and river gallery',
  view: [-169.434, 340.182, -192.55, 330.37, 3.45],
  mass(k, { points: p }) {
    // The western kink stops at the change from pitched gallery roof
    // to flat-topped chamber, directly over the water door.
    const corner = between(p[7], p[8], 0.504)
    const room = [p[0], p[1], p[2], corner, p[8], p[9]]
    const centre = between(p[1], p[8])
    for (let i = 0; i < room.length; i++) {
      const a = room[i],
        b = room[(i + 1) % room.length]
      edge(k, a, b, (w) => {
        wall(k, w, chamber, gault)
        k.box(0, chamber - 0.018, -0.029, w + 0.122, 0.168, 0.321, lead)
        if (i === 0) {
          light(k, 0.274, 3.313, 1.062, 1.413, 2, 3)
          arch(k, 0.274, 4.034, 1.114, 0.122)
          tie(k, -0.897, 2.167)
        }
        if (i === 1) {
          granaryDoor(k, 0, 0.128, 1.079, 2.219)
          light(k, 0, 3.498, 1.221, 1.326, 2, 3)
          arch(k, 0, 4.177, 1.249, 0.146)
        }
        if (i === 3) {
          quay(k, w)
          light(k, 0.211, 6.974, 0.717, 1.158, 2, 4)
          waterDoor(k, -0.598)
          tie(k, 1.023, 2.859)
          tie(k, 1.031, 0.641)
        }
        if (i === 4) {
          quay(k, w)
          light(k, 0, 6.974, 1.756, 1.158, 6, 4)
          vent(k, 0, 1.689)
          oriel(k)
          downpipe(k, w / 2 - 0.114, chamber, 1.229)
        }
      })
      pitch(k, a, b, chamber, centre, centre, chamber + 0.139, lead)
    }

    edge(k, p[6], p[7], (w) => {
      waterGallery(k, w)
      vent(k, 1.034)
      tie(k, 0.318, 2.056)
      k.box(-2.102, 3.008, 0.013, 2.097, 2.362, 0.137, sash)
      k.at(-2.102, 0, 0.087, 0, () => light(k, 0, 3.118, 1.961, 2.077, 4, 3))
      k.box(-2.102, 1.939, 0.218, 2.414, 0.119, 0.551, stone)
      k.box(-2.102, 2.551, 0.446, 2.416, 0.061, 0.077, iron)
      for (let j = -6; j <= 6; j++) strip(k, -2.102 + j * 0.186, 2.232, 0.449, 0.034, 0.626, iron)
      downpipe(k, -0.646, gallery, 1.89)
      k.box(2.013, 0.045, 0.048, 0.124, 0.183, 0.076, iron)
    })
    edge(k, p[7], corner, (w) => {
      waterGallery(k, w)
      for (const x of [-1.31, 1.167]) vent(k, x)
      tie(k, -0.332, 2.061)
      k.box(-0.641, 0.045, 0.048, 0.124, 0.183, 0.076, iron)
      k.box(-0.364, 3.419, 0.043, 3.118, 1.283, 0.13, sash)
      k.at(-0.364, 0, 0.108, 0, () => light(k, 0, 3.426, 3.029, 1.18, 12, 4))
      for (const x of [-0.865, 0.139]) k.box(x, 3.424, 0.181, 0.091, 1.189, 0.066, sash)
    })
    edge(k, p[2], p[3], (w) => {
      wall(k, w, gallery, stock)
      k.box(0, 2.846, 0.025, w - 0.419, 2.531, 0.109, 'glass:#48544f')
      for (let i = 0; i <= 5; i++)
        k.box((i / 5 - 0.5) * (w - 0.412), 2.851, 0.107, 0.126, 2.597, 0.183, '#756452')
      for (const y of [1.562, 4.103]) k.box(0, y, 0.078, w - 0.228, 0.138, 0.208, stone)
      k.box(0, gallery - 0.047, 0.033, w + 0.147, 0.133, 0.217, iron)
    })
    edge(k, p[3], p[6], (w) => {
      wall(k, w, gallery, stock)
      k.tri([-w / 2, gallery, 0], [w / 2, gallery, 0], [0, ridge, 0], gault)
      granaryDoor(k, -0.497, 0.203, 1.106, 2.258)
      light(k, 0.217, 3.397, 1.949, 1.156, 4, 3)
      for (const side of [-1, 1]) k.rod((w * side) / 2, gallery, 0.037, 0, ridge, 0.037, 0.081, '#956344', 4)
    })
    const end = between(p[3], p[6]),
      join = between(p[2], corner)
    const bend = between(between(p[3], p[2], 0.657), p[7])
    pitch(k, p[2], p[3], gallery, join, end, ridge, tile)
    pitch(k, p[6], p[7], gallery, end, bend, ridge, tile)
    pitch(k, p[7], corner, gallery, bend, join, ridge, tile)
    k.rod(end[0], ridge, end[1], join[0], ridge, join[1], 0.096, '#a97856', 6)
    return true
  },
}
export default model
