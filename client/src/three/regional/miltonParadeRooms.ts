import { counter } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { hillsRoom, pastryCase, pendant } from './hillsShopRooms'
import type { Hole } from './homeFronts'
import type { Shop } from './homeTerraceTypes'
import { styling } from './kiteSalons'
import { manicure, menu as menuCards, pedicure, polishRack } from './regentGableFittings'
import { bistro, cup, shelves } from './shopProps'
import { arch, cut, face, reveal, ring } from './tenisonMasonry'

const oak = '#ae794c'
const dark = '#2d2928'
const white = '#f7f4ec'
const steel = 'metal:#b9bec1'
const glass = 'plateGlass:#afc3c5'

// 20 Milton Road. The separate fanlight and door on the left belong to
// the house. All three arches look into one dining room, even at the step.
// https://www.sluurpy.co.uk/cambridge/restaurant/1696526/banana-leaf
export function bananaLeaf(k: Kit, opening: Hole, shop: Shop) {
  const { x, w, low, top, deep } = opening
  const { paint = dark, stall = 0.82, text, ink = white, fascia = paint } = shop
  const h = top - low - 0.61
  k.at(x - w / 2, low, 0, 0, () => {
    const red = 'stock:#ef895e'
    const windows = [-1, 0, 1].map((side) => ({
      x: w * (0.5 + side * 0.304),
      w: side ? 0.7 : 0.98,
      sill: side ? stall : 0.025,
      head: h - 0.13,
      rise: side ? 0.35 : 0.49,
    }))
    const outlines = windows.map((o) => ring(o))
    cut(
      k,
      [
        [0, -0.16],
        [w, -0.16],
        [w, h],
        [0, h],
      ],
      outlines,
      red,
      0,
      1.35
    )
    for (const [i, o] of windows.entries()) {
      reveal(k, outlines[i], 0, -deep, red, '#96715f')
      arch(k, o, 0.115, 'stock:#e97d53')
      face(k, outlines[i], -deep, 'plateGlass:#5c4540')
      const spring = o.head - o.rise
      k.box(o.x, spring, -deep + 0.013, o.w, 0.059, 0.04, paint)
      for (const s of [-1, 1])
        k.box(
          o.x + s * (o.w / 2 - 0.024),
          (o.sill + spring) / 2,
          -deep + 0.018,
          0.048,
          spring - o.sill,
          0.044,
          paint
        )
      if (i === 1) {
        k.box(o.x, 0.264, -deep + 0.01, o.w, 0.48, 0.042, paint)
        k.box(o.x, 0.52, -deep + 0.018, o.w, 0.05, 0.054, paint)
        for (const side of [-1, 1])
          k.box(o.x + side * 0.406, (spring + 0.52) / 2, -deep + 0.02, 0.077, spring - 0.52, 0.05, paint)
        k.box(o.x, -0.05, 0.045, o.w + 0.08, 0.15, 0.35, '#796257')
        k.box(o.x + 0.39, 1.03, -0.048, 0.028, 0.31, 0.048, 'metal:#bb9a62')
      } else {
        k.box(o.x, o.sill, -0.02, o.w + 0.07, 0.055, 0.22, '#775347')
      }
    }
    k.box(w / 2, h + 0.305, 0.059, w + 0.065, 0.61, 0.17, fascia)
    for (const y of [h, h + 0.61]) k.box(w / 2, y, 0.077, w + 0.08, 0.035, 0.2, '#dfdfbd')
    if (text)
      k.sign(w / 2, h + 0.32, 0.148, w - 0.36, 0.53, text, fascia, ink, 0, {
        font: '"Segoe Script", "URW Chancery L", cursive',
        height: 0.79,
        weight: 500,
        border: false,
      })
    hillsRoom(k, w, h, 5.1, '#8f5032', '#654531', 0)
    for (const u of [windows[0].x, windows[2].x]) {
      k.at(u, 0, -1.28, Math.PI / 2, () => bistro(k, '#f5e0be', '#66332b'))
      k.at(u, 0, -1.28, 0, () => pendant(k, h, 'light:#f8ad50'))
    }
    k.at(1.17, 0, -3.12, 0, () => bistro(k, '#f3dcb1', '#66332b'))
    k.at(w - 0.87, 0, -3.72, 0, () => counter(k, 1.56, '#874631', '#654335'))
    panel(k, 1.15, 1.41, -5.07, 1.61, 1.08, '#4c3128')
    panel(k, 1.15, 1.41, -5.06, 1.52, 0.99, '#835833')
  })
}

