import type { Kit } from '../kit'
import { bakes, espresso } from './botolphCoffee'
import { counter, lining, shelves } from './displayJoinery'
import { drain } from './garretWindows'
import { sash } from './trumpingtonSashes'
import type { BuildingDetail } from './types'

const blue = '#2e4959',
  black = '#302925',
  ivory = 'enamel:#f2eee6',
  glass = 'plateGlass:#b1c5c3'
const cafeX = 4.081,
  cafeWidth = 4.366

function coffee(k: Kit) {
  lining(k, 4.32, 2.71, 4.78, '#dbbf97', 'weatheredOak:#9c7855')
  k.at(0.52, 0, -1.36, 0, () => {
    counter(k, 2.97, '#8baaa6', '#51473e')
    k.at(-0.59, 0.94, 0, 0, () => bakes(k))
  })
  k.box(0.02, 0.45, -4.37, 2.48, 0.9, 0.674, black)
  k.box(0.02, 0.927, -4.37, 2.53, 0.054, 0.704, '#c4ac83')
  k.at(-0.24, 0.954, -4.33, 0, () => espresso(k, '#992f22'))
  k.at(1.69, 0, -4.54, 0, () => shelves(k, 0.778, black, ['#713b22', '#a55031', '#a77f56']))
  // Coffee bags on a high side shelf behind the till.
  k.at(2.106, 0, -2.807, -Math.PI / 2, () => {
    k.box(0, 1.535, 0.113, 2.07, 0.051, 0.248, 'weatheredOak:#774627')
    for (const s of [-1, 1]) k.box(0.754 * s, 1.409, 0.089, 0.023, 0.248, 0.023, black, 0.606)
    for (let i = 0; i < 8; i++) {
      const x = (i - 3.5) * 0.238
      k.box(x, 1.732, 0.115, 0.184, 0.349, 0.124, ['#8c472b', '#405352', '#b78850'][Math.floor(i / 3)])
      k.box(x, 1.762, 0.181, 0.133, 0.097, 0.012, ivory)
    }
  })
  k.box(0, 1.997, -4.69, 2.423, 0.704, 0.078, black)
  for (const [i, name] of ['ESPRESSO', 'FILTER', 'TEA'].entries()) {
    const x = (i - 1) * 0.792
    k.sign(x, 2.186, -4.641, 0.657, 0.12, name, 'transparent', '#ffecc9', 0, { border: false })
    for (let j = 0; j < 4; j++)
      k.box(x, 2.037 - 0.091 * j, -4.644, 0.47 + Math.sin(i + j) * 0.1, 0.014, 0.01, '#ddcca7')
    k.cyl(x + 0.5, 2.429, -1.26, 0.009, 0.009, 0.562, black, 6)
    k.cyl(x + 0.5, 2.119, -1.26, 0.026, 0.031, 0.068, black, 7)
    k.ball(x + 0.5, 2.044, -1.26, 0.052, 0.057, 0.052, 'light:#fff2c9')
  }
}

// White joinery below the café’s brown sign. The narrow house door
// immediately beside it fits the pier left between the two shops.
function cafeTrim(k: Kit, left: number, w: number) {
  const x = left - 0.289
  k.box(x, 1.28, 0.046, 0.575, 2.66, 0.104, ivory)
  k.box(x, 1.757, 0.105, 0.411, 1.137, 0.031, 'glass:#3e403b')
  k.box(x, 0.977, 0.116, 0.196, 0.052, 0.041, '#b9b19f')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.113, 0.488, 0.109, 0.192, 0.728, 0.04, '#d8d4c9')
    k.box(x + s * 0.113, 0.488, 0.124, 0.155, 0.684, 0.04, ivory)
  }
  k.box(left + 0.725, 2.127, 0.231, 1.089, 0.082, 0.089, ivory)
  for (const x of [left + 2.184, left + 3.586])
    for (let i = 0; i < 4; i++) k.box(x, 0.204 + i * 0.048, 0.247, 0.423, 0.019, 0.009, '#a8a298')
  k.box(left + 1.666, 1.306, 0.196, 0.259, 0.373, 0.013, black)
  k.box(left + 1.666, 1.306, 0.204, 0.22, 0.333, 0.004, '#e6e4db')
  for (let j = 0; j < 5; j++) k.box(left + 1.666, 1.401 - j * 0.041, 0.207, 0.163, 0.014, 0.003, '#615b50')
  for (const y of [2.554, 3.102]) k.box(left + w / 2, y, 0.282, w, 0.042, 0.156, ivory)
  // Small round sheaf emblem at the left end of the nameboard.
  const u = left + 0.382,
    ink = '#e7d8ae'
  k.cyl(u, 2.823, 0.346, 0.205, 0.205, 0.018, ink, 14, Math.PI / 2)
  k.cyl(u, 2.823, 0.358, 0.189, 0.189, 0.018, black, 14, Math.PI / 2)
  k.box(u, 2.811, 0.376, 0.014, 0.293, 0.018, ink, 0, 0, 0.156)
  for (const side of [-1, 1])
    for (let i = 0; i < 3; i++)
      k.box(u + 0.05 * side - 0.01 * i, 2.759 + 0.065 * i, 0.376, 0.099, 0.033, 0.017, ink, 0, 0, side * 0.531)
}

