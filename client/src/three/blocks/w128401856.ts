import type { Kit } from '../kit'
import { posters } from '../regional/adkinsCorner'
import { chiller, letters } from '../regional/coopFittings'
import { produceStand } from '../regional/millOddDisplays'
import { oval, panel, strip } from '../regional/millPanels'
import { counter, lining, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// 414 Milton Road. The shop faces the crossing on the short north-west end.
// https://www.greatercambridge.org.uk/news/milton-road-update-january-2024
const charcoal = 'metal:#343944',
  frame = 'enamel:#25282c',
  fascia = 'metal:#565c6c',
  white = '#f0efe9',
  cyan = '#009abe',
  pane = 'plateGlass:#b8ccce'
const head = 2.515,
  top = 3.98

function groceries(k: Kit) {
  // Both side walls taper in the map. Draw the lining just inside them,
  // leaving room for the pale ceiling strips over the display shelves.
  k.at(5.79, 0, -0.06, 0, () => lining(k, 11.05, 2.556, 3.87, '#555751', 'aggregate:#a79f8c'))
  const stock = ['#ce5440', '#cf9e46', '#f4dbc0', '#80986c', '#65799a', '#d1b18d']
  for (const x of [2.23, 5.8, 9.37]) {
    k.at(x, 0, -3.68, 0, () => shelves(k, 3.51, charcoal, stock))
    k.box(x, 2.219, -3.565, 3.54, 0.229, 0.423, x === 9.37 ? '#83552f' : '#207a85')
    k.box(x, 2.109, -3.351, 3.37, 0.025, 0.057, 'light:#fff5ce')
  }
  k.sign(9.37, 2.214, -3.344, 1.013, 0.152, 'Bakery', 'transparent', white)
  k.at(3.62, 0, -1.236, 0, () => counter(k, 1.99, '#585f60', charcoal))
  k.at(6.396, 0, -0.792, 0, () => chiller(k, 0, 1.68))
  k.at(9.365, 0, -1.286, 0, () => produceStand(k, 3, 2, '#4e6956'))
}

function doors(k: Kit) {
  // Paired sliding leaves with a transparent centre and a low safety strip.
  for (const x of [0.24, 1.266, 2.292]) k.box(x, 1.146, 0.016, 0.047, 2.294, 0.082, frame)
  for (const y of [0.068, 2.259]) k.box(1.266, y, 0.018, 2.074, 0.098, 0.092, frame)
  k.box(1.266, 2.377, 0.021, 2.157, 0.178, 0.176, charcoal)
  k.box(1.266, 2.329, 0.153, 0.254, 0.098, 0.11, frame)
  for (const s of [-1, 1]) {
    const x = 1.266 + s * 0.402
    oval(k, x, 1.536, 0.012, 0.304, 0.302, '#e9e5db')
    for (const side of [-1, 1])
      strip(k, x - 0.041 * s, 1.536, x + 0.036 * s, 1.536 + side * 0.071, 0.018, 0.03, frame)
    panel(k, 1.266 + s * 0.507, 1.054, 0.009, 0.956, 0.046, white)
  }
}

function shop(k: Kit, w: number) {
  groceries(k)
  panel(k, w / 2, head / 2, -0.012, w, head, pane)
  k.box(1.256, -0.078, -0.034, 2.482, 0.229, 0.288, 'stone:#978e81')
  k.box(7.186, -0.017, -0.056, 9.598, 0.349, 0.202, charcoal)
  for (const x of [0.105, 2.406, 5.338, 8.594, w - 0.105]) k.box(x, 1.228, 0, 0.207, 2.62, 0.247, frame)
  for (const x of [3.882, 6.966, 10.252]) k.box(x, 1.321, -0.011, 0.051, 2.35, 0.088, frame)
  doors(k)
  // Reuse the painted fruit sheets. The top lights stay clear.
  posters(k, [
    { a: [2.527, -0.038], b: [3.845, -0.038], low: 0.157, high: 1.837, n: 5 },
    { a: [10.292, -0.038], b: [11.796, -0.038], low: 0.157, high: 2.321, n: 0 },
  ])
  panel(k, 9.082, 1.45, -0.052, 0.692, 1.758, cyan)
  k.box(w / 2, 2.572, 0.034, w, 0.249, 0.224, charcoal)
  k.box(w / 2, 3.329, 0.058, w, 1.269, 0.21, fascia)
  for (let x = 0.063; x < w; x += 0.126) panel(k, x, 3.331, 0.169, 0.017, 1.266, 'metal:#424853')
  letters(k, 1.73, 3.385, 0.246, 0.182)
  k.sign(4.928, 3.078, 0.179, 4.312, 0.261, 'Welcome to Green End Road’s Co-op', 'transparent', white, 0, {
    border: false,
    font: 'Arial',
    weight: 500,
    height: 0.883,
  })
}

export default {
  id: 'w128401856',
  name: 'Co-op, 414 Milton Road',
  aliases: ['The Co-operative Food', 'Green End Road Co-op'],
  view: [1911.22, -2581.94, 1912.75, -2574.46, 1.989],
  wall: 'stock:#c1a37c',
  roof: 'metal:#696c6c',
  roofRise: 0,
  eaves: top,
  shopOpenings: [{ from: [1917.8, -2577.5], to: [1907.5, -2571.3], head }],
  facade(k, { a, w }) {
    k.box(0, top - 0.04, 0.041, w + 0.116, 0.103, 0.337, charcoal)
    if (a[0] === 1917.8) k.at(-w / 2, 0, 0, 0, () => shop(k, w))
    else {
      k.box(0, 0.069, 0.012, w, 0.354, 0.07, 'brick:#866452')
      k.box(0, 3.674, 0.023, w, 0.492, 0.101, fascia)
      if (w > 20) {
        for (const x of [-w / 2 + 0.44, w / 2 - 0.44]) k.cyl(x, 1.771, 0.073, 0.057, 0.057, 3.695, charcoal, 8)
      }
    }
    return true
  },
} satisfies BuildingDetail
