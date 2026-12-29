import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { panel } from './botolphMasonry'
import { passageBoard, passageHead } from './edwardPassage'
import type { BuildingDetail, Elevation } from './types'

// No. 9 projects 0.41 m beyond No. 8 in the mapped footprint. The 2022
// photograph shows both upper windows. The 2023 close-up shows the door shut.
// https://commons.wikimedia.org/wiki/File:9_St_Edward%27s_Passage,_Cambridge.jpg
// https://www.geograph.org.uk/photo/7601801
// https://historicengland.org.uk/listing/the-list/list-entry/1126079
// https://www.sarahkeybooks.co.uk/
const id = 'w134519981'
const red = '#a23c45'
const wine = '#752131'
const black = 'enamel:#242229'
const wall = 'paintedStock:#fff2dc'
const ivory = '#fff5dd'
const pane = 'plateGlass:#bbbfbe'

function upper(k: Kit, { w, h }: Elevation) {
  k.box(0, h - 0.228, 0.031, w, 0.091, 0.116, wall)
  for (let i = 0; i < 15; i++) k.box(w * ((i + 0.5) / 15 - 0.5), h - 0.114, 0.054, 0.128, 0.146, 0.163, wall)
  k.box(0, h - 0.036, 0.063, w, 0.076, 0.18, wall)
  k.rod(-w / 2, h, 0.166, w / 2, h, 0.166, 0.063, black)
  for (const side of [-1, 1]) {
    const x = 0.779 * side
    const y = h - 1.618
    passageHead(k, x, y + 0.859, 1.137, '#e5d2b8')
    k.box(x, y, 0.027, 1.144, 1.726, 0.065, wine)
    k.box(x, y, 0.065, 1.07, 1.647, 0.023, 'glass:#565355')
    for (let i = -2; i <= 2; i++) {
      k.box(x + i * 0.258, y, i === 0 ? 0.111 : 0.092, i % 2 === 0 ? 0.056 : 0.023, 1.651, 0.041, red)
      k.box(x, y + i * 0.404, 0.096, 1.085, i % 2 === 0 ? 0.048 : 0.025, 0.046, red)
    }
    k.box(x, y - 0.859, 0.079, 1.19, 0.065, 0.191, red)
    // Small adjustable lamps either side of the hanging board.
    const u = side * 1.432
    k.box(u, y - 0.786, 0.049, 0.114, 0.106, 0.102, '#bbb6ae')
    k.rod(u, y - 0.746, 0.08, u - side * 0.102, y - 0.807, 0.217, 0.05, 'metal:#928e88')
    k.ball(u - side * 0.106, y - 0.812, 0.221, 0.042, 0.039, 0.03, ivory)
  }
}

function door(k: Kit, x: number) {
  k.box(x, 0.035, 0.107, 1.075, 0.205, 0.209, wine)
  k.box(x, 0.15, 0.117, 1.064, 0.051, 0.223, '#826c5f')
  // A single closed leaf. The rails and three stiles frame the same
  // six lights on both sides of the door.
  k.box(x, 0.615, 0.047, 1.024, 0.88, 0.1, red)
  k.box(x, 2.176, 0.047, 1.024, 0.18, 0.1, red)
  for (const y of [1.3875, 1.7585]) k.box(x, y, 0.047, 1.024, 0.089, 0.1, red)
  k.box(x, 1.57, 0.047, 0.119, 1.04, 0.109, red)
  for (const side of [-1, 1]) {
    k.box(x + side * 0.438, 1.57, 0.047, 0.152, 1.04, 0.109, red)
    const u = x + 0.211 * side
    k.box(u, 0.535, 0.101, 0.343, 0.496, 0.012, wine)
    panel(k, u, 0.53, 0.111, 0.302, 0.437, '#94333b')
    for (let i = 0; i < 3; i++) {
      const y = 1.202 + i * 0.371
      panel(k, u, y, 0.056, 0.308, 0.296, pane)
      for (const edge of [-1, 1]) {
        k.box(u + edge * 0.155, y, 0.098, 0.017, 0.313, 0.024, wine)
        k.box(u, y + edge * 0.147, 0.098, 0.302, 0.016, 0.024, wine)
      }
    }
  }
  k.box(x - 0.211, 1.575, 0.039, 0.275, 0.126, 0.01, ivory)
  k.sign(x - 0.211, 1.575, 0.048, 0.27, 0.117, 'CLOSED', ivory, '#231e24')
  k.box(x, 0.895, 0.111, 0.195, 0.046, 0.022, wine)
  panel(k, x, 0.899, 0.127, 0.154, 0.013, '#441928')
  k.box(x - 0.394, 0.91, 0.13, 0.096, 0.028, 0.07, black)
  k.ball(x, 1.758, 0.119, 0.04, 0.068, 0.043, black)
  k.sign(x, 1.955, 0.111, 0.087, 0.065, '9', ivory, '#18161c', 0, { height: 0.98, border: false })
}

