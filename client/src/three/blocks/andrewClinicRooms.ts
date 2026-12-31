import type { Kit } from '../kit'
import { lining } from './displayJoinery'

const ivory = '#f3ead8'
const brass = 'metal:#b99768'
const oak = '#af8663'

// A frosted treatment-room door with a long pull. Its opening stays screened.
function treatmentDoor(k: Kit, x: number, z: number, frame: string) {
  k.box(x, 1.11, z, 1.004, 2.22, 0.086, frame)
  k.box(x, 1.081, z + 0.049, 0.883, 2.128, 0.034, '#bac4bd')
  for (const y of [1.01, 1.091]) k.box(x, y, z + 0.07, 0.884, 0.023, 0.01, ivory)
  k.box(x + 0.351, 1.111, z + 0.101, 0.032, 0.637, 0.067, brass)
}

// No. 23. The party wall tracks 10 cm to the right per metre of depth.
// Follow it beside the stair. The timber fixtures remain after the closure.
export function formerClinic(k: Kit) {
  const wall = 'plaster:#c9b69f'
  const depth = 6.84
  const h = 3.283
  const floor: [number, number][] = [
    [-2.381, 0],
    [1.263, 0],
    [1.947, -depth],
    [-1.697, -depth],
  ]
  k.convexGround(floor, 0.013, 'honedStone:#b6a99b')
  k.convexGround([...floor].reverse(), h, ivory)
  k.box(0.125, h / 2, -depth, 3.644, h, 0.084, wall)
  treatmentDoor(k, -0.91, -6.743, '#735544')
  for (const side of [-1, 1]) {
    const x = -0.217 + side * 1.822
    k.at(x, 0, -depth / 2, -Math.atan(0.1) - (side * Math.PI) / 2, () => {
      k.box(0, h / 2, 0, 6.906, h, 0.092, wall)
      k.box(0, 0.072, 0.061, 6.845, 0.141, 0.041, '#76594a')
      k.box(0, h - 0.042, 0.465, 5.681, 0.076, 0.049, brass)
      for (const u of [-2.35, -0.835, 0.835, 2.35])
        k.cyl(u, h - 0.101, 0.465, 0.054, 0.054, 0.114, '!#ffe1b4', 8)
      if (side < 0) {
        // Waiting bench below a brass-framed round mirror.
        k.box(0, 0.242, 0.334, 1.837, 0.455, 0.573, '#998375')
        k.box(0, 0.743, 0.16, 1.834, 0.546, 0.201, '#bca18f')
        k.cyl(0, 1.775, 0.091, 0.537, 0.537, 0.078, brass, 20, Math.PI / 2)
        k.cyl(0, 1.775, 0.139, 0.505, 0.505, 0.027, 'glass:#98a1a0', 20, Math.PI / 2)
      } else {
        k.box(0, 1.118, 0.116, 2.029, 2.22, 0.132, '#896f5d')
        for (const y of [0.558, 1.042, 1.526, 2.011]) k.box(0, y, 0.257, 2.03, 0.056, 0.304, oak)
      }
    })
  }
  k.box(0.918, 0.536, -5.074, 1.467, 1.072, 0.615, oak)
  for (let i = 0; i < 12; i++) k.box(0.254 + i * 0.12, 0.559, -4.753, 0.069, 1.012, 0.061, '#866652')
  k.box(0.918, 1.093, -5.074, 1.525, 0.071, 0.676, ivory)
  for (const y of [1.583, 1.667]) k.box(0.975, y, -6.786, 0.836, 0.021, 0.031, brass)
}

// No. 24. A pair of wood cabinets returns down the side wall from
// the display. Rolled towels face into the room beside the glass counter.
export function spaRoom(k: Kit) {
  const red = '#90443e'
  lining(k, 4.697, 3.064, 6.985, 'plaster:#d7b9a6', 'honedStone:#b8aba0')
  for (const x of [-1.066, 1.066]) treatmentDoor(k, x, -6.902, red)
  for (const z of [-2.283, -4.034]) {
    k.at(2.039, 0, z, -Math.PI / 2, () => {
      k.box(0, 1.372, -0.156, 1.644, 2.744, 0.146, red)
      k.box(0, 0.38, 0, 1.644, 0.76, 0.478, '#9c6559')
      for (let i = 0; i < 4; i++) {
        const y = 0.798 + 0.46 * i
        k.box(0, y, 0.077, 1.648, 0.067, 0.418, ivory)
        for (let j = -3; j <= 3; j++) {
          const x = j * 0.202
          if (i < 2) k.cyl(x, y + 0.135, 0.075, 0.094, 0.094, 0.306, ivory, 8, Math.PI / 2)
          else {
            k.box(x, y + 0.14, 0.101, 0.127, 0.218, 0.173, j % 3 ? '#ce8b71' : ivory)
            k.box(x, y + 0.155, 0.192, 0.098, 0.062, 0.014, brass)
          }
        }
      }
    })
  }
  k.box(0.468, 0.511, -4.21, 1.785, 1.022, 0.611, red)
  k.box(0.468, 1.041, -4.21, 1.842, 0.064, 0.674, ivory)
  for (const x of [0.103, 0.907]) {
    k.rod(x, 3.064, -4.21, x, 2.106, -4.21, 0.012, brass)
    k.cyl(x, 2.045, -4.21, 0.101, 0.101, 0.183, '!#ffe5bf', 10)
  }
  k.at(-2.208, 0, -3.285, Math.PI / 2, () => {
    for (const u of [-0.869, 0.869]) {
      k.box(u, 1.531, 0, 1.22, 1.682, 0.083, brass)
      k.box(u, 1.531, 0.054, 1.148, 1.621, 0.04, 'glass:#94a7a5')
      k.box(u, 0.834, 0.189, 1.257, 0.066, 0.422, ivory)
      k.cyl(u, 0.235, 0.763, 0.254, 0.259, 0.47, '#a5625e', 10)
      k.cyl(u, 0.481, 0.763, 0.259, 0.259, 0.065, '#dc9e87', 10)
    }
  })
}
