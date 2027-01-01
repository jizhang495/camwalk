import type { Kit } from '../kit'
import { plate, rect } from './magdaleneRiver'

// Street entrance to Stafford House Cambridge. The 2025 British Council
// inspection places reception in No. 15 with controlled access from the street.
// https://www.britishcouncil.org/sites/default/files/stafford_house_cambridge_full_2025_pub.pdf#page=2
const wood = 'enamel:#986542',
  dark = 'enamel:#302b28',
  blue = '#183354',
  glass = 'plateGlass:#789397'

/** Reception through the glazed doors. Dimensions are estimated.
 * https://www.staffordhouse.com/locations/cambridge/ */
function reception(k: Kit) {
  const w = 3.22
  k.box(-0.145, -0.069, -2.153, w, 0.138, 4.189, 'oak:#a37550')
  k.box(-0.145, 2.648, -2.153, w, 0.102, 4.189, '#f6f4df')
  k.box(-1.725, 1.27, -2.11, 0.086, 2.72, 4.1, '#eac744')
  k.box(1.43, 1.27, -2.11, 0.086, 2.72, 4.1, '#f3ebd7')
  k.box(-0.145, 1.266, -4.18, w, 2.705, 0.117, wood)
  for (let i = 0; i < 31; i++)
    plate(k, rect(-1.747, 0.073 + i * 0.083, 1.47, 0.082 + i * 0.083), [], '#775037', -4.118)
  k.sign(-0.271, 1.758, -4.1, 1.945, 0.353, 'HELLO FUTURE', 'transparent', '#fff7e9', 0, {
    height: 0.83,
    weight: 600,
  })
  for (const x of [-0.778, 0.418]) {
    k.cyl(x, 2.397, -2.276, 0.008, 0.008, 0.424, dark, 5)
    k.cyl(x, 2.144, -2.276, 0.067, 0.147, 0.125, '#edeee4', 10)
    k.cyl(x, 2.08, -2.276, 0.111, 0.111, 0.013, 'light:#ffe7b1', 10)
  }
  for (const x of [-0.53, 0.725]) {
    for (const dx of [-0.197, 0.197])
      for (const dz of [-0.171, 0.171]) k.box(x + dx, 0.202, -1.968 + dz, 0.032, 0.41, 0.038, wood)
    k.box(x, 0.431, -1.968, 0.472, 0.1, 0.414, '#e7d89b')
    k.box(x, 0.621, -1.769, 0.471, 0.361, 0.076, '#e7d89b', -0.089)
  }
  // Desk with front pockets for leaflets, a monitor and the edge of a shelf.
  k.box(0.267, 0.482, -2.759, 2.264, 0.964, 0.719, '#484543')
  k.box(0.267, 0.995, -2.759, 2.342, 0.08, 0.772, wood)
  for (const s of [-1, 1]) k.box(0.267 + s * 1.11, 0.486, -2.759, 0.079, 0.966, 0.767, wood)
  k.box(0.014, 1.086, -2.707, 0.074, 0.167, 0.082, dark)
  k.box(0.014, 1.273, -2.693, 0.486, 0.293, 0.055, '#37393d')
  for (let i = 0; i < 5; i++) {
    const x = -0.469 + i * 0.284
    k.box(x, 0.773, -2.35, 0.191, 0.274, 0.089, '#edece4')
    k.box(x, 0.795, -2.301, 0.185, 0.184, 0.012, [blue, '#eac744', '#5a8da5'][i % 3])
    k.box(x, 0.671, -2.306, 0.206, 0.037, 0.054, '#b8b0a7')
  }
}

/** Both the teaching building and main school carry the square blue board.
 * https://www.geograph.org.uk/photo/8361780 (7 July 2026) */
export function staffordBoard(k: Kit, x: number, y: number) {
  k.at(x, y, 0, 0, () => {
    k.box(0, 0.405, 0.459, 0.047, 0.059, 0.938, dark)
    k.box(0, 0.405, 0.027, 0.074, 0.239, 0.068, dark)
    for (const z of [0.304, 0.825]) k.box(0, 0.353, z, 0.021, 0.108, 0.023, dark)
    k.at(0, 0, 0.563, Math.PI / 2, () => {
      k.box(0, 0, 0, 0.656, 0.651, 0.054, blue)
      for (const turn of [0, Math.PI])
        k.at(0, 0, 0, turn, () => {
          k.sign(0, 0.099, 0.032, 0.331, 0.216, 'SH', 'transparent', '#e3bf89', 0, {
            font: 'Georgia, serif',
            height: 0.88,
            weight: 700,
            pixelsPerMetre: 640,
          })
          k.sign(0, -0.098, 0.032, 0.604, 0.087, 'STAFFORD HOUSE', 'transparent', '#f5ecda', 0, {
            font: 'Georgia, serif',
            height: 0.81,
            weight: 600,
            pixelsPerMetre: 680,
          })
          k.sign(0, -0.192, 0.032, 0.492, 0.061, 'INTERNATIONAL', 'transparent', '#ddab69', 0, {
            height: 0.76,
            weight: 600,
            pixelsPerMetre: 680,
          })
        })
    })
  })
}

export function staffordDoors(k: Kit, x: number, ground: number) {
  k.at(x, ground, 0, 0, () => {
    k.box(0, 0.024, 0.029, 1.58, 0.117, 0.499, 'stone:#b9b1a0')
    k.box(0, 2.343, 0.088, 1.658, 0.223, 0.296, dark)
    k.sign(0, 2.345, 0.241, 1.556, 0.152, '15 ROUND CHURCH STREET', 'transparent', '#e5d7a1', 0, {
      weight: 600,
      font: 'Georgia, serif',
      height: 0.79,
      pixelsPerMetre: 540,
    })
    for (const s of [-1, 1]) {
      k.box(s * 0.642, 1.144, -0.096, 0.07, 2.227, 0.173, dark)
      for (const y of [0.137, 2.151]) k.box(s * 0.303, y, -0.087, 0.607, 0.104, 0.129, dark)
      k.box(s * 0.025, 1.134, -0.087, 0.047, 2.012, 0.085, dark)
      plate(k, rect(s * 0.305 - 0.293, 0.17, s * 0.305 + 0.293, 2.118), [], glass, -0.119)
      k.cyl(s * 0.115, 1.082, 0.035, 0.017, 0.017, 0.696, 'metal:#cfb077', 7)
      for (const y of [0.79, 1.371]) k.box(s * 0.115, y, -0.036, 0.03, 0.031, 0.151, 'metal:#bba578')
    }
    k.box(0.827, 1.264, 0.199, 0.142, 0.205, 0.05, '#363936')
    k.box(0.827, 1.303, 0.227, 0.107, 0.064, 0.016, '#7d8c89')
    k.box(0.827, 1.216, 0.231, 0.071, 0.009, 0.015, 'light:#a1e79e')
    k.box(1.306, 1.214, 0.04, 0.335, 0.297, 0.085, blue)
    k.sign(1.306, 1.203, 0.088, 0.307, 0.077, 'STAFFORD HOUSE', 'transparent', '#fbf1dd', 0, {
      height: 0.725,
      pixelsPerMetre: 720,
    })
    staffordBoard(k, 1.306, 2.827)
    k.at(0, 0.081, 0, 0, () => reception(k))
  })
}
