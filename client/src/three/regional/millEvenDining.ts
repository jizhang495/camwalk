import type { Kit } from '../kit'
import { bistro, counter, lining, shelves } from '../blocks/displayJoinery'
import { marketRoom, pendant } from '../blocks/marketHillRooms'
import { backBar } from '../blocks/regentShopRooms'
import { framedPrint } from '../blocks/shopDisplays'
import { panel } from '../wallPanel'
import { menuPanel, planter } from './millTenisonDisplays'
import type { ShopRoom } from './parade'

const honey = '#ba8956'
const oak = '#875437'
const walnut = '#523023'
const ink = '#2e2929'
const ivory = '#f6ebcf'
const brass = 'metal:#bd954d'
const steel = 'metal:#b9b7ac'
const glass = 'plateGlass:#b4c9ce'
const sides = [-1, 1]

// 190. The food register covers both numbers but the 2025 frontage
// shows a separate barber at 192. Confine the bakery to the yellow bay.
// https://www.geograph.org.uk/photo/8157690
function eclipse(k: Kit, w: number, h: number) {
  const edge = w / 2 - 0.21
  marketRoom(
    k,
    [
      [-edge, 0],
      [edge, 0],
      [edge - 0.19, -6.4],
      [0.164 - edge, -6.4],
    ],
    1,
    h,
    '#e6dac5',
    '#b89c7d'
  )
  const bar = -0.631
  const count = 3
  k.box(bar, 0.961, 0.012, w - 1.983, 0.069, 0.426, honey)
  for (const s of sides) k.box(bar + (s * (w - 2.161)) / 2, 0.464, -0.096, 0.077, 0.928, 0.167, oak)
  for (let i = 0; i < count; i++) {
    const x = bar + ((i + 0.5 - count / 2) * (w - 2.082)) / count
    k.cyl(x, 0.345, -0.519, 0.048, 0.066, 0.69, ink, 6)
    k.cyl(x, 0.042, -0.519, 0.167, 0.19, 0.084, ink, 8)
    k.cyl(x, 0.721, -0.519, 0.184, 0.175, 0.062, oak, 9)
    if (i % 2 === 0) {
      k.cyl(x, 1.062, -0.002, 0.051, 0.037, 0.133, ivory, 8)
      k.cyl(x, 1.135, -0.002, 0.055, 0.055, 0.015, ink, 8)
    }
  }
  planter(k, bar + 0.22, 0.996, 0.036, 0.103, 2)
  // Small pale croissant motifs in the two yellow-framed lights.
  for (const s of sides) {
    const x = bar + s * 0.666
    k.box(x, 1.448, 0.291, 0.165, 0.286, 0.004, '#d8e4db', 0, 0, -0.417)
    for (const direction of sides) {
      const u = x + direction * 0.154
      k.tri(
        [u - 0.066, 1.546, 0.291],
        [u + direction * 0.051, 1.247, 0.291],
        [u + 0.067, 1.477, 0.291],
        '#d8e4db'
      )
    }
  }
  // Three shelves of crusty loaves, with an angled scoring cut.
  const span = w - 1.372
  k.box(0, 1.136, -6.243, span, 2.272, 0.187, oak)
  for (let j = 0; j < 3; j++) {
    const y = 1.001 + 0.42 * j
    k.box(0, y, -5.985, span, 0.058, 0.429, honey)
    k.box(0, y + 0.36, -5.997, span, 0.027, 0.085, 'light:#ffe4b6')
    const n = Math.floor(span / 0.461)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5 - n / 2) * span) / n
      k.cyl(
        x,
        y + 0.142,
        -5.991,
        0.117,
        0.114,
        0.354,
        (i + j) % 3 ? '#ca8343' : '#a8552c',
        8,
        0,
        0,
        Math.PI / 2
      )
      k.box(x, y + 0.209, -5.897, 0.186, 0.02, 0.021, '#edc384', 0, 0, 0.2)
    }
  }
  for (const s of sides) pendant(k, s * 0.84, -2.764, h, ivory)
  k.at(1.054, 0, -3.85, 0, () => counter(k, 1.197, '#965338', ivory))
  k.at(1.79, 0, -3.602, -1.541, () => menuPanel(k, 0, 1.793, 0, 1.065, '#875432'))
  k.box(-0.567, 0.438, -3.85, 1.975, 0.876, 0.709, '#ae6941')
  k.box(-0.567, 1.205, -3.501, 1.975, 0.652, 0.009, glass)
  for (const side of sides) k.box(-0.567 + side * 0.994, 1.205, -3.85, 0.033, 0.652, 0.711, brass)
  for (let j = 0; j < 3; j++) {
    const y = 0.899 + j * 0.307
    k.box(-0.567, y, -3.847, 2.01, 0.046, 0.731, ivory)
    if (j === 2) continue
    for (let i = 0; i < 5; i++) {
      const x = -0.567 + (i - 2) * 0.373
      k.cyl(x, y + 0.085, -3.758, 0.152, 0.12, 0.124, j ? '#df9959' : '#b97134', 9)
      k.cyl(x, y + 0.162, -3.758, 0.091, 0.116, 0.03, i % 2 ? ivory : '#65342a', 9)
    }
  }
  k.box(0.238, 2.082, -3.871, 2.01, 0.416, 0.055, walnut)
  for (const s of sides) k.box(0.238 + s * 0.729, (2.29 + h) / 2, -3.871, 0.016, h - 2.29, 0.016, brass)
  k.sign(0.238, 2.082, -3.835, 1.613, 0.294, 'ECLIPSE', 'transparent', ivory, 0, {
    border: false,
    tracking: 0.118,
  })
}

