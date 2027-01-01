import { lining } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { pendant } from './hillsShopRooms'
import { pubBar, pubSnug } from './kiteTaprooms'
import { plate, rect } from './magdaleneRiver'
import { banquette, diningTable } from './millRoadTables'
import { dark, green } from './mitreParts'
import { bead, cup } from './shopProps'

// Estimated front rooms behind the two closed Bridge Street pub fronts.
// https://www.pubsgalore.co.uk/pubreviews/2654/ (10 April 2024)
// https://www.varsity.co.uk/features/29592
// https://camra.org.uk/pubs/baron-of-beef-cambridge-131204
const oak = '#835131',
  ink = '#221f1d',
  brass = 'metal:#bd8d45',
  paper = '#e4d5bb',
  timber = '#b1895b'
const type = { border: false, weight: 600, height: 0.85, pixelsPerMetre: 430, font: 'Georgia, serif' }
const pane = 'plateGlass:#8b9d99'

export function mitreRoom(k: Kit, foot: number, sill: number, head: number) {
  k.at(0, foot + 0.084, 0, 0, () => {
    // The bar and back fittings stay to the right of the yard passage.
    k.at(7.436, 0, -0.194, 0, () => lining(k, 7.47, 2.716, 7.12, '#87674d', '#76503d'))
    k.at(9.586, 0, -4.614, -Math.PI / 2, () => pubBar(k, 4.633, '#553328', 4))
    for (const z of [-3.226, -5.567]) k.at(4.553, 0, z, Math.PI / 2, () => pubSnug(k, '#863f3a'))
    // A projecting chimney breast at the back of the seating.
    k.box(5.338, 1.31, -7.051, 2.473, 2.773, 0.406, 'brick:#824f37')
    k.box(5.34, 0.547, -6.816, 1.343, 1.114, 0.128, ink)
    k.box(5.34, 1.21, -6.723, 1.924, 0.113, 0.414, '#462d24')
    k.box(5.34, 1.884, -6.794, 1.453, 0.924, 0.105, '#674331')
    k.box(5.34, 1.884, -6.731, 1.266, 0.777, 0.025, '#a8906a')
    for (const [x, caption] of [
      [4.856, 'ALES'],
      [8.089, 'PIES'],
    ] as const) {
      k.box(x, 1.024, -0.905, 1.195, 0.073, 0.631, oak)
      for (const s of [-1, 1]) {
        k.box(x + 0.413 * s, 0.496, -0.905, 0.085, 1.008, 0.447, '#422314')
        const a = x + 0.294 * s
        k.box(a, 0.743, -1.402, 0.36, 0.056, 0.35, '#874533')
        k.cyl(a, 0.353, -1.402, 0.036, 0.04, 0.732, brass, 6)
        k.cyl(a, 0.03, -1.402, 0.199, 0.236, 0.06, ink, 8)
      }
      cup(k, x - 0.291, 1.151, -0.827, 0.047, 0.035, 0.182, '#ab6931', 8)
      cup(k, x - 0.291, 1.25, -0.827, 0.047, 0.047, 0.016, paper, 8)
      k.box(x + 0.273, 1.201, -0.938, 0.193, 0.289, 0.043, ink, -0.068)
      k.sign(x + 0.273, 1.247, -0.905, 0.141, 0.041, caption, 'transparent', paper, 0, type)
    }
    for (const x of [4.91, 6.45, 8.13]) k.at(x, 0, -1.263, 0, () => pendant(k, 2.714, '#b08855'))
  })
  plate(k, rect(4, sill, 8.85, head), [], pane, -0.119)
  for (const [i, label] of ['PIES', 'FISH & CHIPS', 'ALES'].entries()) {
    const x = 4 + ((i + 0.5) * 4.85) / 3
    for (const s of [-1, 1])
      k.box(x + s * 0.709, (head + sill) / 2, -0.09, 0.052, head - sill, 0.064, '#c4c2bd')
    k.box(x, head - 0.068, -0.073, 1.443, 0.052, 0.05, paper)
    k.box(x, head - 0.291, -0.195, 1.403, 0.418, 0.027, '#6b6e6f')
    k.sign(x, sill + 0.479, -0.108, i === 1 ? 0.798 : 0.444, 0.096, label, 'transparent', paper, 0, type)
    k.sign(x, sill + 0.596, -0.108, 0.561, 0.059, 'NICHOLSON’S', 'transparent', paper, 0, type)
  }
}

export function mitreDoor(k: Kit, x: number, foot: number, head: number) {
  const h = head - foot
  k.at(x, foot, 0, 0, () => {
    k.box(0, h / 2, -0.415, 1.101, h, 0.046, dark)
    for (const s of [-1, 1]) {
      k.box(s * 0.544, h / 2, -0.2, 0.026, h, 0.412, dark)
      for (const [a, b] of [
        [0.178, 0.817],
        [0.964, 1.639],
        [1.733, 2.095],
      ]) {
        k.box(s * 0.265, (a + b) / 2, -0.38, 0.426, b - a, 0.044, '#242426')
        k.box(s * 0.265, (a + b) / 2, -0.357, 0.358, b - a - 0.054, 0.016, '#17181a')
      }
      k.box(s * 0.079, 0.999, -0.339, 0.033, 0.284, 0.045, brass)
    }
    k.box(0, 2.173, -0.352, 1.11, 0.054, 0.147, '#373537')
    k.box(0, h - 0.018, -0.211, 1.104, 0.046, 0.427, dark)
  })
}

