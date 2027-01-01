import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { band, graphite, silver } from '../regional/babbageParts'
import { sheet, threshold } from '../regional/placeParts'
import { panel } from '../regional/westCambridgeLabs'
import type { Elevation } from './types'

// North of the Alan Reece Building, facing Charles Babbage Road.
// Rwh26, 1 May 2009. The low orange strip and the tall return window
// belong to the same upper storey. The covered entry is behind them.
// https://commons.wikimedia.org/wiki/File:IfM.JPG
// https://gbr.sika.com/dms/getdocument.get/a01767e0-a61b-40ca-8b60-29a7614817d8/Institute%20of%20Manufacture%20Cambridge.pdf
export const frontTrim = 2.624,
  returnTrim = 7.642
const warm = 'glass:#e7a452',
  dark = 'metal:#353231',
  black = 'metal:#262523',
  light = 'glass:#8198a1',
  pale = 'render:#e2dfd5',
  pane = 'plateGlass:#afc5c4'
const low = 3.267,
  base = 3.776,
  top = 8.331

function ribbon(k: Kit, w: number) {
  const count = Math.round(w / 0.825)
  k.box(w / 2, (low + base) / 2, -0.105, w, base - low, 0.202, warm)
  for (let j = 0; j < count; j++)
    k.box(((j + 0.5) * w) / count, (base + low) / 2, 0.011, 0.026, base - low, 0.028, 'metal:#88673e')
  k.box(w / 2, base, -0.031, w, 0.046, 0.138, black)
}
function end(k: Kit) {
  const w = returnTrim - frontTrim
  ribbon(k, w)
  k.box(w / 2, (top + base) / 2, -0.107, w, top - base, 0.21, dark)
  const l = 1.488,
    r = w - 0.586,
    head = 7.642,
    split = 5.316
  panel(k, (l + r) / 2, (head + 4.198) / 2, 0.018, r - l + 0.112, head - 4.093, black)
  panel(k, (l + r) / 2, (head + split) / 2, 0.029, r - l, head - split, 'glass:#f2b860')
  panel(k, (l + r) / 2, (split + 4.256) / 2, 0.029, r - l, split - 4.256, light)
  for (let i = 0; i <= 6; i++) {
    const x = l + ((r - l) * i) / 6
    k.box(x, 6.466, 0.045, 0.015, 2.344, 0.037, 'metal:#845c31')
    if (i % 2 === 0) k.box(x, 4.786, 0.053, 0.045, 1.06, 0.088, graphite)
  }
  for (const y of [4.238, split, 6.513, head])
    k.box((l + r) / 2, y, 0.04, r - l, 0.029, 0.061, y === 6.513 ? '#95663b' : black)
  k.box(w / 2, top, 0.002, w, 0.096, 0.186, black)
}

function range(k: Kit, w: number) {
  k.at(0, 0, -frontTrim, 0, () => {
    // Roof returns from 2019 are about 20.1 and 22.9 m above the Cam.
    // The taller part starts 14.6 m in from the projecting end.
    k.box(w / 2 + 0.066, 7.989, -3.962, w - 0.132, 0.633, 7.881, 'metal:#666662')
    k.box(21.832, 9.375, -4.397, 14.367, 2.906, 7.547, 'metal:#484542')
    k.box(21.832, 10.858, -4.4, 14.482, 0.092, 7.611, graphite)
    k.box(w / 2, (top + base) / 2, -0.107, w, top - base, 0.21, dark)
    ribbon(k, w)
    k.box(w / 2, top, 0, w, 0.101, 0.168, black)
    const n = 13
    for (let j = 0; j < n; j++) {
      const x = 1.682 + (j * (w - 3.382)) / (n - 1)
      const len = j < 3 ? 1.396 : 1.724
      k.box(x, 5.103, 0.009, len + 0.147, 1.437, 0.061, black)
      panel(k, x, 5.106, 0.053, len, 1.301, j % 3 ? light : 'glass:#657d84')
      k.box(x + 0.167, 5.114, 0.072, 0.051, 1.345, 0.067, graphite)
      if (j % 3 === 1) panel(k, x + len * 0.302, 5.116, 0.083, len * 0.319, 1.276, warm)
      k.box(x, 4.416, 0.069, len + 0.106, 0.068, 0.139, silver)
    }
    k.at(0, 0, frontTrim - returnTrim, -Math.PI / 2, () => end(k))
  })
}

