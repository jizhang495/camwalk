import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import type { BuildingDetail, Elevation } from './types'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { clothesRail, espresso } from './marketStreetDisplays'
import { marketBlind } from './marketJoinery'

// The four shopfronts west of Market Passage. Photographs, shop plan and
// oblique views of the balcony and signs on pp. 5–9 of the 2025 particulars:
// https://forge-cp.com/wp-content/uploads/2025/03/Forge-Caffe-Nero-Cambridge-Brochure.pdf#page=6
// 14–15 after the change from WHSmith, before the September 2026 closure:
// https://www.geograph.org.uk/photo/8147986
// https://downthetubes.net/british-comics-reference/tg-jones-closures-the-winners-the-losers/
const sides = [-1, 1]
const stone = 'portland:#eadbc1'
const pale = '#f2ebdf'
const iron = 'metal:#272734'
const steel = 'metal:#bdbfc2'
const pane = 'plateGlass:#88999f'
const white = '!#fffdf0'
const red = '#ba1435'
const blue = '#355599'
const sans = { font: 'Arial, sans-serif', weight: 800, height: 0.79, border: false }

// Raised, square-cut lettering on the two adjoining restaurants.
const strokes: Record<string, number[][]> = {
  A: [
    [0, 0, 3, 8, 6, 0],
    [1, 3, 5, 3],
  ],
  B: [
    [0, 0, 0, 8, 5, 8, 6, 7, 6, 5, 5, 4, 0, 4],
    [5, 4, 6, 3, 6, 1, 5, 0, 0, 0],
  ],
  C: [[6, 8, 1, 8, 0, 7, 0, 1, 1, 0, 6, 0]],
  E: [
    [6, 8, 0, 8, 0, 0, 6, 0],
    [0, 4, 5, 4],
  ],
  F: [
    [6, 8, 0, 8, 0, 0],
    [0, 4, 5, 4],
  ],
  K: [
    [0, 0, 0, 8],
    [6, 8, 0, 3],
    [2, 5, 6, 0],
  ],
  L: [[0, 8, 0, 0, 6, 0]],
  M: [[0, 0, 0, 8, 3, 4, 6, 8, 6, 0]],
  N: [[0, 0, 0, 8, 6, 0, 6, 8]],
  O: [[1, 0, 0, 1, 0, 7, 1, 8, 5, 8, 6, 7, 6, 1, 5, 0, 1, 0]],
  R: [
    [0, 0, 0, 8, 6, 8, 6, 4, 0, 4],
    [3, 4, 6, 0],
  ],
  T: [
    [0, 8, 6, 8],
    [3, 8, 3, 0],
  ],
  X: [
    [0, 0, 6, 8],
    [6, 0, 0, 8],
  ],
}

function letters(k: Kit, word: string, x: number, y: number, z: number, scale: number, ink: string) {
  let start = x - (word.length * 4.4 - 1.4) * scale
  for (const letter of word) {
    const paths = letter === 'È' ? [...strokes.E, [2, 11, 5, 10]] : (strokes[letter] ?? [])
    for (const p of paths) {
      for (let i = 2; i < p.length; i += 2) {
        const dx = p[i] - p[i - 2]
        const dy = p[i + 1] - p[i - 1]
        const cx = start + (p[i] - dx / 2) * scale
        const cy = y + (p[i + 1] - dy / 2 - 4) * scale
        const angle = Math.atan2(dy, dx)
        const len = (Math.hypot(dx, dy) + 1.25) * scale
        k.box(cx, cy, z, len, 1.91 * scale, 0.115, steel, 0, 0, angle)
        k.box(cx, cy, z + 0.061, len - 0.011, 1.56 * scale, 0.018, ink, 0, 0, angle)
      }
    }
    start += 8.8 * scale
  }
}

function blade(k: Kit, x: number, y: number, label: string, colour: string, print = '#ffffff') {
  k.box(x, y + 0.38, 0.68, 0.06, 0.055, 1.32, iron)
  k.box(x, y, 0.85, 0.087, 0.71, 0.96, colour)
  for (const s of sides)
    k.sign(x + s * 0.048, y, 0.85, 0.957, 0.707, label, colour, print, (s * Math.PI) / 2, sans)
}

function sash(k: Kit, x: number, bottom: number, height: number, transom = false) {
  const y = bottom + height / 2
  const w = transom ? 1.43 : 1.26
  k.box(x, y, 0.102, w + 0.1, height + 0.08, 0.08, '#4e443b')
  k.box(x, y, 0.147, w, height, 0.042, transom ? 'glass:#787675' : 'sash:#d6cbbb')
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.035), y, 0.199, 0.081, height, 0.089, pale)
    k.box(x, y + s * (height / 2 - 0.034), 0.2, w, 0.077, 0.077, pale)
  }
  k.box(x, transom ? bottom + height - 0.56 : y, 0.207, w, 0.076, 0.088, pale)
  if (transom) k.box(x, bottom + height - 0.28, 0.211, 0.081, 0.557, 0.075, pale)
  k.box(x, bottom - 0.092, 0.169, w + 0.33, 0.13, 0.312, stone)
  k.box(x, bottom + height + 0.156, 0.106, w + 0.21, 0.23, 0.094, 'portland:#c8af8d')
}

