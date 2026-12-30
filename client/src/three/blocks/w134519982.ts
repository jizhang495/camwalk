import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { opening, sheet } from './botolphMasonry'
import { bistro, counter, lining } from './displayJoinery'
import { both, brass, iron, ivory, lights, sill, step } from './peasHillFronts'
import { hostel, shopBay, shopLight } from './spaldingShops'
import type { BuildingDetail } from './types'

const id = 'w134519982'
const green = '#325347'
const stone = 'portland:#d3bd9f'
const oak = 'weatheredOak:#a97043'

// The caffè crosses the subtle bend in the hostel frontage. Keep the
// pastry case on the long wall and seating in the eastern return.
function caffe(k: Kit, h: number) {
  lining(k, 9.962, h, 4.73, '#decba7', 'weatheredOak:#866041')
  k.at(-2.55, 0, -3.173, 0, () => counter(k, 4.402, green, oak))
  k.box(-2.701, 0.345, -0.703, 3.961, 0.69, 0.865, green)
  k.box(-2.701, 1.653, -0.703, 4.011, 0.083, 0.915, oak)
  for (const s of both) k.box(-2.701 + s * 1.937, 1.154, -0.707, 0.054, 0.954, 0.874, brass)
  panel(k, -2.701, 1.152, -0.276, 3.86, 0.929, 'plateGlass:#aac1bf')
  for (let row = 0; row < 3; row++) {
    const y = 0.716 + 0.303 * row
    k.box(-2.701, y, -0.704, 3.951, 0.041, 0.868, ivory)
    k.box(-2.701, y + 0.012, -0.281, 3.949, 0.041, 0.028, brass)
    for (let i = 0; i < 7; i++) {
      const x = -4.363 + i * 0.557
      k.box(x, y + 0.049, -0.627, 0.506, 0.057, 0.54, 'metal:#9c8a74')
      k.box(x, y + 0.066, -0.317, 0.178, 0.097, 0.025, ivory, -0.279)
      const crust = ['#c4813c', '#deab64', '#bc7736'][(i + row) % 3]
      if (row === 0) {
        k.cyl(x, y + 0.115, -0.621, 0.221, 0.217, 0.069, crust, 10)
        k.cyl(x, y + 0.153, -0.621, 0.188, 0.185, 0.014, i % 2 ? '#aa4227' : '#ecbf68', 10)
        for (let t = 0; t < 4; t++) {
          const a = t * 1.571 + i
          k.cyl(
            x + Math.cos(a) * 0.113,
            y + 0.169,
            -0.621 + Math.sin(a) * 0.113,
            0.032,
            0.039,
            0.022,
            t % 2 ? '#768b46' : i % 2 ? ivory : '#a33c2b',
            5
          )
        }
      } else if (row === 1) {
        k.box(x, y + 0.124, -0.636, 0.36, 0.091, 0.356, crust)
        k.box(x, y + 0.177, -0.636, 0.383, 0.039, 0.375, i % 2 ? '#98542c' : '#738345')
        k.box(x, y + 0.228, -0.641, 0.364, 0.065, 0.354, '#dca053')
      } else {
        for (const s of both) {
          k.cyl(x + s * 0.109, y + 0.144, -0.609, 0.069, 0.069, 0.311, crust, 8, Math.PI / 2)
          k.cyl(x + s * 0.109, y + 0.144, -0.441, 0.054, 0.054, 0.037, ivory, 8, Math.PI / 2)
        }
      }
    }
  }
  k.box(2.178, 0.596, -4.622, 5.418, 1.192, 0.098, green)
  k.box(2.178, 1.205, -4.541, 5.418, 0.074, 0.278, oak)
  for (let j = 0; j < 3; j++) {
    const x = j * 1.613 + 0.457
    k.box(x, 1.622, -4.511, 1.078, 0.055, 0.277, oak)
    for (let i = -2; i <= 2; i++) {
      const u = x + i * 0.197
      const h = i % 2 ? 0.236 : 0.319
      k.cyl(u, 1.65 + h / 2, -4.511, 0.087, 0.079, h, (i + j) % 2 ? '#b85437' : '#d6b35e', 7)
      k.cyl(u, 1.658 + h, -4.511, 0.091, 0.091, 0.019, brass, 7)
      panel(k, u, 1.765, -4.424, 0.083, 0.113, ivory)
    }
  }
  for (const z of [-1.069, -2.786]) {
    for (const x of [1.61, 3.762]) k.at(x, 0, z, 0, () => bistro(k, oak, green))
  }
  for (let i = -2; i <= 2; i++) {
    const x = i * 1.785
    k.cyl(x, h - 0.316, -1.573, 0.012, 0.012, 0.632, iron, 5)
    k.cyl(x, h - 0.733, -1.573, 0.071, 0.256, 0.209, brass, 10)
    k.cyl(x, h - 0.85, -1.573, 0.227, 0.227, 0.027, '!#ffd797', 10)
  }
  k.box(-2.622, 1.823, -4.632, 3.812, 1.146, 0.085, '#323f33')
  k.sign(-2.622, 2.193, -4.58, 2.028, 0.204, 'CAFFÈ  SICILIANO', 'transparent', ivory, 0, { border: false })
  for (let i = 0; i < 4; i++)
    for (let row = 0; row < 5; row++)
      panel(k, -3.997 + 0.912 * i, 1.967 - row * 0.123, -4.575, row % 2 ? 0.581 : 0.718, 0.024, '#f0d2a6')
}

