import type { Kit } from '../kit'
import { shopDoor, shopGlass } from './andrewArcadeRow'
import { adviceDesk, takeaway } from './andrewDisplays'
import { panel } from './botolphMasonry'
import { chiller, crates, grocery } from './brookfieldsGroceries'
import { clothesRail, dummy } from './burleighClothes'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { clearPane } from './norfolkJoinery'
import { barber } from './orchardBarber'

const cream = 'render:#f0e3ce'
const white = '#f8f5eb'
const dark = 'metal:#303236'
const foot = 0.086
const head = 2.152
const hut = '#af151b'
const blue = '#264b81'
const lime = '#b2c936'

// All rooms are displays behind the existing closed frontage. The
// operable-looking door has a pane of its own behind its handle and rails.
function shopfront(k: Kit, w: number, door = 0, n = 1, double = false) {
  const gap = double ? 2.054 : 1.067
  for (const s of [-1, 1]) {
    const start = door + (s * gap) / 2
    const span = (w / 2 - s * start) / n
    for (let i = 0; i < n; i++) shopGlass(k, start + s * span * (i + 0.5), span, head, dark, 0.141)
  }
  panel(k, door, head / 2, 0.007, gap, head, clearPane)
  if (double) {
    for (const s of [-1, 1]) shopDoor(k, door + (s * gap) / 4, gap / 2, head, dark)
  } else shopDoor(k, door, gap, head, dark)
  k.box(0, head, 0.021, w, 0.083, 0.194, dark)
}

function fascia(k: Kit, w: number, name: string, background: string, text = white) {
  k.box(0, 2.664, 0.024, w, 1.013, 0.227, background)
  k.sign(0, 2.68, 0.145, w - 0.257, 0.609, name, 'transparent', text, 0, {
    border: false,
    font: 'Arial,sans-serif',
    height: 0.764,
    weight: 700,
  })
}

// Unit 1 opened as a Deafblind UK shop after the former charity moved.
// https://deafblind.org.uk/get-involved/our-shops/
function charity(k: Kit, w: number) {
  lining(k, w, 2.732, 5.66, '#d7d3c9', '#a59c8a')
  const textiles = ['#889bb3', '#c35849', '#d29e55', '#5e7050', '#a94b67', '#453d42']
  for (const s of [-1, 1]) k.at(s * 1.817, 0, -1.756, 0, () => clothesRail(k, 1.931, textiles, s < 0))
  dummy(k, -2.071, -0.556, '#477a79', true, 0.23)
  k.at(-1.652, 0, -5.383, 0, () => shelves(k, 2.536, '#c2ac8b', textiles, 4))
  k.at(1.523, 0, -3.894, 0, () => counter(k, 2.044, '#4c3770', white))
  shopfront(k, w)
  fascia(k, w, 'Deafblind UK', '#f6f1e7', '#583985')
}

// Units 2 and 3 keep separate shopfront bays under the same tenant.
// https://thetiffintruck.co.uk/contact.php
function restaurant(k: Kit, w: number) {
  const teak = 'weatheredOak:#825337'
  const red = '#944131'
  lining(k, w, 2.773, 6.571, '#cbad88', '#92674c')
  for (const [x, z] of [
    [-3.975, -1.153],
    [-1.47, -1.153],
    [-3.95, -2.945],
    [-1.459, -2.993],
    [3.272, -1.091],
    [3.271, -2.866],
  ]) {
    k.at(x, 0, z, 0, () => bistro(k, teak, red))
    k.rod(x, 2.786, z, x, 2.137, z, 0.014, dark)
    k.cyl(x, 2.093, z, 0.117, 0.239, 0.19, 'metal:#b9783e', 8)
    k.cyl(x, 2.002, z, 0.216, 0.217, 0.028, 'light:#ffdc99', 8)
  }
  k.at(2.581, 0, -4.624, 0, () => counter(k, 3.824, teak, '#dec590'))
  k.at(2.593, 0, -6.317, 0, () => shelves(k, 2.862, '#54412d', ['#713125', '#cea745', '#449064'], 3))
  const bay = (w - 0.634) / 2
  k.at(-w / 2 + bay / 2, 0, 0, 0, () => shopfront(k, bay))
  k.box(0, 1.561, 0.081, 0.634, 3.654, 0.443, cream)
  k.at(w / 2 - bay / 2, 0, 0, 0, () => {
    for (const s of [-1, 1]) shopGlass(k, (s * bay) / 4, bay / 2, head, dark, 0.198)
  })
  for (const s of [-1, 1])
    k.at((s * (w - bay)) / 2, 0, 0, 0, () => fascia(k, bay, 'The Tiffin Truck', '#3b3832', '#eea041'))
}

// The old central convenience store has been replaced by Tesco Express.
// https://www.tesco.com/store-locator/cambridge/unwin-square
function express(k: Kit, w: number) {
  lining(k, w, 3.097, 6.71, '#dbd8c9', '#b5a99a')
  for (const s of [-1, 1]) {
    k.at(8.626 * s, 0, -5.312, 0, () => grocery(k, 2.992, blue))
    k.at(2.211 * s, 0, -5.317, 0, () => grocery(k, 1.578, blue))
    k.at(12.53 * s, 0, -3.5, 0, () => chiller(k, blue))
    k.at(4.367 * s, 0, -1.589, 0, () => crates(k, 2.469, 0.687))
    k.at(9.015 * s, 0, -1.449, 0, () => counter(k, 2.917, '#9a9e9e', '#6f797c'))
    // Keep the two broad supports between the centre and the end bays.
    k.box(s * 8.879, 1.423, 0.114, 0.774, 3.777, 0.668, cream)
    for (const [x, span] of [
      [5.746, 5.41],
      [12.119, 5.69],
    ]) {
      for (const t of [-1, 1]) shopGlass(k, x * s + (t * span) / 4, span / 2, head, dark, 0.213)
    }
  }
  shopfront(k, 6.081, 0, 1, true)
  k.box(0, 2.669, 0.051, w, 1.023, 0.19, white)
  k.sign(-0.766, 2.787, 0.157, 3.292, 0.59, 'TESCO', 'transparent', '#c22930', 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 700,
  })
  k.sign(1.793, 2.682, 0.156, 1.872, 0.541, 'express', 'transparent', blue, 0, {
    border: false,
    font: 'Arial,sans-serif',
  })
  for (let i = 0; i < 5; i++) k.box(-2.071 + i * 0.65, 2.383, 0.158, 0.529, 0.065, 0.025, blue, 0, 0, 0.051)
}