function parapet(k: Kit, w: number, top: number, brick: string, head = 0) {
  // The survey eave is that of the rear service range. Close the taller
  // parapets back against the individual ridges at the street.
  k.box(0, (head + top) / 2, -0.473, w, top - head, 1.112, brick)
  k.box(0, top - 0.37, 0.111, w, 0.107, 0.136, stone)
  k.box(0, top, -0.437, w + 0.026, 0.141, 1.412, stone)
}

function doors(k: Kit, x: number, w: number, frame: string) {
  k.box(x, 0.054, 0.249, w, 0.06, 0.301, '#746e68')
  k.box(x, 0.083, 0.248, w, 0.016, 0.111, steel)
  for (const i of [-1, 0, 1]) k.box(x + (i * w) / 2, 1.317, 0.196, 0.053, 2.576, 0.081, frame)
  for (const y of [0.089, 2.602]) k.box(x, y, 0.194, w, 0.089, 0.079, frame)
  for (const s of sides) {
    k.box(x + s * (w / 2 + 0.032), 1.329, 0.263, 0.046, 2.632, 0.214, frame)
    const u = x + s * 0.139
    k.cyl(u, 1.285, 0.302, 0.026, 0.026, 1.415, steel)
    for (const y of [0.6, 1.97]) k.box(u, y, 0.267, 0.045, 0.045, 0.115, steel)
  }
}

function stationer(k: Kit, w: number, drop: number) {
  parapet(k, w, 12.06 + drop, 'stock:#ecd9b1')
  for (let i = -2; i <= 2; i++) {
    sash(k, i * 2.45, 4.46 + drop, 2.82)
    sash(k, i * 2.45, 8.46 + drop, 2.09)
  }
  // Keep the blue fascia and the two deep display bays, with unlit
  // glazing and the metal grille down behind the central doors.
  k.box(0, 1.62, 0.12, w, 3.21, 0.058, '#36353b')
  k.box(0, 1.561, 0.189, 4.734, 2.966, 0.009, pane)
  for (let i = 0; i < 22; i++) k.box(0, 0.14 + i * 0.14, 0.165, 4.708, 0.04, 0.012, 'metal:#77767c', 0.28)
  for (let i = -3; i <= 3; i++) k.box(i * 0.695, 1.58, 0.159, 0.019, 3.038, 0.014, 'metal:#5b585b')
  k.box(0, 3.094, 0.223, 4.74, 0.19, 0.191, iron)
  for (const s of sides) {
    for (const offset of [0.32, 3.634]) {
      const x = s * (w / 2 - offset)
      k.box(x, 2.027, 0.196, 0.6, 4.054, 0.281, pale)
      for (let i = 1; i <= 7; i++) k.box(x, i * 0.455, 0.336, 0.594, 0.016, 0.016, '#998e86')
      for (const y of [0.224, 3.2, 3.674, 4.023]) k.box(x, y, 0.256, 0.741, 0.195, 0.327, stone)
    }
    const bay = s * (w / 2 - 1.977)
    k.box(bay, 0.21, 0.256, 2.746, 0.42, 0.236, stone)
    k.box(bay, 0.426, 0.252, 2.694, 0.058, 0.296, pale)
    // Shadowed head, empty sill and narrow metal stops in the outer plane.
    k.box(bay, 3.053, 0.221, 2.71, 0.102, 0.203, '#37343b')
    k.box(bay, 0.483, 0.216, 2.71, 0.066, 0.169, '#726c64')
    k.box(bay, 1.759, 0.294, 2.694, 2.506, 0.009, 'glass:#43454a')
    for (const u of [-1.339, 0, 1.339]) k.box(bay + u, 1.768, 0.312, 0.031, 2.571, 0.038, steel)
    k.box(bay, 2.59, 0.316, 2.694, 0.046, 0.044, steel)
  }
  doors(k, 0, 3.39, steel)
  k.box(0, 3.645, 0.185, w, 0.874, 0.214, blue)
  k.sign(0, 3.64, 0.304, 4.34, 0.832, 'TGJones', blue, '#ffffff', 0, { height: 0.91 })
  k.box(0, 4.104, 0.217, w, 0.144, 0.56, stone)
  blade(k, 4.875, 4.88, 'TGJones', blue)
}

