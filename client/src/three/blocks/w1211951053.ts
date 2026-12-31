import { counter, lining, shelves } from './displayJoinery'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { pettyCuryTerrace } from './pettyCuryStone'

// https://www.love-cambridge.com/wp-content/uploads/2025/12/Petty-Cury-scaled.jpg
// https://global-static.popmart.com/globalAdmin/1747708514780____1____.JPEG
// https://www.popmart.com/gb/store-list
// https://www.corner.inc/place/pauDckQYgTKo
const walnut = '#7b4337'
const frame = '#442627'
const ivory = '#fff5df'
const sides = [-1, 1]
const collection = ['#e69891', '#b7cfc4', '#dbb9d7', '#ffc877', '#a3bfd7']

// Freestanding vinyl figure and smaller boxed stock in a lit window.
function display(k: Kit, x: number, w: number, side: number) {
  for (const s of sides) k.box(x + s * (w / 2 - 0.082), 1.566, 0.129, 0.032, 2.239, 0.033, walnut)
  k.box(x, 0.209, 0.179, w, 0.377, 0.358, walnut)
  k.box(x, 0.428, 0.218, w, 0.074, 0.318, ivory)
  for (const y of [1.83, 2.256, 2.682]) {
    k.box(x, y, 0.193, w, 0.048, 0.196, '!#fff3cf')
    if (y > 2.3) continue
    for (let i = 0; i < 6; i++) {
      const u = x + w * ((i + 0.5) / 6 - 0.5)
      k.box(u, y + 0.184, 0.191, 0.202, 0.312, 0.133, collection[(i + (y > 2 ? 2 : 0)) % 5])
      k.ball(u, y + 0.213, 0.261, 0.079, 0.085, 0.014, ivory)
      k.box(u, y + 0.085, 0.26, 0.12, 0.023, 0.016, frame)
    }
  }
  k.box(x, 0.569, 0.213, 0.887, 0.249, 0.257, '#e4c5ae')
  const coat = side > 0 ? ivory : '#f2ac80'
  k.ball(x, 1.002, 0.241, 0.242, 0.309, 0.153, coat)
  k.ball(x, 1.396, 0.242, 0.365, 0.316, 0.162, coat)
  k.ball(x, 1.362, 0.364, 0.272, 0.213, 0.061, '#ffdbb8')
  for (const s of sides) {
    k.ball(x + s * 0.247, 1.59, 0.241, 0.119, 0.127, 0.089, coat)
    k.ball(x + s * 0.101, 1.401, 0.427, 0.028, 0.041, 0.019, '#352629')
    k.ball(x + s * 0.147, 1.311, 0.416, 0.051, 0.023, 0.013, '#ef988b')
    k.ball(x + s * 0.221, 1.019, 0.271, 0.087, 0.126, 0.086, coat)
    k.ball(x + s * 0.147, 0.756, 0.268, 0.112, 0.071, 0.097, frame)
  }
}

function collectorShop(k: Kit) {
  lining(k, 5.271, 2.709, 6.457, '#f3dbbd', '#c49b76')
  k.box(0, 1.355, -6.337, 4.992, 2.708, 0.148, walnut)
  k.sign(0, 1.937, -6.245, 2.883, 0.582, 'POP MART', '#c13d3b', ivory, 0, { weight: 900, border: false })
  k.at(0, 0, -4.897, 0, () => counter(k, 3.164, walnut, ivory))
  for (const s of sides) {
    k.at(s * 2.227, 0, -3.403, (-s * Math.PI) / 2, () => shelves(k, 3.541, ivory, collection, 6))
    // Round tiered plinths for boxed collections with a sample on top.
    k.at(s * 1.373, 0, -1.754, 0, () => {
      k.cyl(0, 0.214, 0, 0.528, 0.528, 0.428, s < 0 ? '#d47660' : '#7d9a96', 16)
      k.cyl(0, 0.442, 0, 0.532, 0.532, 0.045, ivory, 16)
      k.cyl(0, 0.694, 0, 0.241, 0.241, 0.466, walnut, 12)
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5
        k.at(0.388 * Math.sin(a), 0.464, 0.388 * Math.cos(a), a, () => {
          k.box(0, 0.138, 0, 0.171, 0.276, 0.148, collection[(i + 2 + s) % 5])
          k.ball(0, 0.166, 0.075, 0.056, 0.074, 0.008, ivory)
          k.box(0, 0.041, 0.078, 0.113, 0.026, 0.008, frame)
        })
      }
      k.cyl(0, 0.952, 0, 0.286, 0.286, 0.05, ivory, 12)
      const fur = s > 0 ? collection[2] : collection[3]
      k.ball(0, 1.131, 0, 0.142, 0.171, 0.148, fur)
      k.ball(0, 1.376, 0, 0.209, 0.195, 0.198, fur)
      for (const d of sides) {
        k.ball(d * 0.134, 1.531, 0, 0.078, 0.084, 0.068, fur)
        k.ball(d * 0.077, 1.366, 0.189, 0.021, 0.028, 0.019, frame)
      }
    })
  }
}

