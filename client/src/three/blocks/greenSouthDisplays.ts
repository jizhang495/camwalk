import type { Kit } from '../kit'
import { cream, brass, iron } from '../GreenSouth'
import { counter, lining, shelves } from './displayJoinery'
import { foldedTable, garments, pendant, taperedRoom } from './greenStreetFittings'

const timber = 'weatheredOak:#95603f'

// Keep the little shop to the right of the flat's own green door.
export function gifts(k: Kit) {
  k.at(0.681, 0.154, 0.016, 0, () => {
    lining(k, 5.009, 2.518, 4.29, 'plaster:#d3b390', 'weatheredOak:#755440')
    const boxes = ['#b97451', '#487876', '#c49a61', '#efdebd', '#954439']
    k.at(-0.568, 0, -4.061, 0, () => shelves(k, 3.417, timber, boxes, 5))
    k.at(2.259, 0, -2.55, -Math.PI / 2, () => shelves(k, 2.113, timber, boxes.slice(1)))
    k.at(-0.114, 0, -2.898, -0.069, () => counter(k, 2.172, '#4d6f68', timber))
    for (const x of [-1.723, 0.578]) pendant(k, x, -1.36, 2.518, 1.853, '#b76543')
  })

  // Wide tabletop behind the bunting, with lamps on either end and an
  // assortment of glazed stoneware, jewellery trees and ribboned parcels.
  for (const x of [-1.426, 1.426]) {
    for (const z of [-0.145, -0.664]) k.box(x, 0.467, z, 0.079, 0.626, 0.079, timber)
    k.cyl(x, 0.866, -0.369, 0.105, 0.115, 0.079, brass, 12)
    k.cyl(x, 1.037, -0.369, 0.023, 0.023, 0.349, brass, 8)
    k.cyl(x, 1.248, -0.369, 0.122, 0.201, 0.244, 'light:#ffdfa3', 14)
    k.box(x * 0.664, 1.099, -0.546, 0.019, 0.553, 0.024, brass)
    k.box(x * 0.664, 1.368, -0.546, 0.412, 0.018, 0.027, brass)
    for (const s of [-1, 1]) {
      const u = x * 0.664 + s * 0.097
      for (const j of [-1, 1]) k.rod(u, 1.167, -0.51, u + j * 0.07, 1.364, -0.54, 0.006, brass, 5)
      k.ball(u, 1.146, -0.509, 0.026, 0.047, 0.019, s < 0 ? '#3e7b72' : '#ae5041')
    }
  }
  k.box(0, 0.794, -0.366, 3.262, 0.072, 0.705, timber)
  k.box(0, 0.414, -0.366, 3.167, 0.045, 0.66, timber)
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 0.37
    const colour = ['#3b7268', '#c47353', '#c4ae7e', '#f0d6b4'][i % 4]
    k.box(x, 0.542, -0.292, 0.325, 0.212, 0.337, colour)
    k.box(x, 0.642, -0.292, 0.335, 0.055, 0.349, colour)
    k.box(x, 0.555, -0.292, 0.039, 0.241, 0.357, cream)
    const u = x * 0.724
    const h = i % 2 ? 0.298 : 0.159
    k.cyl(u, 0.83 + h * 0.39, -0.178, 0.119, 0.083, h * 0.78, colour, 10)
    k.cyl(u, 0.83 + h * 0.89, -0.178, 0.059, 0.119, h * 0.22, colour, 10)
    k.cyl(u, 0.865 + h, -0.178, 0.064, 0.053, 0.073, colour, 10)
    k.cyl(u, 0.901 + h, -0.178, 0.049, 0.049, 0.004, '#493a30', 10)
  }
}

