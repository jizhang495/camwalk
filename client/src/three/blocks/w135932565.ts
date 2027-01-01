import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { jamb } from '../regional/millPanels'
import { glazed, sheet } from '../regional/placeParts'
import { panel } from '../wallPanel'

// D10 B291. The June 2024 exterior shows both signs and all four upper
// windows. The closer August 2023 view gives the counter and vents.
// https://restaurantguru.com/The-Mermaid-Cambridge-England
// https://img05.restaurantguru.com/r49b-The-Mermaid-Takeaway-facade-2025-06.jpg
// https://ratings.food.gov.uk/business/1472714
const cream = 'render:#e0d3b9'
const wall = 'render:#e9ddb9'
const bar = 'enamel:#3a2924'
const steel = 'metal:#a6a5a1'
const clear = 'plateGlass:#a9aaa4'
const slate = 'matte:#434042'
const white = '#e7e4dc'

function menu(k: Kit, x: number, y: number, z: number, width: number, height: number, columns: number) {
  panel(k, x, y, z, width, height, 'matte:#e5e7de')
  for (let i = 0; i < columns; i++) {
    const cell = width / columns,
      u = x + (i - (columns - 1) / 2) * cell
    panel(k, u, y + height * 0.407, z + 0.005, cell * 0.878, height * 0.098, '#748696')
    for (let j = 0; j < 6; j++)
      panel(
        k,
        u,
        y + (0.252 - j * 0.115) * height,
        z + 0.006,
        cell * (0.61 + 0.074 * ((i + j) % 3)),
        height * 0.021,
        '#77736a'
      )
  }
}

// The customer side of the partition. The drinks cabinet at the left
// and the menu at the right can both be seen through the closed glass.
function counter(k: Kit) {
  for (const x of [0.062, 7.059]) k.box(x, 1.209, -1.713, 0.123, 2.915, 3.32, cream)
  k.box(3.563, 1.308, -3.284, 7.124, 2.673, 0.167, 'matte:#a48459')
  k.box(3.561, 0.043, -1.633, 7.12, 0.092, 3.264, 'matte:#796d62')
  k.box(3.571, 2.446, -1.59, 7.141, 0.101, 3.187, 'matte:#e2d6b8')
  for (const x of [1.546, 3.346, 5.305]) {
    k.box(x, 2.382, -1.517, 1.211, 0.037, 0.563, 'light:#fff7d8')
    k.box(x, 2.354, -1.515, 0.023, 0.013, 0.571, steel)
  }
  k.box(4.575, 0.537, -2.044, 4.616, 0.93, 0.657, 'matte:#bbac99')
  k.box(4.575, 1.021, -2.044, 4.725, 0.091, 0.746, steel)
  k.box(5.415, 1.252, -2.016, 2.631, 0.389, 0.514, 'metal:#b9b5aa')
  for (let i = 0; i < 5; i++) {
    const x = 4.243 + i * 0.549
    jamb(k, x, 1.589, -1.711, 0.029, 0.472, 0.036, steel)
    k.box(x + 0.23, 1.491, -1.911, 0.359, 0.076, 0.173, i % 2 ? 'matte:#d29743' : 'matte:#ceaf70')
  }
  k.box(5.391, 1.838, -1.956, 2.748, 0.047, 0.535, steel)
  panel(k, 5.388, 1.621, -1.691, 2.672, 0.397, clear)
  k.box(2.818, 1.225, -1.944, 0.462, 0.312, 0.297, 'matte:#393833')
  k.box(2.821, 1.288, -1.786, 0.376, 0.126, 0.013, 'light:#adbea3')
  k.box(1.132, 1.004, -2.226, 0.777, 1.901, 0.645, 'enamel:#882c20')
  panel(k, 1.132, 1.024, -1.89, 0.655, 1.558, 'matte:#4e3725')
  for (let j = 0; j < 4; j++) {
    const y = 0.409 + 0.349 * j
    for (let i = 0; i < 5; i++)
      k.cyl(
        0.892 + i * 0.114,
        y,
        -1.866,
        0.041,
        0.044,
        0.201,
        ['enamel:#a35d23', 'enamel:#b43827', 'enamel:#46594b'][(i + j) % 3],
        6
      )
    k.box(1.128, y - 0.117, -1.859, 0.623, 0.031, 0.115, steel)
  }
  k.at(6.882, 0, -2.122, -Math.PI / 2, () => menu(k, 0, 1.969, 0.034, 1.717, 0.621, 4))
  menu(k, 2.57, 1.904, -3.181, 1.648, 0.671, 4)
}

