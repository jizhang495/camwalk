import { counter } from '../blocks/displayJoinery'
import { brassPendant } from '../blocks/stAndrewBar'
import type { Kit } from '../kit'
import { hillsRoom, pastryCase, pendant } from './hillsShopRooms'
import { bead, bistro, cup } from './shopProps'

const dark = '#2f2523'
const oak = '#b8804b'
const walnut = '#704332'
const linen = '#f3e4cc'
const brass = 'metal:#c59c55'
const steel = 'metal:#bcbfbb'
const green = '#38574a'
const red = '#85253d'

function fern(k: Kit, u: number, y: number, z: number) {
  cup(k, u, y + 0.119, z, 0.147, 0.102, 0.238, '#ab603e', 7)
  for (let i = 0; i < 7; i++) {
    k.at(u, y + 0.199, z, (2 * Math.PI * i) / 7, () => {
      const h = i % 2 ? 0.28 : 0.41
      const leaf = i % 3 ? '#637634' : '#97a454'
      k.tri([0, 0, 0], [0.126, h, -0.067], [0.126, h, 0.067], leaf)
      k.tri([0.126, h, 0.067], [0.126, h, -0.067], [0.286, h - 0.103, 0], leaf)
    })
  }
}

// Nos 36–38. The narrower room occupies the projecting northern bay.
// The opening positions follow the street survey. The arrangement of
// green upholstery, oak tables and plants is inferred from visitor photos.
// https://www.thefork.co.uk/restaurant/golpo-bengal-cafe-restaurant-r818986
function golpo(k: Kit, w: number) {
  const narrow = w < 4
  hillsRoom(k, w - 0.131, 3.047, 5.95, '#d6b48e', '#8a623f', 0.094)
  k.box(w / 2, 0.522, -5.901, w - 0.34, 1.044, 0.08, green)
  k.box(w / 2, 1.067, -5.825, w - 0.318, 0.049, 0.244, walnut)
  for (let i = 0; i < (narrow ? 2 : 4); i++) {
    const x = i % 2 ? w - 0.638 - (i >> 1) * 0.717 : 0.649 + (i >> 1) * 0.717
    fern(k, x, 1.091, -5.803)
  }
  for (const x of narrow ? [1.971] : [1.456, 3.941])
    for (const z of [-1.286, -3.586]) {
      k.at(x, 0, z, 0, () => {
        bistro(k, oak, green)
        pendant(k, 3.047, brass)
        cup(k, -0.125, 0.795, -0.036, 0.134, 0.081, 0.09, brass, 8)
        cup(k, -0.125, 0.85, -0.036, 0.099, 0.127, 0.024, '#b96525', 8)
      })
    }
  if (narrow) return
  k.sign(3.338, 1.986, -5.94, 2.194, 0.586, 'GOLPO', green, linen, 0, { font: 'Georgia,serif' })
  k.at(4.049, 0, -4.976, 0, () => counter(k, 3.257, green, oak))
  k.box(5.995, 0.463, -1.449, 0.49, 0.926, 1.669, walnut)
  for (const z of [-0.916, -1.456, -1.996]) fern(k, 5.995, 0.926, z)
}