export function boutique(k: Kit) {
  taperedRoom(k, [-1.957, 1.94], [-2.401, 1.279], 6.956, 2.53, 'plaster:#ece3d9', 'weatheredOak:#b99472')
  const linen = ['#e2cbb4', '#7c9187', '#56505a', '#374545', '#b88c68', '#807068', '#33333b']
  k.at(-1.686, 0, -2.678, 1.506, () => garments(k, linen))
  k.at(1.172, 0, -2.419, -1.667, () => garments(k, linen.slice(2)))
  k.at(-0.494, 0, -3.408, 0.168, () => foldedTable(k, linen))
  k.at(-0.198, 0, -5.434, -0.139, () => counter(k, 1.987, '#959683', timber))
  k.box(-0.33, 1.656, -6.911, 1.901, 0.77, 0.059, '#343842')
  k.sign(-0.33, 1.656, -6.873, 1.672, 0.488, 'OSKA', 'transparent', cream, 0, { tracking: 0.073 })
  for (const x of [-1.134, 0.929]) pendant(k, x, -1.301, 2.53, 1.929, '#695e51')
  for (const z of [-2, -4.519, -6.012]) {
    k.box(-0.316, 2.506, z, 2.897, 0.047, 0.063, iron)
    for (const x of [-1.47, 0, 0.826]) k.cyl(x, 2.429, z, 0.061, 0.073, 0.112, 'light:#ffe0b7', 8)
  }
}

function barbecue(k: Kit) {
  const copper = 'metal:#b06c48'
  k.box(0, 0.739, 0, 1.237, 0.082, 0.96, timber)
  k.box(0, 0.362, 0, 0.575, 0.72, 0.578, iron)
  for (const s of [-1, 1]) {
    const x = s * 0.864
    k.box(x, 0.211, 0, 0.407, 0.422, 1.143, timber)
    k.box(x, 0.453, 0, 0.48, 0.079, 1.156, '#674234')
    k.box(x + s * 0.207, 0.72, 0, 0.097, 0.542, 1.154, '#674234', 0, 0, -s * 0.152)
    for (const j of [-1, 1]) {
      const z = j * 0.259
      k.cyl(s * 0.442, 0.799, z, 0.093, 0.084, 0.036, cream, 10)
      k.cyl(s * 0.25, 0.826, z, 0.071, 0.041, 0.093, '#8f9d92', 8)
      k.cyl(s * 0.25, 0.874, z, 0.062, 0.062, 0.012, s === j ? '#b35032' : '#6c8547', 8)
    }
  }
  k.cyl(0, 0.796, 0, 0.231, 0.231, 0.032, 'metal:#9e9b92', 14)
  k.cyl(0, 0.813, 0, 0.203, 0.203, 0.008, iron, 14)
  for (let i = -2; i <= 2; i++) k.box(i * 0.062, 0.821, 0, 0.014, 0.007, 0.392 - 0.023 * i * i, 'metal:#9e9b92')
  // Telescoping copper extraction hood over each table grill.
  k.cyl(0, 2.315, 0, 0.104, 0.104, 0.401, iron, 12)
  k.cyl(0, 1.907, 0, 0.077, 0.077, 0.428, copper, 12)
  k.cyl(0, 1.652, 0, 0.079, 0.196, 0.119, copper, 12)
  k.cyl(0, 1.587, 0, 0.198, 0.198, 0.024, iron, 12)
  k.cyl(0, 1.572, 0, 0.179, 0.179, 0.018, 'light:#f8bd7b', 12)
}

export function koreanRestaurant(k: Kit) {
  lining(k, 11.524, 2.516, 7.116, 'plaster:#b78b62', 'weatheredOak:#604437')
  for (const x of [-4.212, -1.237, 1.738]) {
    for (const z of [-1.138, -3.413]) k.at(x, 0, z, 0, () => barbecue(k))
    k.box(x, 2.426, -3.263, 0.321, 0.179, 6.153, iron)
    k.box(x, 1.041, -7.036, 2.939, 2.08, 0.079, '#532d22')
    for (let j = -6; j <= 6; j++) k.box(x + j * 0.209, 1.044, -6.942, 0.072, 2.088, 0.117, timber)
  }
  k.at(0.739, 0, -5.462, 0, () => counter(k, 4.952, timber, iron))
  k.box(-0.056, 1.608, -6.844, 2.11, 0.792, 0.091, iron)
  k.sign(-0.056, 1.608, -6.791, 1.781, 0.557, 'YORI', 'transparent', cream)
  for (const x of [-1.188, 0.234, 1.656]) pendant(k, x, -5.358, 2.516, 1.813, '#763128')
  k.at(4.897, 0, -4.063, -0.39, () => counter(k, 1.388, '#6c392a', iron))
  k.at(-4.205, 0, -5.552, 0, () => barbecue(k))
}