// Four shelves, a mixture of outward-facing jackets and standing bindings.
// The coloured paper and gilt lines suggest stock without copying covers.
const bindings = [
  '#b44b36',
  '#576969',
  '#d6bc84',
  '#8e343a',
  '#386862',
  '#d8d0b0',
  '#725443',
  '#40587a',
  '#cd854f',
  '#683947',
  '#8ca495',
]
function books(k: Kit) {
  // Open-backed boards span the window, leaving views in between rows.
  k.box(0.55, 0.333, -0.069, 1.717, 0.339, 0.199, wine)
  for (const x of [-0.268, 1.371]) k.box(x, 1.365, -0.122, 0.038, 1.802, 0.043, wine)
  const rows = [
    [19, 5, 5, 21, 22, 18, 20, 16, 19, 8],
    [4, 6, 5, 17, 15, 6, 5, 21, 7, 5, 5, 22, 5, 16, 14],
    [5, 6, 17, 4, 6, 5, 21, 7, 6, 5, 7, 17, 6, 21, 5, 6, 6],
    [18, 5, 6, 5, 7, 4, 18, 19, 5, 6, 8, 5, 19, 14, 7, 6],
  ]
  for (const [row, widths] of rows.entries()) {
    const y = 0.524 + 0.429 * row
    k.box(0.55, y - 0.015, 0.016, 1.687, 0.03, 0.312, row ? '#832e4b' : red)
    let start = -0.245
    for (const [i, cm] of widths.entries()) {
      const width = cm / 100
      const x = start + width / 2
      start += width + 0.002
      const number = i * 5 + row * 7
      const front = cm > 10 ? 0.152 : 0.124 + (number % 4) * 0.006
      const height = (cm > 10 ? 0.257 : 0.214) + 0.016 * (number % 6)
      const depth = cm > 10 ? 0.039 : 0.202
      k.box(x, y + height / 2, front - depth / 2, width, height, depth, bindings[number % bindings.length])
      if (cm > 10) {
        panel(k, x, y + height * 0.79, front + 0.004, width * 0.81, 0.032, '#e6d4a9')
        const accent = bindings[(number + 4) % bindings.length]
        panel(k, x, y + height * 0.408, front + 0.005, width * 0.71, height * 0.43, accent)
        // Original little hills, or a simple gilt medallion.
        if (i % 3) {
          const z = front + 0.009
          k.tri(
            [x - width * 0.35, y + height * 0.2, z],
            [x + width * 0.34, y + height * 0.2, z],
            [x + (i % 2 ? 0.02 : -0.017), y + height * 0.5, z],
            '#ecd8a0'
          )
          k.cyl(x - 0.032, y + height * 0.53, z, 0.014, 0.014, 0.005, ivory, 8, Math.PI / 2)
        } else {
          k.cyl(
            x,
            y + height * 0.41,
            front + 0.01,
            width * 0.23,
            width * 0.23,
            0.005,
            '#d6b572',
            10,
            Math.PI / 2
          )
        }
      } else if (i % 2) panel(k, x, y + height - 0.052, front + 0.005, width * 0.96, 0.011, '#dcc28d')
    }
  }
  panel(k, 0.55, 1.383, 0.188, 1.68, 1.797, pane)
  k.box(0.551, 0.427, 0.111, 1.718, 0.152, 0.184, red)
  k.box(0.557, 0.363, 0.121, 1.86, 0.051, 0.224, '#b64f51')
  // Flecks of undercoat along the worn leading edge of the sill.
  for (let i = 0; i < 13; i++)
    panel(k, -0.317 + i * 0.142, 0.379 - (i % 3) * 0.004, 0.235, 0.034 + 0.029 * (i % 4), 0.009, '#dcb9a3')
  const vent = 0.103
  k.cyl(vent, 0.153, 0.047, 0.143, 0.143, 0.051, black, 16, Math.PI / 2)
  k.cyl(vent, 0.153, 0.078, 0.111, 0.111, 0.012, 'metal:#9d9e9b', 14, Math.PI / 2)
  for (let i = 0; i < 4; i++) k.box(vent, 0.153, 0.092, 0.016, 0.229, 0.021, '#44434a', 0, 0, (i * Math.PI) / 4)
}