// No. 40. Maroon sign, lettering and canopy from N Chadwick, 5 October 2013.
// https://www.geograph.org.uk/photo/3758323
function costa(k: Kit, w: number) {
  hillsRoom(k, w - 0.055, 3.04, 5.796, '#e4c89c', '#83776b', 0.055)
  k.box(w / 2, 3.313, 0.118, w - 0.09, 0.916, 0.24, red)
  k.sign(w / 2, 3.33, 0.244, 2.184, 0.657, 'COSTA', red, linen, 0, { border: false, weight: 800 })
  k.box(w / 2, 2.787, 0.642, w - 0.325, 0.067, 1.127, red, 0.193)
  k.box(w / 2, 2.624, 1.19, w - 0.325, 0.128, 0.065, red)
  for (const x of [0.262, w - 0.262]) k.rod(x, 2.369, 0.08, x, 2.66, 1.15, 0.019, dark)
  k.at(4.456, 0, -1.633, -0.33, () => pastryCase(k, 1.764, 'slices'))
  k.at(3.961, 0, -3.895, 0, () => {
    counter(k, 3.496, red, walnut)
    k.box(-0.455, 1.011, 0, 1.141, 0.139, 0.516, steel)
    k.box(-0.455, 1.235, -0.17, 1.141, 0.33, 0.151, dark)
    k.box(-0.455, 1.419, 0, 1.168, 0.13, 0.542, steel)
    for (const x of [-0.702, -0.25]) {
      k.cyl(x, 1.305, 0.063, 0.071, 0.049, 0.118, dark, 7)
      k.rod(x, 1.285, 0.067, x + 0.134, 1.262, 0.269, 0.016, dark)
      k.cyl(x, 1.587, 0, 0.146, 0.091, 0.209, '#593321', 8)
      k.cyl(x, 1.702, 0, 0.15, 0.15, 0.021, dark, 8)
    }
    for (let i = 0; i < 3; i++) {
      const x = 1.142 + i * 0.139
      k.cyl(x, 1.113, 0.062, 0.06, 0.047, 0.346, red, 7)
      k.cyl(x, 1.29, 0.062, 0.062, 0.062, 0.029, linen, 7)
    }
  })
  for (const z of [-2.753, -4.445])
    k.at(1.175, 0, z, 0, () => {
      bistro(k, oak, red)
      brassPendant(k, 3.04, red)
    })
}

// No. 42. The 2016 frontage shows the previous bookshop. Keep its pale
// frames and low brick base. The counter and rice dishes are estimates.
// https://www.geograph.org.uk/photo/5214467
// https://africfoodrestaurant.co.uk/?page_id=1032
function africfood(k: Kit, w: number) {
  const teal = '#146465'
  hillsRoom(k, w - 0.075, 3.014, 6.735, '#ecc799', '#866044', 0.452)
  k.box(2.356, 0.215, 0.021, 3.429, 0.43, 0.047, 'brick:#865742')
  k.box(2.356, 0.449, 0.043, 3.468, 0.036, 0.075, linen)
  k.box(w / 2, 1.5, -6.67, w - 1.15, 3, 0.104, teal)
  k.sign(3.221, 2.051, -6.612, 2.384, 0.545, 'AFRICFOOD', teal, '#ffd17a', 0, { border: false })
  k.sign(3.221, 1.627, -6.612, 1.401, 0.215, 'OUNJE ADUN', teal, linen, 0, { border: false })
  // Hot trays and raised sneeze guard, with a coloured band along the bar.
  k.at(3.36, 0, -4.959, 0, () => {
    counter(k, 4.116, teal, walnut)
    for (let i = 0; i < 11; i++) {
      const x = (i - 5) * 0.341
      k.box(x, 0.611, 0.323, 0.21, 0.21, 0.023, i % 2 ? '#db9c48' : '#bd5533', 0, 0, Math.PI / 4)
    }
    for (const [i, colour] of ['#e79235', '#954023', '#758338', '#d26728'].entries()) {
      const x = -1.528 + i * 0.529
      k.box(x, 0.987, 0, 0.466, 0.096, 0.438, steel)
      k.box(x, 1.039, 0, 0.423, 0.018, 0.395, colour)
      k.rod(x + 0.108, 1.053, 0.047, x + 0.17, 1.191, -0.187, 0.012, steel)
    }
    for (const x of [-1.864, 0.428]) k.box(x, 1.156, 0.256, 0.037, 0.432, 0.038, brass)
    k.box(-0.718, 1.226, 0.252, 2.29, 0.272, 0.01, 'plateGlass:#bfd5db')
    k.box(-0.718, 1.368, 0.25, 2.343, 0.03, 0.04, brass)
  })
  for (const [x, z] of [
    [1.734, -1.356],
    [1.924, -3.285],
    [4.695, -3.081],
  ])
    k.at(x, 0, z, 0, () => {
      bistro(k, walnut, '#ad4e2e')
      cup(k, -0.09, 0.773, -0.047, 0.153, 0.103, 0.046, linen, 8)
      cup(k, -0.09, 0.826, -0.047, 0.091, 0.132, 0.06, '#e58a38', 8)
      for (const s of [-1, 1]) bead(k, -0.09 + s * 0.056, 0.862, -0.047, 0.04, 0.036, 0.04, '#8b3821')
      // Broad woven pendant shade and contrast bands.
      k.rod(0, 3.012, 0, 0, 2.326, 0, 0.013, dark)
      k.cyl(0, 2.192, 0, 0.103, 0.246, 0.286, '#c9904c', 10)
      k.cyl(0, 2.067, 0, 0.232, 0.249, 0.036, teal, 10)
      k.cyl(0, 2.042, 0, 0.226, 0.226, 0.021, 'light:#ffe49c', 10)
    })
  k.box(3.522, 0.448, -0.631, 0.716, 0.896, 0.477, teal)
  fern(k, 3.522, 0.896, -0.631)
}

