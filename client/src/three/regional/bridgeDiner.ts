import type { Kit } from '../kit'
import { lining, counter } from '../blocks/displayJoinery'
import { bead } from './shopProps'
import { banquette, diningTable } from './millRoadTables'

// No. 12, with the projecting sign just above the right post.
// https://cambridgefoodies.me.uk/2024/05/22/build-your-own-burger-byron-burger-bridge-street/
export const dinerPaint = 'enamel:#66717b'
const ink = '#24232a',
  ivory = '#fbf6df',
  steel = 'metal:#959692',
  paper = '#eae7dd',
  seat = '#b35131'
const letters = { height: 0.86, weight: 700, pixelsPerMetre: 460, tracking: 0.076, border: false }

function blade(k: Kit) {
  k.box(6.369, 2.935, 0.453, 0.039, 0.048, 1.18, ink)
  k.rod(6.369, 2.708, 0.048, 6.369, 2.935, 0.593, 0.014, ink, 6)
  for (const z of [0.306, 0.955]) k.box(6.369, 2.885, z, 0.025, 0.132, 0.024, ink)
  for (const s of [-1, 1]) {
    k.box(6.369 + 0.139 * s, 2.938, 0.656, 0.024, 0.031, 0.826, ink)
    k.box(6.369 + 0.139 * s, 2.92, 0.656, 0.019, 0.008, 0.8, 'light:#ffe2a4')
    k.box(6.369 + 0.067 * s, 2.938, 0.634, 0.142, 0.031, 0.021, ink)
  }
  k.at(6.369, 2.515, 0.639, Math.PI / 2, () => {
    k.box(0, 0, 0, 0.889, 0.663, 0.061, ink)
    for (const yaw of [0, Math.PI])
      k.at(0, 0, 0, yaw, () => {
        for (const x of [-0.412, 0.412]) k.box(x, 0, 0.032, 0.013, 0.607, 0.008, ivory)
        for (const y of [-0.296, 0.296]) k.box(0, y, 0.032, 0.823, 0.012, 0.008, ivory)
        k.sign(0, 0.133, 0.034, 0.674, 0.173, 'BYRON', 'transparent', ivory, 0, letters)
        for (const [i, t] of ['PROPER', 'HAMBURGERS'].entries())
          k.sign(0, -0.058 - i * 0.121, 0.034, i ? 0.687 : 0.483, 0.112, t, 'transparent', ivory, 0, letters)
      })
  })
}

function booth(k: Kit, x: number, z: number, w: number) {
  k.at(x, 0, z, 0, () => {
    banquette(k, w, seat)
    k.at(0, 0, 0.684, 0, () => diningTable(k, w - 0.326, paper))
    k.at(0, 0, 1.334, Math.PI, () => banquette(k, w, seat))
    k.box(-0.126, 0.775, 0.895, 0.134, 0.009, 0.234, ink)
    k.box(-0.126, 0.783, 0.895, 0.123, 0.009, 0.22, paper)
    for (let i = 0; i < 4; i++) k.box(-0.129, 0.79, 0.822 + 0.042 * i, 0.096, 0.005, 0.013, ink)
    k.box(0.036, 0.782, 0.908, 0.11, 0.014, 0.178, '#c4a783')
    for (const c of [0.022, 0.056]) k.box(c, 0.794, 0.914, 0.017, 0.008, 0.21, steel)
    k.cyl(0, 2.149, 0.584, 0.009, 0.009, 0.466, ink, 5)
    k.cyl(0, 1.94, 0.584, 0.038, 0.041, 0.101, 'metal:#ad884e', 7)
    bead(k, 0, 1.858, 0.584, 0.048, 0.072, 0.048, 'light:#ffc580')
  })
}