function cocktail(k: Kit, x: number, y: number, z: number, tint: string) {
  k.cyl(x, y + 0.008, z, 0.057, 0.06, 0.016, steel, 8)
  k.cyl(x, y + 0.075, z, 0.009, 0.012, 0.128, steel, 6)
  k.cyl(x, y + 0.183, z, 0.09, 0.012, 0.106, tint, 10)
  k.cyl(x, y + 0.235, z, 0.092, 0.089, 0.009, ivory, 10)
  k.cyl(x + 0.063, y + 0.246, z + 0.014, 0.038, 0.038, 0.012, '#b4bc54', 8, Math.PI / 2)
}

// 196 and 198. See the contrasting shopfronts and canopies at
// https://www.geograph.org.uk/photo/6927597
// The timber dado, upholstered tables and cocktail service are inferred.
function cocktails196(k: Kit, w: number, h: number) {
  const edge = w / 2 - 0.215
  marketRoom(
    k,
    [
      [-edge, 0],
      [edge, 0],
      [edge, -7.18],
      [-edge, -7.18],
    ],
    1,
    h,
    '#6d483c',
    '#483630'
  )
  const lampX = 0.282 - w / 2
  k.box(lampX, h + 0.557, 0.436, 0.036, 0.038, 0.337, brass)
  k.cyl(lampX, h + 0.474, 0.573, 0.037, 0.083, 0.141, ink, 8)
  k.cyl(lampX, h + 0.396, 0.573, 0.071, 0.071, 0.016, 'light:#ffd288', 8)
  for (const s of sides) {
    k.sign(s * (w / 2 - 0.553), h + 0.345, 0.301, 0.457, 0.279, '196', 'transparent', '#dac899', 0, {
      border: false,
      weight: 500,
    })
    k.box(s * (edge - 0.085), 0.479, -3.508, 0.054, 0.958, 7.016, walnut)
    k.box(s * (edge - 0.109), 0.964, -3.508, 0.11, 0.043, 7.016, '#986442')
    k.at(-edge + 0.054, 0, -3.47 + s * 1.348, Math.PI / 2, () =>
      framedPrint(k, 0, 1.745, 0, 0.868, 0.952, 1 + s)
    )
  }
  // The bar runs down the right wall. Leave a working space between the
  // backlit bottles and the brass footrail on the customer side.
  k.at(2.145, 0, -4.031, -Math.PI / 2, () => {
    backBar(k, 3.342, walnut)
    k.box(0, 0.477, 0.064, 3.346, 0.951, 0.298, walnut)
    k.box(0, 0.479, 1.171, 3.131, 0.958, 0.591, '#66362a')
    k.box(0, 1.002, 1.171, 3.239, 0.088, 0.705, oak)
    k.box(0, 0.183, 1.561, 3.07, 0.044, 0.042, brass)
    for (let i = -5; i <= 5; i++) k.box(0.295 * i, 0.493, 1.478, 0.031, 0.919, 0.039, walnut)
    for (const s of sides) {
      k.box(s * 1.408, 0.183, 1.506, 0.039, 0.039, 0.123, brass)
      const x = s * 0.887
      k.cyl(x, 0.049, 1.923, 0.147, 0.17, 0.098, ink, 8)
      k.cyl(x, 0.379, 1.923, 0.032, 0.048, 0.562, brass, 7)
      k.cyl(x, 0.713, 1.923, 0.192, 0.174, 0.106, '#973f31', 10)
      cocktail(k, x, 1.046, 1.284, '#bd6331')
    }
    for (let i = -1; i <= 1; i++) {
      k.cyl(i * 0.142, 1.144, 1.14, 0.066, 0.041, 0.196, steel, 8)
      k.cyl(i * 0.142, 1.282, 1.14, 0.038, 0.066, 0.081, steel, 8)
    }
  })
  for (const [x, z, angle] of [
    [0.758, -1.052, 0.136],
    [-1.321, -3.308, 1.507],
    [-1.386, -5.451, 1.68],
  ]) {
    k.at(x, 0, z, angle, () => {
      bistro(k, walnut, '#965441')
      cocktail(k, -0.163, 0.75, 0.034, '#a83c31')
      k.cyl(0.046, 0.819, -0.145, 0.049, 0.051, 0.138, '#b89065', 8)
      k.cyl(0.046, 0.904, -0.145, 0.002, 0.02, 0.033, 'light:#ffde83', 6)
      pendant(k, 0, 0, h, brass)
    })
  }
  k.at(0.115, 0, -6.956, 0, () => backBar(k, 2.453, walnut))
  k.box(0.115, 0.464, -6.856, 2.486, 0.928, 0.408, walnut)
  planter(k, -0.187, 0, -0.212, 0.163, 4, 0.659)
}