export const hillsDining: Record<string, (k: Kit, w: number) => void> = {
  'w225443055-0': africfood,
  'w225443055-1': costa,
  'w225443055-2': golpo,
  'w225443055-3': golpo,
}

// No. 60. A baklava cabinet and two dining rooms round the separate
// stair entrance, with padded booths and brass inlay in the screens.
// https://cambridgefoodies.me.uk/2025/05/30/little-petra-jordanian-cuisine-on-hills-road-cambridge/
export function littlePetra(k: Kit) {
  // Origin at the south end of the entire gabled frontage.
  k.at(0.195, 0.044, 0, 0, () => hillsRoom(k, 12.883, 3.079, 6.758, '#d8b58c', '#735343', 1.361))
  k.at(15.012, 0.044, 0, 0, () => hillsRoom(k, 4.953, 3.079, 6.758, '#d8b58c', '#735343', 0.899))
  const booth = (x: number, z: number) => {
    k.at(x, 0.044, z, 0, () => {
      k.box(0, 0.359, 0, 0.086, 0.718, 0.584, brass)
      k.box(0, 0.739, 0, 0.783, 0.067, 1.24, '#423733')
      for (const s of [-1, 1]) {
        const u = 0.696 * s
        k.box(u, 0.216, 0, 0.52, 0.432, 1.45, walnut)
        k.box(u, 0.474, 0, 0.546, 0.101, 1.486, '#a15333')
        k.box(u + s * 0.236, 0.816, 0, 0.118, 0.637, 1.486, '#87432e')
        k.box(u + s * 0.236, 1.14, 0, 0.123, 0.025, 1.486, brass)
        k.cyl(0.164 * s, 0.817, 0.213, 0.121, 0.076, 0.09, linen, 9)
        k.cyl(0.164 * s, 0.864, 0.213, 0.113, 0.111, 0.013, s > 0 ? '#779145' : '#d49c5b', 9)
      }
      brassPendant(k, 3.079, brass)
    })
  }
  for (const x of [2.948, 5.41, 18.102]) {
    booth(x, -1.689)
    booth(x, -4.309)
  }
  booth(10.988, -4.312)
  k.at(10.784, 0.044, -1.418, 0, () => pastryCase(k, 2.72, 'baklava'))
  k.at(8.764, 0.044, -1.418, 0, () => counter(k, 1.322, walnut, linen))
  for (const x of [7.41, 16.509]) {
    k.box(x, 0.558, -3.064, 0.18, 1.034, 3.341, walnut)
    k.box(x, 2.288, -3.064, 0.193, 0.094, 3.341, walnut)
    for (let i = 0; i <= 5; i++) {
      const z = -1.419 - i * 0.656
      k.box(x, 1.623, z, 0.149, 1.256, 0.044, walnut)
      if (i < 5) k.box(x, 1.669, z - 0.33, 0.046, 0.336, 0.336, brass, Math.PI / 4)
    }
  }
  k.sign(5.903, 1.744, -6.737, 2.416, 0.571, 'Little Petra', walnut, linen, 0, { font: 'Georgia,serif' })
}