// No. 6 in the October 2023 partnership view. The dark sloping blind
// ends above the existing table. The counter returns along the right.
// https://www.sluurpy.co.uk/cambridge/restaurant/1712474/cafe-bread-and-butter
function cafe(k: Kit, w: number, h: number) {
  const cloth = '#282724'
  k.box(w / 2, h - 0.145, 0.62, w - 0.24, 0.045, 1.145, cloth, 0.26)
  k.box(w / 2, h - 0.356, 1.169, w - 0.24, 0.14, 0.039, cloth)
  k.box(w / 2, h - 0.414, 1.191, w - 0.24, 0.018, 0.01, '#e8dfc9')
  for (const u of [0.19, w - 0.19]) k.box(u, h - 0.2, 0.61, 0.048, 0.047, 1.14, dark, 0.26)
  hillsRoom(k, w, h, 5.12, '#f6e2bd', '#a18a71', 0)
  k.at(w - 1.44, 0, -2.02, 0, () => pastryCase(k, 1.89, 'slices'))
  k.at(w - 0.51, 0, -3.38, -Math.PI / 2, () => counter(k, 2.06, oak, steel))
  k.at(2.19, 0, -0.85, 0, () => bistro(k, oak, dark))
  k.at(0.75, 0, -3.27, Math.PI / 2, () => bistro(k, oak, dark))
  k.box(w - 1.44, 1.61, -2.21, 1.94, 0.052, 0.27, oak)
  for (const u of [w - 2.29, w - 0.59]) k.box(u, (h + 1.63) / 2, -2.21, 0.031, h - 1.63, 0.031, dark)
  for (let i = 0; i < 6; i++) cup(k, w - 2.11 + 0.145 * i, 1.701, -2.21, 0.048, 0.036, 0.13, white)
  for (const x of [1.88, 3.31]) k.at(x, 0, -1.23, 0, () => pendant(k, h, dark))
  menu(k, 2.16, -5.09, 2.66)
}

// Undated studio views at https://wackyhair.co.uk/ show a run of
// black styling chairs on chrome feet and a pale product partition.
function wackyHair(k: Kit, w: number, h: number) {
  hillsRoom(k, w, h, 5.48, '#fffcf7', '#e5d0ae', 0)
  for (const z of [-1.38, -3.22]) k.at(w - 0.068, 0, z, -Math.PI / 2, () => styling(k, '#525055', '#231f22'))
  k.box(1.04, h / 2, -3.12, 1.98, h, 0.1, '#eee9e3')
  k.at(1.12, 0, -2.92, 0, () => shelves(k, 1.37, white, ['#dcc7e7', '#767a80', '#ece3d5', '#b99dc3'], 5))
  k.at(2.54, 0, -4.85, 0, () => counter(k, 1.88, white, dark))
  for (const x of [1.38, w - 1.04])
    for (const z of [-0.62, -1.76, -3.44, -4.91]) k.box(x, h - 0.016, z, 0.119, 0.021, 0.119, 'light:#fff9ef')
}

// The remaining rooms are shallow estimates from the confirmed uses.
// Keep the window and the counter clear of the door in each bay.
function menu(k: Kit, x: number, z: number, w: number) {
  panel(k, x, 1.72, z, w, 0.89, dark)
  for (const side of [-1, 1]) {
    const u = x + (side * w) / 4
    panel(k, u, 2.014, z + 0.006, w * 0.29, 0.049, '#f3ca83')
    for (let i = 0; i < 5; i++) {
      const y = 1.865 - 0.112 * i
      panel(k, u - w * 0.06, y, z + 0.008, w * (0.24 + (i % 3) * 0.02), 0.024, '#dad4c6')
      panel(k, u + w * 0.17, y, z + 0.008, w * 0.057, 0.022, '#dad4c6')
    }
  }
}