// 198 and 210 serve different sorts of breakfast. Keep the brass
// pendant over the table, with a saucer, a plate and a little garnish.
function breakfastTable(k: Kit, h: number, sage: boolean) {
  bistro(k, sage ? honey : oak, sage ? '#627354' : '#7e3438')
  k.cyl(-0.115, 0.764, 0, 0.151, 0.127, 0.028, ivory, 10)
  k.cyl(-0.124, 0.792, 0, 0.116, 0.102, 0.028, sage ? '#e8b959' : '#c5813a', 9)
  for (let j = -1; j <= 1; j++)
    k.cyl(-0.139 + j * 0.065, 0.823, 0.017, 0.038, 0.033, 0.035, sage ? '#849444' : '#a43725', 7)
  pendant(k, 0, 0, h, sage ? brass : '#853035')
}

function blueSage(k: Kit, w: number, h: number) {
  const edge = w / 2 - 0.214
  marketRoom(
    k,
    [
      [-edge, 0],
      [edge, 0],
      [1.361, -6.78],
      [-2.951, -6.78],
      [-2.951, -1.415],
    ],
    1,
    h,
    '#dbad54',
    '#926849'
  )
  k.sign(0, h + 0.352, 0.302, w - 0.682, 0.35, 'Café Blue Sage', 'transparent', '#341e19', 0, { border: false })
  k.cyl(-0.642, h - 0.064, 0.395, 0.096, 0.096, w - 1.632, '#474749', 8, 0, 0, Math.PI / 2)
  // Potted herbs over the black tiled riser.
  for (let i = 0; i < 8; i++) {
    const x = -0.631 + (i - 3.5) * 0.246
    panel(k, x, 0.187, 0.303, 0.239, 0.352, '#342f32')
    if (i % 2) planter(k, x, 0.424, 0.089, 0.12, 2 + i, 0.231)
  }
  k.at(-0.573, 0, -0.92, 0, () => breakfastTable(k, h, true))
  k.at(-1.813, 0, -3.438, Math.PI / 2, () => counter(k, 2.961, '#d1a452', ivory))
  k.at(0.582, 0, -3.877, Math.PI / 2, () => breakfastTable(k, h, true))
  k.at(-1.905, 0, -5.817, -0.207, () => breakfastTable(k, h, true))
  k.at(-2.699, 0, -3.445, Math.PI / 2, () =>
    shelves(k, 2.759, oak, ['#a75c3f', ivory, '#899353', '#c69753'], 4)
  )
  menuPanel(k, 0.304, 1.719, -6.688, 1.438, '#536c53')
  framedPrint(k, -1.89, 1.732, -6.719, 0.958, 0.765, 1)
}

