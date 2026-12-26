import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { panel, saddle } from './pembrokeCourts'
import { brick, drain, fret, gablet, iron, mullions, oak, sill, slate, stone, worn } from './pembrokeWaterhouse'

// The lower range steps up a full storey at the south end. Separate the
// two ridges from the very high French pavilion on the court side.
// https://historicengland.org.uk/listing/the-list/list-entry/1087084
// https://www.cambridge2000.com/cambridge2000/html/0008/P8292261.html
const low = 8.65,
  high = 11.087
function bands(k: Kit, w: number, tall = false) {
  k.box(0, 0.431, 0.018, w, 0.887, 0.141, stone)
  k.box(0, 0.915, 0.064, w, 0.117, 0.161, worn)
  for (const y of [1.761, 2.632, 3.491, 5.42, 6.328, 7.244])
    k.box(0, y, 0.012, w, 0.152, tall && w > 13 ? 0.139 : 0.071, stone)
  k.box(0, 4.158, 0.048, w, 0.153, 0.153, sill)
  if (tall) {
    k.box(0, 7.684, 0.049, w, 0.16, 0.159, sill)
    panel(k, 0, 9.032, 0.022, w, 0.144, sill)
    panel(k, 0, 10.312, 0.021, w, 0.138, stone)
  }
  k.box(0, (tall ? high : low) - 0.071, 0.049, w, 0.172, 0.187, worn)
}

function dormer(k: Kit, x: number, base: number) {
  k.box(x, base + 0.592, -1.261, 2.238, 1.621, 2.581, brick)
  mullions(k, x, base - 0.058, base + 1.232, 1.364, 2, 'square', [])
  gablet(k, x, base + 1.345, 2.274, 1.347, false)
}

// Stone aprons below the two-storey canted south oriel and the smaller
// oriel next to the chapel. The street wall stays clear at walking height.
function oriel(k: Kit, x: number, bottom: number, double: boolean) {
  const top = double ? high - 0.23 : low - 0.257
  const mid = (bottom + top) / 2
  k.box(x, mid, 0.443, 1.917, top - bottom, 0.936, stone)
  for (const s of [-1, 1]) {
    k.at(x + s * 1.361, 0, 0.451, s * 0.801, () => {
      k.box(0, mid, -0.072, 1.343, top - bottom, 0.228, stone)
      mullions(k, 0, bottom + 0.314, double ? 7.108 : 7.658, 0.672, 1, 'square', [bottom + 1.888])
      if (double) mullions(k, 0, 8.117, 10.286, 0.661, 1, 'square', [9.566])
    })
  }
  k.at(x, 0, 0.914, 0, () => {
    mullions(k, 0, bottom + 0.322, double ? 7.118 : 7.672, 1.452, 2, 'square', [bottom + 1.896])
    if (double) {
      mullions(k, 0, 8.117, 10.278, 1.452, 2, 'square', [9.566])
      panel(k, 0, 7.651, 0.05, 1.932, 0.477, '#544737')
      fret(k, -0.943, 0.943, 7.648)
    }
  })
  for (const [y, w, d, c] of [
    [bottom - 1.026, 1.074, 0.268, stone],
    [bottom - 0.779, 1.496, 0.451, worn],
    [bottom - 0.524, 1.875, 0.629, stone],
    [bottom - 0.284, 2.426, 0.798, worn],
    [bottom - 0.076, 2.95, 0.978, sill],
    [top, 2.117, 0.998, stone],
  ] as const)
    k.box(x, y, d / 2, w, 0.267, d, c)
  gablet(k, x, top + 0.083, 3.186, 2.576, true)
}