// Rows of lit property cards, with a picture field and short price bars.
// https://www.sharmanquinney.co.uk/branches/orchard-park-cambridge
function agent(k: Kit, w: number) {
  const navy = '#2c2c44'
  lining(k, w, 2.733, 5.012, '#d4dbdc', '#a3a5a5')
  for (const x of [-1.281, 1.224]) k.at(x, 0, -2.841, 0, () => adviceDesk(k, '#c3ac8b', navy))
  shopfront(k, w, -1.257)
  k.box(0, 2.67, 0.033, w, 1.014, 0.193, navy)
  k.box(0.013, 2.667, 0.137, 0.639, 0.961, 0.038, lime)
  for (const [i, word] of ['Sharman', 'Quinney'].entries()) {
    k.sign(1.298, 2.78 - i * 0.228, 0.137, 1.617, 0.282, word, 'transparent', white, 0, {
      border: false,
      font: 'Arial,sans-serif',
      weight: 700,
    })
  }
  for (let col = 0; col < 6; col++) {
    const x = -0.478 + col * 0.468
    k.rod(x, 0.169, -0.11, x, 2.14, -0.11, 0.012, 'metal:#aeaaa0')
    for (let row = 0; row < 4; row++) {
      const y = 0.531 + row * 0.401
      panel(k, x, y, -0.089, 0.421, 0.349, navy)
      panel(k, x, y, -0.083, 0.381, 0.304, 'light:#e8ebdd')
      panel(k, x, y + 0.034, -0.077, 0.34, 0.177, ['#81949c', '#a08162', '#968365', '#668961'][(row + col) % 4])
      panel(k, x, y - 0.091, -0.07, 0.253, 0.029, navy)
    }
  }
}

// The October 2023 photo records a frosted lower band at Unit 6 and a
// red counter, window menus and a perpendicular sign at the delivery unit.
// https://www.rightmove.co.uk/house-prices/details/f604c22b-3784-4dbd-9236-bdb129048261
function salon(k: Kit, w: number) {
  barber(k, w)
  shopfront(k, w)
  fascia(k, w, 'Barbers@Unit6', '#6d3c32', '#f1ddaa')
  panel(k, 0, 0.631, -0.017, w - 0.194, 0.868, 'plateGlass:#849090')
}

function pizza(k: Kit, w: number) {
  lining(k, w, 2.88, 4.987, '#e8d1ae', '#c9bfa8')
  k.at(-0.451, 0, -2.132, 0, () => takeaway(k, false))
  shopfront(k, w, 0.056, 2)
  fascia(k, w, 'Pizza Hut', hut)
  k.at(w / 2 + 0.174, 0, 0.453, -Math.PI / 2, () => fascia(k, 0.763, 'Pizza Hut', hut))
  for (const [x, base, n] of [
    [-1.955, 1.417, 2],
    [1.041, 0.317, 4],
    [1.956, 0.317, 4],
  ]) {
    for (let i = 0; i < n; i++) {
      const y = base + 0.22 + 0.433 * i
      panel(k, x, y, -0.067, 0.726, 0.416, white)
      panel(k, x, y + 0.134, -0.059, 0.704, 0.114, hut)
      panel(k, x + 0.155, y - 0.04, -0.056, 0.254, 0.035, hut)
      k.cyl(x - 0.164, y - 0.05, -0.038, 0.119, 0.119, 0.016, '#d39c47', 9, Math.PI / 2)
    }
  }
}

export function orchardShops(k: Kit) {
  const fronts: [number, number, (k: Kit, w: number) => void][] = [
    [15.973, 22.478, charity],
    [23.042, 34.286, restaurant],
    [35.187, 65.08, express],
    [66.165, 71.168, agent],
    [72.273, 76.837, salon],
    [77.968, 82.891, pizza],
  ]
  k.box(49.895, -0.214, -7.08, 68.59, 0.58, 14.179, 'brick:#4c3d38')
  k.box(49.895, 3.402, -7.08, 68.59, 0.398, 14.179, cream)
  k.box(49.895, 3.659, 0.451, 68.98, 0.226, 1.376, 'metal:#474848')
  k.box(49.895, 3.708, 1.144, 68.994, 0.356, 0.081, 'metal:#393d43')
  let start = 15.597
  for (const [lo, hi, display] of fronts) {
    pier(start, lo)
    k.at((lo + hi) / 2, foot, 0, 0, () => display(k, hi - lo))
    start = hi
  }
  pier(start, 84.189)
  function pier(a: number, b: number) {
    const centre = (a + b) / 2
    k.box(centre, 1.731, -0.357, b - a, 3.579, 1.176, cream)
    k.box(centre, 0.013, 0.124, b - a, 0.391, 0.268, 'brick:#645044')
    if (b - a > 0.7) {
      k.box(centre, 2.904, 0.239, 0.211, 0.223, 0.127, dark)
      k.box(centre, 2.863, 0.309, 0.174, 0.119, 0.04, 'light:#ede8d2')
    }
  }
}
