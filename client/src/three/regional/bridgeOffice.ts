import { lining } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { brown, rect, shopfront, sides } from './bridgeLaneParts'
import { plate } from './magdaleneRiver'
import { disc } from './shopProps'

// U3AC remains upstairs. The two yellow steps, bell and handrail are on
// the left of the former restaurant entrance.
// https://www.u3ac.org.uk/programme-final-for-website/#page=2
const metal = 'metal:#695f54',
  navy = 'enamel:#185298',
  blue = 'enamel:#709cc0'
const cream = '#ddd5c4',
  green = '#3f503b',
  bronze = 'metal:#bca070'
const label = { border: false, height: 0.754, pixelsPerMetre: 380 }

function officeDoor(k: Kit) {
  k.box(1.173, 1.473, -0.893, 1.45, 2.558, 0.065, 'glass:#343735')
  for (const x of [0.49, 1.178, 1.866]) k.box(x, 1.465, -0.837, 0.065, 2.533, 0.064, metal)
  for (const y of [0.34, 0.552, 2.31, 2.704]) k.box(1.169, y, -0.841, 1.394, 0.076, 0.071, metal)
  for (const s of sides) {
    k.box(1.168 + s * 0.714, 1.468, -0.442, 0.062, 2.603, 0.913, cream)
    k.box(1.168 + s * 0.121, 1.389, -0.776, 0.033, 0.384, 0.048, bronze)
    k.box(1.168 + s * 0.631, 1.153, -0.386, 0.038, 0.043, 0.881, metal)
    k.rod(1.168 + s * 0.631, 1.153, 0.054, 1.168 + s * 0.631, 1.361, 0.054, 0.021, metal, 7)
    k.box(1.168 + s * 0.631, 1.361, 0.035, 0.149, 0.037, 0.046, metal)
  }
  for (const i of [0, 1]) {
    k.box(1.168, 0.121 + i * 0.136, -0.089 - i * 0.514, 1.452, 0.14, 0.583, 'stone:#9f977d')
    k.box(1.168, 0.145 + i * 0.136, 0.2 - i * 0.514, 1.43, 0.108, 0.021, '#d9b231')
    k.box(1.168, 0.192 + i * 0.136, 0.143 - i * 0.514, 1.428, 0.008, 0.113, '#e6ba28')
  }
  k.box(0.528, 1.406, -0.198, 0.072, 0.231, 0.08, metal)
  k.box(0.572, 1.468, -0.196, 0.021, 0.059, 0.035, '#ddcb98')
  k.box(1.168, 2.717, -0.371, 1.544, 0.062, 1.046, cream)
  k.box(1.168, 3.012, 0.06, 1.687, 0.568, 0.153, '#67544d')
  k.sign(1.529, 1.567, -0.79, 0.482, 0.223, 'U3AC', navy, '#e8e4d4', 0, label)
}

// The Cheffins cover photograph shows both three-light windows, the
// projecting pier and the blue double doors set back between them.
// June 2026 directions still call it closed. Keep the fascia unbranded.
export function bridgeOffice(k: Kit, w: number, base: number) {
  const end = w - 0.463,
    left = 4.493,
    right = 6.068
  plate(k, rect(0, base, w, 3.4), [rect(0.445, 0.11, 1.891, 2.716), rect(1.927, 0.116, end, 3.311)], brown)
  officeDoor(k)
  for (const [l, r] of [
    [1.927, 4.197],
    [right, end],
  ]) {
    shopfront(k, l, r, 0.071, blue, [{ l: l + 0.095, r: r - 0.102, bays: 3, sill: 0.831 }], {
      foot: 0.204,
      head: 2.565,
      low: 2.673,
      high: 3.283,
      panel: navy,
      cornice: 0.173,
      clear: true,
    })
    for (let j = 0; j < 3; j++) {
      const step = (r - l - 0.203) / 3
      k.box(l + 0.102 + step * (j + 0.5), 0.625, 0.041, step - 0.143, 0.559, 0.037, navy)
    }
    k.box((l + r) / 2, 0.123, 0.031, r - l, 0.205, 0.178, brown)
    k.box((l + r) / 2, 2.716, 0.356, r - l + 0.291, 0.112, 0.621, navy)
    k.box((l + r) / 2, 2.771, 0.358, r - l + 0.296, 0.023, 0.632, '#65849e')
    for (const x of [l + 0.023, r - 0.021]) k.rod(x, 2.169, 0.073, x, 2.665, 0.596, 0.019, metal, 6)
  }
  k.box((4.197 + left) / 2, 1.419, 0.072, left - 4.197, 2.84, 0.212, brown)
  k.box(4.348, 1.581, 0.211, 0.268, 0.502, 0.067, '#433d36')
  k.box(4.348, 1.581, 0.249, 0.225, 0.447, 0.013, '#b5afa0')
  const mid = (left + right) / 2
  k.box(mid, 2.681, -0.533, right - left, 0.108, 1.297, blue)
  for (const x of [left, right]) k.box(x, 1.46, -0.547, 0.056, 2.412, 1.216, navy)
  k.box(mid, 0.221, -0.58, right - left, 0.201, 1.218, 'stone:#9f9a89')
  k.box(mid, 0.103, 0.074, right - left, 0.183, 0.346, 'stone:#b7ad99')
  k.at(0, 0, -0.827, 0, () =>
    shopfront(k, left, right, 0.244, blue, [{ l: left + 0.03, r: right - 0.03, bays: 2, door: true }], {
      foot: 0.325,
      head: 2.547,
      low: 2.585,
      high: 2.73,
      panel: navy,
      clear: true,
    })
  )
  for (const s of sides) k.box(mid + s * 0.357, 1.643, -1.132, 0.28, 0.404, 0.02, '#d3cebb')
  k.box((end + 1.688) / 2, 3.066, 0.171, end - 1.688, 0.507, 0.111, navy)
  k.box((end + 1.688) / 2, 3.066, 0.231, end - 1.791, 0.41, 0.027, blue)
  k.box((end + 1.688) / 2, 2.834, 0.167, end - 1.667, 0.036, 0.331, metal)
  for (const x of [4.981, 6.643, 8.462]) {
    k.box(x, 3.71, 0.102, 0.184, 0.181, 0.209, metal)
    disc(k, x, 3.71, 0.209, 0.145, cream, 6)
    disc(k, x, 3.704, 0.215, 0.108, x > 8 ? '#833e31' : x > 6 ? cream : '#584e4b', 6)
  }
  k.at((end + 1.948) / 2, 0.275, -0.314, 0, () => lining(k, end - 2, 2.511, 4.524, '#a29884', '#6d5f4d'))
  k.box((end + 1.948) / 2, 2.697, -2.535, end - 2, 0.025, 4.48, '#5d5b53')
  // Only fittings, an empty sill and a printed notice show through the glass.
  k.box(2.932, 0.792, -1.153, 1.328, 0.98, 0.389, '#605146')
  k.box(2.934, 1.278, -1.142, 1.402, 0.047, 0.434, '#9d865f')
  k.box(6.736, 1.523, -0.172, 0.358, 0.443, 0.01, green)
  k.box(6.736, 1.619, -0.165, 0.252, 0.024, 0.007, cream)
  for (let i = 0; i < 4; i++) k.box(6.736, 1.548 - i * 0.037, -0.165, 0.228 - i * 0.023, 0.008, 0.007, cream)
}
