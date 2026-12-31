import type { Kit } from '../kit'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { framedPrint } from './shopDisplays'
import { brassPendant } from './stAndrewBar'

const oak = '#b88b5e'
const cream = '#f5e8d5'
const iron = 'metal:#454547'
const top = 2.6

// Keep the card display and envelope board to either side of the original
// door. Stagger the trays in depth so that each lip holds a row of cards.
export function postOffice(k: Kit, w: number) {
  const red = '#901f24'
  const card = ['#e7ca93', '#778e90', '#df988c', '#baac76', '#b7b9c1']
  lining(k, w, top, 5.72, '#ede5d5', '#938677')
  k.box(3.05, 0.173, -0.41, 2.38, 0.346, 0.536, '#a39984')
  for (let row = 0; row < 4; row++) {
    const y = 0.345 + row * 0.212
    const z = -0.204 - row * 0.126
    k.box(3.05, y, z, 2.394, 0.042, 0.145, cream)
    k.box(3.05, y + 0.093, z - 0.068, 2.394, 0.228, 0.021, '#9b8c72')
    k.box(3.05, y + 0.049, z + 0.056, 2.394, 0.09, 0.019, cream)
    for (let j = 0; j < 10; j++) {
      const x = 3.05 + (j - 4.5) * 0.229
      k.box(x, y + 0.156, z, 0.198, 0.268, 0.041, card[(j * 3 + row) % 5], -0.177)
      if ((j + row) % 2) k.box(x, y + 0.185, z + 0.02, 0.113, 0.04, 0.014, cream, -0.177)
    }
  }
  k.at(-3.87, 0, -0.38, 0, () => {
    k.box(0, 1.41, 0, 0.865, 1.056, 0.053, '#eee7d6')
    k.box(0, 1.685, 0.032, 0.817, 0.435, 0.012, red)
    k.box(0, 1.685, 0.04, 0.397, 0.237, 0.004, '#fff8ea')
    for (const s of [-1, 1]) {
      k.rod(0, 1.649, 0.044, s * 0.19, 1.797, 0.044, 0.009, red)
      k.box(s * 0.293, 2.268, 0, 0.012, 0.664, 0.012, iron)
    }
    for (let j = 0; j < 5; j++)
      k.box(-0.04, 1.369 - j * 0.087, 0.032, j % 2 ? 0.488 : 0.638, 0.018, 0.01, '#665951')
  })

  // Screened service points with transaction slots, scales and parcel storage.
  const boxes = ['#ae8359', '#dec7a0', '#a7947f', '#c9a96e']
  for (const x of [-1.19, 1.19]) {
    k.at(x, 0, -5.492, 0, () => shelves(k, 2.32, '#665947', boxes))
    k.at(x, 0, -3.834, 0, () => {
      counter(k, 2.364, red, '#cbc7bd')
      k.box(-0.58, 0.994, 0.012, 0.448, 0.108, 0.346, iron)
      k.box(-0.58, 1.057, 0.012, 0.462, 0.021, 0.36, '#d6d5c7')
      for (const s of [-1, 1]) k.box(s * 1.155, 1.77, 0.215, 0.046, 1.66, 0.044, iron)
      k.box(0, 1.69, 0.215, 2.282, 1.039, 0.007, 'plateGlass:#b9cdd8')
      k.box(0, 2.392, 0.215, 2.36, 0.411, 0.127, red)
      k.sign(0, 2.382, 0.281, 0.259, 0.281, x < 0 ? '1' : '2', red, cream, 0, { border: false })
    })
  }
  for (const s of [-1, 1])
    k.at(s * (w / 2 - 0.24), 0, -2.95, (-s * Math.PI) / 2, () => shelves(k, 3.41, cream, card, 5))
}

// King's Dough menu, https://kingsdough.co.uk/pdf/digital-menu.pdf.
// Baked panuozzi with a visible filling, and wrapped flatbreads.
function tray(k: Kit, wraps: boolean) {
  k.box(0, 0.014, 0, 0.754, 0.028, 0.391, '#355550')
  if (wraps) {
    for (let i = -2; i <= 2; i++) {
      k.cyl(i * 0.133, 0.084, 0, 0.055, 0.052, 0.31, '#e8c383', 8, Math.PI / 2)
      k.cyl(i * 0.133, 0.084, -0.014, 0.057, 0.057, 0.18, cream, 8, Math.PI / 2)
    }
  } else {
    for (const x of [-0.18, 0.18]) {
      k.ball(x, 0.069, 0, 0.171, 0.046, 0.117, '#c47d39')
      k.box(x, 0.111, 0, 0.298, 0.021, 0.216, '#69813d', 0, 0.08)
      k.box(x, 0.127, 0, 0.292, 0.018, 0.198, '#b94730', 0, -0.099)
      k.ball(x, 0.16, 0, 0.171, 0.054, 0.119, '#de9e51')
    }
  }
}