// Market Street has the bags and beauty departments nearest the doors.
// The upper rail is visible above the balcony through the same portal.
function maxxDisplays(k: Kit, width: number) {
  const cloth = ['#edc57f', '#b0383b', '#2d3646', '#bcc2bd', '#458487', '#8c4644']
  lining(k, width, 3.159, 7.76, '#cfbdad', 'weatheredOak:#b79e83')
  // Keep the centre aisle open between the rails and the fitting area.
  k.box(0, 1.209, -7.654, 1.491, 2.418, 0.107, iron)
  for (let j = -4; j <= 4; j++)
    k.box(j * 0.15, 1.148, -7.574, 0.158, 2.272, j % 2 ? 0.064 : 0.136, j % 2 ? '#635461' : '#473c49')
  k.box(0, 2.437, -7.552, width - 0.113, 0.231, 0.148, red)
  for (const s of sides) {
    k.box(s * 2.102, 2.044, -7.619, 2.488, 0.039, 0.248, pale)
    for (let j = -2; j <= 2; j++) {
      const x = s * 2.102 + j * 0.461
      k.box(x, 2.162, -7.625, 0.423, 0.201, 0.176, cloth[j + 2])
      k.box(x, 2.249, -7.623, 0.433, 0.041, 0.199, pale)
    }
    k.at(s * 2.065, 0, -6.467, 0, () => clothesRail(k, 2.884, s > 0 ? cloth : cloth.slice(1)))
    k.at(s * 3.431, 0, -3.053, (-s * Math.PI) / 2, () =>
      shelves(k, 2.808, iron, s < 0 ? cloth : [pale, red, '#d88967', '#372f33'])
    )
    // Low stepped islands behind the posts. The middle aisle stays clear.
    const x = s * 1.221
    k.box(x, 0.387, -3.434, 1.248, 0.774, 1.569, '#ab795a')
    k.box(x, 0.798, -3.434, 1.293, 0.048, 1.622, pale)
    k.box(x, 0.936, -3.832, 1.212, 0.228, 0.739, pale)
    for (let row = 0; row < 2; row++) {
      const y = 0.822 + row * 0.228
      const z = -3.051 - row * 0.778
      if (s < 0) {
        for (let j = -1; j <= 1; j++) {
          const u = x + j * 0.389
          k.box(u, y + 0.133, z, 0.346, 0.266, 0.198, cloth[j + 1 + row * 3])
          for (const side of sides) k.rod(u + side * 0.113, y + 0.242, z, u, y + 0.377, z, 0.018, iron)
          k.box(u, y + 0.188, z + 0.103, 0.077, 0.048, 0.018, 'metal:#b19259')
        }
      } else {
        for (let j = -3; j <= 3; j++) {
          const u = x + j * 0.161
          const h = 0.173 + (j % 2) * 0.047
          k.cyl(u, y + h / 2, z, 0.053, 0.059, h, cloth[(j + 4 + row) % 6], 8)
          k.cyl(u, y + h + 0.023, z, 0.033, 0.033, 0.046, iron, 8)
        }
      }
    }
  }
  for (const x of [-1.889, 0, 1.889]) {
    k.box(x, 0.707, -1.175, 0.074, 1.414, 0.426, steel)
    k.box(x, 1.353, -0.957, 0.068, 0.067, 0.016, red)
  }
  k.box(0, 3.398, -1.938, width, 0.437, 4.321, pale)
  k.at(0, 3.615, 0, 0, () => {
    lining(k, width, 3.16, 4.313, '#c4ad96', '#938779')
    for (const side of sides) k.at(side * 1.707, 0, -1.619, 0, () => clothesRail(k, 2.83, cloth))
  })
}

