import type { Kit } from '../kit'
import type { Point } from '../regional/millParadeRoof'
import { inscription } from '../regional/millLettering'
import { panel as face, oval } from '../regional/millPanels'
import { field, millSpiceTerrace } from '../regional/millSpiceTerrace'
import { bulb, notice, shopEntrance, windowBay } from '../regional/millSpiceWindows'
import { bistro, counter } from './displayJoinery'
import { frontRoom, millOpening, shade, stool } from '../regional/millTownRooms'
import type { BuildingDetail } from './types'

// Tompkins' opening review and its April 2025 frontispiece show a cream
// board with red patterned selvedges, one mullion and a projecting roundel.
// https://cambridgefoodies.me.uk/wp-content/uploads/2025/04/Messenger_creation_EB676399-25E5-4579-A40E-475767B631CE.jpeg
// https://www.google.com/maps/@?api=1&map_action=pano&pano=OBjSZhYRyE54BJqLavhoOg&heading=274&pitch=5&fov=17
// The bar wraps around the roaster, with a shallow shelf at the window.
// https://cambridgefoodies.me.uk/wp-content/uploads/2024/09/messenger_creation_4edc6942-12ef-4215-a92a-eb64e2fa5a876924368239748590400-771x1024.jpeg
// https://noshecambridge.co.uk/
const paint = '#515154',
  ink = '#3e4c42',
  cream = '#fff5d9',
  red = '#a45140',
  gold = '#c9945f'

function carpetBand(k: Kit, w: number, y: number) {
  face(k, 0, y, 0.338, w, 0.078, red)
  for (let i = 0; i < 26; i++) {
    const x = ((i - 12.5) * w) / 26
    oval(k, x, y, 0.345, 0.134, 0.066, i % 2 ? cream : gold, 4)
    if (i % 2) oval(k, x, y, 0.348, 0.074, 0.042, red, 4)
  }
}

function nameboard(k: Kit, w: number) {
  face(k, 0, 3.02, 0.325, w - 0.523, 0.71, cream)
  for (const y of [2.708, 3.332]) carpetBand(k, w - 0.531, y)
  // Omit 70 transparent columns per side without scaling the artwork.
  k.sign(0, 3.093, 0.339, (2.449 * 509) / 649, 0.411, 'Noshe', 'transparent', ink, 0, {
    height: 1.108,
    weight: 500,
    tracking: 0.062,
  })
  k.sign(0, 2.842, 0.341, w - 1.149, 0.143, 'COFFEEHOUSE & AFGHAN RESTAURANT', 'transparent', '#694c3e', 0, {
    weight: 600,
    height: 0.991,
    tracking: 0.182,
  })
  // Irregular gold cartouche to the left of the wordmark.
  const outline = [
    [-0.401, -0.056],
    [-0.314, -0.105],
    [-0.162, -0.206],
    [-0.078, -0.126],
    [0.072, -0.108],
    [0.107, -0.001],
    [0.301, 0.101],
    [0.407, 0.09],
    [0.322, 0.175],
    [0.115, 0.146],
    [0.013, 0.203],
    [-0.085, 0.12],
    [-0.235, 0.144],
    [-0.367, 0.103],
  ].map(([u, v]): Point => [-1.811 + u, 3.083 + v, 0.339])
  const centre: Point = [-1.811, 3.083, 0.339]
  let prev = outline.at(-1)!
  for (const next of outline) {
    k.tri(centre, prev, next, gold)
    prev = next
  }
  const x = w / 2 - 0.306
  k.box(x, 2.765, 0.437, 0.058, 0.071, 0.362, paint)
  k.at(x, 2.733, 0.659, Math.PI / 2, () => {
    k.cyl(0, 0, 0, 0.246, 0.246, 0.114, 'metal:#f8f5df', 14, Math.PI / 2)
    for (const s of [-1, 1]) {
      oval(k, 0, 0.074, 0.061 * s, 0.133, 0.133, '#b87148', 9)
      oval(k, 0, 0.074, 0.063 * s, 0.101, 0.101, '#e3b478', 9)
      k.sign(0, -0.05, 0.072 * s, 0.378, 0.131, 'Noshe', 'transparent', ink, s === 1 ? 0 : Math.PI, {
        height: 0.99,
      })
    }
  })
}