// No. 200 between Blue Sage and Bamboo. The August 2025 photograph
// shows boarding across the shop. Retain a lower screen so the empty
// dining room and disused fittings remain visible through the upper glass.
// https://www.geograph.org.uk/photo/8157519
// https://onlicence.uk/premises/jeffrey-s-brasserie-cb1-e8f0a3516a
const formerBrasserie: ShopRoom = (k, w, h, door, opening) => {
  lining(k, w - 0.394, h, 8.06, '#beb3a2', '#837466')
  const left = 0.208 - w / 2
  const sheet = (door - opening / 2 - left) / 3
  for (let i = 0; i < 3; i++) {
    const x = left + (i + 0.5) * sheet
    k.box(x, 0.884, 0.331, sheet - 0.006, 1.142, 0.041, i === 1 ? '#b8986e' : '#c5a47c')
    for (const side of sides)
      for (const y of [0.382, 1.386]) k.box(x + side * sheet * 0.438, y, 0.357, 0.019, 0.019, 0.012, ink)
  }
  k.box(door, 0.594, 0.218, opening - 0.118, 0.974, 0.04, '#b99872')
  // Tables pushed against the old wall bench, with the door aisle clear.
  k.box(-1.883, 0.236, -3.58, 0.513, 0.472, 6.03, walnut)
  k.box(-2.073, 0.788, -3.58, 0.104, 0.632, 6.014, '#754d46')
  for (const z of [-1.52, -3.58, -5.62]) {
    k.box(-1.132, 0.733, z, 0.877, 0.054, 0.886, oak)
    k.box(-1.132, 0.354, z, 0.072, 0.708, 0.072, ink)
    k.box(-1.132, 0.022, z, 0.51, 0.044, 0.51, ink)
    k.rod(-1.132, h, z, -1.132, 2.003, z, 0.009, ink, 5)
    k.cyl(-1.132, 1.936, z, 0.085, 0.177, 0.154, brass, 8)
  }
  k.at(1.903, 0, -4.57, -Math.PI / 2, () => shelves(k, 3.07, walnut, [], 5))
  k.box(0.214, 0.496, -7.319, 3.195, 0.992, 0.641, walnut)
  k.box(0.214, 1.018, -7.319, 3.26, 0.052, 0.743, honey)
}

// The café's high intermediate rail and exposed brick below the glazing.
// https://www.geograph.org.uk/photo/6522643
function blds(k: Kit, w: number, h: number) {
  const edge = w / 2 - 0.207
  marketRoom(
    k,
    [
      [-edge, 0],
      [edge, 0],
      [edge + 0.21, -7.315],
      [0.151 - edge, -7.315],
    ],
    1,
    h,
    '#e6ddc8',
    '#92867a'
  )
  k.box(0, h + 0.32, 0.294, w - 0.12, 0.51, 0.031, '#f2eee2')
  k.sign(0, h + 0.404, 0.313, w - 0.774, 0.304, 'B . L . D ’ s', 'transparent', '#2b3453', 0, {
    border: false,
    tracking: 0.12,
  })
  k.sign(0, h + 0.195, 0.313, w - 1.106, 0.167, 'CAFE RESTAURANT', 'transparent', '#732839', 0, {
    border: false,
    tracking: 0.091,
  })
  k.box(0.631, h - 0.787, 0.311, w - 1.698, 0.046, 0.047, '#6c263a')
  k.box(0.631, 0.174, 0.301, w - 1.721, 0.359, 0.029, 'stock:#baa080')
  for (const z of [-0.884, -2.611, -4.275]) k.at(1.013, 0, z, 0, () => breakfastTable(k, h, false))
  k.at(-1.732, 0, -3.486, Math.PI / 2, () =>
    shelves(k, 2.886, '#604638', ['#ad3432', '#ebc55c', '#59838e', ivory], 5)
  )
  k.at(0.119, 0, -5.888, 0, () => counter(k, 3.159, '#793743', ivory))
  for (const s of sides) menuPanel(k, s * 0.826, 1.952, -7.22, 1.532, s < 0 ? '#94392e' : '#233450')
  k.box(-0.519, 1.116, -5.944, 0.883, 0.352, 0.332, steel)
  for (let i = 0; i < 4; i++) k.cyl(-0.831 + i * 0.203, 1.359, -5.94, 0.049, 0.062, 0.134, ivory, 7)
}

