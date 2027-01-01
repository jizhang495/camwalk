import { rng } from '../../art/pixel'
import type { Kit } from '../kit'
import { foliage, leafSprays } from '../plants'
import type { Opening } from './gwydirParts'
import { sheet } from './homeFinish'

// D04 B696 w193301854. The floor plan and two directions in the garden,
// Redmayne Arnold & Harris, 18 Lammas Field, pages 3–4. The front door
// and both leaves of the slider stay closed. Local X points east.
const wood = '#926140',
  oak = '#ad764d',
  steel = 'metal:#383a39'

// Just the dining end behind the glass. The kitchen hatch and the door
// to the hall are on the wall at the left. Furniture positions and finishes are estimates.
export function diningRoom(k: Kit) {
  const plaster = '#9a907f'
  k.box(5.376, 0.062, -2.049, 5.745, 0.087, 3.944, '#988866')
  k.box(5.376, 2.286, -2.049, 5.745, 0.052, 3.944, '#bbb6aa')
  k.box(5.376, 1.163, -4.009, 5.745, 2.275, 0.05, plaster)
  k.box(8.224, 1.163, -2.049, 0.05, 2.275, 3.944, plaster)
  k.box(2.529, 1.163, -2.049, 0.05, 2.275, 3.944, plaster)
  // A cut return behind the glazing hides the outside of the bedroom.
  k.box(6.758, 1.161, -0.152, 2.897, 2.237, 0.05, plaster)
  k.at(2.558, 0, -0.118, Math.PI / 2, () => {
    k.box(0.928, 1.271, 0.01, 1.284, 0.607, 0.02, '#988264')
    k.box(0.928, 0.948, 0.06, 1.331, 0.053, 0.176, '#eee6d5')
    k.box(3.015, 1.173, 0.017, 0.943, 2.152, 0.035, '#e2dfd4')
    sheet(k, 2.697, 3.338, 1.119, 1.927, 0.039, '#a7afb0')
  })
  for (const x of [3.29, 4.37]) for (const z of [-1.84, -1.14]) k.box(x, 0.474, z, 0.058, 0.742, 0.058, wood)
  k.box(3.83, 0.864, -1.49, 1.269, 0.059, 0.89, oak)
  for (const x of [3.52, 4.108])
    for (const side of [-1, 1]) {
      const z = -1.49 + side * 0.543
      k.box(x, 0.548, z, 0.393, 0.051, 0.399, oak)
      for (const dx of [-0.169, 0.169]) {
        k.box(x + dx, 0.317, z - side * 0.17, 0.032, 0.439, 0.033, wood)
        k.box(x + dx, 0.611, z + side * 0.18, 0.035, 1.023, 0.034, wood)
      }
      for (const dx of [-0.082, 0, 0.082]) k.box(x + dx, 0.819, z + side * 0.18, 0.026, 0.518, 0.021, oak)
      k.box(x, 1.099, z + side * 0.18, 0.36, 0.066, 0.033, oak)
    }
  k.box(5.824, 0.364, -3.499, 2.156, 0.507, 0.914, '#655855')
  k.box(5.824, 0.878, -3.816, 2.156, 0.562, 0.294, '#6a605a')
  k.box(5.162, 0.795, -3.552, 0.472, 0.412, 0.19, '#979588', -0.21, 0.22)
  // Ceiling spots and a picture above the seat.
  for (const x of [4.018, 4.601]) k.box(x, 2.237, -1.713, 0.036, 0.073, 0.032, steel)
  k.box(4.31, 2.201, -1.713, 0.845, 0.032, 0.038, steel)
  for (const x of [4, 4.31, 4.62]) k.cyl(x, 2.149, -1.713, 0.028, 0.054, 0.079, '#e9dfc8', 6)
  sheet(k, 5.417, 6.217, 1.314, 1.88, -3.981, '#4b4037')
  sheet(k, 5.46, 6.174, 1.355, 1.838, -3.978, '#a79c88')
}

