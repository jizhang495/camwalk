import type { Kit } from '../kit'
import { beam } from '../regional/conduitShell'
import { panel } from '../wallPanel'
import { ribbon, silver } from './scienceParkOfficeParts'
import { glazing } from './trinityCentreParts'

const white = 'metal:#ebe9e3',
  bronze = 'metal:#655d51'
const glass = 'plateGlass:#566978',
  dark = 'matte:#303133'

// The five high panels at the right wrap around the end of a stair.
// The diagonal in the Bidwells view rises towards the corner.
function stair(k: Kit, brick: string) {
  const l = 35.214,
    r = 42.174
  k.box(38.665, -0.055, -2.916, 7.011, 0.321, 5.886, 'flags:#b1ada3')
  k.box(38.665, 0.437, -0.102, 7.011, 1.154, 0.176, brick)
  k.box(r - 0.095, 0.437, -2.916, 0.173, 1.154, 5.886, brick)
  k.box(35.163, 3.839, -2.937, 0.138, 7.951, 5.875, brick)
  k.box(38.691, 3.846, -5.817, 7.014, 7.976, 0.161, 'render:#74777a')
  k.at(l, 1.017, 0, 0, () => glazing(k, r - l, 6.721, 6, glass, bronze))
  k.at(r, 1.017, 0, Math.PI / 2, () => glazing(k, 5.818, 6.721, 5, glass, bronze))
  // The lower panes reveal the flight. The upper panels have the same
  // dark finish as the glass over the offices.
  panel(k, (r + l) / 2, 5.985, -0.044, r - l, 3.077, 'glass:#384657')
  k.at(r, 0, 0, Math.PI / 2, () => panel(k, 2.908, 5.985, -0.044, 5.816, 3.077, 'glass:#374554'))
  for (const y of [2.686, 3.554, 4.454, 5.426]) {
    k.box((r + l) / 2, y, 0.036, r - l, 0.061, 0.087, bronze)
    k.box(r + 0.02, y, -2.912, 0.079, 0.061, 5.831, bronze)
  }
  for (const x of [36.377, 37.539, 38.698, 39.858])
    k.box(x + 0.547, 4.021, 0.031, 1.032, 0.178, 0.027, 'metal:#a5a195')
  for (const u of [-1, 1]) {
    const z = u === 1 ? -1.411 : -2.965,
      y = u === 1 ? 0.106 : 2.029
    for (let j = 0; j < 12; j++) {
      k.box(38.657 + u * (j - 5.5) * 0.267, y + (j + 1) * 0.161 - 0.053, z, 0.283, 0.106, 1.429, silver)
    }
    const a = 38.657 - u * 1.6,
      b = 38.657 + u * 1.6
    for (const v of [z - 0.687, z + 0.687]) {
      beam(k, [a, y - 0.053, v], [b, y + 1.879, v], 0.171, 0.072, bronze)
      for (const dy of [0.608, 1.087]) beam(k, [a, y + dy, v], [b, y + 1.932 + dy, v], 0.057, 0.049, bronze)
      for (let i = 0; i <= 4; i++)
        k.cyl(a + 0.8 * u * i, y + 0.544 + 0.483 * i, v, 0.022, 0.022, 1.126, bronze, 6)
    }
    k.box(b + u * 0.727, y + 1.844, -2.209, 1.476, 0.176, 2.999, 'render:#d6d2c8')
  }
  k.box(38.621, 7.721, -2.79, 6.978, 0.362, 5.799, 'render:#e0ddd2')
}

