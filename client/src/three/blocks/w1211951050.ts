import { bistro, counter as till, lining } from './displayJoinery'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// Narrow stone house between the pointed passage and Boots.
// https://nannamexico.com/locations/
// https://www.hrhretail.com/wp-content/uploads/2019/10/Cambridge-30-31-Petty-Cury-FINAL-October-2019.pdf#page=4
// https://www.visitcambridge.org/place-categories/street-food/
const stone = 'portland:#e6c9a2'
const dress = '#c3a87e'
const turquoise = '#66d9dc'
const steel = 'metal:#adaba8'
const iron = '#282126'
const wood = '#ba7541'
const sides = [-1, 1]
const letters = {
  font: 'Impact, Arial Black, sans-serif',
  weight: 900,
  tracking: 0.047,
  height: 1,
  border: false,
}

function casement(k: Kit, bottom: number, height: number) {
  const y = bottom + height / 2
  const top = bottom + height
  k.box(0, y, 0.099, 2.83, height, 0.074, iron)
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.693
    k.box(x, y, 0.161, 0.55, height - 0.088, 0.073, 'glass:#666869')
    k.box(x, y, 0.218, 0.023, height, 0.05, '#dfd8c9')
    for (let j = 1; j < 5; j++) k.box(x, bottom + (j * height) / 5, 0.212, 0.59, 0.024, 0.058, '#e2d8cc')
  }
  for (let i = -2; i <= 2; i++) k.box(i * 0.693, y, 0.193, 0.158, height, 0.341, stone)
  k.box(0, top - height / 5, 0.184, 2.898, 0.114, 0.38, dress)
  k.box(0, bottom - 0.073, 0.194, 3.028, 0.146, 0.422, dress)
  k.box(0, top + 0.088, 0.193, 3.107, 0.176, 0.441, dress)
  k.box(0, top + 0.207, 0.24, 3.256, 0.076, 0.511, stone)
}

function counter(k: Kit, x: number) {
  k.box(x, 0.959, 0.236, 0.926, 0.081, 0.323, wood)
  for (const s of sides) {
    k.box(x + s * 0.383, 0.49, 0.23, 0.067, 0.921, 0.093, wood)
    k.box(x + s * 0.137, 0.328, 0.157, 0.049, 0.639, 0.061, iron, 0, 0, s * 0.08)
  }
  k.box(x, 0.667, 0.163, 0.389, 0.067, 0.18, '#ce9860')
  k.box(x, 0.248, 0.148, 0.314, 0.041, 0.051, iron)
  k.cyl(x + 0.262, 1.116, 0.262, 0.049, 0.06, 0.237, '#af2823')
  k.cyl(x + 0.262, 1.268, 0.262, 0.015, 0.042, 0.068, '#fc6b35')
  k.rod(x, 2.496, 0.229, x, 2.203, 0.229, 0.012, iron)
  k.cyl(x, 2.201, 0.229, 0.047, 0.071, 0.116, 'metal:#c37a3f')
  k.ball(x, 2.074, 0.229, 0.066, 0.094, 0.066, '!#ffcb6b')
}

function burritoBar(k: Kit) {
  lining(k, 4.056, 2.471, 6.39, '#e5bb85', '#9c7455')
  k.box(0, 1.236, -6.297, 3.885, 2.471, 0.08, turquoise)
  for (const s of sides) {
    k.at(s * 1.415, 0, -1.952, Math.PI / 2, () => bistro(k, wood, s < 0 ? '#dd5376' : turquoise))
    for (const z of [-1.625, -2.313]) k.box(s * 1.82, 1.459, z, 0.053, 0.816, 0.659, iron)
    k.box(s * 1.776, 1.406, -1.954, 0.034, 0.659, 1.184, s < 0 ? '#e74f67' : turquoise)
  }
  const colours = ['#ef4659', turquoise, '#fac253', '#74a23f', '#f8e3b9']
  k.rod(-1.992, 2.427, -2.546, 1.992, 2.427, -2.546, 0.009, iron)
  for (let i = -6; i <= 6; i++) {
    const x = i * 0.301
    k.tri([x - 0.139, 2.427, -2.546], [x + 0.139, 2.427, -2.546], [x, 2.21, -2.546], colours[(i + 6) % 5])
  }
  k.at(0, 0, -4.295, 0, () => till(k, 3.443, '#a9572d', steel))
  for (const x of [-1.56, 0.331]) k.box(x, 1.153, -4.027, 0.034, 0.439, 0.036, steel)
  k.box(-0.615, 1.383, -4.202, 1.947, 0.043, 0.438, steel)
  k.box(-0.615, 1.15, -4.024, 1.845, 0.411, 0.008, 'plateGlass:#a5b8b1')
  for (const [i, colour] of ['#8bb45e', '#cc5530', '#ffbd4e', '#faf0c3', '#853e2f', '#588439'].entries()) {
    const x = -1.392 + i * 0.31
    k.box(x, 0.997, -4.249, 0.299, 0.121, 0.386, steel)
    k.box(x, 1.064, -4.244, 0.268, 0.034, 0.349, colour)
    k.rod(x, 1.074, -4.278, x + 0.087, 1.21, -4.399, 0.012, iron)
  }
  for (const [i, word] of ['BURRITOS', 'TACOS', 'NACHOS'].entries()) {
    const x = (i - 1) * 1.17
    k.box(x, 1.736, -6.162, 1.102, 0.877, 0.073, iron)
    k.sign(x, 1.955, -6.11, 0.962, 0.205, word, iron, colours[i], 0, letters)
    for (let j = 0; j < 4; j++)
      k.box(x - 0.061 * (j % 2), 1.749 - j * 0.092, -6.119, 0.783 - 0.122 * (j % 2), 0.032, 0.008, '#ecd6af')
  }
}

