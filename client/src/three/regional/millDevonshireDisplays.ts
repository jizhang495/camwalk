import { counter, lining, shelves } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { tube } from './homeBlockProfiles'
import { cornerRoom } from './millBarnabasFittings'
import { quad } from './millPanels'
import { menuPanel } from './millTenisonDisplays'
import { pane, pendant } from './millTenisonShops'
import { cup } from './shopProps'

const steel = 'metal:#b2b9bd'
const cream = '#ede8dd'
const charcoal = '#2e3034'
const joints = ['#a33d35', '#c37962', '#9a4a3e', '#d29c81']

// Oak trays with marbled cuts. Leave a gap above the stallriser to show
// the trays from close up and keep the sight line over them into the shop.
function meatTrays(k: Kit, w: number, count: number) {
  const pitch = w / count
  const r = Math.min(0.109, pitch * 0.197)
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5 - count / 2) * pitch
    k.box(x, 0.025, 0, pitch - 0.029, 0.05, 0.264, '#845b3d')
    for (const s of [-1, 1]) {
      const u = x + s * pitch * 0.203
      // A bevel under a cut face. The tray closes the underside.
      const tint = joints[i % 4]
      tube(k, u, 0, 0.05, 0.103, 0.7 * r, r, 8, tint)
      cup(k, u, 0.13, 0, 0.72 * r, r, 0.054, tint, 8)
      const offset = s * r * 0.14
      quad(
        k,
        [u - offset - 0.012, 0.159, r * 0.56],
        [u - offset + 0.016, 0.159, r * 0.56],
        [u + offset + 0.009, 0.159, -r * 0.55],
        [u + offset - 0.008, 0.159, -r * 0.55],
        '#ecc8a6'
      )
    }
    panel(k, x, 0.067, 0.131, 0.124, 0.077, charcoal)
    panel(k, x, 0.071, 0.136, 0.083, 0.013, cream)
  }
}

export function butcherWindow(k: Kit, width: number) {
  k.box(0, 0.921, -0.284, width, 0.172, 0.361, cream)
  k.at(0, 1.007, -0.286, 0, () => meatTrays(k, width - 0.07, Math.round(width / 0.427)))
}

export function butcherCase(k: Kit, w: number) {
  k.box(0, 0.397, 0, w, 0.794, 0.73, '#27384a')
  k.box(0, 0.818, 0, w, 0.048, 0.825, steel)
  k.box(0, 0.89, -0.18, w - 0.03, 0.096, 0.318, cream)
  k.at(0, 0.842, 0.147, 0, () => meatTrays(k, w - 0.063, Math.floor(w / 0.467)))
  k.at(0, 0.938, -0.18, 0, () => meatTrays(k, w - 0.063, Math.floor(w / 0.564)))
  k.box(0, 1.1, 0.365, w, 0.52, 0.012, pane, -0.147)
  k.box(0, 1.362, 0.015, w, 0.012, 0.628, pane)
  for (const x of [-w / 2 + 0.023, w / 2 - 0.023]) {
    k.box(x, 1.101, 0.365, 0.043, 0.524, 0.027, steel, -0.147)
    k.box(x, 1.364, 0.015, 0.035, 0.03, 0.628, steel)
  }
  k.box(0, 1.361, 0.326, w, 0.048, 0.036, steel)
  k.box(0, 1.331, 0.303, w - 0.11, 0.016, 0.033, 'light:#fff0e0')
}

// The splayed front, navy paint and layout of the windows come from
// the exterior model. The chilled case and position of the sausage rail
// are estimates. https://www.geograph.org.uk/photo/7840934
export function millButchers(k: Kit, w: number) {
  const back = 5.71
  cornerRoom(
    k,
    [
      [0.237, 0],
      [w - 0.85, 0],
      [w, 0.85],
      [w - 0.004, 3.46],
      [w - 0.463, 4.01],
      [w - 0.463, back],
      [0.237, back],
    ],
    2.65,
    cream,
    '#918675'
  )
  for (const x of [1.69, 4.253]) {
    k.box(x, 2.612, -2.89, 0.17, 0.076, 3.92, steel)
    k.box(x, 2.565, -2.89, 0.133, 0.018, 3.84, 'light:#ffefe3')
  }
  for (let i = 1; i < 9; i++) panel(k, 2.91, i * 0.286, -back + 0.004, 5.285, 0.012, '#b4ad9e')
  for (let i = 1; i < 12; i++) panel(k, 0.245 + i * 0.444, 1.323, -back + 0.006, 0.012, 2.63, '#b4ad9e')
  k.at(2.52, 0, -3.693, 0, () => butcherCase(k, 3.014))
  k.at(1.433, 0, -2.428, -Math.PI / 2, () => butcherCase(k, 1.598))
  k.at(4.725, 0, -3.693, 0, () => counter(k, 1.295, '#ceb38a', '#935836'))
  k.box(4.437, 0.994, -3.667, 0.517, 0.108, 0.505, '#c28a54')
  // The linked sausages hang on parallel hooks above the back bench.
  k.box(2.35, 0.479, -5.321, 3.25, 0.958, 0.67, '#9a7b5a')
  k.box(2.35, 0.991, -5.321, 3.33, 0.066, 0.709, steel)
  k.box(2.35, 2.216, -5.31, 3.21, 0.046, 0.046, steel)
  for (const x of [0.76, 3.94]) k.box(x, 2.435, -5.31, 0.034, 0.43, 0.034, steel)
  for (let i = 0; i < 7; i++) {
    const x = 1.067 + i * 0.427
    const n = i % 3 === 0 ? 4 : 3
    k.box(x, 2.135, -5.31, 0.018, 0.162, 0.017, steel)
    for (const s of [-1, 1]) {
      for (let j = 0; j < n; j++) {
        const u = (m: number) => x + s * 0.099 * Math.sin((m * Math.PI) / n)
        k.rod(u(j), 2.058 - j * 0.189, -5.31, u(j + 1), 1.89 - j * 0.189, -5.31, 0.043, joints[i % 3], 7)
      }
    }
  }
  menuPanel(k, 4.703, 1.94, -5.672, 0.947, '#b2463e')
}