// 212. Cream lettering on green, a shallow bank of fanlights and a
// cluster of bulbs over the deli. Wooden shelves face the long case.
// https://www.geograph.org.uk/photo/6944686
function limoncello(k: Kit, w: number, h: number) {
  const edge = w / 2 - 0.216
  marketRoom(
    k,
    [
      [-edge, 0],
      [edge, 0],
      [2.534, -7.326],
      [-edge, -7.326],
    ],
    1,
    h,
    '#c7a675',
    '#76604b'
  )
  k.sign(0, h + 0.364, 0.294, 3.91, 0.374, 'Limoncello', 'transparent', '#f4df89', 0, {
    border: false,
    weight: 600,
  })
  k.sign(0, h + 0.148, 0.294, 2.162, 0.137, 'Italian Deli-Trattoria', 'transparent', ivory, 0, {
    border: false,
  })
  k.sign(-2.388, h + 0.419, 0.294, 0.594, 0.151, 'No 212', 'transparent', ivory, 0, { border: false })
  // Two yellow lemons on a small blade over the door.
  const blade = w / 2 - 0.197
  k.box(blade, h + 0.52, 0.759, 0.047, 0.051, 1.162, ink)
  k.box(blade, h + 0.198, 0.887, 0.105, 0.621, 0.806, '#203c33')
  for (const s of sides)
    k.at(blade + s * 0.055, h + 0.198, 0.887, (s * Math.PI) / 2, () => {
      k.sign(0, 0.178, 0.006, 0.747, 0.114, 'LIMONCELLO', 'transparent', '#e9d269', 0, { border: false })
      for (const side of sides) {
        k.box(side * 0.113, 0.018, 0.009, 0.121, 0.041, 0.013, '#8ca94d', 0, 0, -side * 0.316)
        k.ball(side * 0.111, -0.094, 0.019, 0.098, 0.082, 0.025, '#dac346')
      }
    })
  // Individual imported tins and pasta bags sit on the display sill.
  for (let i = 0; i < 9; i++) {
    const x = -2.427 + i * 0.439,
      colour = ['#b83d2f', '#e2ae42', '#47694b'][i % 3]
    if (i % 2) {
      k.cyl(x, 0.531, 0.148, 0.089, 0.085, 0.214, colour, 8)
      k.cyl(x, 0.646, 0.148, 0.09, 0.09, 0.017, brass, 8)
    } else {
      k.box(x, 0.58, 0.144, 0.224, 0.312, 0.14, colour)
      k.box(x, 0.751, 0.144, 0.223, 0.042, 0.043, ivory)
    }
    panel(k, x, 0.538, i % 2 ? 0.241 : 0.218, 0.116, 0.078, ivory)
  }
  for (let i = 0; i < 11; i++) k.box(-2.477 + i * 0.371, h - 0.286, 0.259, 0.018, 0.278, 0.027, walnut)
  k.at(-2.522, 0, -2.534, Math.PI / 2, () => backBar(k, 3.622, walnut))
  k.box(-2.418, 0.465, -2.534, 0.402, 0.93, 3.622, walnut)
  k.at(-0.655, 0, -2.155, Math.PI / 2, () => {
    k.box(0, 0.34, 0, 3.138, 0.68, 0.828, oak)
    k.box(0, 0.973, 0.407, 3.138, 0.586, 0.012, glass)
    k.box(0, 0.973, -0.407, 3.138, 0.586, 0.031, ivory)
    for (const s of sides) k.box(1.565 * s, 0.973, 0, 0.014, 0.586, 0.798, glass)
    for (let j = 0; j < 3; j++) {
      const y = 0.694 + j * 0.287
      k.box(0, y, 0, 3.186, 0.028, 0.842, ivory)
      if (j === 2) continue
      for (let i = 0; i < 7; i++) {
        const x = (i - 3) * 0.436
        if (j) {
          k.cyl(x, y + 0.112, 0, 0.194, 0.191, 0.196, i % 2 ? '#ddb154' : '#c05936', 10)
          k.cyl(x, y + 0.212, 0, 0.14, 0.14, 0.01, ivory, 10)
        } else {
          k.cyl(x, y + 0.109, 0, 0.089, 0.092, 0.564, '#813e33', 9, Math.PI / 2)
          k.cyl(x, y + 0.109, 0.283, 0.071, 0.071, 0.016, '#db9d84', 9, Math.PI / 2)
        }
      }
    }
  })
  for (let i = 0; i < 4; i++) {
    const z = -0.853 - i * 0.811
    const drop = 0.51 + (i % 3) * 0.158
    k.box(-0.655, h - drop / 2, z, 0.012, drop, 0.012, ink)
    k.ball(-0.655, h - drop, z, 0.081, 0.123, 0.081, 'light:#ffd190')
  }
  k.at(-1.118, 0, -4.511, 0, () => counter(k, 1.838, '#4d5140', honey))
  k.at(-0.948, 0, -7.065, 0, () =>
    shelves(k, 2.935, oak, ['#edb752', '#cb6033', '#e4b560', '#498058', '#cad28b'], 5)
  )
  for (const z of [-4.805, -6.356]) k.at(1.357, 0, z, 0, () => bistro(k, honey, '#48523d'))
}