// Retain unsurveyed windows and the upper-storey rhythm outside the shop.
function remainder(k: Kit, x: number, w: number) {
  const n = Math.max(1, Math.round(w / 3.08))
  for (let i = 0; i < n; i++) {
    const u = x + ((i + 0.5) * w) / n
    lights(k, u, 1.695, 1.325, 1.89, 3, 4)
    sill(k, u, 0.751, 1.325, stone)
  }
}

export default {
  id,
  name: 'Spalding Hostel, Bene’t Street caffè',
  view: [87.46, -12.85, 86.53, -17.1, 1.899],
  shopOpenings: [
    { from: [75.17, -11.49], to: [86.97, -17.32], span: [0.604, 1], head: 2.611 },
    { from: [86.97, -17.32], to: [94.08, -20.3], span: [0, 0.6], head: 2.611 },
    // The duplicate hostel outline sits directly behind No. 7 Peas Hill.
    { from: [94.52, -26.86], to: [92.99, -33.93], span: [0.032, 0.778], head: 2.86, districtOnly: true },
  ],
  facade(k, face) {
    const west = face.a[0] === 75.17 && face.b[0] === 86.97
    const east = face.a[0] === 86.97 && face.b[0] === 94.08
    if (!west && !east) return false
    const { w } = face
    k.at(-w / 2, 0, 0, 0, () => {
      hostel(k, w, face.h, west ? 4 : 2, 2)
      if (west) {
        const left = w - 5.369
        const door = w - 0.792
        const floor = step(k, id, face, door - w / 2, 1.208)
        remainder(k, 0, left)
        shopBay(
          k,
          left,
          w,
          green,
          [shopLight(left + 0.243, w - 1.48)],
          opening(door, 1.132, floor, 2.534, 0.065)
        )
        k.sign(w - 2.662, 2.836, 0.253, 2.078, 0.417, 'Aromi', 'transparent', '#f6e1b1', 0, {
          font: 'Georgia',
          border: false,
          raised: true,
        })
        // Close the triangular strip between the two measured shop planes.
        sheet(
          k,
          [w, floor, 0.036],
          [w + 4.699, floor, 0.328],
          [w + 4.699, floor, 0.036],
          [w, floor, 0.034],
          oak
        )
        sheet(
          k,
          [w, 2.875, 0.034],
          [w + 4.699, 2.875, 0.036],
          [w + 4.699, 2.875, 0.328],
          [w, 2.875, 0.036],
          ivory
        )
        k.box(w + 4.639, (floor + 2.88) / 2, 0.143, 0.072, 2.88 - floor, 0.361, green)
        k.at(w - 0.318, floor, 0.036, 0, () => caffe(k, 2.875 - floor))
      } else {
        shopBay(k, 0, 4.759, green, [shopLight(0.289, 4.509)])
        k.sign(2.362, 2.836, 0.253, 3.123, 0.222, 'CAFFÈ  •  PIZZERIA', 'transparent', '#f6e1b1', 0, {
          font: 'Georgia',
          border: false,
        })
        remainder(k, 4.759, w - 4.759)
      }
    })
    return true
  },
} satisfies BuildingDetail
