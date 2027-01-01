import type { Kit } from '../kit'
import { panel } from './botolphMasonry'
import { counter, lining } from './displayJoinery'
import { clearPane } from './norfolkJoinery'

export const slate = 'metal:#505963'
const mullion = 'metal:#343b41'
const pale = 'stock:#fff8d9:#ebd9b1:0.43'
const cedar = 'weatheredOak:#b57c52'

// The built elevations have half-depth opaque spandrels and top-hung
// casements. Allow the cedar infill to run through the transom lines.
function light(k: Kit, l: number, r: number, wood = false, deep = false) {
  const w = r - l,
    x = (l + r) / 2
  panel(k, x, 3.414, 0.014, w, 4.957, mullion)
  if (wood) {
    panel(k, x, 3.414, 0.027, w - 0.094, 4.867, cedar)
    const n = Math.ceil(w / 0.148)
    for (let j = 1; j < n; j++) panel(k, l + (w * j) / n, 3.413, 0.036, 0.012, 4.865, '#79533d')
  } else {
    const dark = deep ? 'glass:#465966' : 'glass:#81969e'
    for (const [a, b] of [
      [0.98, 2.341],
      [2.389, 4.379],
      [4.428, 5.849],
    ]) {
      panel(
        k,
        x,
        (a + b) / 2,
        0.029,
        w - 0.091,
        b - a,
        a === 2.389 && w < 1.25 ? 'glass:#6e7277' : dark,
        0.649,
        1.102
      )
    }
    if (w > 1.9) k.box(x, 3.414, 0.071, 0.054, 4.953, 0.073, mullion)
  }
  k.box(x, 0.938, 0.057, w + 0.021, 0.068, 0.136, slate)
  for (const s of [-1, 1]) k.box(x + (s * (w - 0.037)) / 2, 3.411, 0.049, 0.041, 4.976, 0.113, mullion)
}

function wing(k: Kit, l: number, r: number) {
  const w = r - l,
    x = (r + l) / 2
  panel(k, x, 2.844, 0, w, 6.302, pale)
  k.box(x, 6.166, -0.038, w, 0.664, 0.236, slate)
  k.box(x, 6.484, -0.021, w + 0.091, 0.085, 0.319, mullion)
  k.box(x, 0.07, -0.034, w, 0.531, 0.087, 'stock:#d0ba97')
}

// The 50 mm bars go on the outside of a single glass layer. Keep the
// red doors shut across the school threshold and the glazed hall.
function curtain(k: Kit, l: number, r: number, h: number, bays: number) {
  panel(k, (l + r) / 2, h / 2, -0.074, r - l, h, clearPane)
  k.box((l + r) / 2, -0.086, -0.101, r - l, 0.301, 0.268, slate)
  for (let i = 0; i <= bays; i++) {
    const x = l + ((r - l) * i) / bays
    k.box(x, h / 2, -0.056, 0.051, h, 0.158, mullion)
  }
  for (const y of [0.134, 1.072, 2.291, 3.948, 5.407, 7.112])
    if (y < h) k.box((l + r) / 2, y, -0.039, r - l, 0.051, 0.146, mullion)
}

