import type { Kit } from '../kit'
import { opening, panel } from '../blocks/botolphMasonry'
import { counter } from '../blocks/displayJoinery'
import { bottleRack, cornerRoom } from './hillsDisplay'
import { coat, panel as masonry } from './homeFinish'
import type { Hole } from './homeFronts'
import type { Edge } from './homePlan'
import type { Shop } from './homeTerraceTypes'
import { lattice } from './regentShopParts'
import { cup } from './shopProps'

// 79 Victoria Road. The operator's 2025 picture looks down Holland Street.
// https://winegod.co.uk/cdn/shop/files/Shop_2025.jpg?v=1764696989
const red = '#b52c3c'
const white = '#f1e8de'
const glass = 'plateGlass:#acc1c2'
const opal = 'glass:#aeaaa5'
const painted = coat('painted:#eeeae3')
const brass = 'metal:#a98356'
const green = '#5b6034'

// The return, splayed door and Victoria Road window share one room. The
// counter faces the shelves on the right. Locations of the rear displays,
// depth and lighting are inferred from the views published in 2021.
// https://indiecambridge.com/indies/bacchanalia/
function room(k: Kit) {
  cornerRoom(
    k,
    [
      [0.384, -3.63],
      [0.19, -1.01],
      [1.015, -0.124],
      [5.238, -0.124],
      [5.238, -5.71],
      [0.535, -5.71],
    ],
    3,
    2.87,
    '#d8bc86',
    '#957059'
  )
  k.at(2.9, 0, -5.53, 0, () => bottleRack(k, 4.51, 4, green))
  k.at(5.07, 0, -2.81, -Math.PI / 2, () => bottleRack(k, 4.81, 4, green))
  k.at(0.656, 0, -4.51, Math.PI / 2 - 0.073, () => bottleRack(k, 1.68, 4, green))
  k.at(3.62, 0, -1.72, Math.PI / 2, () => counter(k, 1.83, '#6d4330', '#966546'))
  // Low freestanding cases leave a view over the top of the stock.
  k.at(2.51, 0, -3.32, 0, () => bottleRack(k, 1.64, 2, green))
  k.at(1.79, 0, -0.306, Math.PI, () => bottleRack(k, 0.95, 3, '#714735'))
  for (let i = 0; i < 5; i++) {
    const z = -1.14 - i * 0.13
    const tint = i % 2 ? '#2a372e' : '#422827'
    cup(k, 3.45, 1.045, z, 0.041, 0.045, 0.21, tint)
    cup(k, 3.45, 1.195, z, 0.015, 0.017, 0.09, tint)
    panel(k, 3.45, 1.051, z + 0.042, 0.061, 0.086, '#e0d0ac')
  }
  for (const x of [1.59, 3.92]) {
    k.box(x, 2.835, -2.85, 0.048, 0.049, 4.53, '#655945')
    for (const z of [-1.12, -2.85, -4.58]) {
      cup(k, x, 2.79, z, 0.044, 0.064, 0.115, '#ddd7c5')
      k.box(x, 2.728, z, 0.08, 0.017, 0.081, 'light:#ffedc8')
    }
  }
}

function title(k: Kit, text: string, x: number, y: number, z: number, w: number, h: number) {
  k.sign(x, y, z, w, h, text, 'transparent', white, 0, {
    font: 'Georgia, serif',
    weight: 400,
    height: 0.74,
    border: false,
  })
}

function board(k: Kit) {
  k.box(0, 0.795, 0, 1.81, 1.632, 0.061, '#514440')
  k.box(0, 1.193, 0.032, 1.81, 0.824, 0.026, red)
  title(k, 'Bacchanalia', 0, 1.28, 0.048, 1.55, 0.28)
  title(k, 'Wine Merchants', 0, 1.018, 0.048, 1.37, 0.17)
  for (let i = -4; i <= 4; i++) panel(k, i * 0.184, 0.226, 0.034, 0.163, 0.167, '#c8c0b2')
}

function smallPanes(k: Kit, x: number, width: number, bottom: number, top: number, across: number, up: number) {
  const h = top - bottom
  for (let i = 1; i < across; i++)
    panel(k, x + (i / across - 0.5) * width, bottom + h / 2, -0.093, 0.012, h, red)
  for (let i = 1; i < up; i++) panel(k, x, bottom + (h * i) / up, -0.092, width, 0.013, red)
}

