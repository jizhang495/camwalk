import type { Kit } from '../kit'
import { beam } from '../regional/conduitShell'
import { panel } from '../wallPanel'
import { charcoal, clear, silver } from './scienceParkOfficeParts'
import { glazing } from './trinityCentreParts'

const white = 'render:#efede9',
  slate = 'metal:#282b31',
  light = 'light:#fff1dc'
const timber = 'wood:#ca9e72',
  oak = 'wood:#bb8f67'
const left = 13.112,
  right = 20.532,
  floor = 0.1,
  back = -15.929
const arch = [14.31, 18.596, -7.108, -13.587] as const

// The March 2026 letting shows a screen of narrow timber blades folded over
// the seats. Keep the view through it to the lift and the darker corridors.
function shelter(k: Kit) {
  const [l, r, f, b] = arch
  const width = r - l,
    span = f - b
  for (let j = 0; j <= 38; j++) {
    const z = f - (span * j) / 38
    for (const x of [l, r]) k.box(x, 1.339, z, 0.083, 2.478, 0.079, j % 4 ? timber : oak)
    k.box((l + r) / 2, 2.591, z, width + 0.084, 0.087, 0.124, timber)
  }
  for (const x of [l, r]) k.box(x, 2.583, (f + b) / 2, 0.082, 0.1, span + 0.076, oak)
  for (const x of [16.289, 18.227])
    for (const z of [-7.709, -11.48]) {
      k.cyl(x, 2.445, z, 0.044, 0.044, 0.246, slate, 7)
      k.cyl(x, 2.323, z, 0.041, 0.041, 0.011, light, 7)
    }
  const felt = 'matte:#888a8d',
    mustard = 'matte:#c7a33c'
  for (const [x, z, turn, tint] of [
    [15.086, -7.855, 2.328, felt],
    [15.158, -9.47, 0.828, felt],
    [17.266, -10.822, -2.104, mustard],
    [17.281, -12.106, -0.748, mustard],
  ] as const) {
    k.at(x, floor, z, turn, () => {
      k.box(0, 0.427, 0, 0.657, 0.124, 0.626, tint)
      const high = tint === felt
      k.box(0, high ? 0.756 : 0.671, -0.276, 0.543, high ? 0.617 : 0.487, 0.127, tint, -0.184)
      if (high) k.ball(0, 1.021, -0.343, 0.242, 0.131, 0.069, 'matte:#aaa7a3')
      for (const side of [-1, 1]) {
        k.ball(side * 0.279, 0.575, -0.032, 0.087, 0.146, 0.298, tint)
        for (const f of [-1, 1])
          k.rod(side * 0.214, 0.39, f * 0.193, side * 0.261, 0.021, f * 0.239, 0.019, silver, 5)
      }
    })
  }
  for (const [x, z, r] of [
    [15.206, -8.66, 0.287],
    [15.619, -8.593, 0.202],
    [17.146, -11.52, 0.321],
  ]) {
    k.cyl(x, 0.594, z, r, r, 0.034, 'matte:#434242', 14)
    for (let i = 0; i < 3; i++) {
      const a = (i * 2 * Math.PI) / 3
      k.cyl(x + r * 0.763 * Math.cos(a), 0.337, z + r * 0.763 * Math.sin(a), 0.013, 0.013, 0.477, slate, 5)
    }
  }
  for (const z of [-7.88, -8.864]) {
    k.ball(18.117, 0.362, z, 0.368, 0.216, 0.544, 'matte:#aaa9a7')
    for (const x of [17.882, 18.352]) k.rod(x, 0.105, z + 0.258, x, 0.317, z + 0.189, 0.016, silver, 5)
  }
  k.cyl(14.507, 0.122, -7.366, 0.132, 0.131, 0.036, slate, 10)
  k.cyl(14.507, 0.852, -7.366, 0.011, 0.011, 1.483, slate, 6)
  k.rod(14.507, 1.579, -7.366, 14.603, 1.753, -7.523, 0.012, slate, 5)
  k.cyl(14.696, 1.631, -7.557, 0.159, 0.247, 0.244, 'matte:#f7ebda', 12)
}