function street(k: Kit, w: number) {
  const join = 9.157
  k.at((join - w / 2) / 2, 0, 0, 0, () => bands(k, join + w / 2))
  k.at((join + w / 2) / 2, 0, 0, 0, () => bands(k, w / 2 - join, true))
  oriel(k, -16.54, 4.375, false)
  oriel(k, 16.279, 4.374, true)
  k.box(16.279, 1.91, 0.031, 1.546, 2.184, 0.132, stone)
  panel(k, 16.279, 1.994, 0.104, 1.115, 1.51, worn)
  let edge = -14.926
  for (const [i, x] of [-13.039, -9.461, -5.884, -2.306, 1.271, 4.849, 8.17].entries()) {
    const pair = i % 3 === 0
    mullions(k, x, 1.381, 3.326, pair ? 1.432 : 0.781, pair ? 2 : 1, 'label', [])
    mullions(k, x, 4.313, 6.933, 1.758, 2, 'round', [5.984])
    if (i !== 6) {
      fret(k, edge, x - 1.146, 8.915)
      dormer(k, x, low)
      edge = x + 1.146
    }
  }
  fret(k, edge, join, 8.915)
  for (const x of [11.173, 13.426]) {
    mullions(k, x, 1.417, 3.279, 0.788, 1, 'label', [])
    mullions(k, x, 4.361, 7.008, 1.302, 2, 'square', [5.998])
    mullions(k, x, 7.971, 10.314, 1.294, 2, 'square', [9.488])
  }
  gablet(k, 12.293, high, 4.513, 2.878, true)
  fret(k, 9.249, 10.029, high + 0.243)
  for (const x of [-14.919, -7.721, -0.449, 6.466, 9.746]) drain(k, x, x > 9 ? high : low)
}

function stairs(k: Kit, x: number) {
  k.box(x, 4.195, 0.038, 1.977, 8.313, 0.131, stone)
  k.at(x, 0, 0.087, 0, () => {
    oak(k, 0, 1.228, 2.275)
    mullions(k, 0, 3.251, 5.431, 1.366, 2, 'square', [4.44])
    mullions(k, 0, 6.463, 8.248, 1.366, 2, 'square', [])
    for (const s of [-1, 1]) {
      const u = 0.382 * s
      k.box(u, 5.992, 0.072, 0.413, 0.497, 0.175, worn)
      k.tri([u - 0.211, 5.772, 0.162], [u, 5.564, 0.162], [u + 0.211, 5.772, 0.162], worn)
      panel(k, u, 6.011, 0.164, 0.093, 0.317, stone)
    }
  })
}

function lawn(k: Kit, w: number) {
  bands(k, w)
  const bays = [-11.771, -8.08, -1.048, 2.982, 10.87]
  let edge = -w / 2
  for (const x of bays) {
    mullions(k, x, 1.089, 3.214, 1.539, 2, 'label', [2.435])
    mullions(k, x, 4.362, 6.982, 1.732, 2, 'round', [5.941])
    for (const s of [-1, 1]) panel(k, x + s * 0.31, 0.511, 0.099, 0.204, 0.18, iron)
    fret(k, edge, x - 1.143, 8.924)
    dormer(k, x, low)
    edge = x + 1.143
  }
  fret(k, edge, w / 2, 8.924)
  for (const x of [-4.669, 6.873]) stairs(k, x)
  for (const x of [-9.911, -3.248, 0.981, 5.516, 8.284]) drain(k, x, low)
}

function stack(k: Kit, x: number, z: number, bottom: number, rise: number) {
  const top = bottom + rise
  k.box(x, bottom + rise / 2, z, 2.156, rise, 1.018, brick)
  for (let j = 1; j < 4; j++) k.box(x, bottom + j * 0.672, z, 2.192, 0.137, 1.092, stone)
  for (const s of [-1, 1]) k.box(x + s * 0.979, bottom + 1.079, z, 0.218, 2.165, 1.052, stone)
  k.box(x, bottom + 2.326, z, 2.29, 0.244, 1.195, worn)
  for (let i = -2; i <= 2; i++) {
    const u = x + 0.421 * i
    k.box(u, top - 0.913, z, 0.399, 1.779, 1.186, brick)
    k.box(u, top, z, 0.431, 0.336, 1.242, stone)
    k.cyl(u, top + 0.279, z, 0.166, 0.169, 0.337, iron, 8)
  }
  k.box(x, top - 0.302, z, 2.302, 0.155, 1.314, worn)
}