const blue = '#2c4a7c'
const tomato = '#b7442e'

// Milkshake mixer with a pair of steel cups and syrup pumps.
function shakes(k: Kit) {
  k.box(0, 0.503, 0, 1.484, 1.006, 0.574, blue)
  k.box(0, 1.031, 0, 1.526, 0.05, 0.638, steel)
  for (const x of [-0.49, -0.204]) {
    k.box(x, 1.324, -0.116, 0.056, 0.536, 0.064, steel)
    k.box(x, 1.556, 0.005, 0.158, 0.119, 0.31, tomato)
    k.cyl(x, 1.392, 0.09, 0.014, 0.014, 0.21, steel, 6)
    k.cyl(x, 1.174, 0.09, 0.096, 0.067, 0.236, steel, 8)
  }
  for (let i = 0; i < 3; i++) {
    const x = 0.105 + i * 0.177
    k.cyl(x, 1.213, 0, 0.071, 0.071, 0.314, [tomato, '#f2cca3', '#633c2a'][i], 8)
    k.cyl(x, 1.408, 0, 0.022, 0.022, 0.076, charcoal, 6)
    k.box(x, 1.448, 0.043, 0.029, 0.029, 0.113, charcoal)
  }
}

// The 2025 review describes a takeaway with seating outside. Leave the
// area inside the projecting window open between the door and the till.
// https://cambridgefoodies.me.uk/2025/10/29/mudeys-chicken-burgers-mill-road/
export function mudeys(k: Kit, w: number) {
  k.at(w / 2, 0, -0.22, 0, () => lining(k, w - 0.258, 2.624, 5.53, '#ece1cc', '#a19b8e'))
  k.at(w - 0.586, 0, -1.35, -Math.PI / 2, () => shakes(k))
  k.at(2.549, 0, -3.003, 0, () => counter(k, 3.94, blue, steel))
  for (const x of [1.408, 2.55, 3.687]) pendant(k, x, -2.864, 2.624, 0.48, tomato)
  // Takeaway boxes and stacks of paper cups.
  for (let i = 0; i < 4; i++) {
    k.box(
      1.246 + 0.011 * i,
      0.979 + 0.078 * i,
      -3.014,
      0.385,
      0.077,
      0.308,
      i % 2 ? cream : tomato,
      0,
      0.083 * i
    )
    k.cyl(1.72 + 0.169 * i, 1.092, -2.993, 0.071, 0.058, 0.304, i % 2 ? blue : cream, 8)
  }
  k.at(1.008, 0, -5.411, 0, () => shelves(k, 1.485, blue, ['#8d2527', '#afcbcb', '#e79a2a', '#489c61'], 5))
  k.box(1.008, 1.093, -5.23, 1.416, 1.954, 0.013, pane)
  k.box(1.008, 2.174, -5.408, 1.485, 0.148, 0.356, blue)
  k.box(1.008, 2.153, -5.221, 1.219, 0.04, 0.021, 'light:#fff7df')
  // Two fry baskets under the extractor hood, behind the service counter.
  k.box(3.462, 0.49, -5.258, 2.911, 0.98, 0.733, steel)
  k.box(3.462, 1.937, -5.42, 2.924, 0.438, 0.47, steel)
  k.box(3.462, 1.718, -5.247, 2.938, 0.09, 0.908, charcoal)
  for (const x of [2.77, 4.126]) {
    k.box(x, 0.986, -5.208, 0.696, 0.034, 0.449, charcoal)
    for (const s of [-1, 1]) {
      const u = x + s * 0.159
      k.box(u, 1.038, -5.24, 0.269, 0.076, 0.323, '#a68b4f')
      k.box(u, 1.08, -4.975, 0.036, 0.043, 0.235, tomato, -0.253)
    }
  }
  for (let i = 0; i < 3; i++) {
    k.box(2.246 + i * 1.027, 2.501, -4.02, 0.025, 0.246, 0.028, steel)
    menuPanel(k, 2.246 + i * 1.027, 2.055, -4.02, 0.978, i % 2 ? tomato : blue)
  }
}