function maxx(k: Kit, w: number, drop: number) {
  parapet(k, w, 11.64 + drop, 'stock:#c9b396', 6.912)
  for (const x of [-2.59, 0, 2.59]) sash(k, x, 8.297 + drop, 2.26)
  k.at(0, 0.082, 0.113, 0, () => maxxDisplays(k, w - 0.856))
  k.box(0, 1.364, 0.198, 4.398, 2.605, 0.009, pane)
  k.box(0, 5.312, 0.122, 4.398, 3.3, 0.009, pane)
  for (const s of sides) {
    k.box(s * 1.51, 5.223, 0.186, 0.078, 2.774, 0.14, iron)
    k.box(s * 0.946, 5.702, 0.165, 0.602, 1.782, 0.054, '#3f3432')
    for (let i = 0; i < 3; i++) k.box(s * (0.59 + i * 0.624), 6.172, 0.21, 0.184, 0.061, 0.078, '!#fee9ab')
  }
  k.box(0, 5.91, 0.217, 4.32, 0.059, 0.082, steel)
  k.box(0, 6.646, 0.216, 4.343, 0.12, 0.075, iron)
  k.box(0, 3.31, 0.191, 4.34, 1.321, 0.169, pale)
  k.box(0, 2.936, 0.285, 4.31, 0.553, 0.059, red)
  k.box(0, 2.651, 0.252, 4.318, 0.046, 0.243, iron)
  doors(k, 0, 3.772, iron)
  for (const s of sides) {
    k.box(s * (w / 2 - 0.238), 3.943, 0.252, 0.476, 7.886, 0.574, stone)
    const x = s * 2.979
    k.box(x, 3.426, 0.262, 1.559, 6.788, 0.009, pane)
    for (const i of [-1, 0, 1]) k.box(x + i * 0.773, 3.428, 0.298, 0.048, 6.85, 0.083, steel)
    for (const y of [0.16, 3.282, 6.753]) k.box(x, y, 0.309, 1.549, 0.069, 0.112, steel)
    k.box(x, 1.744, 0.307, 1.272, 2.198, 0.058, s > 0 ? '#df9c38' : red)
    k.sign(x, 1.937, 0.343, 1.205, 0.82, '60%', s > 0 ? '#df9c38' : red, '#fff8ee', 0, sans)
  }
  // The glass-railed projecting balcony occupies the centre of the portal.
  k.box(0, 3.842, 0.519, 4.365, 0.184, 1.087, '#52372d')
  for (let i = -3; i <= 3; i++) {
    k.box(i * 0.699, 4.452, 1.01, 0.047, 1.101, 0.068, steel)
    k.cyl(i * 0.616, 3.748, 0.886, 0.044, 0.044, 0.03, '!#ffe3a0')
  }
  k.box(0, 4.456, 0.992, 4.186, 1.028, 0.013, pane)
  for (const s of sides) {
    k.box(s * 2.096, 5.01, 0.548, 0.082, 0.079, 1.014, steel)
    k.box(s * 2.096, 4.456, 0.564, 0.013, 1.028, 0.876, pane)
  }
  k.box(0, 5.01, 1.011, 4.267, 0.081, 0.084, steel)
  k.box(0, 7.389, 0.255, w, 1.036, 0.57, stone)
  k.box(0, 7.976, 0.287, w, 0.163, 0.69, pale)
  letters(k, 'TKMAXX', 0, 7.395, 0.585, 0.072, white)
  blade(k, 3.952, 6.36, 'TK Maxx', red)
}

