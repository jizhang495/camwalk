import type { Kit } from '../kit'
import type { Opening } from '../regional/gwydirParts'
import { sheet } from '../regional/homeFinish'

export const clearPane = 'plateGlass:#b3c5c7'
const brass = 'metal:#c3a46c'
const oak = '#70442d'

// Painted single leaves at 9, 13 and 89. The board below the pane and
// the fanlight differ even on this short stretch of Norfolk Street.
export function norfolkDoor(k: Kit, o: Opening, head: number, paint: string, bottom: number, top: number) {
  const { x, w, low, deep } = o
  const z = -deep
  sheet(k, x - w / 2 + 0.02, x + w / 2 - 0.02, low, o.top - 0.02, z + 0.009, clearPane)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.03), (low + o.top) / 2, z + 0.045, 0.06, o.top - low, 0.09, paint)
    k.box(x + s * (w / 2 - 0.099), (top + bottom) / 2, z + 0.022, 0.078, top - bottom, 0.045, paint)
  }
  k.box(x, (low + bottom) / 2, z + 0.022, w - 0.12, bottom - low, 0.045, paint)
  k.box(x, (top + head) / 2, z + 0.022, w - 0.12, head - top, 0.045, paint)
  for (const y of [head, o.top]) k.box(x, y - 0.03, z + 0.045, w - 0.12, 0.06, 0.09, paint)
  k.box(x + w / 2 - 0.103, low + 1.02, z + 0.065, 0.034, 0.109, 0.05, brass)
}

// A lit dresser. Mounting plane at z=0, positive z towards the customer.
export function bottleShelf(k: Kit, w: number, wood: string) {
  k.box(0, 0.495, 0.154, w, 0.99, 0.31, wood)
  k.box(0, 1.671, 0.02, w, 1.362, 0.042, '#c1a177')
  k.box(0, 2.305, 0.162, w + 0.036, 0.094, 0.35, wood)
  k.box(0, 2.238, 0.266, w - 0.11, 0.04, 0.064, 'light:#ffdc99')
  const tints = ['#374d3f', '#9f6032', '#4d3835', '#866339', '#365047']
  const n = Math.round(w / 0.19)
  for (let j = 0; j < 3; j++) {
    const y = 1.033 + j * 0.41
    k.box(0, y - 0.021, 0.158, w, 0.042, 0.309, wood)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * ((w - 0.07) / n)
      const h = 0.184 + ((i + j * 3) % 4) * 0.021
      const tint = tints[(i + j) % 5]
      k.cyl(x, y + h / 2, 0.176, 0.048, 0.059, h, tint, 6)
      k.cyl(x, y + h + 0.049, 0.176, 0.017, 0.035, 0.098, tint, 6)
      k.box(x, y + h * 0.47, 0.227, 0.072, 0.086, 0.012, i % 3 ? '#e9d2a0' : '#b95e42')
    }
  }
}

export function prints(k: Kit, count: number) {
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5 - count / 2) * 0.86
    k.box(x, 0, 0.021, 0.686, 0.867, 0.042, oak)
    k.box(x, 0, 0.046, 0.63, 0.813, 0.012, '#f8efdb')
    k.box(x, 0, 0.054, 0.53, 0.639, 0.01, i % 2 ? '#95b6ac' : '#d79669')
    k.cyl(x + 0.115, 0.152, 0.063, 0.097, 0.097, 0.01, '#ffe0a8', 10, Math.PI / 2)
    for (let j = 0; j < 3; j++) {
      const h = 0.174 + ((i + j) % 3) * 0.078
      k.box(x + (j - 1) * 0.157, h / 2 - 0.293, 0.064, 0.139, h, 0.014, j === 1 ? '#334853' : '#a94930')
    }
  }
}

export function menu(k: Kit, w: number, text: string) {
  k.box(0, 0, 0, w, 0.613, 0.05, oak)
  k.box(0, 0, 0.032, w - 0.058, 0.555, 0.018, '#303a35')
  k.sign(0, 0.146, 0.044, w - 0.2, 0.16, text, 'transparent', '#f7f3dd', 0, { border: false })
  for (let j = 0; j < 4; j++)
    for (const s of [-1, 1]) {
      const span = w * (0.246 + ((j + s + 1) % 3) * 0.047)
      k.box(s * w * 0.222, 0.015 - j * 0.061, 0.045, span, 0.016, 0.008, '#c8c6b3')
      k.box(s * w * 0.222 + w * 0.196, 0.015 - j * 0.061, 0.045, 0.038, 0.018, 0.008, '#d9bb8d')
    }
}

