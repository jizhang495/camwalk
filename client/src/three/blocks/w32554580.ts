import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { columns, office406 } from '../regional/places/plans/sciencePark406'
import { panel } from '../wallPanel'
import { atrium } from './sciencePark406Hall'
import { doors } from './scienceParkNorthParts'
import { charcoal, ribbon, silver } from './scienceParkOfficeParts'
import { along } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const wall = 'stock:#f0d6b4',
  trim = 'metal:#859196',
  dark = 'metal:#3f4748'
const zinc = 'metal:#878589',
  white = 'metal:#e7e6e3'

function entrance(k: Kit) {
  const l = 11.963,
    r = 26.971,
    w = r - l
  // The narrow horizontal rails in the estate photograph are continuous
  // above the two sets of doors. Slender vertical bars sit behind them.
  k.at(l, 0, -0.608, 0, () => {
    panel(k, w / 2, 5.804, 0, w, 11.425, 'plateGlass:#3e92b2')
    // Keep the doors, stair and skylight visible between the two bands.
    for (let i = 0; i < 12; i++) {
      const x = ((i + 0.5) * w) / 12
      for (const y of [4.208, 8.511]) {
        if (i > 7 && y > 8) continue
        panel(k, x, y, -0.047, w / 12, 0.835, 'glass:#6992a0')
      }
    }
    for (let j = 0; j <= 12; j++) {
      const low = j === 2 || j === 6 ? 2.622 : 0.104
      k.box((j * w) / 12, (low + 11.521) / 2, -0.018, 0.048, 11.521 - low, 0.134, dark)
    }
    for (let j = 0; j <= 10; j++) k.box(w / 2, 2.488 + j * 0.861, 0.029, w, 0.063, 0.117, dark)
    for (const x of [w / 6, w / 2]) doors(k, x, silver, 2.455)
    for (const [a, b] of [
      [0, 1],
      [3, 5],
      [7, 12],
    ])
      k.box(((a + b) * w) / 24, 1.236, 0.036, ((b - a) * w) / 12, 0.073, 0.134, dark)
  })
  // Shallow bow on three white columns with a weathered fascia.
  for (let i = 0; i < 12; i++) {
    const point = (j: number): Vec2 => [10.459 + j * 1.524, 1.382 + 0.61 * Math.sin((j * Math.PI) / 14)]
    along(k, point(i), point(i + 1), (d) => {
      k.box(d / 2, 11.876, -1.451, d + 0.054, 0.601, 2.937, 'castConcrete:#b6b1a9')
      k.box(d / 2, 11.778, 0.058, d + 0.029, 0.404, 0.113, silver)
    })
  }
  for (const [x, z] of columns) k.cyl(x, 5.752, z, 0.129, 0.145, 11.756, white, 10)
  for (const x of [11.14, 29.47]) k.box(x, 5.741, 0.166, 0.143, 11.867, 0.173, silver)
  atrium(k)
}

function court(k: Kit) {
  for (const [l, r] of [
    [0, 11.977],
    [26.964, 42.996],
  ]) {
    k.box((l + r) / 2, 5.957, -0.142, r - l, 12.614, 0.238, wall)
    k.box((l + r) / 2, 12.247, -0.146, r - l, 0.087, 0.371, charcoal)
  }
  for (const x of [11.902, 27.035]) k.box(x, 5.902, -0.389, 0.127, 12.309, 0.711, wall)
  k.box(19.469, 11.881, -0.842, 15.039, 0.716, 0.573, wall)
  k.box(7.211, 6.039, 0.113, 4.732, 12.377, 0.294, wall)
  k.at(0, 0, 0.319, 0, () => {
    ribbon(k, 6.902, 8.337, 0.256, 7.283, 2, silver)
    for (let i = 1; i < 7; i++) k.box(7.619, 0.264 + i * 1.008, 0.036, 1.439, 0.045, 0.072, trim)
    k.box(7.214, 6.699, 0.156, 0.663, 0.063, 0.419, dark, 0.237)
  })
  // A smaller glazed return in front of the offices at the north end.
  k.box(2.764, 4.302, 0.573, 5.631, 9.167, 1.244, trim)
  k.at(0, 0, 1.237, 0, () => {
    ribbon(k, 0.079, 5.544, 0.132, 6.98, 6, dark)
    for (let i = 1; i < 7; i++) k.box(2.806, 0.155 + i * 0.971, 0.033, 5.461, 0.051, 0.083, dark)
    k.box(2.8, 8.744, -0.613, 5.721, 0.285, 1.371, silver)
    k.box(2.8, 8.891, -0.616, 5.829, 0.076, 1.455, charcoal)
  })
  k.at(5.602, 0, 1.237, Math.PI / 2, () => ribbon(k, 0, 1.238, 0.112, 6.973, 2, dark))
  ribbon(k, 29.484, 42.481, 9.131, 11.048, 10, silver)
  for (const y of [9.512, 10.718]) k.box(35.983, y, 0.039, 12.99, 0.051, 0.074, silver)
  for (const x of [30.686, 35.321, 39.947]) {
    k.box(x, 10.116, 0.042, 1.036, 1.168, 0.047, 'glass:#527180')
    for (const h of [9.583, 10.649]) k.box(x, h, 0.083, 1.06, 0.074, 0.042, silver)
  }
  k.box(35.997, 11.568, -0.023, 13.099, 0.987, 0.132, 'metal:#858d91')
  entrance(k)
}