function nero(k: Kit, w: number, drop: number) {
  parapet(k, w, 11.32 + drop, 'stock:#bca386', 3.101)
  k.box(0, 5.468 + drop / 2, 0.08, w, 2.917 + drop, 0.034, 'stock:#fffdfa')
  for (const x of [-2.42, 0, 2.42]) sash(k, x, 4.931 + drop, 2.647, true)
  for (const x of [-1.62, 1.62]) sash(k, x, 8.865 + drop, 1.746)
  k.box(0, 8.345 + drop, 0.115, w, 0.142, 0.154, stone)
  k.at(0, 0.083, 0.143, 0, () => {
    const walnut = '#6e4129'
    lining(k, w - 1.011, 2.939, 5.816, '#ca9b6d', 'weatheredOak:#925f44')
    for (const s of sides) {
      const x = s * (w / 2 - 0.584)
      k.box(x, 0.527, -2.887, 0.077, 1.054, 5.764, walnut)
      k.box(x, 1.065, -2.887, 0.127, 0.066, 5.764, '#ad7850')
      for (const z of [-1.061, -2.797, -4.399]) {
        k.at(x - s * 0.056, 1.878, z, (-s * Math.PI) / 2, () => {
          k.box(0, 0, 0, 1.127, 0.813, 0.044, walnut)
          k.box(0, 0, 0.027, 1.039, 0.735, 0.017, pale)
          k.box(0, 0, 0.04, 0.951, 0.652, 0.009, '#9facad')
          // Small framed landscapes in muted colours.
          k.tri([-0.473, -0.307, 0.047], [-0.473, 0.169, 0.047], [0.474, -0.139, 0.047], '#576765')
          k.tri([-0.473, -0.321, 0.048], [0.473, -0.321, 0.048], [0.473, 0.071, 0.048], '#ad7750')
          k.cyl(0.217, 0.167, 0.047, 0.069, 0.069, 0.008, '#f1cf87', 10, Math.PI / 2)
        })
      }
    }
    k.at(-1.115, 0, -4.071, 0, () => {
      counter(k, 4.124, walnut, '#ae9680')
      k.at(-0.832, 0.94, 0, 0, () => espresso(k, 'metal:#c5c4bf', blue))
      // Grinder with a tapered hopper beside the group heads.
      k.box(-0.16, 1.11, 0.018, 0.216, 0.34, 0.251, iron)
      k.cyl(-0.16, 1.422, 0.018, 0.145, 0.074, 0.284, '#513224', 10)
      k.cyl(-0.16, 1.576, 0.018, 0.151, 0.151, 0.024, iron, 10)
      k.box(-0.16, 1.173, 0.172, 0.122, 0.046, 0.071, steel)
    })
    for (const [i, x] of [-2.501, -1.107, 0.287].entries()) {
      k.box(x, 1.946, -5.694, 1.331, 0.919, 0.084, '#322c29')
      k.sign(x, 2.243, -5.64, 0.942, 0.148, ['ESPRESSO', 'COFFEE', 'TEA'][i], '#322c29', '#e1ab65', 0, sans)
      for (let j = 0; j < 5; j++) {
        const y = 2.051 - j * 0.109
        const width = 0.514 + ((j + i) % 3) * 0.095
        k.box(x - 0.526 + width / 2, y, -5.641, width, 0.031, 0.024, pale)
        k.box(x + 0.418, y, -5.641, 0.127, 0.031, 0.024, '#e1ab65')
      }
    }
    for (const z of [-1.109, -2.848, -4.471])
      k.at(2.118, 0, z, z < -2 ? 0.14 : -0.36, () => bistro(k, walnut, '#39495a'))
    k.at(-2.24, 0, -1.978, 0.174, () => bistro(k, walnut, '#745144'))
    k.at(2.393, 0, -5.587, 0, () => shelves(k, 2.078, walnut, [blue, '#714234', '#d3b78b']))
  })
  k.box(0, 1.53, 0.19, 2.307, 2.895, 0.009, pane)
  const bay = w / 2 - 0.566 - 1.14
  for (const s of sides) {
    k.box(s * (w / 2 - 0.283), 1.596, 0.195, 0.566, 3.18, 0.298, stone)
    const x = s * (1.14 + bay / 2)
    k.box(x, 1.553, 0.37, bay, 2.922, 0.01, pane)
    for (const y of [0.087, 2.602]) k.box(x, y, 0.37, bay, 0.061, 0.061, steel)
    k.box(s * (w / 2 - 0.594), 1.558, 0.343, 0.056, 2.966, 0.117, steel)
    k.cyl(2.294 * s, 2.738, 0.226, 0.012, 0.012, 0.76, iron)
    k.ball(2.294 * s, 2.339, 0.23, 0.133, 0.135, 0.108, '!#ffd992')
  }
  doors(k, 0, 2.176, steel)
  // The pastry case and window bar flank the entrance.
  k.box(-2.199, 0.403, -0.058, 1.913, 0.806, 0.688, '#704b34')
  k.box(-2.199, 1.177, 0.199, 1.899, 0.742, 0.061, '#2e2726')
  k.box(-2.199, 0.098, 0.267, 1.913, 0.105, 0.116, '#362d28')
  k.box(-2.199, 1.564, 0.253, 1.932, 0.053, 0.199, iron)
  for (const d of sides) {
    k.box(-2.199 + d * 0.945, 1.17, 0.261, 0.042, 0.759, 0.201, iron)
    k.box(-2.199 + d * 0.467, 0.473, 0.297, 0.854, 0.531, 0.025, '#895837')
  }
  for (let level = 0; level < 3; level++) {
    const y = 0.842 + level * 0.252
    k.box(-2.199, y, 0.287, 1.906, 0.032, 0.136, steel)
    k.box(-2.199, y + 0.19, 0.261, 1.889, 0.014, 0.062, '!#fbd993')
    for (let i = -3; i <= 3; i++) {
      const x = -2.199 + i * 0.249
      if (level === 0) {
        k.box(x, y + 0.056, 0.282, 0.194, 0.08, 0.124, '#9d5a36')
        k.box(x, y + 0.103, 0.282, 0.197, 0.017, 0.127, '#f5cf8b')
      } else {
        k.ball(x, y + 0.066, 0.287, 0.099, 0.055, 0.059, level === 1 ? '#e4ac62' : '#b8743c')
      }
    }
    for (const s of sides) k.box(-2.199 + s * 0.378, y + 0.032, 0.357, 0.128, 0.081, 0.008, pale)
  }
  k.box(2.243, 0.912, 0.084, 1.96, 0.089, 0.5, '#704b34')
  for (const s of sides) k.box(2.243 + s * 0.893, 0.464, 0.246, 0.067, 0.83, 0.169, '#533623')
  for (const x of [1.806, 2.014, 2.773]) {
    k.cyl(x, 1.031, 0.247, 0.06, 0.044, 0.148, blue)
    k.cyl(x, 1.112, 0.247, 0.065, 0.065, 0.02, pale)
  }
  k.box(0, 3.007, 0.248, w - 1.137, 0.087, 0.251, '#26232c')
  k.box(0, 3.637, 0.193, w, 1.041, 0.298, '#779cd8')
  k.box(0, 3.152, 0.223, w, 0.201, 0.314, iron)
  k.sign(0, 3.152, 0.389, 2.788, 0.191, 'THE ITALIAN COFFEE CO', '#232330', '#f3ebdc', 0, sans)
  letters(k, 'CAFFÈ NERO', 0, 3.659, 0.391, 0.055, '#232738')
  blade(k, -w / 2 + 0.116, 4.175, 'CAFFÈ NERO', '#779cd8', '#172343')
}

