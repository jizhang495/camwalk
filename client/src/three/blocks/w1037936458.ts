import type { Kit } from '../kit'
import { backFront, plot, side, sides } from '../regional/fitzroyParts'
import { pier } from '../regional/fitzroySouthParts'
import { fronts, iron, pane, range, white } from '../regional/burleighParts'
import { counter, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// 23 Burleigh Street, 1960s: two brick piers with nothing but glass between them.
// Slim black struts stand before the dark panels under the roof, and a white
// band crosses the front over the shop.
// https://www.geograph.org.uk/photo/919198 (12 August 2008, nearly the whole front)
// https://www.geograph.org.uk/photo/1558146 (28 October 2009, right pier)
// https://www.geograph.org.uk/photo/7928875 (21 August 2024, left end)
// Height follows the 2019 survey. The rear is an estimate, and so are the doors.
const brick = 'gault:#bd9058',
  top = 6.9,
  head = 2.98

// 22–23. A separate office staircase behind the narrow right-hand
// door. Sign and equipment positions are estimates. Screens are static.
// https://www.loopnet.co.uk/listing/22-23-burleigh-st-cambridge/26853531/
function bettingShop(k: Kit, h: number, end: number) {
  const navy = '#17345e',
    red = '#b52136'
  k.at(2.925, 0, -0.331, 0, () => lining(k, 4.65, h, 6.519, '#d9dee3', '#676b74'))
  k.at((end + 5.25) / 2, 0, -0.706, 0, () => {
    lining(k, end - 5.25, h, 4.7, '#c0b5a1', '#786c60')
    for (let i = 0; i < 12; i++) {
      const rise = (i + 1) * 0.178
      k.box(0, rise / 2, -1.318 - 0.281 * i, end - 5.37, rise, 0.28, '#8b7d6c')
    }
    k.rod(-0.653, 0.991, -1.255, -0.653, 2.881, -4.301, 0.026, iron)
  })
  // Dark bezels and rows of short coloured marks on the wall monitors.
  function screens() {
    for (const x of [-1.22, 0, 1.22]) {
      for (const y of [1.341, 2.051]) {
        k.box(x, y, 0, 1.163, 0.674, 0.072, iron)
        k.box(x, y, 0.039, 1.097, 0.61, 0.012, y > 2 ? '#31587a' : '#304456')
        k.box(x, y + 0.242, 0.051, 1.097, 0.126, 0.012, x === 0 ? red : '#2f7290')
        for (let i = 0; i < 4; i++) {
          k.box(x - 0.236, y + 0.116 - i * 0.107, 0.05, i === 1 ? 0.472 : 0.356, 0.022, 0.01, '#dce2df')
          k.box(x + 0.362, y + 0.116 - i * 0.107, 0.05, 0.166, 0.047, 0.01, i === 2 ? '#edb946' : '#c6d4db')
        }
      }
    }
  }
  k.at(2.909, 0, -6.734, 0, screens)
  k.at(0.721, 0, -3.331, Math.PI / 2, screens)
  k.at(3.264, 0, -5.388, 0, () => counter(k, 3.421, navy, '#d3d4d2'))
  // Writing ledge with paper slip trays below the side screens.
  k.box(0.948, 0.963, -3.801, 0.569, 0.062, 2.427, '#d6d2be')
  for (const z of [-2.887, -4.729]) {
    k.box(0.896, 0.467, z, 0.431, 0.934, 0.046, navy)
    k.box(0.975, 1.013, z, 0.264, 0.038, 0.425, red)
    k.box(0.995, 1.065, z, 0.195, 0.066, 0.344, '#f6e9c8')
  }
  // Self-service terminals with tilted displays, writing ledges and stools.
  for (const x of [1.496, 2.618]) {
    k.box(x, 0.498, -1.821, 0.569, 0.996, 0.568, navy)
    k.box(x, 0.981, -1.722, 0.683, 0.061, 0.75, red)
    k.box(x, 1.317, -1.809, 0.633, 0.637, 0.182, iron, -0.201)
    k.box(x, 1.338, -1.711, 0.51, 0.457, 0.03, '#40738a', -0.201)
    k.box(x, 1.034, -1.517, 0.446, 0.042, 0.203, '#d9d5c8')
    for (const i of [-1, 0, 1]) {
      const y = i * 0.104,
        z = -1.692 - 0.204 * y
      k.box(x - 0.067, 1.338 + y, z, i === 0 ? 0.293 : 0.231, 0.028, 0.005, '#d0e6e2', -0.201)
      k.box(x + 0.167, 1.338 + y, z, 0.076, 0.044, 0.005, i === 0 ? '#ebaf4b' : '#448aa3', -0.201)
    }
    k.cyl(x, 0.036, -0.922, 0.217, 0.217, 0.072, iron, 10)
    k.cyl(x, 0.343, -0.922, 0.042, 0.042, 0.543, 'metal:#959a9e', 8)
    k.cyl(x, 0.671, -0.922, 0.217, 0.217, 0.118, red, 10)
  }
}

const model: BuildingDetail = {
  id: 'w1037936458',
  name: '23 Burleigh Street',
  view: [1053, -211.5, 1057.9, -217.2, 4.2],
  wall: brick,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 3, (p) => {
      const { w, ring: r, base } = p,
        [l, q] = [0.6, w - 0.75]
      range(k, { ring: r, low: base, top, tint: brick, skip: [0] })
      pier(k, 0, l, head - 0.02, top - 0.12, 0, -0.5, brick)
      pier(k, q, w, head - 0.02, top - 0.12, 0, -0.5, brick)
      const x = (l + q) / 2,
        long = q - l
      // From the shop upwards: white band, glass, dark panels and a thin roof.
      k.box(x, 3.36, -0.06, long, 0.78, 0.2, white)
      k.box(x, 4.76, -0.2, long, 2.02, 0.04, pane)
      k.box(x, 4.76, -0.3, long, 2.02, 0.04, 'matte:#4a4d50')
      k.box(x, 6.26, -0.17, long, 1.02, 0.1, 'metal:#4d5257')
      const n = 5
      for (let i = 0; i <= n; i++) {
        const u = l + 0.05 + ((long - 0.1) * i) / n
        k.box(u, 4.76, -0.14, 0.09, 2.02, 0.11, white)
      }
      for (const [y, h] of [
        [3.79, 0.1],
        [4.14, 0.05],
        [5.74, 0.1],
      ])
        k.box(x, y, -0.13, long, h, 0.1, white)
      for (let i = 0; i < n; i++) {
        const u = l + 0.05 + ((long - 0.1) * (i + 0.5)) / n
        k.box(u, 3.96, -0.17, (long - 0.1) / n - 0.1, 0.26, 0.03, 'enamel:#b9d3dc')
        for (const s of sides) k.rod(u, 5.8, -0.05, u + s * 0.2, 6.72, 0.02, 0.022, iron, 5)
      }
      k.box(w / 2, top - 0.06, 0, w + 0.06, 0.14, 0.66, iron)
      fronts(
        k,
        p,
        [
          {
            l,
            r: 5.25,
            goods: 'clear',
            clearDoor: true,
            trim: 'enamel:#ae1929',
            door: [4.55, 1.15],
            board: { low: 2.88, high: 2.97, tint: '#eceded' },
            deep: 0.62,
          },
          {
            l: 5.25,
            r: q,
            goods: 'clear',
            clearDoor: true,
            trim: white,
            door: [6.2, 1.05],
            board: { low: 2.88, high: 2.97, tint: '#eceded' },
            deep: 0.62,
          },
        ],
        head,
        brick
      )
      const foot = p.grade(4.55) + 0.052
      k.at(0, foot, 0, 0, () => bettingShop(k, 2.901 - foot, q))
      k.box(2.927, 3.36, 0.072, 4.57, 0.697, 0.064, '#17345e')
      k.box(3.932, 3.36, 0.108, 2.554, 0.697, 0.008, '#b52136')
      k.sign(2.789, 3.36, 0.119, 3.32, 0.514, 'BETFRED', 'transparent', '#f7f8f3', 0, {
        font: 'Arial,Helvetica,sans-serif',
        weight: 900,
        border: false,
        height: 0.912,
      })
      side(k, r[2], r[3], (long) => backFront(k, long, base, top - 0.3, { every: 2.8 }))
      k.box(5, top + 0.3, -9, 1.6, 1, 1.6, 'metal:#a4a8a8')
    })
    return true
  },
}
export default model
