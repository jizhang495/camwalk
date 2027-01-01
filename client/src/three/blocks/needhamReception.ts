import type { Kit } from '../kit'
import { chair, table } from '../regional/girtonReading'
import { panel, sheet } from '../regional/westCambridgeLabs'

// r2834133. The west doors stay shut at the edge of the private strip.
// AccessAble gives the two pairs, slight internal incline and reception.
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/roger-needham-building
const clear = 'plateGlass:#9bb7b6',
  frame = 'metal:#393e3f',
  silver = 'metal:#b1b1a9',
  cloth = '#44575f',
  pale = '#e1d6be'

function doors(k: Kit, first: boolean) {
  // One of the 89 cm outer leaves is kept locked. Inside, both leaves
  // give 1.98 m together. The lock side and frame profiles are estimates.
  const half = first ? 0.89 : 0.99
  panel(k, 0, 1.235, 0.013, 2.22, 2.47, clear)
  for (const s of [-1, 1]) {
    k.box(s * (half + 0.037), 1.224, 0.03, 0.074, 2.449, 0.086, silver)
    k.box(s * 0.023, 1.197, 0.024, 0.044, 2.39, 0.073, frame)
    k.box((s * half) / 2, 0.062, 0.04, half, 0.124, 0.073, silver)
    panel(k, (s * half) / 2, 1.342, 0.038, half - 0.09, 0.04, '#b3b1a9')
    if (!first || s > 0) k.box(s * 0.124, 1.092, 0.103, 0.041, 0.605, 0.049, silver)
  }
  k.box(0, 2.431, 0.067, 2.218, 0.087, 0.12, silver)
  k.box(1.094, first ? 1.19 : 1.25, 0.154, 0.1, 0.135, 0.044, frame)
  if (first) {
    k.box(-1.119, 1.11, 0.142, 0.165, 0.265, 0.108, silver)
    panel(k, -1.119, 1.146, 0.204, 0.092, 0.066, frame)
  }
}

function lobby(k: Kit) {
  const wood = '#a87f58'
  k.box(7.41, -0.07, -11.53, 14.88, 0.14, 13.43, 'honedStone:#828583')
  k.box(7.41, 6.029, -18.194, 14.88, 12.065, 0.12, '#737d79')
  for (const x of [0.023, 14.82]) k.box(x, 6.029, -11.51, 0.12, 12.069, 13.292, '#9ea5a0')
  k.box(7.41, 11.937, -11.52, 14.89, 0.121, 13.313, '#a5afa9')
  for (const x of [1.784, 4.596, 7.41, 10.224, 13.036])
    k.box(x, 11.855, -9.4, 0.895, 0.078, 5.47, 'light:#bfcece')

  // A crossing and a diagonal rise can be seen through the middle panes.
  // Estimate their depth and the internal walls behind the glass.
  for (const y of [3.765, 7.466]) {
    k.box(7.44, y, -12.14, 14.9, 0.267, 2.216, '#88918c')
    panel(k, 7.44, y + 0.612, -11.019, 14.9, 0.973, 'glass:#739290')
    k.box(7.44, y + 1.106, -10.982, 14.9, 0.065, 0.087, silver)
    for (let i = 0; i < 9; i++) k.box(0.22 + i * 1.804, y + 0.611, -10.973, 0.049, 1.001, 0.058, frame)
  }
  const L = 4.82,
    R = 13.17,
    low = 3.9,
    high = 7.6
  sheet(
    k,
    [L, low, -8.071],
    [R, high, -8.071],
    [R, high + 1.046, -8.071],
    [L, low + 1.046, -8.071],
    'glass:#7f9f9c'
  )
  for (const z of [-8.063, -9.812]) k.rod(L, low + 1.046, z, R, high + 1.046, z, 0.035, frame, 6)
  for (const [x, y] of [
    [L - 0.68, low],
    [R + 0.68, high],
  ]) {
    k.box(x, y - 0.134, -9.587, 1.38, 0.268, 3.026, 'castConcrete:#c3c8bf')
    for (let i = 0; i < 4; i++) k.box(x - 0.612 + i * 0.408, y + 0.514, -8.064, 0.04, 1.04, 0.072, frame)
    k.box(x, y + 1.046, -8.064, 1.381, 0.061, 0.064, frame)
  }
  for (let i = 0; i < 22; i++) {
    const t = (i + 0.5) / 22
    k.box(L + (R - L) * t, low + (high - low) * t - 0.105, -8.94, 0.383, 0.219, 1.767, 'castConcrete:#c3c8bf')
  }

  k.at(7.27, 0, -7.919, -0.525, () => {
    for (const [x, w, h] of [
      [-1.281, 1.292, 0.86],
      [0.653, 2.572, 1.09],
    ]) {
      k.box(x, h / 2, 0, w, h, 0.768, wood)
      k.box(x, h, 0.035, w, 0.048, 0.91, pale)
      k.box(x, 0.075, 0.392, w, 0.15, 0.027, frame)
    }
    for (const x of [0.049, 1.155]) {
      k.box(x, 1.394, -0.147, 0.522, 0.344, 0.052, frame)
      k.box(x, 1.174, -0.147, 0.055, 0.158, 0.067, frame)
    }
    k.at(0.587, 0, -1.018, Math.PI, () => chair(k, cloth, frame))
  })
  k.at(11.973, 0, -6.648, -Math.PI / 2, () => {
    k.box(0, 0.247, 0, 2.543, 0.448, 0.77, cloth)
    k.box(0, 0.628, -0.316, 2.543, 0.497, 0.153, cloth)
    for (const s of [-1, 1]) k.box(s * 1.206, 0.535, 0, 0.124, 0.224, 0.767, cloth)
    k.at(0, 0, 1.158, 0, () => table(k, 1.21, 0.709, pale, frame, 0.454))
  })
}

