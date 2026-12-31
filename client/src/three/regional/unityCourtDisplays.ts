import type { Kit } from '../kit'
import { counter, lining, shelves } from '../blocks/displayJoinery'
import { panel } from '../wallPanel'
import { produceStand } from './millOddDisplays'
import { letters } from './romseyShopParts'

const ivory = '#efeee5',
  trim = '#383c40',
  steel = 'metal:#a9b7b9',
  teal = '#006581',
  jade = '#28615f'

function hanging(k: Kit, x: number, z: number, h: number, words: string, colour: string) {
  const w = 0.63 + words.length * 0.136
  for (const s of [-1, 1]) k.box(x + s * w * 0.389, h - 0.117, z, 0.015, 0.234, 0.015, steel)
  k.box(x, h - 0.408, z, w, 0.36, 0.066, colour)
  letters(k, words, [x, h - 0.408, z + 0.035], [w - 0.212, 0.282], [colour, ivory])
}

// Checkout facing into the aisle. The swivel display, scanner, bagging
// shelf and card reader stand at different heights on a common plinth.
function selfCheckout(k: Kit) {
  k.box(0, 0.446, 0, 0.579, 0.892, 0.515, trim)
  k.box(0, 0.918, 0, 0.62, 0.052, 0.593, steel)
  k.box(0, 0.95, 0.072, 0.32, 0.017, 0.299, '#263036')
  k.box(-0.516, 0.718, 0.107, 0.436, 0.064, 0.473, steel)
  k.box(-0.503, 0.363, -0.083, 0.391, 0.678, 0.072, trim)
  k.box(0, 1.15, -0.143, 0.134, 0.412, 0.105, trim)
  k.box(0, 1.375, -0.108, 0.476, 0.334, 0.093, trim, -0.194)
  k.box(0, 1.375, -0.057, 0.42, 0.277, 0.014, '#3890a1', -0.194)
  for (const s of [-1, 1]) k.box(s * 0.09, 1.342, -0.039, 0.147, 0.087, 0.009, ivory, -0.194)
  k.box(0.242, 1.008, 0.146, 0.11, 0.146, 0.144, trim, -0.33)
  k.box(0.242, 1.057, 0.205, 0.072, 0.068, 0.018, '#94c5ac', -0.33)
  k.box(0.253, 1.383, -0.208, 0.032, 0.878, 0.032, steel)
  k.box(0.253, 1.881, -0.208, 0.078, 0.119, 0.078, 'light:#9be777')
}

export function romseyCoop(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w - 0.426, h, 8.52, '#e8e6d8', '#b5afa0'))
  const groceries = ['#b34139', '#e0ae4d', '#809860', '#5b4547', '#41586e', '#dbd3a8', '#934534']
  const dairy = ['#f0ece0', '#98bdc3', '#dec55e', '#7596b9', '#bbd1a4']
  // A bank of chillers at the rear, beyond the ends of the food aisles.
  for (let i = 0; i < 5; i++) {
    const x = 2.735 + i * 4.405
    const stock = i < 2 ? groceries : dairy
    k.at(x, 0, -8.245, 0, () => {
      // The cabinets retain their deep sides and shelf lips. Only the
      // pack fronts and labels show through the aisles from Mill Road.
      shelves(k, 4.376, trim, [], 4)
      for (let row = 0; row < 4; row++) {
        const y = 0.144 + 0.489 * row
        for (let j = 0; j < 8; j++) {
          const u = (j - 3.5) * 0.539
          const height = 0.264 + ((row + 3 * j) % 5) * 0.034
          panel(k, u, y + height / 2, 0.104, 0.497, height, stock[(j + row) % stock.length])
          panel(k, u, y + height * 0.64, 0.108, 0.312, height * 0.19, ivory)
        }
      }
    })
    k.box(x, 2.19, -8.205, 4.397, 0.181, 0.245, teal)
    k.box(x, 2.094, -8.06, 4.265, 0.03, 0.033, 'light:#fff8d7')
  }
  for (const x of [2.337, 5.654, 8.305, 11.739, 15.483, 18.606]) {
    k.at(x, 0, -4.618, 0, () => shelves(k, 1.23, '#6d797a', groceries, 5))
    k.box(x, 1.019, -5.91, 1.175, 2.038, 2.245, '#555857')
    for (const s of [-1, 1]) {
      k.at(x + s * 0.59, 0, -5.911, (s * Math.PI) / 2, () => {
        for (let j = 0; j < 4; j++) {
          const y = 0.279 + j * 0.484
          k.box(0, y, 0.025, 2.213, 0.082, 0.145, ivory)
          const height = j === 3 ? 0.258 : 0.342
          for (let i = 0; i < 4; i++)
            panel(k, (i - 1.5) * 0.55, y + 0.041 + height / 2, 0.003, 0.521, height, groceries[(i + 2 * j) % 7])
        }
      })
    }
  }
  k.at(2.341, 0, -1.513, 0, () => produceStand(k, 4, 2, trim))
  k.at(6.235, 0, -1.48, -0.094, () => produceStand(k, 4, 2, trim))
  hanging(k, 4.194, -2.11, h, 'Fresh produce', teal)
  hanging(k, 14.931, -2.747, h, 'Self checkout', teal)
  k.box(9.394, 0.011, -1.159, 2.331, 0.022, 1.997, '#414c4d')
  for (const x of [7.917, 10.866]) {
    // Slender security loops framing the main opening.
    for (const z of [-0.941, -1.416]) k.box(x, 0.756, z, 0.066, 1.512, 0.069, steel)
    k.box(x, 1.503, -1.178, 0.066, 0.061, 0.531, steel)
    k.box(x, 0.42, -1.178, 0.064, 0.827, 0.44, teal)
  }
  for (const x of [12.19, 13.759, 15.328, 16.897]) k.at(x, 0, -1.794, -0.445, () => selfCheckout(k))
  k.at(20.437, 0, -3.662, 0, () => counter(k, 3.026, teal, steel))
  hanging(k, 20.437, -3.661, h, 'Parcels', teal)
}

