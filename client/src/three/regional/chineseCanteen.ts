import { counter } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { rect, sides } from './bridgeLaneParts'
import { plate } from './magdaleneRiver'
import { banquette, diningTable } from './millRoadTables'
import { bead, cup, disc } from './shopProps'

// The August 2024 review shows the new sign, the glazed entrance, the
// small room and the steps to the back. A June 2025 side view agrees.
// https://cambridgefoodies.me.uk/2024/08/24/chinese-canteen-bridge-street/
const gilt = '#d59a57',
  linen = '#eee8da',
  warm = 'light:#ffe4ae',
  blue = '#23303b',
  walnut = '#5a4034'
const sign = { border: false, height: 0.8, weight: 600, font: 'Georgia, serif', pixelsPerMetre: 360 }

export function canteenBoard(k: Kit, w: number) {
  k.box(w / 2 - 0.02, 3.02, 0.16, w + 0.2, 0.62, 0.34, blue)
  k.box(w / 2 - 0.02, 3.36, 0.18, w + 0.3, 0.08, 0.4, 'matte:#977964')
  for (let i = 0; i < 84; i++)
    k.box(0.019 + i * 0.061, 3.36, 0.386, 0.028, 0.026, 0.009, '#594238', 0, 0, 0.752)
  for (const s of sides) {
    k.box(w / 2 - 0.02, 3.02 + s * 0.259, 0.337, w + 0.057, 0.014, 0.014, gilt)
    k.box(w / 2 - 0.02 + (s * w) / 2, 3.02, 0.337, 0.019, 0.51, 0.014, gilt)
  }
  disc(k, 0.32, 3.021, 0.341, 0.136, gilt, 12)
  k.sign(0.32, 3.021, 0.349, 0.184, 0.131, '30', 'transparent', blue, 0, sign)
  k.sign(1.334, 3.023, 0.349, 1.69, 0.453, 'CHINESE', 'transparent', gilt, 0, sign)
  k.sign(3.447, 3.023, 0.349, 1.835, 0.453, 'CANTEEN', 'transparent', gilt, 0, sign)
  k.box(2.345, 3.023, 0.348, 0.203, 0.401, 0.014, gilt)
  for (const [i, text] of ['食', '堂'].entries())
    k.sign(2.345, 3.116 - 0.189 * i, 0.358, 0.168, 0.174, text, 'transparent', blue, 0, sign)
  k.sign(4.751, 3.124, 0.349, 0.506, 0.195, '01223', 'transparent', gilt, 0, sign)
  k.sign(4.751, 2.933, 0.349, 0.525, 0.189, '312415', 'transparent', gilt, 0, sign)
  k.rod(-0.05, 4.55, 0, -0.05, 4.55, 0.85, 0.018, blue, 5)
  k.box(-0.05, 4.05, 0.5, 0.06, 0.92, 0.644, blue)
  for (const s of sides)
    k.at(-0.05 + s * 0.032, 4.05, 0.5, (s * Math.PI) / 2, () => {
      for (const t of sides) {
        k.box(0, t * 0.414, 0.01, 0.58, 0.014, 0.011, gilt)
        k.box(t * 0.283, 0, 0.01, 0.014, 0.83, 0.011, gilt)
      }
      for (const [i, word] of ['CHINESE', 'CANTEEN'].entries())
        k.sign(0, 0.106 - i * 0.186, 0.013, 0.499, 0.157, word, 'transparent', linen, 0, sign)
    })
}

function menu(k: Kit) {
  k.box(0.783, 1.431, 0.049, 0.778, 1.157, 0.066, '#312623')
  for (let i = 0; i < 4; i++) {
    const x = 0.897 + 0.096 * Math.sin(i),
      y = 1.856 - i * 0.259
    disc(k, x, y, 0.092, 0.168, linen, 10)
    for (let j = 0; j < 5; j++)
      disc(
        k,
        x + 0.079 * Math.sin(j * 4),
        y + 0.072 * Math.cos(j * 4),
        0.099 + j * 0.003,
        0.053,
        j % 2 ? '#be652d' : '#955428'
      )
    disc(k, 0.528, y, 0.096, 0.067, gilt, 8)
  }
}