// Kat Nickola's March 2026 pictures show worn crimson carpet, pale
// shelving up to a black beam and a case turned across the aisle.
// https://europe.stripes.com/travel/the-uk/cambridge-bookshop.html
function bookcase(k: Kit, seed: number) {
  const wood = seed % 2 ? '#ded0b4' : '#ece7d9'
  k.box(0, 1.065, 0, 0.96, 2.13, 0.03, '#49392f')
  for (const x of [-0.468, 0.468]) k.box(x, 1.065, 0.134, 0.024, 2.13, 0.268, wood)
  for (let row = 0; row < 6; row++) {
    const y = 0.094 + row * 0.341
    k.box(0, y - 0.013, 0.136, 0.914, 0.026, 0.267, wood)
    // Group the books behind their individual spines. Stagger the sets
    // and break up the runs of leather with illustrated cloth bindings.
    for (let group = 0; group < 3; group++) {
      const n = 31 * seed + 7 * row + 3 * group
      const x = (group - 1) * 0.304
      const z = 0.224 + 0.008 * (n % 5)
      const h = 0.203 + 0.015 * (n % 7)
      const count = 4 + (n % 3)
      k.box(x, y + h / 2, z - 0.1, 0.301, h, 0.2, '#47372d')
      for (let i = 0; i < count; i++) {
        const width = 0.302 / count
        const u = x + (i + 0.5 - count / 2) * width
        const colour = bindings[(n + (n % 4 ? 5 * i : 0)) % bindings.length]
        panel(k, u, y + h / 2, z + 0.003, width - 0.004, h, colour, 0.85, 0.65)
        if (n % 4 === 0 || (n + i) % 3 === 0)
          panel(k, u, y + h - 0.054, z + 0.006, width * 0.79, n % 4 ? 0.024 : 0.008, '#d9be7d')
      }
    }
  }
}

function pile(k: Kit, x: number, y: number, z: number, count: number) {
  for (let i = 0; i < count; i++) {
    k.at(x, y + 0.021 + i * 0.042, z, 0.15 * Math.sin(i * 4 + x), () => {
      k.box(0, 0, 0, 0.272, 0.042, 0.195, bindings[(i * 3 + count) % bindings.length])
      panel(k, 0, 0, 0.1, 0.263, 0.029, '#d8c8aa')
    })
  }
}