function opening(k: Kit, x: number, w: number, lights: number, door = false) {
  const base = door ? 0.128 : 0.918,
    head = 2.022
  if (!door) k.box(x, (base - 0.234) / 2, -0.089, w, base + 0.234, 0.178, cream)
  panel(k, x, (head + base) / 2, -0.031, w, head - base, clear)
  for (const s of [-1, 1])
    jamb(k, x + (s * (w - 0.04)) / 2, 1.216 + base / 2, 0.001, 0.056, 2.432 - base, 0.091, bar)
  for (const y of [base, head, 2.417]) k.box(x, y, 0.007, w, 0.055, 0.094, bar)
  for (let i = 0; i < lights; i++) {
    const cell = w / lights,
      mid = x + (i - (lights - 1) / 2) * cell
    if (i) jamb(k, mid - cell / 2, 2.221, 0.007, 0.035, 0.349, 0.078, steel)
    for (let j = 0; j < 3; j++) {
      const low = 2.052 + 0.113 * j,
        hi = low + 0.109,
        a = mid - cell / 2 + 0.024,
        b = mid + cell / 2 - 0.024
      sheet(
        k,
        [
          [a, low, 0.024],
          [b, low, 0.024],
          [b, hi, -0.039],
          [a, hi, -0.039],
        ],
        clear
      )
      k.box(mid, low, 0.026, b - a, 0.019, 0.024, steel)
    }
  }
  if (door) {
    k.box(x + 0.466, 1.131, 0.081, 0.037, 0.377, 0.067, steel)
    k.box(x, 0.021, 0.138, w + 0.313, 0.213, 0.408, 'stone:#9e8462')
    k.box(x, 0.183, -0.056, w, 0.135, 0.141, bar)
  }
}
const letters = { font: 'Arial,sans-serif', border: false, weight: 800, tracking: 0.013, raised: true }