export default {
  id: 'w1211951050',
  shopOpenings: [{ from: [202.44, -134.89], to: [206.81, -136.53], span: [0.064, 0.936], head: 2.61 }],
  name: '29 Petty Cury · Nanna México',
  view: [206.37, -131.56, 204.63, -135.71, 2.88],
  wall: stone,
  roof: 'slate:#797573',
  facade(k, { w, h, z }) {
    if (z < -137) return false
    k.box(0, (h + 3.63) / 2, 0.024, w, h - 3.63, 0.099, stone)
    casement(k, 3.96, 1.97)
    casement(k, 6.93, 1.609)
    k.box(0, h - 0.081, 0.105, w, 0.162, 0.292, dress)
    k.box(0, h, 0.126, w, 0.078, 0.394, stone)
    k.box(0, 3.135, 0.112, w, 1.13, 0.241, '#46444a')
    k.at(0, 0.148, 0.231, 0, () => burritoBar(k))
    k.box(0, 3.664, 0.186, w, 0.091, 0.392, dress)
    k.box(0, 0.074, 0.219, w - 0.491, 0.148, 0.458, '#877768')
    for (const s of sides) {
      k.box(s * (w / 2 - 0.143), 1.841, 0.213, 0.286, 3.682, 0.439, '#555054')
      k.box(s * 0.997, 1.39, 0.348, 0.064, 2.578, 0.191, iron)
      k.box(s * 0.488, 1.389, 0.287, 0.947, 2.446, 0.009, 'plateGlass:#97abb7')
      k.box(s * 0.482, 0.258, 0.333, 0.948, 0.216, 0.058, iron)
      k.rod(s * 0.131, 0.892, 0.434, s * 0.131, 1.46, 0.434, 0.024, steel)
      for (const y of [0.918, 1.435]) k.box(s * 0.131, y, 0.377, 0.042, 0.052, 0.12, steel)
      k.box(s * 1.53, 1.369, 0.318, 1.062, 2.453, 0.009, 'plateGlass:#97abb7')
      k.at(0, 0.113, -0.287, 0, () => counter(k, s * 1.522))
    }
    k.box(0, 1.38, 0.319, 0.052, 2.567, 0.087, iron)
    k.sign(-1.527, 1.704, 0.414, 0.901, 0.207, 'BIG ASS', iron, '#ff619d', 0, letters)
    k.sign(-1.527, 1.493, 0.414, 0.901, 0.216, 'BURRITO', iron, '#ff619d', 0, letters)
    k.sign(1.528, 1.641, 0.414, 0.818, 0.263, 'TACOS', turquoise, iron, 0, letters)
    k.box(0, 2.902, 0.293, w - 0.52, 0.634, 0.288, turquoise)
    k.sign(0, 2.896, 0.448, 3.087, 0.524, 'NANNA MEXICO', turquoise, iron, 0, letters)
    for (const y of [2.581, 3.231]) k.box(0, y, 0.305, w - 0.494, 0.043, 0.323, iron)
    k.at(-1.946, 3.53, 0.873, Math.PI / 2, () => {
      k.box(0, 0, 0, 0.904, 0.78, 0.155, turquoise)
      for (const s of sides) {
        const angle = s < 0 ? Math.PI : 0
        k.sign(0, 0.127, s * 0.089, 0.642, 0.257, 'NANNA', turquoise, iron, angle, letters)
        k.sign(0, -0.127, s * 0.089, 0.642, 0.257, 'MEXICO', turquoise, iron, angle, letters)
      }
    })
    return true
  },
} satisfies BuildingDetail