function tacoBell(k: Kit, w: number, drop: number) {
  parapet(k, w, 11.795 + drop, 'stock:#c4af92', 3.138)
  for (const x of [-1.515, 1.515]) sash(k, x, 8.606 + drop, 2.061)
  k.at(0, 0.083, 0.139, 0, () => {
    const plum = '#603678'
    lining(k, w - 1.016, 3.012, 5.49, '#d2b69a', '#86817b')
    const timber = 'weatheredOak:#bd8f52'
    k.box(0.899, 1.327, -5.402, 3.944, 2.654, 0.105, '#41304a')
    k.box(0.899, 1.437, -5.296, 3.944, 0.055, 0.108, '!#ffbe77')
    k.at(0.948, 0, -4.087, 0, () => {
      counter(k, 3.629, plum, '#d5c6a7')
      k.box(0, 0.202, 0.318, 3.574, 0.139, 0.022, '#85429e')
      for (const x of [-1.327, -0.888, -0.449]) {
        k.box(x, 1.081, 0.043, 0.26, 0.282, 0.167, '#c59c68')
        k.box(x, 1.205, 0.043, 0.269, 0.055, 0.187, '#aa794e')
        k.box(x, 1.128, 0.13, 0.079, 0.087, 0.013, plum)
      }
    })
    for (const x of [-0.294, 0.924, 2.142]) {
      k.box(x, 2.008, -5.366, 1.188, 0.871, 0.081, iron)
      k.box(x, 2.008, -5.321, 1.103, 0.782, 0.016, '!#efe3c1')
      k.ball(x - 0.205, 2.061, -5.299, 0.266, 0.151, 0.034, '#8fa13d')
      k.ball(x - 0.21, 1.968, -5.268, 0.287, 0.151, 0.037, '#de8832')
      for (let i = 0; i < 5; i++) k.box(x + 0.294, 2.203 - 0.097 * i, -5.308, 0.351, 0.03, 0.021, plum)
    }
    // Timber slats beside the booths. Keep an open sightline to the kiosks.
    for (let j = 0; j < 20; j++) k.box(-2.898, 1.196, -0.521 - j * 0.24, 0.066, 2.392, 0.101, '#966134')
    for (const z of [-1.36, -3.627]) {
      for (const s of sides) {
        k.box(-1.973, 0.213, z + s * 0.698, 1.493, 0.426, 0.442, iron)
        k.box(-1.973, 0.472, z + s * 0.698, 1.517, 0.092, 0.487, plum)
        k.box(-1.973, 0.783, z + s * 0.931, 1.517, 0.721, 0.131, plum, s * 0.123)
      }
      k.box(-1.973, 0.394, z, 0.112, 0.788, 0.326, iron)
      k.box(-1.973, 0.788, z, 1.393, 0.054, 0.777, timber)
      k.box(-1.583, 0.831, z, 0.461, 0.032, 0.327, iron)
      k.cyl(-1.476, 0.941, z, 0.069, 0.047, 0.188, plum, 8)
      k.cyl(-1.476, 1.042, z, 0.071, 0.071, 0.015, pale, 8)
      k.cyl(-1.37, 2.722, z, 0.012, 0.012, 0.58, iron, 6)
      k.cyl(-1.37, 2.318, z, 0.113, 0.207, 0.247, iron, 10)
      k.cyl(-1.37, 2.191, z, 0.184, 0.184, 0.021, '!#ffbf71', 10)
    }
    for (const [x, z] of [
      [2.449, -0.998],
      [1.816, -2.163],
    ]) {
      k.at(x, 0, z, -0.53, () => {
        k.box(0, 0.044, 0, 0.608, 0.088, 0.407, iron)
        k.box(0, 0.716, 0, 0.162, 1.324, 0.165, steel)
        k.box(0, 1.441, 0.05, 0.527, 0.872, 0.089, iron)
        k.box(0, 1.441, 0.101, 0.462, 0.781, 0.016, '!#ece1c7')
        k.box(0, 1.706, 0.118, 0.456, 0.227, 0.021, plum)
        for (const s of sides) {
          k.ball(0.108 * s, 1.419, 0.124, 0.084, 0.056, 0.016, '#ce823c')
          k.box(0.108 * s, 1.293, 0.118, 0.145, 0.026, 0.011, plum)
        }
        k.box(0, 1.173, 0.118, 0.373, 0.088, 0.008, '#8a4997')
        k.box(0, 0.941, 0.099, 0.211, 0.128, 0.181, iron)
        k.box(0, 0.971, 0.192, 0.162, 0.017, 0.01, '!#94ca92')
      })
    }
  })
  for (const x of [-1.683, 2.386]) {
    const span = x < 0 ? 2.708 : 1.209
    k.box(x, 1.578, 0.164, span, 3.009, 0.009, pane)
    k.box(x, 0.071, 0.178, span, 0.069, 0.121, iron)
  }
  k.box(0.732, 1.578, 0.189, 2.116, 3.009, 0.009, pane)
  doors(k, 0.732, 2.123, iron)
  k.box(0, 5.836, 0.13, w, 3.584, 0.083, iron)
  const radius = w / 2 - 0.616
  k.box(0, 4.651, 0.199, radius * 2, 1.225, 0.067, 'glass:#898785')
  for (let i = 0; i < 28; i++) {
    const a = (Math.PI * i) / 28
    const b = (Math.PI * (i + 1)) / 28
    const x = radius * Math.cos(a)
    const y = 5.261 + 2.042 * Math.sin(a)
    const u = radius * Math.cos(b)
    const v = 5.261 + 2.042 * Math.sin(b)
    k.tri([0, 5.26, 0.231], [x, y, 0.231], [u, v, 0.231], 'glass:#898785')
    k.rod(x, y, 0.251, u, v, 0.251, 0.088, iron)
  }
  for (const s of sides) {
    const x = s * (w / 2 - 0.289)
    k.box(x, 3.859, 0.19, 0.58, 7.718, 0.337, iron)
    k.cyl(x, 6.004, 0.368, 0.147, 0.179, 2.937, iron)
    for (const y of [0.32, 3.133, 4.253, 4.508, 7.418]) k.box(x, y, 0.26, 0.628, 0.153, 0.549, iron)
  }
  for (const y of [4.044, 7.641, 7.791]) k.box(0, y, 0.213, w, 0.122, 0.571, iron)
  k.box(0, 3.55, 0.207, w - 1.142, 0.952, 0.32, '#221d2e')
  letters(k, 'TACO BELL', -0.397, 3.554, 0.419, 0.049, white)
  k.cyl(1.957, 3.559, 0.39, 0.355, 0.355, 0.082, '!#884ebe', 24, Math.PI / 2)
  k.ball(1.941, 3.583, 0.439, 0.162, 0.203, 0.023, white)
  k.box(1.976, 3.479, 0.46, 0.459, 0.055, 0.042, white, 0, 0, 0.36)
  k.box(-1.6, 1.529, 0.219, 1.261, 1.789, 0.086, '#6a398e')
  k.sign(-1.6, 2.081, 0.273, 1.177, 0.449, 'TACOS', '#6a398e', '#fffce6', 0, sans)
  for (const s of sides) {
    const x = -1.6 + s * 0.172
    const y = 1.259 + s * 0.201
    k.ball(x, y + 0.089, 0.309, 0.356, 0.139, 0.044, '#87a638')
    for (let i = -2; i <= 2; i++) {
      k.box(
        x + i * 0.109,
        y + 0.158 - i * i * 0.008,
        0.347,
        0.084,
        0.074,
        0.032,
        i % 2 ? '#c64229' : '#fcda89',
        0,
        0,
        i * 0.407
      )
    }
    // Curved tortilla against the straight fold at its base.
    const edge = (i: number): [number, number, number] => [
      x + 0.382 * Math.cos((i * Math.PI) / 10),
      y - 0.099 + 0.248 * Math.sin((i * Math.PI) / 10),
      0.373,
    ]
    for (let i = 0; i < 10; i++) k.tri([x, y - 0.099, 0.373], edge(i), edge(i + 1), '#f7b443')
  }
  blade(k, -w / 2 + 0.29, 3.822, 'TACO BELL', '#552985')
}

