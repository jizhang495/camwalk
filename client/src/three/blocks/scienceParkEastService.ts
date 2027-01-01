import type { Kit } from '../kit'
import { beam } from '../regional/conduitShell'
import { sheet } from '../regional/placeParts'
import { charcoal } from './scienceParkOfficeParts'

const white = 'enamel:#e5e2db',
  lining = 'render:#e8e3d8',
  light = 'light:#f5f3e9'
const brick = 'paintedStock:#5c5351:#857971:0.36'

// Bidwells' vacant work hall. Steel trusses have open webs and
// suspended fittings across the dark floor, with no current tenant fit-out.
function truss(k: Kit, width: number, top: number) {
  k.box(width / 2, 2.891, 0, width, 0.094, 0.081, white)
  for (const s of [-1, 1]) {
    const mid = width / 2
    beam(k, [mid + s * mid, 3.028, 0], [mid, top, 0], 0.115, 0.096, white)
    for (let i = 0; i < 3; i++) {
      const low = mid + (s * i * mid) / 3
      const tip: [number, number, number] = [low + (s * mid) / 6, top - ((top - 3.028) * (i + 0.5)) / 3, 0]
      for (const x of [low, low + (s * mid) / 3]) beam(k, [x, 2.935, 0], tip, 0.059, 0.061, white)
    }
  }
}

function heater(k: Kit, x: number, z: number, w: number) {
  k.box(x, 0.319, z, w, 0.398, 0.125, '#d6c8a9')
  k.box(x, 0.521, z, w - 0.04, 0.013, 0.062, charcoal)
  for (let i = 1; i < 12; i++) k.box(x + (i / 12 - 0.5) * w, 0.311, z + 0.066, 0.015, 0.369, 0.012, '#a9a08b')
}

export function hall(k: Kit) {
  // The landscaped bank rises 0.34 m along the rear wall.
  k.box(10.3, 0.152, -21.193, 17.51, 0.167, 40.51, 'aggregate:#908b85', 0, 0, 0.0169)
  for (const z of [-31.18, -25.03, -18.88, -12.73, -8.25]) {
    k.at(1.68, 0, z, 0, () => truss(k, 17.26, 5.121))
    for (const x of [7.31, 13.3]) k.box(x, 1.478, z, 0.096, 2.912, 0.096, white)
    for (const x of [4.308, 10.3, 16.292]) {
      k.box(x, 2.786, z, 3.261, 0.092, 0.112, white)
      k.box(x, 2.733, z, 3.218, 0.027, 0.091, light)
    }
  }
  // One enclosed office behind a lowered blind on the west elevation.
  k.box(4.641, 1.427, -35.763, 6.104, 2.829, 0.114, lining)
  k.box(7.618, 1.427, -38.586, 0.129, 2.829, 5.64, lining)
  k.box(4.664, 2.762, -38.586, 6.152, 0.097, 5.64, lining)
  for (const x of [3.261, 5.764]) k.box(x, 2.701, -38.52, 0.611, 0.028, 0.613, light)
  k.at(1.888, 0, -38.2, Math.PI / 2, () => heater(k, 0, 0, 2.46))
}

function counter(k: Kit, w: number) {
  k.box(0, 0.129, 0, w - 0.084, 0.209, 0.526, '#665946')
  k.box(0, 0.557, 0, w, 0.767, 0.689, '#b6b3a5')
  k.box(0, 0.979, 0, w + 0.074, 0.078, 0.76, '#a57452')
  const count = Math.round(w / 0.575)
  for (let i = 0; i < count; i++) {
    const x = ((i - (count - 1) / 2) * w) / count
    k.box(x, 0.579, 0.353, w / count - 0.018, 0.712, 0.024, '#d4cfc1')
    k.box(x + (i % 2 ? -1 : 1) * 0.202, 0.757, 0.387, 0.019, 0.207, 0.023, charcoal)
  }
}