// 214–216. Two entrances flank a pier on the same surveyed edge.
// One shop spans them. View from either door straight down the aisle.
const chilli = '#ad392c'
function booth(k: Kit, h: number) {
  k.box(0, 0.364, 0, 0.241, 0.728, 0.512, ink)
  k.box(0, 0.758, 0, 0.871, 0.06, 1.214, honey)
  for (const s of sides) {
    k.box(s * 0.691, 0.197, 0, 0.494, 0.394, 1.211, walnut)
    k.box(s * 0.691, 0.442, 0, 0.504, 0.096, 1.243, chilli)
    k.box(s * 0.923, 0.707, 0, 0.109, 0.679, 1.249, chilli, 0, 0, -s * 0.06)
    for (let j = -2; j <= 2; j++)
      k.box(s * 0.859, 0.748, j * 0.242, 0.032, 0.463, 0.225, '#c55038', 0, 0, -s * 0.06)
  }
  // Sauces at the wall, a drinks cup and a tray of grilled chicken.
  const z = 0.361
  k.box(0, 0.814, z, 0.432, 0.052, 0.146, walnut)
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 0.132
    k.cyl(x, 0.931, z, 0.034, 0.046, 0.182, ['#b3b04c', '#db842b', chilli][i], 8)
    k.cyl(x, 1.047, z, 0.012, 0.033, 0.051, ivory, 7)
  }
  k.cyl(-0.264, 0.891, 0.044, 0.059, 0.047, 0.206, chilli, 8)
  k.cyl(-0.264, 1.002, 0.044, 0.064, 0.065, 0.016, ivory, 8)
  k.rod(-0.264, 1.009, 0.044, -0.24, 1.122, 0.044, 0.007, ivory, 5)
  k.box(0.124, 0.811, -z * 0.466, 0.362, 0.046, 0.274, ivory)
  for (const s of sides) {
    const x = 0.124 + s * 0.074
    k.ball(x, 0.88, -z * 0.466, 0.069, 0.054, 0.114, '#bc6029')
    for (const t of sides) k.box(x, 0.932, -z * 0.466 + t * 0.031, 0.092, 0.012, 0.016, '#683218', 0, 0.18)
  }
  pendant(k, 0, 0, h, ink)
}

