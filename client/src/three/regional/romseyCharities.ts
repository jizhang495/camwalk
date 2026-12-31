import { counter, lining, shelves } from '../blocks/displayJoinery'
import { framedPrint, mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { quad } from './millPanels'
import { bead, cup } from './shopProps'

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
  k.box(0, 0.275, 0, 1.38, 0.55, 0.483, oak)
  for (const y of [0.56, 0.95, 1.295]) {
    quad(k, [-0.71, y, 0.25], [0.71, y, 0.25], [0.71, y, -0.25], [-0.71, y, -0.25], oak)
    panel(k, 0, y - 0.018, 0.25, 1.42, 0.036, oak)
  }
  for (const x of [-0.66, 0.66]) panel(k, x, 0.929, 0.253, 0.052, 0.712, oak)
  panel(k, 0, 0.946, 0.236, 1.32, 0.687, 'plateGlass:#d9e5ea')
  for (let j = 0; j < 3; j++) {
    const x = (j - 1) * 0.379
    const h = 0.18 + j * 0.045
    cup(k, x, 0.56 + h / 2, 0, 0.045, 0.106, h, cloth[j])
    cup(k, x, 0.58 + h, 0, 0.06, 0.045, 0.04, cloth[j])
    cup(k, x, 1.024, 0.055, 0.098, 0.052, 0.148, j % 2 ? linen : '#91a9ab')
  }
  panel(k, -0.163, 1.52, -0.11, 0.607, 0.45, oak)
  panel(k, -0.163, 1.52, -0.1, 0.551, 0.399, linen)
  panel(k, -0.163, 1.52, -0.09, 0.487, 0.321, '#a1b6ae')
  k.tri([-0.406, 1.36, -0.08], [0.08, 1.36, -0.08], [-0.14, 1.593, -0.08], '#546d71')
}

// The charity's own photos show a cabinet of gifts and a wooden till.
// Leave the return clear for the sightline round the Hope Street corner.
// https://www.arhc.org.uk/shops/detail/mill-road-cambridge/
export function arthurRank(k: Kit, w: number, h: number) {
  const d = 7.7,
    cream = '#e4d9c7'
  quad(k, [0, 0, 0], [w, 0, 0], [w, 0, -d], [0, 0, -d], '#a58361')
  quad(k, [0, h, -d], [w, h, -d], [w, h, 0], [0, h, 0], cream)
  panel(k, w / 2, h / 2, -d, w, h, '#b4ad92')
  quad(k, [0, 0, 0], [0, 0, -d], [0, h, -d], [0, h, 0], cream)
  quad(k, [w, 0, -d], [w, 0, -2.68], [w, h, -2.68], [w, h, -d], cream)
  for (const x of [w / 4, (3 * w) / 4]) {
    const y = h - 0.024
    quad(
      k,
      [x - 0.06, y, -6.54],
      [x + 0.06, y, -6.54],
      [x + 0.06, y, -0.96],
      [x - 0.06, y, -0.96],
      'light:#fff2de'
    )
  }
  k.at(1.1, 0, -0.587, 0, () => gifts(k))
  k.box(2.9, 0.185, -0.648, 1.58, 0.37, 0.73, linen)
  // A flared dress and a jacket on two turned dress forms.
  for (const s of [-1, 1]) {
    const tint = s < 0 ? '#813b56' : '#324354'
    k.at(2.9 + s * 0.38, 0.37, -0.664, s * 0.19, () => {
      cup(k, 0, 0.02, 0, 0.117, 0.157, 0.04, oak)
      cup(k, 0, 0.48, 0, 0.019, 0.019, 0.88, pewter, 4)
      const hem = s < 0 ? 0.519 : 0.84
      cup(k, 0, (1.03 + hem) / 2, 0, 0.145, s < 0 ? 0.249 : 0.192, 1.03 - hem, tint, 6)
      cup(k, 0, 1.207, 0, 0.207, 0.145, 0.354, tint, 6)
      cup(k, 0, 1.426, 0, 0.064, 0.207, 0.084, tint, 6)
      bead(k, 0, 1.48, 0, 0.063, 0.084, 0.063, oak)
      if (s < 0) cup(k, 0, 1.031, 0, 0.154, 0.158, 0.029, oak, 6)
      else k.tri([-0.098, 1.385, 0.181], [0, 1.115, 0.148], [0.098, 1.385, 0.181], linen)
    })
  }
  // Side-on coats share their dark backing, with individual hems and sloped shoulders.
  for (const [x, z, yaw, span] of [
    [0.4, -3.6, Math.PI / 2, 3.55],
    [w / 2, -3.44, -0.23, 2.05],
    [w - 0.46, -3.861, -Math.PI / 2, 1.58],
  ]) {
    k.at(x, 0, z, yaw, () => {
      k.box(0, 1.13, 0, span, 0.68, 0.37, '#433e46')
      for (const u of [-span / 2, span / 2]) panel(k, u, 0.834, 0, 0.038, 1.668, pewter)
      panel(k, 0, 1.655, 0, span, 0.029, pewter)
      const n = Math.round(span / 0.22)
      for (let j = 0; j < n; j++) {
        const u = (j / n - 0.5) * span,
          v = u + span / n - 0.013,
          y = 0.56 + (j % 4) * 0.065
        const tint = cloth[(j * 3) % cloth.length]
        panel(k, (u + v) / 2, (y + 1.43) / 2, 0.21, v - u, 1.43 - y, tint)
        quad(k, [u, 1.43, 0.21], [v, 1.43, 0.21], [v, 1.65, 0], [u, 1.65, 0], tint)
      }
    })
  }
  panel(k, 1.59, 1.05, -7.615, 2.86, 2.1, oak)
  for (const y of [0.16, 0.64, 1.12, 1.6]) {
    panel(k, 1.59, y, -7.35, 2.86, 0.045, oak)
    quad(k, [0.16, y, -7.35], [3.02, y, -7.35], [3.02, y, -7.615], [0.16, y, -7.615], oak)
    for (let i = 0; i < 5; i++) panel(k, 0.49 + i * 0.55, y + 0.184, -7.38, 0.51, 0.34, cloth[i])
  }
  panel(k, w - 1.91, 1.661, -7.65, 1.25, 0.87, oak)
  panel(k, w - 1.91, 1.661, -7.64, 1.13, 0.76, linen)
  panel(k, w - 1.91, 1.661, -7.63, 0.98, 0.62, '#acbec8')
  panel(k, w - 1.91, 1.477, -7.62, 0.98, 0.25, '#546d71')
  k.tri([w - 1.98, 1.602, -7.61], [w - 1.69, 1.602, -7.61], [w - 1.98, 1.887, -7.61], linen)
  k.at(w - 1.89, 0, -6.28, 0, () => {
    k.box(0, 0.45, 0, 2.48, 0.9, 0.59, oak)
    k.box(0, 0.923, 0, 2.55, 0.046, 0.65, '#644431')
    k.box(0.55, 1.059, 0, 0.31, 0.23, 0.18, '#302e2c')
    panel(k, 0.55, 1.09, 0.094, 0.197, 0.067, '#607d82')
  })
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