function room(k: Kit) {
  const plaster = 'render:#e5d3b7'
  k.box(0, -0.054, -2.72, 3.08, 0.108, 5.46, '#944654')
  k.box(0, 2.303, -2.72, 3.08, 0.106, 5.46, plaster)
  for (const side of [-1, 1]) k.box(side * 1.523, 1.125, -2.722, 0.056, 2.26, 5.464, plaster)
  k.box(0, 1.125, -5.4, 3.06, 2.26, 0.086, plaster)
  k.box(0, 2.185, -3.12, 3.04, 0.145, 0.176, '#362d2c')

  // A narrow dogleg between the end case and the long run on the right.
  for (let i = 0; i < 5; i++) k.at(1.486, 0, -0.654 - i * 0.962, -Math.PI / 2, () => bookcase(k, i))
  for (let i = 0; i < 3; i++) k.at(-1.486, 0, -0.654 - i * 0.962, Math.PI / 2, () => bookcase(k, i + 5))
  k.at(-0.98, 0, -3.425, 0, () => bookcase(k, 8))
  for (const x of [-0.34, 0.622]) k.at(x, 0, -5.327, 0, () => bookcase(k, x < 0 ? 9 : 10))
  pile(k, -0.729, 0, -2.998, 5)
  pile(k, 1.026, 0, -3.647, 3)
  pile(k, 1.032, 0, -3.355, 7)

  // A small second-hand bookseller's desk behind the window.
  k.box(0.579, 0.407, -1.48, 0.97, 0.814, 0.496, '#663e30')
  k.box(0.579, 0.827, -1.48, 1.053, 0.046, 0.561, '#986043')
  for (const x of [0.354, 0.805]) panel(k, x, 0.417, -1.229, 0.394, 0.649, '#7c4c36')
  pile(k, 0.235, 0.85, -1.41, 6)
  pile(k, 0.876, 0.85, -1.572, 3)
  for (const side of [-1, 1])
    k.box(0.567 + side * 0.074, 0.867, -1.367, 0.148, 0.027, 0.217, ivory, 0, 0, side * 0.114)
}

function shop(k: Kit) {
  // The black skirting wraps the two short returns to Nos. 8 and 10.
  k.box(0, 0.119, 0.014, 3.56, 0.479, 0.053, '#28252a')
  k.box(-1.778, 0.119, -0.196, 0.055, 0.478, 0.418, '#28252a')
  k.box(1.802, 0.119, -0.241, 0.071, 0.478, 0.509, '#28252a', 0, -0.078)
  k.box(0, 2.378, -0.075, 2.962, 0.226, 0.179, wine)
  for (const x of [-1.445, -0.331, 1.441]) k.box(x, 1.229, -0.065, 0.106, 2.119, 0.166, wine)
  door(k, -0.891)
  books(k)
  k.at(0, 0.176, 0, 0, () => room(k))
  for (const x of [-1.445, -0.331, 1.441]) {
    k.box(x, 1.19, 0.108, 0.106, 2.504, 0.199, wine)
    k.box(x, 1.204, 0.208, 0.076, 2.472, 0.029, red)
  }
  k.box(0, 2.357, 0.106, 2.958, 0.166, 0.185, red)
  k.box(0, 2.273, 0.127, 2.88, 0.034, 0.175, wine)
  // Opaque red grounds keep these fine letters legible in the lower mip levels.
  const type = { pixelsPerMetre: 640, height: 0.96, weight: 700, border: false }
  k.sign(-0.89, 2.362, 0.207, 0.992, 0.141, 'SARAH KEY & PHIL SALIN', wine, ivory, 0, type)
  k.sign(0.554, 2.362, 0.207, 1.63, 0.141, 'THE HAUNTED BOOKSHOP', wine, ivory, 0, type)
  passageBoard(k, 0.026, 2.996, 0.682, 0.492, '#6d1427', (s, yaw) => {
    k.sign(0, 0, s * 0.024, 0.676, 0.486, 'BOOKS', '#78182b', '#fff6ec', yaw, {
      border: true,
      pixelsPerMetre: 455,
      height: 0.53,
    })
  })
}

export default {
  id,
  name: 'The Haunted Book Shop',
  shopOpenings: [{ from: [44.28, -62.01], to: [40.72, -62.03], head: 2.39, span: [0.096, 0.904] }],
  aliases: ['9 St Edward’s Passage', 'The Haunted Bookshop', 'Sarah Key Books'],
  view: [44.01, -66.16, 42.61, -62.02, 2.29587],
  wall,
  roof: 'slate:#967969',
  facade(k, face) {
    if (face.z < -61.9) {
      upper(k, face)
      k.at(0, streetThreshold(k, id, face, -0.891, 0.2), 0, 0, () => shop(k))
    }
    return true
  },
} satisfies BuildingDetail