function pavilion(k: Kit) {
  k.box(0, 11.789, 0, 4.485, 6.374, 4.388, brick)
  for (const y of [10.498, 11.019, 14.575, 15.024])
    k.box(0, y, 0, 4.736, 0.189, 4.731, y === 15.024 ? iron : stone)
  for (let j = 0; j < 4; j++)
    k.at(0, 0, 0, (j * Math.PI) / 2, () => {
      for (const side of [-1, 1]) k.box(side * 1.907, 12.929, 2.188, 0.452, 3.834, 0.321, stone)
      k.at(0, 0, 2.264, 0, () => {
        mullions(k, 0, 11.395, 14.243, 2.489, 3, 'square', [12.458, 13.196])
        panel(k, 0, 15.369, -0.04, 4.381, 0.516, '#383b39')
        fret(k, -2.234, 2.234, 15.364, 0.051)
      })
      // Ridge runs across the two wider slopes.
      const half = j % 2 ? 0.176 : 0.866,
        inset = j % 2 ? 0.866 : 0.176
      const d = 2.423,
        b = 15.694,
        t = 19.248
      const upper = Math.hypot(t - b, d - inset)
      k.tri([-d, b, d], [d, b, d], [half, t, inset], slate, [
        [-d, 0],
        [d, 0],
        [half, upper],
      ])
      k.tri([-d, b, d], [half, t, inset], [-half, t, inset], slate, [
        [-d, 0],
        [half, upper],
        [-half, upper],
      ])
    })
  k.box(0, 15.688, 0, 4.867, 0.189, 4.865, iron)
  k.box(0, 19.24, 0, 1.824, 0.105, 0.409, iron)
  for (const s of [-1, 1]) k.cyl(0.864 * s, 19.55, 0, 0.035, 0.051, 0.962, iron, 6)
  k.box(0, 19.586, 0, 1.746, 0.051, 0.061, iron)
}

export default {
  id: 'w31770339',
  name: 'Red Buildings pavilion, Pembroke College',
  view: [112.19, 279.979, 92.83, 293.194, 6.397],
  wall: brick,
  eaves: low,
  roofRise: 0,
  roof: slate,
  facade(k, { x, w }) {
    if (w > 34) street(k, w)
    else if (w > 24) lawn(k, w)
    else if (w > 13) {
      bands(k, w, true)
      for (const s of [-1, 1]) k.box(3.006 * s, 5.441, 0.061, 0.377, 10.521, 0.143, stone)
      for (const y of [1.383, 4.631, 8.516])
        mullions(k, y < 8 ? 0.21 : 4.54, y, y + 1.268, 0.686, 1, 'square', [])
      gablet(k, 4.56, high, 4.424, 2.863, false)
    } else if (x < 83) {
      bands(k, w)
      k.tri([-w / 2, low - 0.012, 0.028], [w / 2, low - 0.012, 0.028], [0, 12.591, 0.028], brick)
      for (const s of [-1, 1]) {
        mullions(k, s * 2.28, 1.253, 3.416, 1.248, 2, 'label', [2.617])
        mullions(k, s * 2.28, 4.445, 6.815, 1.326, 2, 'round', [5.807])
      }
    } else if (w > 6) {
      bands(k, w, true)
      stairs(k, 1.82)
      mullions(k, -1.793, 1.136, 3.282, 1.651, 2, 'label', [2.447])
      mullions(k, -1.793, 4.316, 6.778, 1.776, 2, 'round', [5.729])
      for (const s of [-1, 1]) {
        mullions(k, s * 1.803, 8.021, 10.438, 1.731, 2, 'square', [9.602])
        dormer(k, s * 1.803, high)
      }
    } else {
      bands(k, w)
      for (const y of [1.262, 4.453]) mullions(k, 0, y, y + 2.248, 1.237, 2, 'square', [y + 1.327])
    }
    return true
  },
  extra(k) {
    k.at(87.615, 0, 302.315, Math.atan2(-0.824, 0.566), () => {
      saddle(k, -4.702, -4.778, low, 28.157, 4.838, 3.919, slate)
      k.box(-4.702, 12.643, -4.778, 28.176, 0.118, 0.176, brick)
      // Follow the slightly oblique south end, without projecting the
      // deeper court wing up to the chapel roof.
      k.box(13.873, 9.844, -6.018, 9.61, 2.482, 11.99, brick)
      k.box(15.503, 9.849, -12.664, 6.993, 2.475, 1.887, brick)
      // The return is narrower behind the tower. Stop the rear roof at
      // its inner corner, before the slate can cut across the upper lights.
      const lean = Math.atan2(3.118, 6.816)
      k.box(13.875, high + 1.559, -3.404, 9.746, 0.148, 7.514, slate, lean)
      k.box(15.584, high + 1.559, -10.22, 6.951, 0.148, 7.514, slate, -lean)
      k.box(13.913, high + 3.161, -6.818, 9.787, 0.143, 0.191, brick)
      for (const [x, z] of [
        [-11.386, -6.808],
        [1.281, -6.825],
      ])
        stack(k, x, z, 10.228, 5.266)
      k.at(17.866, 0, -4.651, Math.PI / 2, () => stack(k, 0, 0, 10.987, 4.639))
      k.at(11.24, 0, -9.798, 0, () => pavilion(k))
    })
  },
} satisfies BuildingDetail