export default {
  id: 'w1211951053',
  shopOpenings: [{ from: [164.32, -125.74], to: [170.09, -126.47], span: [0.036, 0.964], head: 2.796 }],
  name: '36 Petty Cury · POP MART',
  view: [167.5, -120.69, 167.21, -126.11, 3.09],
  wall: 'brick:#d79e82',
  roof: 'slate:#939299',
  facade(k, { w, z }) {
    if (z < -127) return false
    pettyCuryTerrace(k, w, 2)
    k.box(0, 3.193, 0.192, w, 0.809, 0.417, walnut)
    k.box(0, 3.659, 0.214, w, 0.111, 0.506, '#504643')
    k.sign(0, 3.195, 0.427, 3.903, 0.716, 'POP MART', walnut, ivory, 0, {
      font: '"Arial Black", Arial, sans-serif',
      weight: 900,
      height: 1,
      border: false,
    })
    k.box(0, 1.422, 0.042, 1.993, 2.81, 0.009, 'plateGlass:#c5bab4')
    k.at(0, 0.088, 0.018, 0, () => collectorShop(k))
    k.box(0, 2.452, 0.099, 1.981, 0.114, 0.117, frame)
    k.box(0, 0.053, 0.186, 1.98, 0.108, 0.407, '#d4c2aa')
    for (const s of sides) {
      const edge = w / 2
      const width = edge - 1.263
      const x = s * (1.017 + width / 2)
      k.box(x, 0.228, 0.091, width, 0.446, 0.456, walnut)
      k.box(x, 1.61, 0.298, width, 2.386, 0.01, 'plateGlass:#c5bab4')
      k.at(0, 0, -0.336, 0, () => display(k, x, width, s))
      k.box(s * (edge - 0.127), 1.403, 0.174, 0.254, 2.806, 0.395, walnut)
      k.box(s * 0.975, 1.396, 0.188, 0.099, 2.792, 0.37, frame)
      k.box(s * 0.039, 1.26, 0.139, 0.064, 2.314, 0.084, frame)
      k.box(s * 0.481, 0.197, 0.134, 0.932, 0.164, 0.128, frame)
      k.rod(s * 0.136, 0.813, 0.232, s * 0.136, 1.57, 0.232, 0.019, 'metal:#e0c6a1')
      for (const y of [0.844, 1.538]) k.box(s * 0.136, y, 0.151, 0.034, 0.035, 0.17, 'metal:#e0c6a1')
    }
    // Lamp on the brick pier between the two first-floor windows.
    k.box(0, 6.789, 0.207, 0.131, 0.341, 0.173, frame)
    k.rod(0, 6.904, 0.216, 0, 6.983, 0.793, 0.032, frame)
    k.ball(0, 6.939, 0.803, 0.231, 0.164, 0.231, '#302d31')
    k.cyl(0, 6.89, 0.803, 0.245, 0.245, 0.043, frame, 20)
    k.ball(0, 6.873, 0.803, 0.189, 0.098, 0.189, '!#ffedba')
    return true
  },
} satisfies BuildingDetail