// Estimated corner room in the short north range. The window wraps on
// the left of the green exit light and the under-counter units return right.
export function kitchen(k: Kit) {
  k.box(5.121, 0.019, 6.713, 10.268, 0.113, 13.39, '#644632')
  const boards = ['#74573e', '#815e40', '#795c47', '#725338', '#805f44']
  for (let i = 0; i < 54; i++) {
    const x = i * 0.19,
      r = x + 0.187
    sheet(
      k,
      [
        [r, 0.083, 0.026],
        [x, 0.083, 0.026],
        [x, 0.083, 13.37],
        [r, 0.083, 13.37],
      ],
      'weatheredOak:' + boards[(i * 7 + Math.floor(i / 5)) % boards.length]
    )
  }
  k.box(5.193, 1.534, 13.392, 10.377, 3.023, 0.12, lining)
  k.box(7.391, 1.574, 10.017, 0.132, 3.117, 6.714, lining)
  k.box(8.834, 1.57, 6.692, 2.953, 3.092, 0.144, lining)
  k.box(10.223, 1.57, 3.353, 0.154, 3.08, 6.716, lining)
  k.box(5.177, 1.54, 0.142, 0.404, 3.012, 0.226, lining)
  k.box(7.927, 1.542, 0.129, 4.581, 3.006, 0.197, lining)
  k.box(7.675, 2.947, 0.112, 5.409, 0.681, 0.394, lining)
  k.box(5.541, 1.691, 0.261, 0.199, 0.331, 0.105, charcoal)
  k.box(2.659, 2.833, 0.175, 0.523, 0.184, 0.047, 'enamel:#2d6447')
  k.sign(2.659, 2.836, 0.207, 0.431, 0.138, 'EXIT', 'transparent', '#ffffff')
  k.box(2.676, 1.283, 0.092, 1.294, 0.043, 0.057, charcoal)
  for (const x of [2.045, 3.33]) k.box(x, 1.366, 0.071, 0.067, 2.512, 0.089, charcoal)
  k.box(2.136, 1.226, 0.106, 0.04, 0.312, 0.057, charcoal)
  k.at(0.251, 0, 2.897, Math.PI / 2, () => heater(k, 0, 0, 3.298))
  k.at(7.24, 0, 8.361, -Math.PI / 2, () => heater(k, 0, 0, 1.351))
  k.box(0.198, 1.514, 5.778, 0.384, 2.992, 1.74, 'paintedStock:#eeebe2')
  k.box(0.804, 0.087, 6.435, 0.212, 0.014, 0.227, charcoal)
  k.box(0.804, 0.097, 6.435, 0.162, 0.013, 0.18, '#837361')
  k.box(0.211, 1.481, 8.344, 0.42, 2.916, 3.226, brick)
  k.box(0.463, 1.342, 8.21, 0.093, 0.077, 3.227, '#bdb6aa')
  k.at(7.883, 0, 0.538, 0, () => counter(k, 4.294))
  k.at(7.523, 0, 3.209, 0, () => counter(k, 2.919))
  k.box(7.879, 1.219, 0.272, 4.299, 0.089, 0.082, '#855d44')
  k.box(5.862, 1.492, 6.69, 0.107, 3.057, 0.104, white)
  k.at(0.12, 0, 6.69, 0, () => truss(k, 17.484, 4.458))
  k.box(8.714, 2.974, 3.354, 2.839, 0.596, 6.712, lining)
  k.box(7.104, 2.966, 9.979, 2.269, 0.608, 6.661, lining)
  for (const x of [1.212, 4.313]) {
    k.box(x, 3.025, 5.728, 0.588, 0.101, 9.322, white)
    for (let i = 0; i < 6; i++) k.cyl(x, 2.967, 1.935 + 1.47 * i, 0.054, 0.054, 0.023, light, 8)
  }
  k.cyl(6.047, 2.947, 8.968, 0.097, 0.097, 0.08, 'enamel:#ac3832', 10, 0, 0, Math.PI / 2)
}