function takeaway(front: string, wall: string, cards: boolean) {
  return (k: Kit, w: number, h: number) => {
    const x = cards ? 1.72 : 2.26
    hillsRoom(k, w, h, 4.25, wall, '#aa9681', 0)
    k.at(x, 0, -2.76, 0, () => counter(k, 2.92, front, steel))
    if (cards) k.at(x, 0, -4.23, 0, () => menuCards(k, 2.83, front, 3))
    else menu(k, x, -4.21, 2.83)
    k.box(x, 0.54, -3.93, 2.75, 1.08, 0.42, steel)
    k.box(w - 0.42, 1.04, -3.83, 0.61, 2.08, 0.64, front)
    panel(k, w - 0.42, 0.99, -3.49, 0.51, 1.69, 'glass:#8f9ea2')
    for (let i = 0; i < 4; i++) panel(k, w - 0.42, 0.39 + 0.38 * i, -3.47, 0.49, 0.026, white)
    k.at(cards ? 1.43 : 0.63, 0, cards ? -0.66 : -1.21, cards ? Math.PI : Math.PI / 2, () => {
      k.box(0, 0.24, 0, 1.76, 0.48, 0.46, front)
      k.box(0, 0.71, -0.18, 1.76, 0.46, 0.088, front)
    })
  }
}

function subway(k: Kit, w: number, h: number) {
  const green = '#367649'
  // The blade faces along the pavement beside the restaurant at No. 20.
  k.box(0.12, h + 0.18, 0.49, 0.08, 0.07, 0.95, 'metal:#484845')
  k.box(0.12, h - 0.035, 0.605, 0.09, 0.48, 0.69, white)
  for (const s of [-1, 1])
    k.sign(0.12 + 0.048 * s, h - 0.035, 0.605, 0.64, 0.245, 'SUBWAY', white, green, (s * Math.PI) / 2, {
      font: 'Arial,sans-serif',
      border: false,
    })
  hillsRoom(k, w, h, 5.78, '#d9ddbc', '#ac9878', 0)
  k.at(2.97, 0, -3.77, 0, () => counter(k, 3.27, green, steel))
  k.at(2.97, 0, -5.76, 0, () => menuCards(k, 3.24, green, 3))
  for (let i = 0; i < 7; i++)
    k.box(1.63 + 0.281 * i, 0.967, -3.7, 0.246, 0.054, 0.32, ['#72984e', '#e1b76d', '#bf6443'][i % 3])
  k.box(2.49, 1.127, -3.454, 2.164, 0.43, 0.044, glass, 0.214)
  k.box(2.49, 1.34, -3.41, 2.18, 0.032, 0.045, steel)
  for (const x of [0.94, 2.84]) k.at(x, 0, -1.13, 0, () => bistro(k, oak, green))
}

// Renu's describes a takeaway. Leave a waiting space by the window.
function renus(k: Kit, w: number, h: number) {
  hillsRoom(k, w, h, 4.68, '#ebc690', '#845740', 0)
  for (const u of [1.44, 3.44]) k.at(u, 0, -2.56, 0, () => pendant(k, h, '#c68343'))
  k.at(2.63, 0, -3.03, 0, () => counter(k, 3.57, '#70302e', oak))
  menu(k, 2.45, -4.65, 3.29)
  k.box(0.48, 0.24, -1.47, 0.53, 0.48, 1.89, '#872f32')
  k.box(0.28, 0.72, -1.47, 0.13, 0.48, 1.89, '#872f32')
}

function vLounge(k: Kit, w: number, h: number) {
  hillsRoom(k, w, h, 4.97, '#f6ebe7', '#c1b4a1', 0)
  for (const u of [1.82, 3.31]) k.at(u, 0, -1.47, 0, () => manicure(k, '#b08792'))
  k.at(w - 1.03, 0, -4.15, 0, () => pedicure(k, '#57434f'))
  k.at(1.28, 0, -4.96, 0, () => polishRack(k, 2.03, '#a58768'))
  k.at(1.22, 0, -3.62, 0, () => counter(k, 1.87, white, '#b59283'))
}