function signs(k: Kit) {
  const gold = '#efc350',
    red = '#ac3522',
    navy = '#18387b'
  k.box(1.832, 2.771, -0.038, 3.674, 0.665, 0.221, 'matte:' + gold)
  k.box(5.43, 2.771, -0.038, 3.519, 0.665, 0.221, 'matte:' + navy)
  k.sign(1.832, 2.779, 0.081, 3.508, 0.438, 'Chinese Takeaway', 'transparent', red, 0, {
    ...letters,
    font: 'Georgia,serif',
    height: 0.852,
  })
  for (const s of [-1, 1]) panel(k, 1.832, 2.77 + 0.291 * s, 0.084, 3.521, 0.01, '#a64429')
  k.sign(5.398, 2.914, 0.081, 1.306, 0.247, 'Mermaid', 'transparent', gold, 0, {
    ...letters,
    font: 'Georgia,serif',
    height: 0.828,
  })
  k.sign(5.981, 2.627, 0.081, 2.212, 0.356, 'FISH & CHIPS', 'transparent', gold, 0, {
    ...letters,
    height: 0.967,
  })
  k.rod(6.991, 2.962, 0.074, 6.991, 2.962, 0.087, 0.096, gold, 16)
  k.sign(6.991, 2.962, 0.094, 0.158, 0.114, '207', 'transparent', navy, 0, letters)
  k.sign(7.112, 2.962, 0.094, 0.049, 0.085, 'B', 'transparent', white, 0, letters)
  // A swept tail and two fins on the left of the blue panel.
  const sweep = [
    [3.951, 2.664, 2.695],
    [4.101, 2.602, 2.663],
    [4.252, 2.583, 2.715],
    [4.398, 2.63, 2.765],
    [4.625, 2.781, 2.829],
    [4.823, 2.909, 2.925],
  ]
  for (let i = 1; i < sweep.length; i++) {
    const [u, lo, hi] = sweep[i - 1],
      [v, bottom, top] = sweep[i]
    sheet(
      k,
      [
        [u, lo, 0.087],
        [v, bottom, 0.087],
        [v, top, 0.087],
        [u, hi, 0.087],
      ],
      gold
    )
  }
  for (const side of [-1, 1])
    sheet(
      k,
      [
        [4.026, 2.673, 0.087],
        [3.899, 2.673 + side * 0.014, 0.087],
        [3.787, 2.673 + side * 0.149, 0.087],
        [3.927, 2.673 + side * 0.118, 0.087],
      ],
      gold
    )
  sheet(
    k,
    [
      [4.366, 2.719, 0.087],
      [4.181, 2.955, 0.087],
      [4.382, 2.934, 0.087],
      [4.583, 2.808, 0.087],
    ],
    gold
  )
  for (const x of [1.221, 3.011, 5.534]) {
    k.rod(x, 3.151, 0.028, x, 3.326, 0.284, 0.019, slate, 6)
    k.rod(x, 3.326, 0.284, x, 3.165, 0.405, 0.019, slate, 6)
    k.cyl(x, 3.119, 0.407, 0.061, 0.101, 0.137, 'enamel:#272627', 9)
  }
}

function takeaway(k: Kit) {
  counter(k)
  for (const [x, w] of [
    [0.064, 0.128],
    [3.986, 0.657],
    [6.827, 0.659],
  ])
    k.box(x, 1.156, -0.092, w, 2.823, 0.184, cream)
  k.box(3.58, 2.542, -0.163, 7.16, 0.258, 0.326, cream)
  opening(k, 0.708, 1.166, 2)
  opening(k, 1.901, 1.21, 1, true)
  opening(k, 3.079, 1.157, 2)
  opening(k, 5.406, 2.186, 3)
  menu(k, 2.941, 1.088, 0.035, 0.797, 0.277, 4)
  panel(k, 3.097, 1.474, 0.036, 0.832, 0.522, '#af7349')
  for (const i of [0, 1, 2])
    for (const j of [0, 1])
      panel(
        k,
        2.841 + 0.252 * i,
        1.353 + 0.24 * j,
        0.041,
        0.218,
        0.21,
        ['#ba9a5c', '#874530', '#a37244'][(i + j) % 3]
      )
  k.box(3.773, 0.632, 0.045, 0.254, 0.375, 0.211, bar)
  panel(k, 3.773, 0.62, 0.155, 0.201, 0.227, '#347398')
  panel(k, 3.102, 0.346, 0.01, 0.18, 0.184, '#cec0ae')
  for (let row = 0; row < 5; row++)
    for (let col = 0; col < 5; col++)
      panel(k, 3.03 + col * 0.035, 0.28 + row * 0.034, 0.014, 0.016, 0.015, '#544b46')
  k.box(3.561, 4.542, -1.681, 7.122, 3.923, 3.362, cream)
  k.box(3.567, 6.457, -1.674, 7.168, 0.08, 3.432, slate)
  for (const x of [1.024, 3.346, 5.764])
    glazed(k, x, 4.016, 0.972, 1.387, { lights: 1, frame: white, transom: 0.493 })
  signs(k)
}

