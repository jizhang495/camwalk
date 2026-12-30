import type { Kit } from './kit'
import { panel } from './wallPanel'

const brass = 'metal:#ad8450'
const green = '#344942'
const oak = '#8b5735'
const dark = '#4b3025'
const paper = '#efe1be'
const plaster = 'render:#b9a787'
const sweets = ['#b04c52', '#c28134', '#899e72', '#88566f', '#ce9585', '#71413e', '#b5a077', '#6c877f']

// Samuel Regan-Asante's photograph of the Wilfreds jars shows short
// runs of colours, white labels and broad screw lids on timber shelves.
function jar(k: Kit, x: number, y: number, z: number, colour: string) {
  k.cyl(x, y + 0.124, z, 0.092, 0.092, 0.248, colour, 8)
  k.cyl(x, y + 0.262, z, 0.075, 0.084, 0.029, brass, 8)
  panel(k, x, y + 0.118, z + 0.094, 0.122, 0.08, paper)
  panel(k, x, y + 0.12, z + 0.096, 0.084, 0.013, dark)
}

function sweetCabinet(k: Kit, bays: number, seed: number) {
  const width = bays * 1.12
  k.box(0, 1.453, -0.139, width, 2.39, 0.044, dark)
  k.box(0, 0.539, 0, width, 0.634, 0.281, green)
  k.box(0, 2.657, 0, width + 0.062, 0.082, 0.376, oak)
  for (let i = 0; i <= bays; i++) k.box(i * 1.12 - width / 2, 1.431, 0, 0.038, 2.43, 0.326, oak)
  for (let row = 0; row < 5; row++) {
    const y = 0.877 + row * 0.35
    k.box(0, y - 0.019, 0, width, 0.038, 0.344, oak)
    for (let i = 0; i < bays; i++) {
      const centre = (i + 0.5) * 1.12 - width / 2
      const group = seed + i + row * 3
      if (!row) {
        k.box(centre, 0.546, 0.15, 0.981, 0.453, 0.035, '#455d53')
        k.box(centre, 0.674, 0.184, 0.148, 0.028, 0.04, brass)
      }
      // Boxed chocolate and toffee below the larger sweet jars.
      if (row < 2 && group % 3 !== 0) {
        for (let j = 0; j < 6; j++) {
          const x = centre + (j - 2.5) * 0.167
          const h = 0.236 + 0.024 * ((j + group) % 3)
          k.box(x, y + h / 2, 0.082, 0.155, h, 0.108, sweets[(group + Math.floor(j / 2)) % sweets.length])
          panel(k, x, y + h * 0.57, 0.138, 0.1, 0.064, paper)
        }
      } else {
        for (let j = 0; j < 5; j++)
          jar(k, centre + (j - 2) * 0.209, y, 0.052, sweets[(group + Math.floor(j / 2)) % sweets.length])
      }
    }
  }
}

function counter(k: Kit) {
  // Low glass case with a timber top and a row of trays.
  k.box(2.831, 0.482, -3.414, 2.867, 0.52, 0.69, green)
  k.box(2.831, 0.752, -3.414, 2.898, 0.027, 0.728, oak)
  k.box(2.831, 1.19, -3.414, 2.944, 0.061, 0.764, oak)
  for (const x of [1.412, 2.832, 4.25]) k.box(x, 0.965, -3.412, 0.048, 0.414, 0.69, green)
  k.box(2.831, 0.964, -3.065, 2.839, 0.394, 0.008, 'plateGlass:#9dada4')
  for (let i = 0; i < 8; i++) {
    const x = 1.637 + i * 0.34
    k.box(x, 0.822, -3.345, 0.304, 0.111, 0.442, paper)
    k.box(x, 0.899, -3.345, 0.286, 0.066, 0.414, sweets[i])
    k.box(x, 0.905, -3.155, 0.106, 0.081, 0.006, paper, -0.18)
  }
  k.box(3.626, 1.261, -3.487, 0.445, 0.086, 0.312, '#282323')
  k.box(3.626, 1.392, -3.487, 0.089, 0.19, 0.091, '#3b3530')
  k.box(3.626, 1.511, -3.449, 0.391, 0.231, 0.066, '#352d25', -0.18)
  // Brass scale and scoop at the wrapping end of the counter.
  k.cyl(1.885, 1.273, -3.355, 0.072, 0.153, 0.104, green, 10)
  k.cyl(1.885, 1.381, -3.355, 0.034, 0.043, 0.116, brass, 8)
  k.cyl(1.885, 1.479, -3.355, 0.19, 0.085, 0.086, brass, 12)
  for (let i = 0; i < 3; i++) jar(k, 2.442 + i * 0.224, 1.221, -3.266, sweets[i + 1])
}

