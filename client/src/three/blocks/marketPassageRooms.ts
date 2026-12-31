import type { Kit } from '../kit'
import { counter } from './displayJoinery'
import { marketRoom, pendant } from './marketHillRooms'
import { spray } from './planting'
import { backBar } from './regentShopRooms'

const dark = '#292428',
  walnut = '#57332c',
  chrome = 'metal:#c0c2bc',
  oak = '#bd8553'
const print = { font: 'Arial, sans-serif', border: false, tracking: 0.06 }
const sides = [-1, 1]

// The bar photograph shows a teal ceiling, coloured stools and a curved
// pelmet. The high tables face the folding frontage. Dimensions estimated.
// https://www.useyourlocal.com/pubs/ta-bouche-cambridge-15666/
// https://www.pubsgalore.co.uk/pubs/78579/
function stool(k: Kit, x: number, z: number, paint: string) {
  k.cyl(x, 0.026, z, 0.142, 0.211, 0.052, chrome, 8)
  k.cyl(x, 0.383, z, 0.032, 0.052, 0.666, chrome, 6)
  k.cyl(x, 0.741, z, 0.193, 0.183, 0.078, paint, 10)
  k.box(x, 0.234, z, 0.317, 0.027, 0.035, chrome)
}

function highTable(k: Kit, x: number, paint: string) {
  const z = -0.838
  k.box(x, 0.028, z, 0.396, 0.056, 0.399, dark)
  k.box(x, 0.524, z, 0.079, 0.957, 0.079, dark)
  k.box(x, 1.03, z, 0.766, 0.066, 0.673, oak)
  for (const side of sides) stool(k, x + side * 0.635, z, paint)
  // A tall drink with a citrus wheel and a folded tabletop menu.
  k.cyl(x + 0.146, 1.158, z + 0.135, 0.051, 0.037, 0.191, '#e49e42', 8)
  k.cyl(x + 0.188, 1.247, z + 0.157, 0.045, 0.045, 0.012, '#c0c960', 8, Math.PI / 2)
  k.box(x - 0.132, 1.185, z - 0.124, 0.151, 0.249, 0.021, '#edd46e', -0.154)
  k.box(x - 0.132, 1.234, z - 0.113, 0.121, 0.051, 0.012, walnut, -0.154)
}

export function taBouche(k: Kit, w: number) {
  const teal = '#286769',
    wall = '#d59e5d',
    berry = '#b7384d',
    grape = '#813664',
    d = 5.58
  // Stop short of the angled party wall by No. 9 and leave a solid
  // divider between this room and the north-facing lobby around the bend.
  k.box(0, -0.047, -d / 2, w, 0.094, d, 'weatheredOak:#a56943')
  k.box(0, 2.65, -d / 2, w, 0.082, d, teal)
  k.box(0, 1.31, 0.034 - d, w, 2.62, 0.068, wall)
  for (const side of sides) {
    const x = side * (w / 2 - 0.034)
    k.box(x, 1.31, -d / 2, 0.068, 2.62, d, wall)
    k.box(x - side * 0.061, 0.493, -d / 2, 0.064, 0.986, d, walnut)
    k.cyl(side * 7.336, 0.248, -1.875, 0.274, 0.199, 0.496, teal, 9)
    spray(k, side * 7.336, 0.589, -1.875, 0.591)
  }
  for (const x of [-6.22, -3.49, -1.551, 3.156, 5.031, 6.948]) {
    highTable(k, x, x < 0 ? grape : berry)
    pendant(k, x, -0.838, 2.61, '#c48342')
  }

  // The uninterrupted bar faces the door. Return one end towards
  // the windows, leaving room for the staff aisle at the other end.
  const centre = 0.824
  k.at(centre, 0, -3.837, 0, () => {
    counter(k, 9.564, walnut, dark)
    k.box(0, 0.075, 0.409, 8.286, 0.032, 0.033, chrome)
    for (const x of [-4.08, 0, 4.08]) k.box(x, 0.075, 0.326, 0.031, 0.032, 0.189, chrome)
    k.box(0, 0.985, 0, 9.593, 0.094, 0.686, walnut)
    k.at(-4.451, 0, 1.172, Math.PI / 2, () => counter(k, 1.68, walnut, dark))
    for (const side of sides) {
      k.at(side * 2.31, 0, -1.479, 0, () => backBar(k, 3.272, walnut))
      k.box(side * 1.463, 1.226, 0, 0.053, 0.388, 0.061, chrome)
      k.box(side * 1.463, 1.411, 0, 0.535, 0.063, 0.083, chrome)
      for (const dx of [-0.214, 0, 0.214]) k.box(side * 1.463 + dx, 1.392, 0.083, 0.049, 0.076, 0.164, chrome)
      for (const u of [1.021, 2.041, 3.09]) stool(k, side * u, 0.77, u > 2 ? grape : berry)
      k.cyl(side * 4.253, 2.402, 0, 0.539, 0.539, 0.416, walnut, 12)
    }
    k.box(0, 2.402, 0, 8.506, 0.42, 1.074, walnut)
    k.box(0, 2.202, 0.526, 8.412, 0.021, 0.041, 'light:#ffe295')
    k.sign(0, 2.41, 0.552, 2.886, 0.306, 'ORDER AT THE BAR', 'transparent', '#fff1ba', 0, print)
  })
  k.box(-5.556, 1.588, -5.435, 1.708, 1.365, 0.106, walnut)
  k.box(-5.556, 1.588, -5.364, 1.62, 1.277, 0.043, dark)
  k.sign(-5.556, 2.004, -5.332, 1.29, 0.211, 'Ta Bouche', 'transparent', '#fff1ba', 0, { border: false })
  for (let i = 0; i < 5; i++)
    k.box(-5.556, 1.783 - i * 0.164, -5.335, i % 2 ? 0.725 : 1.12, 0.023, 0.009, '#d3d4c3')
}