export function kingsDough(k: Kit, w: number) {
  const green = '#355550'
  lining(k, w, top, 5.5, '#f4e8cf', '#ad9477')
  // Low cabinet along the three broad front lights.
  k.at(-1.175, 0, -0.704, 0, () => {
    k.box(0, 0.319, 0, 2.946, 0.638, 0.624, green)
    for (const x of [-1.451, 1.451]) k.box(x, 0.981, 0, 0.043, 0.693, 0.616, iron)
    for (const [i, y] of [0.638, 0.971, 1.304].entries()) {
      k.box(0, y, 0, 3.009, 0.05, 0.644, oak)
      if (i < 2) {
        k.box(0, y + 0.061, 0.299, 2.85, 0.057, 0.024, '#665340')
        for (const j of [-1, 0, 1]) {
          k.at(j * 0.947, y + 0.025, 0, 0, () => tray(k, (i + j) % 2 === 0))
          k.box(j * 0.947, y + 0.061, 0.314, 0.156, 0.066, 0.009, cream)
        }
      }
    }
    k.box(0, 0.981, 0.319, 2.863, 0.647, 0.006, 'plateGlass:#bec8bc')
    k.box(0, 1.27, 0.195, 2.856, 0.017, 0.044, 'light:#ffdc88')
    for (const s of [-1, 1]) k.at(s * 0.84, 0, 0, 0, () => brassPendant(k, top, green))
  })
  k.at(-0.57, 0, -3.522, 0, () => counter(k, 3.98, green, oak))
  k.at(2.398, 0, -1.571, Math.PI / 2, () => bistro(k, oak, green))
  for (let i = 0; i < 3; i++) {
    const y = 0.779 + i * 0.359
    k.box(-1.41, y, -5.206, 2.777, 0.055, 0.376, oak)
    for (let j = 0; j < 6; j++)
      k.ball(-2.539 + j * 0.45, y + 0.125, -5.196, 0.191, 0.102, 0.145, (i + j) % 2 ? '#cb8744' : '#d9a05a')
  }
  k.box(1.413, 0.901, -4.977, 1.903, 1.802, 0.892, iron)
  for (const y of [0.775, 1.4]) {
    k.box(1.372, y, -4.518, 1.633, 0.423, 0.046, '#2c221d')
    k.box(1.372, y - 0.169, -4.491, 1.554, 0.031, 0.038, 'light:#fba04d')
    k.box(1.372, y + 0.161, -4.455, 1.506, 0.049, 0.086, 'metal:#bbb4aa')
  }
}

const pigments = ['#495477', '#417370', '#d3ad57', '#c15e3d', '#773446', '#805e68']

function easel(k: Kit, i: number) {
  const h = i % 2 ? 0.834 : 1.012
  k.box(0, 0.218, 0, 1.112, 0.436, 0.794, '#c7af8a')
  k.box(0, 1.186, -0.102, 0.076, 1.501, 0.056, oak)
  for (const s of [-1, 1]) k.box(s * 0.274, 1.016, -0.048, 0.063, 1.191, 0.046, oak, 0, 0, s * 0.251)
  k.box(0, 0.863, 0, 0.956, 0.058, 0.201, oak)
  framedPrint(k, 0, 0.894 + h / 2, -0.017, i % 2 ? 0.974 : 0.804, h, i)
  k.box(0.307, 0.866, 0.104, 0.152, 0.081, 0.011, cream)
}

export function tindalls(k: Kit, w: number) {
  const blue = '#202f43'
  lining(k, w, top, 6.8, '#e4ddd2', '#a39b8e')
  for (const [i, x] of [-7.6, -5.65, -3.7, 0.74, 3, 5.14, 7.25].entries())
    k.at(x, 0, -0.653, ((i % 3) - 1) * 0.187, () => easel(k, i))
  k.at(-1.028, 0, -4.788, 0, () => counter(k, 3.256, blue, oak))
  for (const x of [-6.114, 3.517, 6.658]) {
    k.at(x, 0, -6.526, 0, () => shelves(k, 3.064, blue, pigments))
    // Shallow horizontal drawers for large sheets, with sample boards above.
    k.box(x, 0.473, -3.283, 2.182, 0.946, 0.749, oak)
    for (let j = 0; j < 6; j++) {
      const y = 0.132 + 0.142 * j
      k.box(x, y, -2.898, 2.103, 0.128, 0.026, cream)
      k.box(x, y, -2.877, 0.356, 0.02, 0.039, iron)
      k.box(x + 0.491, 0.983 + 0.057 * j, -3.214, 0.738, 0.056, 0.493, pigments[j])
    }
    for (let i = -1; i <= 1; i++) {
      const u = x - 0.517 + i * 0.211
      k.cyl(u, 1.048, -3.149, 0.089, 0.075, 0.204, blue, 8)
      for (const s of [-1, 1]) {
        k.rod(u, 1.122, -3.149, u + s * 0.067, 1.373, -3.149, 0.013, oak, 5)
        k.cyl(u + s * 0.072, 1.408, -3.149, 0.019, 0.028, 0.087, pigments[i + 2 + s], 6, 0, 0, -s * 0.263)
      }
    }
  }
  for (const [i, x] of [-3.597, -1.824, 0.08].entries()) framedPrint(k, x, 1.698, -6.754, 1.483, 1.151, i + 1)
}