function door(k: Kit, width: number, head: number) {
  const w = width - 0.194
  k.box(0, 0.084, 0.181, width + 0.13, 0.169, 0.539, 'stone:#988b78')
  k.box(0, 0.204, 0.002, width + 0.19, 0.109, 0.41, 'stone:#b2a087')
  for (const s of [-1, 1]) k.box(s * (width / 2 - 0.048), head / 2, -0.031, 0.103, head, 0.177, red)
  k.box(0, 0.439, -0.092, w, 0.362, 0.084, red)
  k.box(0, 2.437, -0.092, w, 0.095, 0.087, red)
  lattice(k, opening(0, w, 0.593, 2.397, 0.12), 1, 1, red, glass)
  smallPanes(k, 0, w - 0.11, 0.651, 2.336, 3, 5)
  lattice(k, opening(0, w, 2.47, head, 0.12), 1, 1, red, opal)
  k.sign(0, 2.639, -0.102, 0.19, 0.104, '79', 'transparent', white, 0, { border: false })
  k.box(0, 0.447, -0.039, 0.263, 0.081, 0.024, brass)
  panel(k, 0, 0.447, -0.022, 0.213, 0.043, '#392c24')
  k.box(w / 2 - 0.028, 1.211, -0.004, 0.021, 0.228, 0.049, brass)
  // Small hanging card behind the grid. Opening times are not current.
  panel(k, -0.02, 1.651, -0.131, 0.263, 0.187, '#ece2c4')
  panel(k, -0.02, 1.627, -0.13, 0.176, 0.037, '#883a30')
}

function window(k: Kit, width: number, front: boolean, head: number) {
  const x = front ? 0 : -0.268
  const w = front ? width - 0.576 : 1.63
  const l = x - w / 2
  const r = x + w / 2
  masonry(k, -width / 2, l, -0.17, head, 0.002, painted)
  masonry(k, r, width / 2, -0.17, head, 0.002, painted)
  masonry(k, l, r, -0.17, 0.711, 0.002, painted)
  lattice(k, opening(x, w, 0.691, 2.373, 0.12), front ? 3 : 2, 1, red, glass)
  smallPanes(k, x, w - 0.104, 0.744, 2.318, front ? 9 : 6, 4)
  lattice(k, opening(x, w, 2.359, head, 0.12), front ? 3 : 2, 1, red, opal)
  for (const u of [l - 0.07, r + 0.07]) k.box(u, (head + 0.57) / 2, 0.028, 0.168, head - 0.57, 0.139, red)
  k.box(x, 0.667, 0.012, w + 0.11, 0.079, 0.267, red)
  k.box(x, 0.61, 0.014, w + 0.044, 0.053, 0.143, '#972537')
}

export function hollandMerchant(k: Kit, { x, w, top, low }: Hole, edge: Edge, shop: Shop) {
  const high = top - low
  const head = high - 0.347
  const front = edge.face === 'front' && !edge.splay
  if (front)
    k.at(-edge.p[0], low + 0.132, 0, 0, () => {
      room(k)
      k.at(5.314, -0.132, 0.995, -Math.PI / 2, () => board(k))
    })
  k.at(x, low, 0, 0, () => {
    if (edge.splay) door(k, w, head)
    else window(k, w, front, head)
    k.box(0, high - 0.159, 0.021, w + 0.222, 0.379, 0.156, red)
    k.box(0, high + 0.012, 0.063, w + 0.224, 0.061, 0.228, '#932338')
    k.box(0, high + 0.063, 0.064, w + 0.251, 0.051, 0.284, red)
    k.box(0, high + 0.105, 0.061, w + 0.282, 0.047, 0.313, 'metal:#625858')
    if (!edge.splay) {
      title(k, shop.text!, -0.293, high - 0.184, 0.101, 1.491, 0.235)
      title(k, 'Wine', 0.987, high - 0.124, 0.101, 0.492, 0.112)
      title(k, 'Merchants', 0.987, high - 0.242, 0.101, 0.578, 0.11)
    }
  })
}