// The access survey records the sliding pair and second single slider,
// controls at 1.15 and 1.19 m, two counter levels and fixed seating.
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/institute-for-manufacturing
function screen(k: Kit) {
  const half = 1.39 / 2
  panel(k, 0, 1.224, -0.011, 9.868, 2.448, pane)
  for (const x of [-4.922, -3.381, -1.571, -half, 0, half, 1.571, 3.381, 4.922])
    k.box(x, 1.223, 0.013, 0.077, 2.447, 0.124, silver)
  for (const y of [0.044, 2.212, 2.422]) k.box(0, y, 0.018, 9.914, 0.078, 0.133, silver)
  k.box(0, 2.31, 0.086, 3.12, 0.179, 0.184, 'metal:#757e7d')
  k.box(0, 2.281, 0.191, 0.163, 0.065, 0.078, black)
  for (const x of [-1.083, 1.083]) {
    const y = x < 0 ? 1.15 : 1.19
    k.box(x, y, 0.058, 0.132, 0.214, 0.106, black)
    k.box(x, y + 0.013, 0.12, 0.087, 0.084, 0.026, x > 0 ? silver : '#526974')
  }
  // Inner screen, set clear of the closed outer leaves.
  for (const x of [-1.824, -0.575, 0.575, 1.832]) k.box(x, 1.154, -1.693, 0.061, 2.318, 0.103, silver)
  k.box(0, 2.249, -1.693, 3.708, 0.141, 0.139, silver)
  k.box(0.921, 1.133, -1.632, 0.104, 0.114, 0.032, silver)
}

function foyer(k: Kit) {
  const navy = 'enamel:#274c6a',
    oak = '#ad8460'
  k.box(0, -0.106, -2.81, 9.94, 0.209, 5.627, 'honedStone:#d8d2c4')
  k.box(0, 2.518, -2.828, 9.935, 0.147, 5.664, pale)
  for (const s of [-1, 1]) {
    k.box(s * 4.969, 1.269, -2.81, 0.13, 2.548, 5.619, pale)
    k.box(s * 3.312, 1.262, -5.517, 3.284, 2.522, 0.125, pale)
    k.box(s * 1.616, 1.332, -5.527, 0.186, 2.639, 0.181, graphite)
    for (const z of [-0.85, -2.722, -4.532]) k.box(s * 2.272, 2.427, z, 1.279, 0.031, 0.142, '!#fff5de')
  }
  screen(k)
  // Leave the older inner doors and the route to their right visible.
  k.box(-0.725, 0.517, -4.637, 2.199, 1.034, 0.686, navy)
  k.box(-0.725, 1.037, -4.637, 2.278, 0.046, 0.776, oak)
  k.box(-2.349, 0.362, -4.664, 1.043, 0.722, 0.661, navy)
  k.box(-2.349, 0.736, -4.635, 1.106, 0.048, 0.756, oak)
  k.box(-0.467, 1.163, -4.584, 0.076, 0.225, 0.065, black)
  k.box(-0.467, 1.36, -4.523, 0.527, 0.324, 0.057, black, 0.064)
  k.box(-1.363, 1.107, -4.32, 0.254, 0.096, 0.064, 'glass:#344c65', -0.216)
  for (const s of [-1, 1]) {
    const x = s * 4.377
    k.box(x, 0.267, -2.663, 0.519, 0.412, 2.282, '#846048')
    k.box(x, 0.467, -2.663, 0.588, 0.084, 2.34, oak)
    k.box(x + s * 0.278, 0.669, -2.663, 0.084, 0.438, 2.34, navy)
    k.cyl(s * 3.441, 0.36, -2.687, 0.057, 0.057, 0.714, silver, 6)
    k.cyl(s * 3.441, 0.734, -2.687, 0.374, 0.374, 0.046, oak, 12)
  }
}