export function shelter(k: Kit) {
  // Shallow clear roofing, with a black triangular bracket and an
  // outboard rainwater pipe. The side wall supports its other end.
  const left = 2.435
  k.box(3.928, 2.301, 0.667, 3.027, 0.038, 1.331, 'plateGlass:#a2b6bf', 0.061)
  for (let j = 1; j < 32; j++) k.box(left + j * 0.092, 2.316, 0.667, 0.012, 0.016, 1.332, '#dadbd5', 0.061)
  for (const x of [left, 3.44, 4.477, 5.401]) k.box(x, 2.255, 0.667, 0.046, 0.081, 1.335, steel, 0.061)
  for (const z of [0.069, 1.292]) k.box(3.919, 2.291 - z * 0.061, z, 3.029, 0.095, 0.066, steel)
  k.box(left, 1.612, 0.048, 0.067, 1.385, 0.062, steel)
  k.rod(left, 1.056, 0.06, left, 2.211, 1.286, 0.043, steel, 4)
  k.cyl(2.356, 1.42, 0.069, 0.027, 0.027, 1.698, steel, 7)
  k.rod(2.356, 0.572, 0.066, 2.356, 0.495, 0.13, 0.027, steel, 7)
  // Slatted bench under the sheltered half of the sliding door.
  for (const x of [4.094, 5.226]) {
    for (const z of [0.349, 0.803]) k.box(x, 0.352, z, 0.045, 0.589, 0.048, wood)
    k.box(x, 0.673, 0.571, 0.067, 0.049, 0.552, oak)
    k.box(x, 0.791, 0.342, 0.052, 0.402, 0.052, wood)
  }
  for (let i = 0; i < 5; i++) k.box(4.66, 0.503, 0.368 + 0.104 * i, 1.224, 0.042, 0.087, oak)
  for (const y of [0.61, 0.952]) k.box(4.66, y, 0.342, 1.143, 0.05, 0.051, wood)
  k.box(4.66, 0.779, 0.342, 0.036, 0.361, 0.042, wood)
  for (const x of [4.382, 4.938]) {
    // Oval cut-outs in the back of the bench.
    const arc = (a: number): [number, number, number] => [
      x + Math.cos(a) * 0.244,
      0.782 + Math.sin(a) * 0.113,
      0.341,
    ]
    for (let j = 0; j < 10; j++)
      k.rod(...arc((Math.PI * j) / 5), ...arc((Math.PI * (j + 1)) / 5), 0.022, oak, 5)
  }
  // A small terracotta pot at the edge of the paving.
  k.cyl(4.716, 0.21, 1.687, 0.138, 0.083, 0.272, '#af7651', 10)
  k.cyl(4.716, 0.34, 1.687, 0.155, 0.151, 0.056, '#c08865', 10)
  k.cyl(4.716, 0.37, 1.687, 0.13, 0.13, 0.01, '#5d4e3d', 10)
}

export function trellis(k: Kit) {
  for (let i = 0; i < 6; i++) k.box(1.717 + i * 0.224, 1.068, 0.067, 0.031, 1.922, 0.027, '#5e4635')
  for (let i = 0; i < 9; i++) k.box(2.287, 0.461 + i * 0.193, 0.093, 1.217, 0.021, 0.024, '#745d45')
  const rand = rng(193301854)
  for (const x of [1.531, 1.952, 2.453, 2.695]) {
    const top = 0.672 + rand(0.329)
    k.rod(1.896, 0.012, 0.177, x, top, 0.121, 0.014, '#675132', 4)
    for (const t of [0.62, 0.88])
      leafSprays(k, [1.896 * (1 - t) + t * x, t * top, 0.166], 0.18, foliage('#82984c'), rand, 33)
  }
}

// The side windows look into shallow recesses. Their sills and curtains
// catch light without opening the private rooms to the court.
export function reveal(k: Kit, { x, low, w, top }: Opening, kitchen: boolean) {
  k.at(x, low, -0.098, 0, () => {
    const h = top - low,
      paint = '#867d6a'
    for (const side of [-1, 1]) {
      k.box((side * w) / 2, h / 2, -0.177, 0.032, h, 0.354, paint)
      k.box(0, ((side + 1) * h) / 2, -0.177, w, 0.027, 0.354, paint)
    }
    k.box(0, h / 2, -0.358, w, h, 0.039, kitchen ? '#605c4a' : '#433f39')
    if (kitchen) {
      k.box(0, h - 0.121, -0.107, w - 0.027, 0.237, 0.034, '#8e9e84')
      k.box(-0.132, 0.062, -0.197, 0.732, 0.083, 0.214, '#807c72')
      const tap = 'metal:#bdbeaf'
      k.cyl(-0.226, 0.166, -0.117, 0.021, 0.021, 0.163, tap, 7)
      k.rod(-0.226, 0.237, -0.117, -0.169, 0.278, -0.146, 0.017, tap, 7)
      k.rod(-0.169, 0.278, -0.146, -0.125, 0.236, -0.222, 0.016, tap, 7)
    } else {
      for (const side of [-1, 1])
        for (let j = 0; j < 5; j++)
          k.box(
            side * (w / 2 - 0.041 - j * 0.041),
            h / 2,
            -0.12 - (j % 2) * 0.024,
            0.044,
            h - 0.077,
            0.053,
            j % 2 ? '#bdb6a0' : '#c7c3aa'
          )
      k.box(0, h - 0.054, -0.085, w, 0.058, 0.057, '#cdcabb')
      if (w < 1.2) for (const u of [-0.017, 0.169]) k.box(u, 0.112, -0.104, 0.165, 0.17, 0.107, '#cecfbc')
    }
  })
}