// Rear wall and table spacing beyond the first step are estimates.
function dining(k: Kit) {
  k.at(0, 0.139, -0.097, 0, () => {
    k.box(2.13, -0.022, -2.317, 3.682, 0.044, 4.64, '#dbd1b8')
    k.box(2.14, 2.472, -3.627, 3.709, 0.049, 7.251, '#e9e4d9')
    k.box(2.153, 1.224, -7.197, 3.721, 2.477, 0.097, linen)
    for (const x of [0.325, 3.924]) k.box(x, 1.213, -3.627, 0.075, 2.462, 7.258, linen)
    k.box(3.115, 0.007, -0.43, 1.075, 0.017, 0.768, '#4c443d')
    for (let i = 0; i < 6; i++) {
      const h = (i + 1) * 0.115
      k.box(3.023, h / 2, -3.245 - i * 0.218, 1.439, h, 0.227, '#b77a43')
      k.box(3.023, h, -3.141 - i * 0.218, 1.421, 0.022, 0.026, warm)
    }
    k.box(2.14, 0.358, -5.812, 3.635, 0.677, 2.689, '#976338')
    k.box(1.333, 1.032, -3.478, 1.877, 2.064, 0.167, linen)
    k.at(1.845, 0, -1.932, Math.PI / 2, () => counter(k, 1.755, '#bf894e', '#d7bd87'))
    k.at(0.91, 0, -1.355, 0, () => diningTable(k, 0.851, walnut))
    k.at(0.913, 0, -1.965, 0, () => banquette(k, 0.985, '#524d51'))
    for (const x of [1.19, 3.106]) {
      k.at(x, 0.698, -5.523, 0, () => diningTable(k, 1.557, walnut))
      k.at(x, 0.698, -6.135, 0, () => banquette(k, 1.565, '#58555b'))
      k.box(x, 1.871, -7.137, 0.589, 0.521, 0.069, gilt)
      k.box(x, 1.871, -7.095, 0.492, 0.426, 0.029, '#9ea6aa')
      disc(k, x, 1.871, -7.062, 0.115, gilt, 9)
    }
    // Small warm lights drape between the gold frames.
    for (let i = 0; i < 24; i++)
      bead(
        k,
        0.519 + 0.14 * i,
        2.242 - 0.314 * Math.abs(Math.sin(i * 0.482)),
        -7.008,
        0.032,
        0.034,
        0.026,
        warm
      )
    for (const z of [-0.539, -2.132, -3.725, -5.318])
      for (const x of [1.148, 3.13]) cup(k, x, 2.421, z, 0.083, 0.079, 0.033, warm, 9)
    k.cyl(2.174, 2.289, -1.032, 0.007, 0.008, 0.354, blue, 6)
    k.cyl(2.174, 2.102, -1.032, 0.114, 0.106, 0.174, '#c44527', 8)
  })
}

export function canteenWindow(k: Kit) {
  menu(k)
  dining(k)
  const pane = 'plateGlass:#81979a'
  plate(k, rect(1.25, 0.14, 3.8, 2.047), [], pane, -0.052)
  plate(k, rect(2.18, 2.047, 3.8, 2.603), [], pane, -0.052)
  for (const x of [1.263, 2.188, 2.687, 3.783]) k.box(x, 1.362, -0.011, 0.059, 2.46, 0.075, linen)
  for (const h of [0.19, 1.015, 2.047, 2.565]) k.box(2.525, h, 0.012, 2.587, 0.068, 0.073, linen)
  // The top light tilts out under the existing shelter.
  for (const x of [1.265, 2.157]) k.box(x, 2.29, 0.172, 0.046, 0.578, 0.046, linen, -0.538)
  k.box(1.713, 2.049, 0.332, 0.937, 0.047, 0.043, linen)
  k.tri([1.29, 2.052, 0.328], [2.147, 2.052, 0.328], [2.147, 2.531, 0.036], pane)
  k.tri([1.29, 2.052, 0.328], [2.147, 2.531, 0.036], [1.29, 2.531, 0.036], pane)
  k.box(2.438, 1.469, 0.045, 0.434, 0.605, 0.022, '#eed39c')
  for (let i = 0; i < 10; i++)
    k.box(2.438, 1.701 - i * 0.052, 0.059, i % 3 ? 0.317 : 0.244, 0.011, 0.007, '#81543c')
  k.box(2.751, 1.161, 0.068, 0.018, 0.278, 0.082, gilt)
  k.box(3.179, 0.115, 0.073, 0.981, 0.069, 0.224, 'stone:#ab9c86')
}
