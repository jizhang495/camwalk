import { counter, lining, shelves } from '../blocks/displayJoinery'
import { framedPrint, mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { quad } from './millPanels'

const oak = '#aa784e',
  pewter = 'metal:#96969a',
  linen = '#f3e8d3',
  cloth = ['#385672', '#b45740', '#dec48b', '#758357', '#483447', '#e4dbd2', '#8da7ad']

// Each coat is seen edge-on, with a turned sleeve and sloping shoulder.
function rail(k: Kit, w: number, shift: number) {
  k.box(0, 1.67, 0, w, 0.025, 0.025, pewter)
  for (const s of [-1, 1]) {
    const u = s * (w / 2 - 0.016)
    k.box(u, 0.83, 0, 0.031, 1.66, 0.031, pewter)
    k.box(u, 0.045, 0, 0.055, 0.09, 0.518, '#4e4845')
  }
  const n = Math.floor((w - 0.09) / 0.144)
  for (let j = 0; j < n; j++) {
    const x = ((j + 0.5) / n - 0.5) * (w - 0.09),
      tint = cloth[(Math.floor(j / 3) + j + shift) % cloth.length],
      h = 0.63 + 0.08 * ((j + shift) % 5)
    panel(k, x, 1.601, 0.011, 0.016, 0.133, pewter)
    k.box(x, 1.524 - h / 2, 0, 0.132, h, 0.371, tint)
    quad(
      k,
      [x - 0.055, 1.218, 0.295],
      [x + 0.053, 1.218, 0.295],
      [x + 0.043, 1.527, 0.176],
      [x - 0.029, 1.527, 0.176],
      tint
    )
    if (j % 4 === 1) panel(k, x, 1.32, 0.292, 0.056, 0.093, linen)
  }
}

function gifts(k: Kit) {
  k.box(0, 0.28, 0, 1.38, 0.56, 0.483, oak)
  for (const y of [0.592, 0.958, 1.295]) k.box(0, y, 0, 1.43, 0.047, 0.497, oak)
  for (const x of [-0.66, 0.66]) k.box(x, 0.929, 0, 0.052, 0.712, 0.467, oak)
  panel(k, 0, 0.946, 0.236, 1.32, 0.687, 'plateGlass:#d9e5ea')
  for (let j = 0; j < 6; j++) {
    const x = (j - 2.5) * 0.207
    const h = 0.15 + (j % 3) * 0.045
    k.cyl(x, 0.616 + h / 2, 0, 0.048, 0.091, h, cloth[j], 8)
    k.cyl(x, 0.633 + h, 0, 0.054, 0.042, 0.034, cloth[j], 8)
    k.cyl(x, 0.991, 0.055, 0.094, 0.082, 0.018, linen, 8)
    k.cyl(x, 1.045, 0.055, 0.064, 0.04, 0.09, j % 2 ? linen : '#91a9ab', 8)
  }
  framedPrint(k, -0.163, 1.543, -0.11, 0.607, 0.45, 2)
}

// The charity's own photos show a cabinet of gifts and a wooden till.
// Leave the return clear for the sightline round the Hope Street corner.
// https://www.arhc.org.uk/shops/detail/mill-road-cambridge/
export function arthurRank(k: Kit, w: number, h: number) {
  const d = 7.7,
    cream = '#e4d9c7'
  k.box(w / 2, -0.025, -d / 2, w + 0.14, 0.05, d, '#a58361')
  k.box(w / 2, h + 0.025, -d / 2, w + 0.14, 0.05, d, cream)
  k.box(w / 2, h / 2, -d, w + 0.14, h, 0.08, '#b4ad92')
  k.box(0, h / 2, -d / 2, 0.065, h, d, cream)
  k.box(w, h / 2, -(d + 2.68) / 2, 0.065, h, d - 2.68, cream)
  for (const x of [w / 4, (3 * w) / 4]) k.box(x, h - 0.024, -3.75, 0.12, 0.048, 5.57, 'light:#fff2de')
  k.at(1.1, 0, -0.587, 0, () => gifts(k))
  k.box(2.9, 0.185, -0.648, 1.58, 0.37, 0.73, linen)
  k.at(2.9, 0, -0.879, 0, () => {
    mannequin(k, -0.403, '#813b56', true, 0.37)
    mannequin(k, 0.352, '#324354', false, 0.37)
  })
  k.at(0.4, 0, -3.6, Math.PI / 2, () => rail(k, 3.55, 3))
  k.at(w / 2, 0, -3.44, -0.23, () => rail(k, 2.05, 1))
  k.at(w - 0.46, 0, -3.861, -Math.PI / 2, () => rail(k, 1.58, 2))
  k.at(1.59, 0, -7.415, 0, () => shelves(k, 2.86, oak, cloth))
  k.at(w - 1.89, 0, -6.28, 0, () => counter(k, 2.55, oak, '#644431'))
  framedPrint(k, w - 1.91, 1.661, -7.65, 1.25, 0.87, 0)
}

function teddy(k: Kit, x: number, y: number, z: number) {
  const fur = '#b7864b'
  k.ball(x, y + 0.162, z, 0.139, 0.164, 0.108, fur)
  k.ball(x, y + 0.352, z, 0.145, 0.123, 0.114, fur)
  for (const s of [-1, 1]) {
    k.ball(x + s * 0.109, y + 0.444, z, 0.053, 0.051, 0.037, fur)
    k.ball(x + s * 0.05, y + 0.368, z + 0.107, 0.014, 0.014, 0.012, '#29201c')
    k.ball(x + s * 0.106, y + 0.063, z + 0.094, 0.063, 0.063, 0.084, fur)
    k.rod(x + s * 0.105, y + 0.204, z, x + s * 0.175, y + 0.117, z + 0.04, 0.052, fur, 6)
  }
  k.ball(x, y + 0.316, z + 0.105, 0.054, 0.043, 0.031, linen)
  k.ball(x, y + 0.327, z + 0.136, 0.018, 0.014, 0.015, '#39291b')
  k.box(x, y + 0.244, z, 0.197, 0.046, 0.194, '#a92d38')
}

// No. 258 has a particularly narrow pane beside the main display.
export function childrensSociety(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w - 0.08, h, 8.56, '#e8dfcf', '#877461'))
  k.box(0.55, 0.332, -0.406, 0.76, 0.664, 0.563, '#cbc7bd')
  teddy(k, 0.59, 0.664, -0.38)
  for (let i = 0; i < 6; i++)
    k.box(1.451, 0.407 + 0.059 * i, -0.46, 0.362, 0.057, 0.265, cloth[i], 0, i % 2 ? -0.12 : 0.083)
  k.box(1.932, 0.19, -0.497, 1.538, 0.38, 0.614, linen)
  k.at(2.235, 0, -0.702, 0, () => mannequin(k, -0.055, '#347a78', true, 0.38))
  k.at(0.47, 0, -3.24, Math.PI / 2, () => rail(k, 3.44, 2))
  k.at(w - 0.45, 0, -4.21, -Math.PI / 2, () => rail(k, 3.97, 4))
  k.at(2.06, 0, -3.186, -0.355, () => rail(k, 1.383, 0))
  k.at(1.36, 0, -8.26, 0, () => shelves(k, 2.41, '#977555', cloth, 5))
  k.at(w - 1.6, 0, -6.93, 0, () => counter(k, 2.36, '#5a6874', oak))
  framedPrint(k, w - 1.49, 1.68, -8.511, 1.48, 0.897, 1)
}