// Facing the street, the party wall at the south end turns by about
// 2.6 degrees. Keep the covered way parallel to it, beside the shop.
const skew = 0.046
function ittouPassage(k: Kit) {
  const white = 'paintedStock:#dbd1bd'
  const red = '#882536'
  const rail = 'metal:#443635'
  k.at(5.783, 0, 0, skew, () => {
    k.box(0, 0.079, -3.271, 0.961, 0.091, 6.577, 'stone:#857765')
    k.box(0, 2.341, -3.271, 0.962, 0.105, 6.577, '#594137')
    k.box(0.422, 1.185, -3.283, 0.081, 2.331, 6.562, white)
    k.box(0.375, 0.479, -3.283, 0.026, 0.729, 6.562, '#7c473c')
    k.box(0.371, 0.857, -3.283, 0.045, 0.033, 6.562, rail)
    k.box(-0.452, 1.193, -2.749, 0.067, 2.323, 5.5, white)
    k.box(-0.409, 0.479, -2.749, 0.026, 0.729, 5.5, '#7c473c')
    for (const z of [-1.47, -4.65]) {
      k.cyl(0, 2.247, z, 0.098, 0.12, 0.096, rail, 8)
      k.cyl(0, 2.193, z, 0.091, 0.091, 0.02, '!#ffd69d', 8)
    }
    // Framed menu and pictograms along the right wall.
    k.at(0.355, 1.513, -1.766, -Math.PI / 2, () => {
      k.box(0, 0, 0, 0.676, 0.939, 0.07, rail)
      panel(k, 0, 0, 0.037, 0.607, 0.884, paper)
      k.sign(0, 0.336, 0.042, 0.531, 0.115, 'ITTOU', 'transparent', red, 0, { border: false })
      for (let i = 0; i < 3; i++) {
        const y = 0.125 - i * 0.211
        k.tri([-0.23, y + 0.03, 0.041], [-0.185, y - 0.047, 0.041], [-0.123, y - 0.047, 0.041], red)
        k.tri([-0.23, y + 0.03, 0.041], [-0.123, y - 0.047, 0.041], [-0.078, y + 0.03, 0.041], red)
        panel(k, -0.154, y + 0.052, 0.041, 0.126, 0.019, oak)
        for (let j = 0; j < 3; j++)
          panel(k, 0.098, y + 0.045 - j * 0.045, 0.042, 0.268 - j * 0.024, 0.015, dark)
      }
    })
  })
  // The door to the cellar is on the left at the far end of the alley.
  // Show the head of the stair and its handrail, stopping at the turn.
  k.box(4.86, 1.196, -6.55, 2.064, 2.401, 0.095, white)
  k.box(4.49, 0.075, -6.004, 1.352, 0.096, 1.062, 'stone:#837460')
  k.box(4.49, 2.343, -6.004, 1.352, 0.105, 1.062, '#584032')
  k.box(5.454, 1.748, -6.478, 0.662, 0.594, 0.049, red)
  k.sign(5.454, 1.798, -6.449, 0.514, 0.309, '麵', 'transparent', paper, 0, { border: false })
  k.sign(5.454, 1.564, -6.449, 0.47, 0.097, '← ITTOU', 'transparent', paper, 0, { border: false })
  for (const z of [-5.539, -6.451]) {
    k.box(5.082, 1.19, z, 0.136, 2.135, 0.072, red)
    k.box(2.62, 0.52, z, 2.445, 3.593, 0.099, white)
  }
  k.box(5.082, 2.219, -5.995, 0.136, 0.16, 0.944, red)
  k.box(2.621, 2.33, -5.998, 2.466, 0.103, 1.019, dark)
  k.box(1.414, 0.525, -5.995, 0.095, 3.617, 1.03, dark)
  for (let i = 0; i < 9; i++)
    k.box(3.705 - i * 0.258, 0.028 - i * 0.173, -5.995, 0.259, 0.192, 0.869, '#68594e')
  k.rod(3.827, 1.028, -6.332, 1.56, -0.465, -6.332, 0.035, rail, 6)
}

export function wilfredsAndIttou(k: Kit) {
  k.box(2.609, 0.154, -2.745, 4.817, 0.136, 5.49, 'weatheredOak:#916747')
  k.box(2.609, 2.948, -2.745, 4.817, 0.104, 5.49, 'render:#d6cbb5')
  k.box(0.254, 1.543, -2.745, 0.105, 2.776, 5.49, plaster)
  k.box(2.617, 1.543, -5.441, 4.831, 2.776, 0.094, plaster)
  k.at(5.285, 0, 0, skew, () => {
    k.box(0, 1.543, -2.745, 0.097, 2.776, 5.49, plaster)
    k.box(-0.135, 0.152, -2.739, 0.274, 0.135, 5.493, 'weatheredOak:#916747')
    k.box(-0.135, 2.948, -2.739, 0.274, 0.107, 5.493, 'render:#d6cbb5')
    k.at(-0.221, 0, -2.083, -Math.PI / 2, () => sweetCabinet(k, 2, 4))
  })
  k.box(2.858, 0.229, -0.579, 1.221, 0.014, 0.781, '#554232')
  k.at(0.484, 0, -2.316, Math.PI / 2, () => sweetCabinet(k, 3, 2))
  k.at(2.29, 0, -5.196, 0, () => sweetCabinet(k, 3, 7))
  k.box(4.443, 1.263, -5.355, 0.789, 2.095, 0.085, green)
  k.box(4.182, 1.234, -5.28, 0.109, 0.034, 0.072, brass)
  counter(k)
  for (const x of [1.427, 3.894]) {
    for (const z of [-1.511, -3.806]) {
      k.rod(x, 2.906, z, x, 2.633, z, 0.014, brass, 6)
      k.cyl(x, 2.606, z, 0.062, 0.198, 0.133, green, 12)
      k.cyl(x, 2.534, z, 0.17, 0.17, 0.018, '!#ffdf9e', 12)
    }
  }
  ittouPassage(k)
}