const id = 'w1288730358'
// Looking south. The dark shop opposite the café has low risers, deep
// consoles and a long row of blind displays. Original exposure 6 Aug 2010.
// https://theedkins.co.uk/jo/walks/lamarket2b.jpg
// https://greatercambridgeplanning.org/media/1521/historic-core-appraisal-2016-market-passage.pdf#page=1
function blindWindows(k: Kit, face: Elevation) {
  const { w, h } = face
  const dark = '#262733'
  const rail = '#41414b'
  // facadeRing joins both surveyed edges, including the first 4.53 m
  // below No. 9. Leave that bay to the two inner walls in coveredWalk.
  const from = -w / 2 + 4.53
  const end = w / 2
  const span = end - from
  const centre = (from + end) / 2
  const floor = streetThreshold(k, id, face, centre)
  const cornice = floor + 3.49
  const top = h - 0.117
  k.box(0, (h + cornice) / 2, 0.022, w, h - cornice, 0.061, 'stock:#d3c2a2')
  k.box(0, top, 0.094, w, 0.165, 0.228, iron)
  const bays = 7
  const bay = span / bays
  k.box(centre, cornice - 0.396, 0.081, span, 0.79, 0.156, dark)
  k.box(centre, cornice - 0.091, 0.153, span, 0.101, 0.272, rail)
  k.box(centre, cornice, 0.167, span, 0.085, 0.344, iron)
  const head = cornice - 0.774
  for (let i = 0; i < bays; i++) {
    const x = from + (i + 0.5) * bay
    const sill = streetThreshold(k, id, face, x) + (i === 1 ? 0.28 : 0.42)
    const rise = head - sill
    const glass = bay - 0.248
    const shade = i < 2 ? '#d0e0da' : i === 4 ? '#deded1' : '#cfdbd6'
    // The dark ribbon is continuous across the frosted panes. No
    // lettering from the historical tenant is implied.
    marketBlind(k, x, sill, head, glass, 0.035, shade)
    k.box(x, head - 1.407, 0.053, glass, 0.115, 0.012, '#292932')
    k.box(x, (head + sill) / 2, 0.068, glass, rise, 0.008, pane)
    k.box(x, sill - 0.284, 0.067, bay, 0.57, 0.12, dark)
    k.box(x, sill, 0.103, glass + 0.019, 0.068, 0.086, rail)
    for (const y of [sill + 0.052, head]) k.box(x, y, 0.099, glass, 0.033, 0.062, 'metal:#889198')
    // A narrower light with a dropped head adjoins some of the large panes.
    // Its mullion breaks the dark strip. Keep the original sill projection.
    if (i === 1 || i === 3 || i === 5) {
      const side = i === 3 ? -1 : 1
      const narrow = glass * 0.227
      const u = x + side * ((glass - narrow) / 2 - 0.049)
      k.box(u, head - 0.123, 0.092, narrow, 0.248, 0.058, dark)
      k.box(u, head - 0.245, 0.108, narrow, 0.031, 0.058, 'metal:#889198')
      k.box(u - (side * narrow) / 2, (head + sill) / 2, 0.103, 0.071, rise, 0.083, iron)
    }
    for (const s of sides) k.box(x + s * (glass / 2 - 0.027), (head + sill) / 2, 0.1, 0.052, rise, 0.061, iron)
    const y = Math.min(cornice + 1.495, top - 3.112)
    k.box(x, y, 0.076, 1.37, 1.98, 0.073, '#5e5044')
    k.box(x, y, 0.119, 1.204, 1.837, 0.045, 'sash:#ece1ce')
    k.box(x, y - 1.026, 0.132, 1.573, 0.122, 0.213, stone)
    k.box(x, y + 1.062, 0.117, 1.496, 0.156, 0.18, 'brick:#d8b599')
    k.box(x, top - 1.056, 0.078, 1.035, 1.406, 0.074, 'sash:#f0dbc7')
    k.box(x, top - 1.806, 0.086, 1.329, 0.103, 0.164, stone)
  }
  for (let j = 0; j <= bays; j++) {
    const u = from + j * bay
    const x = u + (j === 0 ? 0.102 : j === bays ? -0.102 : 0)
    const foot = streetThreshold(k, id, face, x)
    k.box(x, (cornice + foot) / 2 - 0.06, 0.095, 0.252, cornice - foot + 0.12, 0.188, dark)
    k.box(x, foot + 0.17, 0.107, 0.283, 0.39, 0.218, rail)
    for (const y of [head + 0.094, cornice - 0.217]) k.box(x, y, 0.162, 0.315, 0.073, 0.244, rail)
    k.box(x, cornice - 0.394, 0.195, 0.217, 0.278, 0.122, '#33343c', 0.39)
    if (j === 2 || j === 6) k.cyl(x, (top + cornice) / 2, 0.119, 0.047, 0.047, top - cornice, iron, 8)
  }
}