function returnWall(k: Kit, a: Vec2, b: Vec2, h: number, levels: number) {
  along(k, a, b, (w) => {
    k.box(w / 2, h / 2 - 0.124, -0.123, w + 0.062, h + 0.256, 0.208, wall)
    k.box(w / 2, h - 0.038, -0.034, w + 0.086, 0.147, 0.286, trim)
    if (w < 2.84) return
    const count = Math.max(1, Math.round((w - 1.55) / 1.412))
    for (let i = 0; i < levels; i++) {
      const y = 1.136 + i * 3.926
      ribbon(k, 0.741, w - 0.741, y, y + 1.804, count, silver)
      k.box(w / 2, y + 1.532, 0.028, w - 1.482, 0.055, 0.08, trim)
    }
  })
}

function roof(k: Kit, ring: Vec2[], eaves: number, peak: [number, number, number]) {
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    k.tri(peak, [a[0], eaves, a[1]], [b[0], eaves, b[1]], zinc)
  })
}

function wings(k: Kit) {
  // Survey samples put a lower two-storey wing behind the tall atrium.
  // Its outer wall turns in short runs, following the service lane.
  const offices: Vec2[] = [
    [42.996, 0],
    [42.02, -15.052],
    [29.918, -14.661],
  ]
  const link: Vec2[] = [
    offices[2],
    [27.161, -14.815],
    [27.161, -16.323],
    [20.404, -16.323],
    [20.404, -21.798],
    [-6.465, -21.798],
  ]
  const rear: Vec2[] = [offices[2], [29.344, -38.167], [-5.727, -37.663], [-6.554, -22.643], link[5]]
  const end: Vec2[] = [link[5], [-5.913, -16.64], [-4.774, -10.6], [-3.417, -5.887], [-0.334, -6.081], [0, 0]]
  for (const line of [offices, rear, end]) {
    const low = line === rear
    for (let j = 1; j < line.length; j++) returnWall(k, line[j - 1], line[j], low ? 8.649 : 12.274, low ? 2 : 3)
  }
  for (let j = 1; j < link.length; j++)
    along(k, link[j - 1], link[j], (w) => {
      k.box(w / 2, 10.446, -0.071, w + 0.107, 3.691, 0.162, 'ribbedMetal:#aaa9a4')
    })
  roof(k, [...offices, ...link.slice(1), ...end.slice(1)], 12.274, [17.871, 13.594, -11.918])
  roof(k, [...rear, ...link.slice(1, -1).reverse()], 8.649, [27.766, 9.191, -23.81])
}

export default {
  id: 'w32554580',
  name: '406 Cambridge Science Park',
  aliases: ['Venner Shipley'],
  view: [1334.94, -3351.56, 1367.64, -3355.99, 5.715],
  wall,
  roof: '#89888c',
  eaves: 12.273,
  roofRise: 1.234,
  mass(k) {
    k.at(...office406, () => {
      court(k)
      wings(k)
    })
    return true
  },
} satisfies BuildingDetail