function core(k: Kit) {
  k.box((left + right) / 2, 5.738, back - 0.09, right - left, 11.781, 0.172, white)
  for (const y of [floor, 4.166, 8.232]) {
    // Lift doors flush with the white surround. The oak fins continue up
    // through the glass balustrades on the two upper floors.
    for (let i = 0; i < 9; i++)
      for (const x of [13.462, 17.293])
        k.box(x + 0.128 * i, y + 1.795, back + 0.046, 0.049, 3.591, 0.139, timber)
    k.box(15.766, y + 1.103, back + 0.053, 1.213, 2.222, 0.12, slate)
    for (const x of [15.507, 16.029]) k.box(x, y + 1.059, back + 0.127, 0.503, 2.117, 0.034, 'metal:#a6a3a0')
    k.box(15.748, y + 2.34, back + 0.141, 0.311, 0.077, 0.052, slate)
    k.box(19.98, y + 1.284, back + 0.012, 1.026, 2.566, 0.132, charcoal)
    k.box(19.972, y + 1.704, back + 0.089, 0.25, 0.298, 0.012, 'matte:#f2f0e3')
    if (y === floor) continue
    k.box((left + right) / 2, y - 0.119, back + 1.622, right - left, 0.238, 3.244, white)
    k.at(left, y, back + 3.244, 0, () => glazing(k, right - left, 0.899, 5, clear, silver))
    for (const x of [14.527, 17.892, 19.409]) k.cyl(x, y - 0.238, back + 1.231, 0.081, 0.082, 0.016, light, 8)
  }
  for (const x of [left, right])
    k.at(x, 0, x === left ? back + 12.343 : back, x === left ? Math.PI / 2 : -Math.PI / 2, () => {
      const w = 12.343
      k.box(w / 2, 5.61, -0.146, w, 11.896, 0.19, white)
      for (const y of [floor, 4.166, 8.232]) {
        panel(k, w / 2, y + 1.401, 0, w, 2.764, 'glass:#496174')
        if (y > floor) {
          for (const x of [w * 0.151, w * 0.417, w * 0.851])
            k.box(x, y + 2.393, 0.011, 0.534, 0.135, 0.02, 'light:#fff1cb')
        }
        for (let i = 0; i <= 7; i++) k.box((w * i) / 7, y + 1.401, 0.024, 0.077, 2.813, 0.101, slate)
        for (const h of [0.087, 2.281, 2.771]) k.box(w / 2, y + h, 0.019, w, 0.057, 0.088, slate)
        k.box(w * 0.48, y + 3.29, 0.065, 2.461, 0.074, 0.059, slate)
      }
    })
}

// Two switchback flights are visible to the right of the entrance.
function stairs(k: Kit) {
  for (let flight = 0; flight < 4; flight++) {
    const y = 0.104 + flight * 2.033,
      direction = flight % 2 ? -1 : 1
    const x = flight % 2 ? 22.345 : 23.962
    for (let i = 0; i < 12; i++) {
      const z = -5.893 + direction * (i - 5.5) * 0.264
      k.box(x, y + ((i + 1) * 2.033) / 12 - 0.042, z, 1.48, 0.084, 0.279, silver)
    }
    for (const u of [x - 0.727, x + 0.727]) {
      const a = -5.893 - direction * 1.584,
        b = -5.893 + direction * 1.584
      for (const dy of [-0.037, 1.109])
        beam(k, [u, y + dy, a], [u, y + dy + 2.033, b], dy < 0 ? 0.171 : 0.049, 0.049, silver)
      for (let j = 0; j <= 5; j++)
        k.cyl(u, y + 0.537 + (2.033 * j) / 5, a + ((b - a) * j) / 5, 0.024, 0.024, 1.156, silver, 5)
    }
    const z = -5.893 + direction * 2.219
    k.box(22.611, y + 1.928, z, 4.192, 0.214, 1.277, white)
    for (const x of [21.536, 23.161, 24.678])
      k.cyl(x, y + 2.536, z + direction * 0.611, 0.023, 0.023, 1.087, silver, 5)
    k.box(23.107, y + 3.047, z + direction * 0.611, 3.211, 0.048, 0.057, silver)
  }
}

export function atrium(k: Kit) {
  k.box(19.431, -0.063, -8.231, 15.034, 0.326, 15.421, 'matte:#c8bfb5')
  for (let i = 0; i < 17; i++) {
    k.box(12.419 + 0.86 * i, 0.101, -8.231, 0.007, 0.003, 15.39, 'matte:#a2988b')
    k.box(19.431, 0.101, -0.91 - 0.89 * i, 15.021, 0.003, 0.007, 'matte:#a2988b')
  }
  k.box(19.436, 11.532, -8.31, 15.063, 0.222, 15.585, white)
  for (let i = 0; i < 8; i++) {
    const x = 13.919 + 1.276 * i
    k.box(x, 11.406, -6.937, 1.235, 0.043, 6.993, 'light:#98cdda')
    k.box(x - 0.64, 11.336, -6.937, 0.069, 0.129, 7.042, slate)
  }
  for (const z of [-3.43, -6.945, -10.442]) k.box(18.421, 11.332, z, 10.289, 0.147, 0.068, silver)
  k.box(23.711, 5.647, -13.089, 6.321, 11.644, 0.153, 'metal:#869daa')
  for (const x of [11.971, 26.954]) k.box(x, 5.659, -8.275, 0.107, 11.781, 15.364, white)
  k.box(19.462, 0.113, -1.583, 2.705, 0.022, 1.802, 'matte:#393a3e')
  core(k)
  stairs(k)
  shelter(k)
}
