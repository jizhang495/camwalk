import type { Kit } from '../kit'
import { panel } from './botolphMasonry'
import { bar, cornerRoom, pendant, roundTable } from './petersfieldBars'

// Cabinetry and serving pieces adapted from the Regent Street interiors.
const black = '#232427'
const steel = 'metal:#a7aaa7'
const brass = 'metal:#be985c'
const porcelain = '#eee9df'
const oak = '#9d6941'
const walnut = '#513022'
const wine = '#883d36'
const sides = [-1, 1]

// A solid base, continuous worktop and rounded end. Keep the semicircle
// within the island footprint even when the unit runs along a side wall.
export function roundedCounter(k: Kit, w: number, d: number, h: number, colour: string, surface: string) {
  const r = Math.min(d * 0.5, w * 0.31)
  const x = w / 2 - r
  k.box(-r / 2, (h - 0.056) / 2, 0, w - r - 0.066, h - 0.056, d - 0.08, colour)
  k.cyl(x, (h - 0.056) / 2, 0, r - 0.038, r - 0.038, h - 0.056, colour, 14)
  k.box(-r / 2, h - 0.028, 0, w - r, 0.056, d, surface)
  k.cyl(x, h - 0.027, 0, r, r, 0.052, surface, 14)
}

export function stool(k: Kit, x: number, z: number, h: number, seat: string) {
  k.cyl(x, 0.021, z, 0.134, 0.169, 0.042, black, 8)
  k.cyl(x, h / 2, z, 0.028, 0.028, h - 0.036, black, 6)
  k.cyl(x, h - 0.033, z, 0.173, 0.155, 0.066, seat, 10)
}

// The main floor of De Luca has a red-topped curved bar, cocktail glassware
// and a run of dark tables. The upper piano lounge is a separate space.
// https://www.delucacucina.co.uk/venue-offerings/restaurant-bar/
// https://www.designmynight.com/cambridge/restaurants/de-luca-cucina-and-bar
// Prince Regent photographs show moss upholstery against a red wall,
// round sconces, table menus and warm wooden high tables.
// https://www.greeneking.co.uk/pubs/cambridgeshire/prince-regent
export function booth(k: Kit, w: number, d: number, h: number, pub: boolean) {
  const base = 0.235 - d / 2
  const leather = pub ? '#3f5547' : '#d4c6b1'
  k.box(0, h / 2, 0.04 - d / 2, w, h, 0.08, pub ? wine : walnut)
  k.box(0, 0.22, base, w, 0.44, 0.47, walnut)
  const seats = Math.max(2, Math.round(w / 0.57))
  for (let i = 0; i < seats; i++) {
    const x = w * ((i + 0.5) / seats - 0.5)
    k.box(x, 0.457, base + 0.068, w / seats - 0.014, 0.09, 0.453, leather)
    k.box(x, 0.699, base - 0.114, w / seats - 0.014, 0.5, 0.08, leather, -0.076)
  }
  const z = d * 0.057
  k.box(0, 0.35, z, 0.136, 0.7, 0.136, black)
  k.box(0, 0.73, z, w * 0.77, 0.06, 0.68, pub ? oak : walnut)
  for (const s of sides) stool(k, s * w * 0.239, d / 2 - 0.195, 0.459, pub ? '#945637' : wine)
  if (pub && h > 1.58) {
    k.cyl(0, h - 0.234, 0.114 - d / 2, 0.165, 0.165, 0.06, brass, 10, Math.PI / 2)
    k.cyl(0, h - 0.234, 0.15 - d / 2, 0.128, 0.128, 0.042, 'light:#ffe6a0', 10, Math.PI / 2)
  }
}