function coffeeBar(k: Kit, x: number, w: number) {
  // Slender front counter, three bar seats and the copper-coloured
  // tile panel at its return. The dark roaster sits below the flue.
  k.box(x, 1.041, -0.047, w - 0.279, 0.114, 0.572, '#d4a56e')
  face(k, x, 1.073, 0.244, w - 0.341, 0.017, '#edc28d')
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.226), 0.53, -0.075, 0.102, 0.908, 0.411, '#735036')
  for (const i of [-1, 0, 1]) {
    const px = x + 0.326 + i * w * 0.231
    k.at(px, 0.085, -0.723, Math.PI, () => stool(k, 0, 0, '#785344', '#454548'))
  }
  const u = x - w / 2 + 0.514
  k.box(u, 1.805, -0.019, 0.832, 1.711, 0.196, '#9f5741')
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 5; i++) {
      const a = u + (i - 2) * 0.153,
        b = 1.167 + j * 0.155
      face(k, a, b, 0.09, 0.146, 0.147, '#e7d6b0')
      oval(k, a, b, 0.095, 0.142, 0.134, (i + j) % 2 ? red : '#736043', 4)
    }
  k.box(u, 1.137, 0.176, 0.469, 0.106, 0.134, '#555047')
  k.cyl(u, 1.289, 0.135, 0.117, 0.117, 0.514, '#302c29', 8, 0, 0, Math.PI / 2)
  for (const s of [-1, 1]) face(k, u + s * 0.173, 1.28, 0.255, 0.019, 0.189, '#bc9b75')
  k.box(u - 0.291, 1.969, 0.153, 0.099, 1.381, 0.068, '#989388')
  face(k, u - 0.301, 1.973, 0.193, 0.018, 1.362, '#ded9cd')
  face(k, u + 0.073, 1.805, 0.091, 0.447, 0.113, '#cb9471')
  inscription(k, u + 0.073, 1.805, 0.098, 0.077, 'KENZA', '#422f2b')
  for (let i = 0; i < 4; i++) bulb(k, x - 0.671 + i * 0.476, 2.229 - (i % 2) * 0.087, 0.197, 2.671)
  for (const i of [-1, 1]) {
    const px = x + i * 0.744
    k.cyl(px, 1.108, 0.109, 0.096, 0.096, 0.02, '#ead4bf', 10)
    k.cyl(px, 1.169, 0.109, 0.058, 0.036, 0.102, '#faedd4', 10)
    k.cyl(px, 1.221, 0.109, 0.049, 0.049, 0.004, '#7a5245', 10)
    oval(k, px + 0.063, 1.172, 0.104, 0.065, 0.063, '#fff0d5', 8)
  }
}