function zidans(k: Kit, w: number, h: number, door: number, opening: number) {
  orderDoor(k, w, h, door, opening)
  k.at(w / 2, 0, 0, 0, () => {
    const edge = w - 0.254
    lining(k, edge * 2, h, 7.93, '#d6baa0', '#897669')
    k.box(0, h + 0.318, 0.302, 2 * w - 0.172, 0.559, 0.041, '#932c24')
    k.sign(0, h + 0.32, 0.334, 5.862, 0.511, 'ZIDAN’S   PIRI PIRI', 'transparent', ivory, 0, {
      border: false,
      font: 'Arial,sans-serif',
      weight: 900,
      tracking: 0.047,
    })
    for (const s of sides) {
      k.box(s * (edge - 0.092), 0.604, -2.614, 0.092, 1.208, 5.218, walnut)
      k.box(s * (edge - 0.137), 1.24, -2.614, 0.127, 0.064, 5.218, honey)
      for (const z of [-1.257, -3.717]) k.at(s * 2.773, 0, z, (s * Math.PI) / 2, () => booth(k, h))
      k.at(s * (edge - 0.081), 0, -2.508, (-s * Math.PI) / 2, () => {
        k.box(0, 1.861, 0, 1.786, 0.925, 0.061, ink)
        panel(k, 0, 1.861, 0.033, 1.715, 0.837, '#cc562f')
        for (let i = -2; i <= 2; i++) {
          // A row of tapered red and yellow chillies with green stalks.
          k.cyl(i * 0.318, 1.838, 0.059, 0.109, 0.021, 0.413, i % 2 ? '#edb342' : '#9c2723', 6, 0, 0, -0.34)
          k.box(i * 0.318 + 0.071, 2.076, 0.061, 0.045, 0.105, 0.022, '#4a7335', 0, 0, 0.21)
        }
      })
    }
    k.at(-0.281, 0, -5.812, 0, () => counter(k, 4.669, '#932c24', ink))
    for (const s of sides) k.box(-0.281, 0.512 + s * 0.182, -5.501, 4.568, 0.033, 0.021, '#efb747')
    k.box(-0.649, 0.506, -7.388, 3.852, 1.012, 0.655, steel)
    // Heat lamps over the pass and a hot grill in the open kitchen.
    k.box(-0.649, 1.094, -7.388, 3.906, 0.164, 0.685, ink)
    for (let i = -3; i <= 3; i++) {
      const x = -0.649 + i * 0.503
      k.box(x, 1.116, -7.039, 0.353, 0.042, 0.014, 'light:#ed6925')
      k.cyl(x, 1.21, -7.286, 0.138, 0.106, 0.068, '#b86135', 8)
    }
    k.box(-0.649, 1.676, -7.316, 4.072, 0.228, 0.981, steel)
    k.box(-0.649, 1.557, -6.879, 3.976, 0.022, 0.082, 'light:#ffd597')
    k.box(2.424, 1.02, -7.18, 0.981, 2.04, 0.805, ink)
    k.box(2.424, 1.922, -6.756, 0.904, 0.164, 0.032, 'light:#fbddaa')
    for (let j = 0; j < 4; j++) {
      const y = 0.358 + j * 0.369
      k.box(2.424, y, -6.718, 0.926, 0.037, 0.206, steel)
      for (let i = -2; i <= 2; i++)
        k.cyl(
          2.424 + i * 0.162,
          y + 0.14,
          -6.698,
          0.06,
          0.065,
          0.235,
          [chilli, '#568b90', '#dc8944', ivory][j],
          7
        )
    }
    k.box(2.424, 1.046, -6.608, 0.932, 1.55, 0.012, glass)
    for (let i = 0; i < 4; i++) {
      const x = -0.281 + (i - 1.5) * 1.164
      menuPanel(k, x, 2.164, -6.241, 1.14, chilli)
      k.box(x, (h + 2.494) / 2, -6.241, 0.039, h - 2.494, 0.039, ink)
      k.sign(
        x,
        2.371,
        -6.208,
        1.041,
        0.146,
        ['CHICKEN', 'BURGERS', 'WRAPS', 'SIDES'][i],
        'transparent',
        ivory,
        0,
        { border: false, font: 'Arial,sans-serif' }
      )
    }
  })
}

function orderDoor(k: Kit, _w: number, _h: number, door: number, opening: number) {
  k.box(door, 0.009, -0.425, opening, 0.018, 0.811, ink)
  k.sign(door, 2.167, 0.09, 0.586, 0.168, 'PIRI PIRI', '#932c24', ivory, 0, { border: false })
}

export const millEvenDining: Record<string, ShopRoom[]> = {
  w133151971: [eclipse],
  w133151984: [cocktails196],
  w133151951: [blueSage],
  w133151979: [formerBrasserie],
  w133146406: [blds],
  w133146407: [limoncello],
  w133146409: [zidans, orderDoor],
}