function lobby(k: Kit) {
  k.box(1.849, 3.129, -2.657, 3.698, 6.615, 5.314, cream)
  k.box(1.853, 6.417, -2.657, 3.786, 0.077, 5.386, slate)
  glazed(k, 1.548, 4.004, 0.986, 1.394, { lights: 1, frame: white, transom: 0.493 })
  k.box(0.951, 1.012, 0.029, 1.378, 2.116, 0.076, 'matte:#322829')
  k.box(0.938, 1.01, 0.085, 1.349, 0.038, 0.042, bar)
  k.box(2.785, 1.44, 0.093, 1.764, 3.086, 0.188, cream)
}

// The older house has a lower ridge and a gable looking back towards
// the new detached house. The rear roof junction and lights are estimated.
// https://www.onthemarket.com/details/15752959/
// https://democracy.cambridge.gov.uk/documents/s39633/171023FUL%20-%20Report.pdf
function gable(k: Kit, w: number, d: number, high: number) {
  const eaves = 4.746
  const cover = 'slate:#b7886f'
  k.box(w / 2, (eaves - 0.213) / 2, -d / 2, w, eaves + 0.213, d, wall)
  sheet(
    k,
    [
      [0, eaves, 0],
      [w, eaves, 0],
      [w / 2, high, 0],
    ],
    wall
  )
  sheet(
    k,
    [
      [w, eaves, -d],
      [0, eaves, -d],
      [w / 2, high, -d],
    ],
    wall
  )
  sheet(
    k,
    [
      [-0.064, eaves - 0.034, 0.091],
      [w / 2, high, 0.091],
      [w / 2, high, -d - 0.091],
      [-0.064, eaves - 0.034, -d - 0.091],
    ],
    cover
  )
  sheet(
    k,
    [
      [w / 2, high, 0.091],
      [w + 0.064, eaves - 0.034, 0.091],
      [w + 0.064, eaves - 0.034, -d - 0.091],
      [w / 2, high, -d - 0.091],
    ],
    cover
  )
  k.box(w / 2, high, -d / 2, 0.127, 0.123, d + 0.197, 'matte:#644c3e')
}

function rear(k: Kit) {
  k.box(5.389, 1.251, -5.067, 10.803, 2.95, 3.408, wall)
  k.at(-0.022, 0, -5.243, 0, () => {
    gable(k, 4.698, 11.913, 6.081)
    k.at(4.698, 0, -11.913, Math.PI, () => {
      glazed(k, 1.26, 3.152, 1.143, 1.218)
      glazed(k, 3.318, 3.201, 1.037, 1.169)
    })
  })
  k.at(9.576, 0, -6.764, Math.PI / 2, () => {
    gable(k, 5.406, 5.082, 6.154)
    glazed(k, 2.757, 3.114, 1.074, 1.322, { frame: white, lights: 1 })
    glazed(k, 2.631, 0.863, 3.632, 1.533, { frame: white, lights: 4, transom: 0.689 })
    k.box(2.647, 2.587, 0.121, 3.891, 0.116, 0.427, bar)
  })
  k.at(10.797, 0, -0.617, Math.PI / 2, () => {
    glazed(k, 2.739, 4.223, 0.48, 0.981, { frame: white, lights: 1 })
    k.box(4.014, 1.098, 0.06, 2.008, 2.226, 0.137, 'matte:#77634f')
  })
}

export default {
  id: 'w135932565',
  name: 'The Mermaid',
  aliases: ['Mermaid Chinese Takeaway', '207B Green End Road'],
  view: [2000.849, -1719.302, 1996.366, -1727.196, 2.358],
  wall: cream,
  roof: slate,
  eaves: 6.461,
  roofRise: 0.063,
  mass(k, site) {
    if (site.points.length !== 10) return false
    const [x, z] = site.points[0]
    k.at(x, 0, z, Math.atan2(4.2, 5.8), () => {
      takeaway(k)
      k.at(7.119, 0, -0.613, 0, () => lobby(k))
      rear(k)
    })
    return true
  },
} satisfies BuildingDetail