export function bottles(k: Kit, w: number) {
  const h = 2.32,
    d = 0.29
  k.box(0, h / 2, -0.14, w, h, 0.03, '#463e35')
  k.box(0, h - 0.04, 0, w, 0.08, d, walnut)
  k.box(0, h - 0.091, 0.06, w, 0.022, 0.04, 'light:#ffdd99')
  for (const side of sides) k.box(side * (w / 2 - 0.025), h / 2, 0, 0.05, h, d, walnut)
  const shades = ['#5e3726', '#4c5c41', '#84432e', '#302f29']
  const n = Math.min(8, Math.floor(w / 0.166))
  for (let row = 0; row < 3; row++) {
    const y = h - 0.452 - row * 0.422
    k.box(0, y, 0, w, 0.032, d - 0.038, steel)
    for (let j = 0; j < n; j++) {
      const x = w * ((j + 0.5) / n - 0.5)
      const tint = shades[(row + j) % shades.length]
      k.cyl(x, y + 0.112, 0, 0.043, 0.043, 0.193, tint, 6)
      k.cyl(x, y + 0.246, 0, 0.014, 0.036, 0.088, tint, 6)
      k.box(x, y + 0.11, 0.042, 0.058, 0.082, 0.006, (row + j) % 2 ? porcelain : '#c7a66c')
    }
  }
}

export function cocktail(k: Kit) {
  k.cyl(-0.204, 0.043, 0, 0.139, 0.068, 0.086, walnut, 10)
  for (const s of sides) k.ball(-0.202 + s * 0.044, 0.104, 0, 0.046, 0.04, 0.039, '#e8c745')
  k.cyl(0.104, 0.088, 0, 0.048, 0.037, 0.176, steel, 8)
  k.cyl(0.104, 0.199, 0, 0.026, 0.048, 0.046, steel, 8)
  k.cyl(0.236, 0.064, 0, 0.022, 0.033, 0.128, brass, 8)
}

function pubOrder(k: Kit, i: number) {
  k.box(0.157, 0.125, 0, 0.156, 0.25, 0.022, walnut)
  for (let j = 0; j < 4; j++) k.box(0.157, 0.201 - j * 0.038, 0.012, j ? 0.08 : 0.113, 0.009, 0.004, porcelain)
  k.cyl(-0.09, 0.085, 0, 0.039, 0.03, 0.17, i % 2 ? '#a25c29' : '#cf8a36', 10)
  k.cyl(-0.09, 0.175, 0, 0.04, 0.04, 0.012, porcelain, 10)
}

// The front room tapers as it meets the older inn. The bar stands
// in the deeper range, behind the through view from the central door.
export function princeRegent(k: Kit) {
  cornerRoom(
    k,
    [
      [0.09, -0.05],
      [8.32, -0.05],
      [8.24, -4.48],
      [8.24, -8.3],
      [0.89, -8.3],
      [0.85, -4.57],
    ],
    1,
    2.94,
    wine,
    '#906749'
  )
  for (const z of [-0.35, -2.45, -4.46]) k.box(4.5, 2.85, z, 7.34, 0.18, 0.14, walnut)
  k.box(4.15, 0.009, -2.46, 2.12, 0.018, 3.56, '#804032')
  for (const s of sides) k.box(4.15 + s * 0.97, 0.021, -2.46, 0.033, 0.008, 3.49, '#c79453')
  for (const [i, x] of [1.65, 5.93, 7.416].entries()) {
    const z = -1.63
    k.at(x, 0, z, 0, () => booth(k, i ? 1.35 : 1.82, 1.8, 1.72, true))
    k.at(x, 0.76, z + 0.14, 0, () => pubOrder(k, i))
    pendant(k, x, z, 2.94, '#355045')
    if (i === 1) continue
    k.box(x, 2.02, -8.17, 1.19, 0.86, 0.1, walnut)
    panel(k, x, 2.02, -8.115, 1.11, 0.78, '#dfc99a')
    panel(k, x, 2.02, -8.107, 0.97, 0.65, i ? '#72808a' : '#7a998e')
    panel(k, x, 1.82, -8.103, 0.97, 0.25, '#3e5542')
    for (let j = -2; j <= 2; j++) {
      const h = 0.15 + ((j + i + 2) % 3) * 0.058
      panel(k, x + 0.146 * j, 1.87 + h / 2, -8.098, 0.142, h, j % 2 ? '#d8be95' : '#b98962')
    }
  }
  for (const x of [1.95, 7.01]) k.at(x, 0, -4.35, 0.12, () => roundTable(k, '#405346'))
  k.at(4.18, 0, -8.12, 0, () => bar(k, 3.45, walnut, 5, 'CASK ALES'))
}