function hall(k: Kit) {
  k.at(23.825, 0.035, -0.159, 0, () => lining(k, 11.426, 5.299, 7.116, '#75776f', '#676358'))
  for (let i = 0; i < 6; i++) {
    const x = 19.142 + i * 1.875
    panel(k, x, 2.54, -0.278, 1.844, 1.923, 'glass:#799798', 0.61, 1.021)
    k.box(x, 4.237, -0.311, 1.847, 1.409, 0.064, '#6b888c')
    k.box(x, 0.409, -1.367, 1.79, 0.163, 0.469, 'weatheredOak:#a5835e')
    for (const s of [-1, 1]) k.box(x + s * 0.64, 0.191, -1.367, 0.074, 0.394, 0.388, slate)
  }
  curtain(k, 18.17, 29.48, 5.353, 6)
  for (const y of [3.997, 4.437, 4.877]) {
    k.box(23.823, y, 0.266, 11.4, 0.134, 0.604, cedar, 0.093)
    k.box(23.823, y - 0.044, 0.56, 11.405, 0.067, 0.033, 'metal:#747477')
  }
  for (const x of [18.24, 21.96, 25.73, 29.417]) k.box(x, 4.419, 0.135, 0.078, 1.398, 0.296, mullion)
  k.box(23.825, 5.382, -0.121, 11.39, 0.219, 0.263, slate)
  // Square green ventilation terminals on the flat part of the roof.
  for (const [x, d] of [
    [19.37, 2.161],
    [22.138, 5.461],
    [23.178, 2.461],
    [26.847, 4.736],
  ]) {
    k.box(x, 5.886, -d, 1.228, 0.979, 1.256, '#44a475')
    k.box(x, 6.699, -d, 0.924, 0.657, 0.928, '#32b675')
    for (let i = 0; i < 5; i++) k.box(x, 6.452 + 0.118 * i, -d, 0.96, 0.048, 0.975, '#35915e')
    k.box(x, 7.053, -d, 0.982, 0.061, 0.997, '#50c380')
  }
}

function foyer(k: Kit) {
  k.at(32.537, 0.025, -0.176, 0, () => lining(k, 6.224, 6.749, 8.93, '#738382', '#656363'))
  k.at(31.428, 0.035, -5.632, 0, () => counter(k, 2.792, cedar, '#c6bb98'))
  for (const x of [30.257, 32.531, 34.801]) {
    k.box(x, 3.395, -8.734, 0.163, 6.72, 0.167, slate)
    for (const y of [2.615, 5.316]) panel(k, x, y, -8.715, 1.659, 2.577, 'glass:#53747d')
    k.rod(x, 6.761, -2.041, x, 6.196, -2.041, 0.017, mullion, 6)
    k.cyl(x, 6.164, -2.041, 0.073, 0.117, 0.072, 'light:#fff6ce', 7)
  }
  curtain(k, 29.476, 35.596, 8.128, 4)
  panel(k, 32.536, 7.425, -0.156, 6.151, 1.462, 'glass:#687d80')
  k.box(32.536, 8.578, -0.026, 6.164, 0.911, 0.258, slate)
  k.box(32.536, 9.022, -0.068, 6.287, 0.103, 0.361, mullion)
  for (const x of [29.527, 35.548]) k.box(x, 4.122, 0.021, 0.164, 8.295, 0.25, slate)
  const red = 'enamel:#ec3035'
  const centre = 32.278
  k.box(centre, 2.493, 0.222, 3.116, 0.328, 0.729, red)
  k.box(centre, 1.131, 0.037, 0.092, 2.422, 0.192, mullion)
  for (const s of [-1, 1]) {
    k.box(centre + s * 1.389, 1.134, 0.222, 0.338, 2.632, 0.729, red)
    k.box(centre + s * 0.981, 1.162, 0.062, 0.086, 2.434, 0.154, mullion)
    k.box(centre + s * 0.141, 1.083, 0.143, 0.027, 0.788, 0.047, 'metal:#c8cdcb')
    panel(k, centre + s * 0.561, 1.464, 0.051, 0.377, 0.304, '#c8c7bb')
  }
}

export function schoolFront(k: Kit) {
  wing(k, 0, 18.17)
  k.box(0.235, 3.151, -0.182, 0.47, 6.408, 0.41, slate)
  for (let i = 0; i < 4; i++) light(k, 0.526 + i * 1.356, 1.883 + i * 1.356, false, true)
  light(k, 9.087, 10.176, true)
  light(k, 11.381, 12.58)
  light(k, 12.58, 14.594, true)
  light(k, 14.594, 16.64)
  light(k, 16.64, 17.64, true)
  hall(k)
  foyer(k)
  wing(k, 35.596, 63.909)
  for (const [l, r] of [
    [36.197, 37.102],
    [39.678, 40.608],
    [40.608, 42.019],
    [46.176, 46.59],
    [48.958, 49.391],
    [51.975, 52.41],
    [53.891, 55.756],
    [59.113, 60.948],
    [61.063, 62.607],
  ])
    light(k, l, r, false, r - l < 0.5)
}