function cafeFront(k: Kit, u: number, s: number) {
  const left = u - s / 2
  k.at(u, 0.08, 0.027, 0, () => coffee(k))
  k.box(u + 0.635, 0.202, 0.096, s - 1.27, 0.616, 0.224, ivory)
  k.box(left + 0.092, 0.202, 0.096, 0.184, 0.616, 0.224, ivory)
  k.box(left + 0.725, 0.068, 0.162, 1.083, 0.168, 0.154, ivory)
  k.box(u + 0.612, 0.551, 0.083, s - 1.638, 0.095, 0.215, ivory)
  k.box(u, 2.507, 0.108, s, 0.084, 0.248, ivory)
  for (const [offset, width] of [
    [0.092, 0.184],
    [1.348, 0.164],
    [s - 0.104, 0.208],
  ])
    k.box(left + offset, 1.49, 0.117, width, 1.962, 0.267, ivory)
  k.box(left + 0.725, 2.456, 0.128, 1.083, 0.041, 0.249, ivory)
  k.box(left + 0.725, 1.293, 0.239, 1.083, 2.286, 0.012, glass)
  for (const y of [0.932, 1.35]) k.box(left + 1.151, y, 0.299, 0.04, 0.038, 0.116, 'metal:#b5985a')
  k.box(u + 0.612, 0.836, 0.212, s - 1.638, 0.477, 0.012, 'plateGlass:#e6f7f6')
  k.box(u + 0.612, 1.775, 0.212, s - 1.638, 1.4, 0.012, glass)
  cafeTrim(k, left, s)
}

// Both shop entrances share a footprint. Bookshop paint and sign from its
// own site. The café follows the 2020 view, before its darker repaint.
// https://www.geograph.org.uk/photo/6714536
// https://bodiesinthebookshop.co.uk/
// https://britishlistedbuildings.co.uk/101126256-1-1a-and-1b-botolph-lane-cambridge-market-ward
export default {
  id: 'w149032875',
  name: 'Bodies in the Bookshop · Botolph Lane',
  view: [49.55, 187.17, 44.94, 194.79, 2.382],
  wall: 'plaster:#ebe8dc',
  shopOpenings: [
    {
      from: [50.84, 191.4],
      to: [38.55, 195.57],
      head: 2.5,
      span: [0.5 + (cafeX - cafeWidth / 2) / 12.978, 0.5 + (cafeX + cafeWidth / 2) / 12.978],
    },
  ],
  facade(k, { w, x, z, h }) {
    if (x < 43 || x > 46 || z < 193 || z > 194) return false
    drain(k, -w / 2 + 0.11, h)
    for (const x of [-4.65, -1.015, 3.978]) sash(k, x, 4.338, 1.357, 1.948)
    k.box(0, h - 0.12, 0.178, w, 0.172, 0.411, '#393933')
    for (const [u, s, fascia] of [
      [-2.077, 6.793, blue],
      [cafeX, cafeWidth, black],
    ] as const) {
      const color = fascia === blue ? blue : ivory
      if (fascia === black) cafeFront(k, u, s)
      else {
        k.box(u, 1.516, 0.096, s, 3.022, 0.224, blue)
        k.box(u - s / 2 + 0.725, 1.473, 0.239, 1.083, 1.926, 0.102, 'glass:#4f4532')
        k.box(u + 0.612, 1.536, 0.212, s - 1.638, 1.877, 0.091, 'shopWindow:#a8926a')
      }
      k.box(u, 2.833, 0.221, s, 0.594, 0.236, fascia)
      k.box(u, 3.136, 0.238, s + 0.133, 0.087, 0.395, '#252426')
      k.rod(u - s / 2 + 1.151, 0.921, 0.354, u - s / 2 + 1.151, 1.361, 0.354, 0.021, 'metal:#b5985a')
      k.box(u + 0.591, 0.523, 0.231, s - 1.327, 0.087, 0.374, color)
      const cols = Math.round((s - 1.65) / 1.194)
      for (let i = 0; i < cols; i++)
        k.box(
          u + 0.571 + (s - 1.67) * ((i + 0.5) / cols - 0.5),
          0.253,
          0.208,
          (s - 1.67) / cols - 0.107,
          0.338,
          0.071,
          color
        )
      k.sign(
        u,
        2.824,
        0.348,
        s - (fascia === blue ? 0.392 : 1.338),
        0.49,
        color === blue ? 'BODIES IN THE BOOKSHOP' : 'ESPRESSO LANE',
        fascia,
        color === blue ? '#efc181' : '#e7d8ae',
        0,
        { height: 0.704, border: false, weight: 500 }
      )
    }
    for (let j = 0; j < 3; j++) {
      k.box(-1.485, 0.642 + j * 0.32, 0.318, 5.067, 0.051, 0.116, blue)
      for (let i = 0; i < 24; i++) {
        const cover = ['#a5482a', '#e0d7bb', '#255568', '#c78834', '#243735', '#733342'][
          (i * 7 + j * 5 + Math.floor(i / 4)) % 6
        ]
        const x = -3.804 + i * 0.202,
          y = 0.795 + j * 0.32
        k.box(x, y, 0.323, 0.181, 0.256, 0.067, cover, -0.16)
        k.box(x, y + 0.069, 0.359, 0.126, 0.021, 0.016, i % 3 ? '#e9daae' : '#342e26')
      }
    }
    return true
  },
} satisfies BuildingDetail