// The Well frontage is retained as photographed in 2020. The positions
// of the prescription desk, health products and waiting area are estimates.
export function millRoadPharmacy(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w - 0.44, h, 5.42, '#e3e6e0', '#c4c1b7'))
  const cartons = ['#90b2c4', '#e2dbcc', '#6e9a88', '#cfaf6d', '#acb3c8', '#f6f5eb']
  for (const [i, x] of [1.783, 4.722, 7.66].entries()) {
    k.at(x, 0, -5.139, 0, () => shelves(k, 2.899, ivory, cartons, 6))
    if (i !== 1) {
      k.at(x, 0, -3.714, 0, () => counter(k, 2.682, jade, ivory))
      hanging(k, x, -3.683, h, i ? 'Collection' : 'Prescriptions', jade)
    }
  }
  // White cross over the staffed dispensary.
  k.box(4.726, 1.617, -4.891, 1.031, 1.033, 0.062, jade)
  for (const v of [false, true])
    panel(k, 4.726, 1.617, v ? -4.856 : -4.858, v ? 0.24 : 0.74, v ? 0.74 : 0.24, ivory)
  k.at(7.125, 0, -1.38, 0, () => {
    k.box(0, 0.339, 0, 3.505, 0.678, 0.687, ivory)
    for (let j = 0; j < 2; j++) {
      const y = 0.71 + j * 0.313
      const z = -0.236 * j
      k.box(0, y, z, 3.543, 0.065, 0.435, jade)
      for (let i = 0; i < 16; i++) {
        const x = (i - 7.5) * 0.211
        const colour = cartons[(Math.floor(i / 3) + j) % cartons.length]
        const height = 0.157 + ((i + j) % 3) * 0.022
        k.cyl(x, y + 0.033 + height / 2, z, 0.069, 0.069, height, colour, 7)
        k.cyl(x, y + 0.056 + height, z, 0.045, 0.045, 0.046, ivory, 7)
        panel(k, x, y + 0.125, z + 0.069, 0.085, 0.066, j ? ivory : '#426879')
      }
    }
    for (const s of [-1, 1]) k.box(s * 1.674, 0.869, -0.242, 0.056, 0.315, 0.298, ivory)
  })
  for (const x of [1.136, 1.834, 2.532]) {
    k.box(x, 0.48, -1.104, 0.553, 0.082, 0.501, '#435d7c')
    k.box(x, 0.734, -1.355, 0.553, 0.439, 0.081, '#506785', -0.12)
    for (const s of [-1, 1]) k.box(x + s * 0.203, 0.22, -1.104, 0.031, 0.44, 0.415, steel)
  }
  // One health notice hanging behind the glazing, leaving the other
  // pane unobstructed so the chairs and counter are visible.
  for (const x of [0.956, 1.356]) k.box(x, (h + 1.936) / 2, -0.127, 0.009, h - 1.936, 0.009, steel)
  k.box(1.156, 1.551, -0.126, 0.601, 0.785, 0.027, ivory)
  panel(k, 1.156, 1.735, -0.11, 0.553, 0.363, '#326b9f')
  for (let i = 0; i < 3; i++) panel(k, 1.156, 1.454 - 0.082 * i, -0.108, 0.414 - i * 0.058, 0.024, jade)
}