function displays(k: Kit) {
  for (const x of [1.101, 7.086]) {
    k.sign(x, 1.442, -0.147, 0.567, 0.112, 'PROPER', 'transparent', ivory, 0, letters)
    k.sign(x, 1.316, -0.147, 0.822, 0.096, 'HAMBURGERS', 'transparent', ivory, 0, letters)
    k.sign(x, 1.158, -0.147, 0.34, 0.069, 'BYRON', 'transparent', ivory, 0, letters)
  }
  // The narrow pane next to the double doors carries the framed menu.
  k.box(5.445, 1.335, -0.12, 0.579, 0.443, 0.044, ink)
  k.box(5.445, 1.335, -0.094, 0.534, 0.387, 0.014, paper)
  k.sign(5.445, 1.48, -0.084, 0.242, 0.071, 'BYRON', 'transparent', ink, 0, letters)
  for (const x of [5.323, 5.571]) {
    for (let i = 0; i < 8; i++)
      k.box(
        x,
        1.382 - i * 0.029,
        -0.084,
        i % 3 ? 0.209 : 0.181,
        i % 3 ? 0.009 : 0.013,
        0.004,
        i % 3 ? '#a69d8e' : ink
      )
  }
  k.box(5.592, 0.514, -0.024, 0.037, 0.99, 0.051, ink)
  k.box(5.592, 0.992, -0.028, 0.284, 0.224, 0.058, ink, -0.148)
  k.box(5.592, 0.996, 0.006, 0.228, 0.151, 0.016, '#60a0a2', -0.148)
  k.box(8.417, 1.332, -0.244, 0.847, 1.252, 0.039, '#d5b339')
  k.sign(8.417, 1.742, -0.219, 0.692, 0.193, 'BYRON', 'transparent', ink, 0, letters)
  for (const [i, c] of ['#be5831', '#7e452b', '#d5883d', '#933d2b', '#ece1bf'].entries()) {
    k.box(8.417, 1.054 + i * 0.103, -0.219, 0.63 - Math.abs(i - 2) * 0.036, 0.106, 0.011, c, 0, 0, 0.153)
  }
}

export function bridgeDiner(k: Kit, foot: number) {
  k.box(4.976, 2.499, 0.104, 9.901, 0.321, 0.014, '#514c49')
  for (const x of [1.651, 7.969])
    k.sign(x, 2.497, 0.116, 1.011, 0.22, 'BYRON', 'transparent', ivory, 0, letters)
  k.sign(4.877, 2.497, 0.116, 2.105, 0.131, 'PROPER HAMBURGERS', 'transparent', ivory, 0, letters)
  k.sign(0.31, 2.5, 0.116, 0.237, 0.178, '12', 'transparent', ivory, 0, letters)
  blade(k)
  k.at(0, foot, 0, 0, () => {
    // Visible through the doors. Positions behind the photographed orange
    // booths are inferred, constrained to the shallow mapped footprint.
    k.at(4.992, 0, -0.219, 0, () => lining(k, 9.697, 2.386, 3.795, '#b89168', '#83604c'))
    for (const x of [1.077, 2.579, 5.855, 7.319, 8.797]) booth(k, x, -2.013, 1.338)
    k.at(6.691, 0, -3.476, 0, () => counter(k, 4.769, '#547269', paper))
    k.box(6.69, 1.617, -3.922, 4.517, 0.876, 0.05, ink)
    for (const [i, t] of ['BURGERS', 'SIDES', 'SHAKES'].entries()) {
      const x = 5.229 + 1.461 * i
      k.sign(x, 1.898, -3.891, 0.828, 0.141, t, 'transparent', ivory, 0, letters)
      for (let j = 0; j < 5; j++)
        k.box(x, 1.742 - j * 0.113, -3.891, 1.087 - ((i * j) % 3) * 0.125, 0.022, 0.009, '#e2d6c3')
    }
    for (let i = 0; i < 4; i++)
      k.box(1.835, 1.428, -3.926, 2.776, 0.067, 0.075, '#493526', 0, 0, i * 0.212 - 0.31)
    displays(k)
  })
}