export function needhamReception(k: Kit) {
  // Glazing is set back under the large roof. Extend the glazed
  // vestibule up to the mapped threshold on w161871536.
  const entry = 4.007
  lobby(k)
  k.at(entry, 0, 0, 0, () => {
    doors(k, true)
    k.at(0, 0.071, -2.894, 0, () => doors(k, false))
    k.box(0, 0.013, -1.408, 2.22, 0.045, 2.9, '#3d494b', 0.024)
    k.box(0, 0.027, -3.918, 2.22, 0.088, 2.094, '#485458')
    for (const s of [-1, 1]) {
      k.box(s * 1.15, 1.853, 0, 0.154, 3.706, 0.238, silver)
      k.at(s * 1.15, 0, -2.417, Math.PI / 2, () => panel(k, 0, 1.843, 0, 4.824, 3.686, clear))
      k.box(s * 1.15, 1.844, -2.898, 0.084, 3.689, 0.103, frame)
    }
    panel(k, 0, 3.034, 0.013, 2.175, 1.146, clear)
    k.box(0, 3.697, -2.353, 2.469, 0.15, 4.961, silver)
  })
  for (const [left, right] of [
    [0, entry - 1.15],
    [entry + 1.15, 14.85],
  ]) {
    panel(k, (left + right) / 2, 1.886, -4.84, right - left, 3.772, clear)
  }
  panel(k, 7.425, 7.893, -4.84, 14.85, 8.252, clear)
  for (const x of [0, entry - 1.15, 5.947, 8.91, 11.88, 14.85])
    k.box(x, 6.01, -4.811, 0.066, 12.02, 0.123, frame)
  for (let i = 0; i < 11; i++) {
    const y = 0.066 + i * 1.19
    const tint = i % 3 === 0 ? silver : frame
    if (i < 4) {
      for (const [left, right] of [
        [0, entry - 1.15],
        [entry + 1.15, 14.85],
      ])
        k.box((left + right) / 2, y, -4.796, right - left, 0.056, 0.13, tint)
    } else k.box(7.425, y, -4.796, 14.85, 0.056, 0.13, tint)
  }
}