function shop(k: Kit, w: number, h: number, door: number) {
  const stock = ['#96372b', '#debc6b', '#6a9062', '#e3cc9d', '#4c5840', '#c99c42']
  hillsRoom(k, w, h, 4.97, '#f0ebd0', '#b19e88', 0)
  k.at(w / 2, 0, -4.76, 0, () => shelves(k, w - 0.26, white, stock, 5))
  const left = door > w / 2
  k.at(left ? 0.245 : w - 0.245, 0, -2.46, left ? Math.PI / 2 : -Math.PI / 2, () =>
    shelves(k, 3.85, white, stock)
  )
  k.at(w / 2, 0, -2.31, 0, () => counter(k, 1.8, '#655449', '#ceae81'))
  if (left) {
    // The smaller grocer at No. 36 keeps the entrance to the flat clear.
    k.at(1.21, 0, -0.53, 0, () => shelves(k, 1.62, '#5c4635', stock, 6))
  } else {
    // Stepped magazine rack to the left of the newsagent's central door.
    k.box(1.03, 0.27, -0.46, 1.39, 0.54, 0.53, dark)
    for (let row = 0; row < 3; row++) {
      const y = 0.53 + row * 0.25,
        z = -0.215 - row * 0.134
      k.box(1.03, y + 0.114, z - 0.133, 1.39, 0.253, 0.248, dark)
      for (let i = 0; i < 5; i++) {
        const x = 0.496 + 0.267 * i
        panel(k, x, y + 0.137, z, 0.249, 0.265, white)
        panel(k, x, y + 0.232, z + 0.004, 0.227, 0.052, stock[(i + row) % stock.length])
        panel(k, x - 0.026, y + 0.12, z + 0.005, 0.16, 0.11, stock[(i + row + 3) % stock.length])
      }
      k.box(1.03, y, z + 0.012, 1.39, 0.035, 0.024, steel)
    }
  }
}

function barber(k: Kit, w: number, h: number) {
  hillsRoom(k, w, h, 4.72, '#f4eadc', '#b89578', 0)
  k.at(0.83, 0, -1.49, 0, () => counter(k, 1.43, '#504748', '#dfcfb9'))
  k.at(w / 2, 0, -4.67, 0, () => styling(k, '#b29564', '#48434b'))
  k.at(w - 0.91, 0, -4.5, 0, () => shelves(k, 1.33, white, ['#aaa0a0', '#e4cbaf', '#b1cbc7']))
}

// No. 10 is a solicitor's office. Screen the lower glazing and stop
// at the lobby. The unit at No. 24 is shown vacant without a fit-out.
function office(k: Kit, w: number, h: number) {
  hillsRoom(k, w, h, 3.32, '#e3e0d7', '#736961', 0)
  for (const x of [w / 4 - 0.196, (3 * w) / 4 + 0.196])
    panel(k, x, 0.95, -0.145, w / 2 - 0.681, 1.12, 'glass:#c3c9c4')
  k.at(w - 1.37, 0, -2.46, 0, () => counter(k, 2.16, '#5b5252', '#d4b998'))
}

export const miltonRooms = {
  'w1286884079-6': shop,
  'w1286884079-10': vLounge,
  'w1286884079-11': renus,
  'w1286884079-12': (k: Kit, w: number, h: number) => hillsRoom(k, w, h, 4.12, '#d9d2c4', '#8b7f70', 0),
  'w1286884079-13': takeaway('#a33427', '#efe5cf', true),
  'w1286884079-15': subway,
  'w1286884079-16': shop,
  'w1286884079-17': wackyHair,
  'w1286884079-18': barber,
  'w1286884079-19': office,
  'w1286884079-20': takeaway('#81352c', '#f5d591', false),
  'w1286884079-21': cafe,
}