// Only the entrance is visible from the lane. The dark outer panels
// keep the end nearest Ta Bouche screened. Reception layout estimated.
// https://mashcambridge.com/contact
export function mashLobby(k: Kit, w: number) {
  const bay = w / 7,
    half = bay * 1.5,
    ink = '#242127',
    pink = 'light:#ea658b',
    blue = 'light:#878af4'
  for (const s of sides) k.box(s * 2.5 * bay, 1.314, -0.014, 2 * bay, 2.78, 0.041, 'glass:#514845')
  marketRoom(
    k,
    [
      [-half, 0],
      [half, 0],
      [half, -5.46],
      [-half, -5.46],
    ],
    1,
    2.555,
    '#393441',
    '#49474a'
  )
  k.box(0, 2.535, -2.73, half * 2, 0.04, 5.46, ink)
  // A pair of recessed doors at the end of the ticket queue.
  for (const s of sides) {
    const x = 0.75 + s * 0.519
    k.box(x, 1.074, -5.366, 1.015, 2.148, 0.107, '#1b1920')
    k.box(x, 1.021, -5.269, 0.889, 0.074, 0.11, chrome)
    k.box(x, 1.642, -5.302, 0.175, 0.565, 0.04, '#50344f')
    k.box(x, 2.225, -5.313, 1.038, 0.045, 0.073, pink)
    const edge = 0.75 + s * 1.174
    for (let i = 0; i <= 3; i++) {
      const z = -0.742 - i * 1.288
      k.cyl(edge, 0.491, z, 0.031, 0.031, 0.982, chrome, 6)
      k.cyl(edge, 0.032, z, 0.128, 0.194, 0.064, ink, 8)
      if (i) k.box(edge, 0.926, z + 0.644, 0.018, 0.063, 1.26, '#832941')
    }
    k.box(edge, 2.482, -2.967, 0.058, 0.074, 4.757, s < 0 ? blue : pink)
  }
  k.at(-1.875, 0, -1.935, 0, () => counter(k, 2.55, ink, '#563e56'))
  k.sign(-1.875, 0.507, -1.607, 1.674, 0.381, 'MASH', ink, '#fff5ed', 0, print)
  // Cloakroom shelves and label strips behind the check-in desk.
  for (let row = 0; row < 4; row++) {
    const y = 0.364 + row * 0.461
    k.box(-2.325, y, -5.085, 3.598, 0.087, 0.622, ink)
    for (let col = 0; col < 7; col++) {
      const x = -4.098 + col * 0.59
      k.box(x, y + 0.235, -5.085, 0.042, 0.403, 0.611, ink)
      if (col !== 6) k.box(x + 0.292, y, -4.768, 0.103, 0.041, 0.016, '#e1dadd')
    }
  }
  k.box(-2.325, 2.306, -5.079, 3.598, 0.311, 0.618, ink)
  k.sign(-2.325, 2.309, -4.759, 2.103, 0.271, 'CLOAKROOM', ink, '#fdf4e6', 0, print)
  k.at(3.241, 0, -3.147, -0.72, () => {
    k.box(0, 0.304, 0, 1.664, 0.608, 0.661, '#55354d')
    k.box(0, 0.79, -0.242, 1.664, 0.652, 0.181, '#713753')
  })
}