function gable(k: Kit, brick: string) {
  const l = 20.193,
    r = 27.019,
    m = (l + r) / 2
  k.box(m, 0.459, 0.234, r - l, 1.251, 0.573, brick)
  k.box(m, 4.621, 0.226, r - l, 7.107, 0.582, 'metal:#c1bbae')
  k.at(0, 0, 0.529, 0, () => {
    ribbon(k, l + 0.036, r - 0.036, 1.09, 6.992, 6, bronze)
    for (const y of [2.818, 3.634, 4.536, 5.457]) k.box(m, y, 0.016, r - l, 0.064, 0.113, bronze)
    for (let j = 0; j < 2; j++) k.box(m, 7.128 + 0.621 * j, 0.014, r - l, 0.029, 0.028, 'metal:#797b78')
  })
  k.tri([l, 8.107, 0.994], [r, 8.107, 0.994], [m, 10.179, 0.994], 'metal:#c1bbae')
  k.box(m, 8.012, 0.744, r - l, 0.238, 0.501, 'metal:#c1bbae')
  for (const x of [m - 0.561, m + 0.561]) k.box(x, 8.938, 1.003, 0.012, 1.765, 0.02, 'metal:#848078')
  k.box(m, 8.651, 1.004, 4.873, 0.015, 0.021, 'metal:#848078')
  // White verge over the central window and two short wings of open louvres.
  for (const side of [-1, 1]) {
    const x = side > 0 ? r : l
    const angle = -side * 0.543
    k.box((x + m) / 2, 9.274, -1.401, 4.093, 0.204, 5.215, 'slate:#878585', 0, 0, angle)
    k.box((x + m) / 2, 9.241, 1.259, 4.103, 0.274, 0.136, white, 0, 0, angle)
    k.box((x + m) / 2, 8.976, 1.159, 4.059, 0.216, 0.105, bronze, 0, 0, angle)
    k.box(x, 7.906, 0.487, 0.117, 0.792, 0.102, white)
    for (let j = 0; j <= 7; j++) k.box(x + side * j * 0.231, 7.149, 0.744, 0.059, 0.162, 1.388, white, 0.176)
  }
  for (let i = 0; i < 6; i++) k.box(m, 7.269, 0.614 + 0.139 * i, r - l, 0.059, 0.086, white)
  for (const x of [l, m, r]) k.box(x, 7.258, 0.959, 0.054, 0.128, 0.913, bronze)
}

function sunshade(k: Kit, l: number, r: number) {
  const n = Math.round((r - l) / 3.281)
  for (let i = 0; i < n; i++) {
    const w = (r - l) / n
    k.box(l + (i + 0.5) * w, 7.305, 0.751, w - 0.021, 0.082, 1.237, white, 0.469)
  }
  for (let i = 0; i <= n; i++)
    k.rod(l + (i * (r - l)) / n, 7.792, 0.019, l + (i * (r - l)) / n, 7.193, 1.311, 0.026, silver, 5)
}

export function courtyard(k: Kit, brick: string) {
  k.box(17.581, 3.812, -0.153, 35.198, 8.118, 0.245, brick)
  for (const [l, r] of [
    [7.239, 12.473],
    [13.518, 18.766],
    [29.099, 34.231],
  ]) {
    ribbon(k, l, r, 4.421, 6.982, 5, bronze)
    k.box((l + r) / 2, 5.431, 0.028, r - l, 0.064, 0.072, bronze)
    if (l < 20) {
      ribbon(k, l - 0.057, r, 0.392, 2.503, 5, bronze)
      k.box((l + r) / 2, 1.118, 0.029, r - l, 0.059, 0.064, bronze)
    }
  }
  // Recessed brown panels under the right hand shade. No evidence of
  // public entry from the parking court.
  panel(k, 31.606, 1.331, 0.009, 5.082, 2.551, 'enamel:#65504a')
  k.box(31.59, 1.235, 0.035, 5.121, 0.062, 0.052, bronze)
  panel(k, 33.477, 1.335, 0.061, 1.133, 2.547, 'glass:#414847')
  for (const x of [32.853, 34.069]) k.box(x, 1.319, 0.089, 0.057, 2.661, 0.124, dark)
  k.box(33.073, 1.171, 0.154, 0.046, 0.389, 0.064, silver)
  k.box(34.491, 2.216, 0.077, 0.271, 0.27, 0.143, 'light:#e9e4db')
  ribbon(k, 0.018, 6.09, 1.009, 6.942, 5, bronze)
  for (const y of [2.729, 3.591, 4.413, 5.432]) k.box(3.041, y, 0.031, 6.081, 0.059, 0.074, bronze)
  for (const x of [6.639, 34.77]) k.cyl(x, 3.823, 0.11, 0.078, 0.081, 7.805, white, 7)
  stair(k, brick)
  gable(k, brick)
  sunshade(k, -0.382, 18.532)
  sunshade(k, 28.363, 42.405)
  for (const [l, r, z] of [
    [0.009, 6.057, 0.02],
    [7.036, 12.329, 0],
    [13.354, 18.696, 0],
    [20.117, 26.367, 0.592],
    [29.07, 34.211, 0],
    [35.17, 41.715, 0],
  ]) {
    for (let n = 0; n < 2; n++)
      k.box(l + ((n + 0.5) * (r - l)) / 2, 2.764, z + 0.543, (r - l) / 2 - 0.028, 0.081, 1.217, white)
    for (const x of [l + 0.219, r - 0.219]) k.rod(x, 3.536, z + 0.074, x, 2.81, z + 1.092, 0.013, silver, 5)
  }
}