function approach(k: Kit, grade: number) {
  const x = -1.84,
    stone = 'castConcrete:#d1cec4',
    rise = 0.159
  // Private steps w164365666 and the sloping end of w164365675.
  // Keep everything behind the perimeter at z=0.
  for (let i = 0; i < 4; i++) {
    const h = (i + 1) * rise,
      d = -2.611 - i * 0.376
    k.box(x, grade + h / 2 - 0.144, d, 2.549, h + 0.288, 0.381, stone)
    k.box(x, grade + h, d + 0.161, 2.543, 0.011, 0.051, '#6b695b')
  }
  const high = grade + 4 * rise
  for (const s of [-1, 1]) {
    const u = x + s * 1.168
    for (const i of [0, 3])
      k.cyl(u, grade + (i + 1) * rise + 0.427, -2.591 - i * 0.376, 0.029, 0.029, 0.924, silver, 7)
    k.rod(u, grade + 1.021, -2.545, u, high + 0.899, -3.766, 0.037, silver, 8)
  }
  const height = high - grade + 0.288
  k.box(x, high - height / 2, -4.513, 2.549, height, 1.224, stone)
  // Continue the flags to the ramp wall, beneath the side of the landing.
  k.box(-0.995, grade - 0.096, -2.323, 4.228, 0.191, 4.316, 'flags:#cfc4ac')
  for (const z of [-4.123, -2.232])
    k.box(x, z < -3 ? high + 0.009 : grade + 0.009, z, 2.291, 0.019, 0.258, '#b39f78')
  const l = 1.114,
    r = 2.549
  sheet(
    k,
    [
      [l, grade, -0.127],
      [r, grade, -0.127],
      [r, high, -4.479],
      [l, high, -4.479],
    ],
    stone
  )
  for (const u of [l, r])
    sheet(
      k,
      [
        [u, grade, -0.127],
        [u, grade - 0.394, -0.127],
        [u, grade - 0.394, -4.479],
        [u, high, -4.479],
      ],
      stone
    )
  k.box(0.994, high - height / 2, -4.802, 3.119, height, 0.649, stone)
  const side = '#f0ece1'
  for (const u of [-3.224, 0.938, 2.698]) {
    k.box(u, grade + 0.267, -2.633, 0.202, 1.478, 4.9, side)
    k.box(u, grade + 1.026, -2.627, 0.245, 0.059, 4.919, 'portland:#cdc9bb')
  }
  // Blue wayfinding plaque fixed to the pale wall.
  k.box(-4.827, grade + 0.371, -0.352, 3.231, 1.879, 0.249, pale)
  k.box(-4.827, grade + 0.829, -0.196, 2.536, 0.823, 0.061, 'enamel:#194363')
  for (const [i, s] of [
    'Institute for Manufacturing',
    'University of Cambridge',
    'The Alan Reece Building',
  ].entries()) {
    k.sign(
      -4.827,
      grade + 1.071 - i * 0.235,
      -0.153,
      2.244,
      i === 0 ? 0.211 : 0.163,
      s,
      'transparent',
      '#f3f2e8',
      0,
      { border: false, font: 'Arial,sans-serif' }
    )
  }
}

export function ifmReception(k: Kit, site: Feature, face: Elevation, foot: number) {
  const grade = threshold(k, site, face, 0.35) + 0.028,
    w = face.w
  k.at(-w / 2, 0, 0, 0, () => range(k, w))
  k.at(0.35, 0, 0, 0, () => {
    approach(k, grade)
    k.at(0, grade + 0.636, -5.121, 0, () => foyer(k))
    // Stop the soffit inside the east return instead of masking its cladding.
    k.box(-0.284, 3.644, -2.849, w - 0.132, 0.735, 0.317, '#ae865d')
    k.box(-0.284, 4.094, -5.213, w - 0.132, 0.184, 4.953, '#9c7556')
    for (const s of [-1, 1]) {
      const l = 5.024,
        r = w / 2 - s * 0.35,
        mid = (s * (l + r)) / 2
      k.box(mid, (4.114 + foot) / 2, -6.317, r - l, 4.114 - foot, 0.171, pale)
      k.at(0, 0, -6.229, 0, () => {
        for (let i = 0; i < 6; i++)
          band(k, s * (l + ((r - l) * (i + 0.5)) / 6), grade + 1.467, (r - l) / 6 - 0.4, 2.152, 3)
      })
      k.box(s * 5.011, (4.056 + foot) / 2, -5.759, 0.15, 4.056 - foot, 1.354, pale)
      k.box(s * r, (4.051 + foot) / 2, -6.881, 0.163, 4.051 - foot, 1.741, pale)
    }
    for (const x of [-24.882, -19.455, -14.025, -8.596, -3.579, 3.169, 8.581, 13.991, 19.406, 24.811]) {
      k.box(x, (foot + 4.001) / 2, -2.998, 0.237, 4.001 - foot, 0.266, 'castConcrete:#d4d0c6')
    }
  })
}