function tartTray(k: Kit) {
  k.box(0, 0.012, 0, 0.541, 0.024, 0.368, 'metal:#aeacac')
  for (const x of [-0.166, 0, 0.166]) {
    for (const z of [-0.083, 0.083]) {
      k.cyl(x, 0.051, z, 0.071, 0.052, 0.054, '#b67934', 9)
      k.cyl(x, 0.08, z, 0.056, 0.055, 0.008, '#f6cb64', 9)
      k.box(x + 0.017, 0.085, z, 0.032, 0.005, 0.024, '#a2552b', 0, x * 6)
    }
  }
}

export function loaf(k: Kit, x: number, y: number, z: number, i: number) {
  k.ball(x, y + 0.091, z, 0.161, 0.096, 0.107, ['#bd7b36', '#e0a44f', '#a1602f'][i % 3])
  for (const s of [-1, 1]) k.box(x + s * 0.048, y + 0.174, z, 0.018, 0.023, 0.109, '#edc583', 0, 0.493)
}

export function meze(k: Kit) {
  k.cyl(0, 0.035, 0, 0.153, 0.102, 0.07, '#42726c', 11)
  k.cyl(0, 0.071, 0, 0.129, 0.123, 0.011, '#cfaa60', 10)
  for (let j = 0; j < 6; j++) {
    const a = (j * Math.PI) / 3
    k.box(
      0.086 * Math.sin(a),
      0.092,
      0.086 * Math.cos(a),
      0.054,
      0.036,
      0.042,
      j % 2 ? '#4d663a' : '#b34b34',
      0,
      a
    )
  }
}

// Glazed upper counter, lit under the rim. Small chalk tickets face the queue.
// At No. 89 alternate bread with trays of Portuguese custard tarts.
// https://www.norfolkstbakery.co.uk/about-us/
export function foodCase(k: Kit, bays: number, bakery: boolean) {
  const w = bays * 0.685
  const metal = 'metal:#a4a8a3'
  k.box(0, 0.38, 0, w - 0.082, 0.76, 0.657, bakery ? '#ddd2bc' : '#658072')
  k.box(0, 0.789, 0, w, 0.058, 0.754, oak)
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) k.box(s * (w / 2 - 0.051), 1.111, t * 0.327, 0.034, 0.59, 0.034, metal)
    k.box(s * (w / 2 - 0.051), 1.11, 0, 0.009, 0.579, 0.628, clearPane)
  }
  for (const y of [1.108, 1.404]) k.box(0, y, 0, w - 0.086, 0.016, 0.658, clearPane)
  k.box(0, 1.111, 0.331, w - 0.09, 0.581, 0.011, clearPane)
  k.box(0, 1.39, 0.311, w - 0.087, 0.029, 0.045, 'light:#ffdf9a')
  for (let i = 0; i < bays; i++) {
    const x = (i + 0.5 - bays / 2) * 0.685
    if (bakery) k.at(x, 0.818, 0, 0, () => tartTray(k))
    else k.at(x, 0.818, 0, 0, () => meze(k))
    k.box(x, 0.876, 0.246, 0.141, 0.115, 0.018, '#302925', -0.234)
    k.box(x, 0.879, 0.258, 0.09, 0.013, 0.007, '#e6dfd2', -0.234)
    k.box(x, 1.132, 0, 0.635, 0.032, 0.395, '#a36f3c')
    if (bakery) loaf(k, x, 1.148, 0, i)
    else
      for (const s of [-1, 1]) {
        const u = x + s * 0.135
        k.box(u, 1.18, 0, 0.221, 0.064, 0.212, '#b47b3b')
        k.box(u, 1.232, 0, 0.216, 0.05, 0.225, '#5b763b')
        k.box(u, 1.28, 0, 0.221, 0.064, 0.212, '#d59651')
      }
  }
}