export default {
  id,
  name: 'TK Maxx',
  aliases: ['tkmaxx', '12–13 Market Street'],
  view: [162.12, -216.37, 154.3, -222.91, 3.72],
  // The wall follows two surveyed edges. The parapet above each opening
  // follows its own pavement height, independently of this backing.
  shopOpenings: [
    { from: [146.68, -219.08], to: [154.3, -222.91], span: [0.049, 0.951], head: 7.33 },
    { from: [154.3, -222.91], to: [168.14, -229.82], span: [0.033, 0.508], head: 3.51 },
    { from: [154.3, -222.91], to: [168.14, -229.82], span: [0.575, 0.965], head: 3.51 },
  ],
  facade(k, face) {
    const { a, b, w } = face
    if (a[0] === 168.14 && b[0] === 156.94) {
      blindWindows(k, face)
      return true
    }
    // Two surveyed shop divisions lie within 25 mm of the straightened wall.
    if (a[0] !== 135.42 || b[0] !== 168.14) return false
    const edges = [0, 12.603, 21.131, 29.49, w]
    const fronts = [stationer, maxx, nero, tacoBell]
    fronts.forEach((paint, i) => {
      const width = edges[i + 1] - edges[i]
      // The pavement falls 32 cm across the four shops. Keep the parapets
      // and sashes fixed while each complete shopfront follows its doorway.
      const x = edges[i] + (width - w) / 2
      const step = streetThreshold(k, id, face, x + (paint === tacoBell ? 0.732 : 0))
      k.at(x, step, 0, 0, () => {
        if (k.scope === 'district') k.box(0, -0.042, 0.175, width, 0.16, 0.362, '#746e68')
        paint(k, width, -step)
      })
    })
    return true
  },
} satisfies BuildingDetail