export function baronRoom(k: Kit, foot: number) {
  k.at(0, foot + 0.063, 0, 0, () => {
    k.at(3.89, 0, -0.124, 0, () => lining(k, 7.092, 2.708, 7.14, '#c0a279', '#936f4f'))
    k.box(3.821, 0.009, -6.308, 6.719, 0.019, 1.766, 'stone:#806355')
    // There is now one long room with a shortened bar on the left.
    k.at(1.924, 0, -4.873, Math.PI / 2, () => pubBar(k, 4.031, '#334639', 4))
    k.box(3.764, 1.252, -7.201, 1.578, 2.477, 0.063, '#764c35')
    k.box(3.764, 1.215, -7.144, 1.353, 2.422, 0.069, '#44372e')
    k.box(3.764, 1.663, -7.102, 1.191, 1.232, 0.028, 'glass:#2d302d')
    for (const [s, x] of [
      [1, 0.731],
      [-1, 7.022],
    ]) {
      const yaw = (s * Math.PI) / 2
      const left = s > 0
      const depth = left ? 1.46 : 3.183
      k.at(x, 0, -depth, yaw, () => banquette(k, left ? 1.821 : 5.139, '#6b352f'))
      for (const z of left ? [-1.471] : [-1.457, -3.109, -4.727]) {
        k.at(x + s * 0.707, 0, z, yaw, () => diningTable(k, 1.154, oak))
        k.at(x + s * 0.793, 0, z, 0, () => pendant(k, 2.708, '#336053'))
      }
      // Framed prints above the benches.
      k.at(x - s * 0.313, 1.798, -depth, yaw, () => {
        for (const dx of left ? [-0.412, 0.412] : [-1.233, 0, 1.233]) {
          k.box(dx, 0, 0, 0.674, 0.677, 0.045, oak)
          k.box(dx, 0, 0.031, 0.597, 0.588, 0.026, paper)
          k.box(dx, 0, 0.049, 0.467, 0.384, 0.015, '#906041')
          k.box(dx, 0.076, 0.06, 0.467, 0.201, 0.009, '#859493')
        }
      })
    }
  })
}

// Pale leadwork and the vases inside the two windows of No. 19.
export function baronLights(k: Kit, x: number, sill: number) {
  k.at(x, sill, 0, 0, () => {
    for (const dx of [-0.694, 0, 0.694]) {
      for (const y of [1.252, 1.551]) k.box(dx, y, -0.059, 0.633, 0.012, 0.018, paper)
      k.box(dx, 1.403, -0.059, 0.019, 0.31, 0.018, paper)
      for (const side of [-1, 1]) {
        const mid = dx + side * 0.135
        k.box(dx + side * 0.263, 1.403, -0.059, 0.013, 0.31, 0.018, paper)
        for (const t of [-1, 1])
          for (const j of [-1, 1])
            k.box(mid + t * 0.065, 1.401 + j * 0.073, -0.059, 0.194, 0.014, 0.017, paper, 0, 0, -t * j * 0.845)
      }
    }
    k.box(0, -0.046, -0.269, 2.096, 0.088, 0.398, '#b99f72')
    cup(k, 0, 0.114, -0.283, 0.1, 0.067, 0.225, green, 9)
    for (const dx of [-0.13, -0.077, 0, 0.093, 0.141]) {
      const height = 0.641 - Math.abs(dx)
      k.rod(0, 0.167, -0.283, dx, height, -0.245, 0.009, '#375c28', 4)
      bead(k, dx, height, -0.241, 0.064, 0.086, 0.053, dx > 0 ? '#e1912e' : '#ecc037')
      k.tri([0, 0.217, -0.284], [dx + 0.046, 0.355, -0.256], [dx * 1.997, 0.547, -0.243], '#56733a')
    }
  })
}

export function baronDoor(k: Kit, x: number, foot: number) {
  k.at(x, foot, 0, 0, () => {
    k.box(0, 2.151, -0.085, 1.257, 0.08, 0.138, timber)
    for (const dx of [-0.566, -0.198, 0.198, 0.566]) k.box(dx, 2.283, -0.087, 0.059, 0.261, 0.142, timber)
    plate(k, rect(-0.609, 2.191, 0.609, 2.42), [], pane, -0.169)
    plate(k, rect(-0.601, 0.739, 0.601, 2.133), [], pane, -0.591)
    k.box(0, 0.381, -0.551, 1.203, 0.758, 0.09, green)
    k.box(0, 2.065, -0.552, 1.201, 0.147, 0.095, green)
    for (const s of [-1, 1]) {
      k.box(s * 0.547, 1.353, -0.554, 0.117, 1.355, 0.094, green)
      k.box(s * 0.375, 0.411, -0.49, 0.379, 0.404, 0.036, '#29312b')
    }
    k.box(0.405, 1.17, -0.529, 0.027, 0.311, 0.129, brass)
  })
  k.box(4.527, foot + 1.57, 0.187, 0.301, 0.451, 0.061, '#73432a')
  k.box(4.527, foot + 1.57, 0.224, 0.259, 0.399, 0.025, ink)
  k.sign(4.527, foot + 1.627, 0.239, 0.207, 0.05, 'MENU', 'transparent', paper, 0, type)
}