// Low, carpeted platforms with cushions in the dining room beyond the
// coffee bar. Extend the border colours from the woven fascia inside.
// https://cambridgefoodies.me.uk/2024/09/27/noshe-afghan-cuisine-comes-to-mill-road-%F0%9F%87%A6%F0%9F%87%AB/
function dining(k: Kit, w: number) {
  frontRoom(
    k,
    0,
    w,
    6.403,
    '#e5ca9e',
    '#986c4d',
    () => {
      k.at(-2.174, 0, -2.372, Math.PI / 2, () => counter(k, 2.821, '#7e4030', '#d4a56e'))
      k.at(1.673, 0, -2.766, Math.PI / 2, () => bistro(k, '#754837', '#844132'))
      k.box(-2.172, 1.124, -1.824, 0.537, 0.362, 0.799, 'metal:#aea89d')
      k.box(-1.898, 1.119, -1.824, 0.034, 0.202, 0.676, paint)
      for (const s of [-1, 1]) {
        const x = s * 1.384 - 0.182
        k.box(x, 0.126, -5.167, 1.938, 0.252, 2.228, '#6b4132')
        k.box(x, 0.271, -5.167, 1.964, 0.064, 2.277, red)
        k.box(x, 0.524, -5.975, 1.916, 0.444, 0.561, '#914831')
        for (let i = -2; i <= 2; i++)
          k.box(x + i * 0.372, 0.884, -5.947, 0.358, 0.321, 0.207, i % 2 ? ink : gold, -0.225, 0, i * 0.04)
        k.box(x, 0.491, -4.867, 0.718, 0.376, 0.433, '#603c2b')
        k.box(x, 0.712, -4.867, 1.251, 0.066, 0.739, '#b77543')
        shade(k, x, -4.879, 2.118, '#b5793f')
        k.box(x, 1.917, -6.329, 1.468, 1.443, 0.032, red)
        face(k, x, 1.917, -6.303, 1.341, 1.302, ink)
        for (let j = -1; j <= 1; j++)
          for (let i = -1; i <= 1; i++) {
            const u = x + 0.408 * i,
              v = 1.917 + 0.398 * j
            oval(k, u, v, -6.294, 0.361, 0.369, gold, 4)
            oval(k, u, v, -6.287, 0.241, 0.263, (i + j) % 2 ? red : cream, 4)
          }
      }
    },
    0.47
  )
}

function noshe(k: Kit, w: number) {
  const x = -0.563,
    pane = w - 1.656
  dining(k, w - 0.531)
  windowBay(k, x, pane, 0.278, 2.668, paint, null, 'plateGlass:#d9e1dc')
  k.box(x, 1.446, 0.267, 0.071, 2.402, 0.101, paint)
  k.at(0, 0, -0.207, 0, () => coffeeBar(k, x, pane))
  face(k, x, 0.095, 0.247, pane - 0.028, 0.261, cream)
  inscription(k, x, 0.124, 0.255, 0.114, 'CAMBRIDGE', ink, false, 12)
  face(k, x, -0.01, 0.253, pane, 0.037, red)
  const door = w / 2 - 0.767
  shopEntrance(k, door, 1.126, paint, null, 2.287, 0.378, 0, 1)
  k.box(door, 2.479, 0.145, 1.129, 0.389, 0.253, paint)
  field(k, door, 2.474, 0.298, 0.968, 0.266, '#696664', '#37363b')
  const open = x + pane * 0.338
  face(k, open, 2.058, 0.289, 0.535, 0.246, ink)
  face(k, open, 2.058, 0.292, 0.514, 0.224, cream)
  face(k, open, 2.058, 0.295, 0.496, 0.206, ink)
  inscription(k, open, 2.058, 0.301, 0.129, 'OPEN', cream)
  for (const i of [-1, 1])
    notice(k, x + pane * 0.337 + i * 0.177, 1.707, 0.291, 0.307, 0.281, cream, i < 0 ? '#91643c' : '#7a736c')
  nameboard(k, w)
}

const model: BuildingDetail = {
  id: 'w135037192',
  name: 'Noshe',
  aliases: ['18 Mill Road'],
  shopOpenings: millOpening([1107.8, 294.7], [1101.9, 290.7], 1.294, 0.254, 2.64),
  view: [1111.35, 282.86, 1104.85, 292.7, 3.97],
  ...millSpiceTerrace(
    {
      front: [1107.8, 294.7],
      wall: 'stock:#cfc4b0',
      offset: 0.154,
      bayWidth: 1.728,
      frame: '#544749',
      cap: '#524f52',
      paint,
      flat: 18,
      flatPaint: paint,
    },
    noshe
  ),
}
export default model
