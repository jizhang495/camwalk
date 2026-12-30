import type { Kit } from '../kit'
import { counter, lining, shelves } from './displayJoinery'
import { mannequin } from './shopDisplays'

// The two clothing shops have different window arrangements but similar
// stock behind them. Rails, shoes and till positions beyond the windows
// are estimates from the advertised ranges, not a survey of the interiors.
// https://www.oxfam.org.uk/shops/oxfam-shop-burleigh-street/
// https://www.redcross.org.uk/shop/find-a-charity-shop/cambridge
const steel = 'metal:#9c9e9e'
const leather = '#55352a'
const fabric = ['#3f5661', '#985249', '#b0a071', '#eacdb5', '#66444f', '#385052', '#283443', '#b58e7c']

function coatRail(k: Kit, w: number, offset: number) {
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.02)
    k.box(x, 0.032, 0, 0.045, 0.064, 0.59, steel)
    k.box(x, 0.84, 0, 0.032, 1.68, 0.032, steel)
  }
  k.box(0, 1.68, 0, w, 0.032, 0.032, steel)
  const n = Math.floor(w / 0.18)
  const step = (w - 0.15) / n
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * step
    const h = 0.68 + ((i * 3 + offset) % 5) * 0.09
    const cloth = fabric[(offset + i) % fabric.length]
    k.box(x, 1.616, 0, 0.014, 0.128, 0.017, steel)
    k.box(x, 1.554 - h / 2, 0, step * 0.82, h, 0.396, cloth)
    k.box(x, 1.244, 0.195, step * 0.58, 0.547, 0.082, cloth, -0.064)
  }
}

// Fold-over flap, brass catch and a short loop handle.
export function satchel(k: Kit, x: number, y: number, z: number, colour: string) {
  k.box(x, y + 0.114, z, 0.336, 0.228, 0.133, colour)
  k.box(x, y + 0.173, z + 0.071, 0.329, 0.11, 0.016, colour)
  k.box(x, y + 0.119, z + 0.085, 0.054, 0.034, 0.015, 'metal:#ccab65')
  k.box(x, y + 0.33, z, 0.178, 0.024, 0.027, leather)
  for (const s of [-1, 1]) k.box(x + s * 0.086, y + 0.276, z, 0.024, 0.11, 0.027, leather)
}

export function oxfamRoom(k: Kit, end: number) {
  const green = '#498537'
  // Only the shop beyond the left-hand case is full depth.
  k.at((end + 9.6) / 2, 0, -0.085, 0, () => lining(k, end - 9.6, 2.508, 6.7, '#efe5cd', '#c6ae85'))
  k.at(10.02, 0, -3.66, Math.PI / 2, () => coatRail(k, 3.51, 1))
  k.at(11.56, 0, -4.59, Math.PI / 2, () => coatRail(k, 2.2, 6))
  k.at(14.43, 0, -3.31, -Math.PI / 2, () => counter(k, 1.85, green, '#f9f1df'))
  k.at(13.47, 0, -6.53, 0, () => shelves(k, 3.96, '#a48055', fabric))
  k.box(10.53, 1.24, -6.719, 1.37, 2.48, 0.03, green)
  k.box(10.53, 1.015, -6.68, 0.98, 2.03, 0.044, '#635545')
  k.box(10.88, 1.02, -6.64, 0.11, 0.039, 0.046, steel)
}

export function redCrossFashion(k: Kit, width: number, h: number) {
  k.at(width / 2, 0, -0.08, 0, () => lining(k, width, h, 6.08, '#eeeae1', '#afa594'))
  const oak = '#d6c6a6'
  // The 2021 view shows hanging clothes and a narrow strip of notices.
  // The door separates a narrow accessories window from the fashion pair.
  k.box(0.705, 2.007, -0.951, 1.173, 0.026, 0.037, 'metal:#ba965e')
  for (const x of [0.173, 1.235]) k.box(x, (2.007 + h) / 2, -0.951, 0.021, h - 2.007, 0.021, steel)
  for (const s of [-1, 1]) {
    k.box(0.682 + s * 0.234, 1.711, -0.951, 0.051, 0.584, 0.264, '#704546')
    k.box(0.682 + s * 0.183, 1.772, -0.989, 0.028, 0.461, 0.227, '#45383d')
  }
  k.box(0.682, 1.688, -0.951, 0.326, 0.638, 0.239, '#49353a')
  for (const [y, tint] of [
    [1.85, '#c99693'],
    [1.476, '#ebdbb5'],
    [1.102, '#87a7be'],
  ] as const) {
    k.box(2.624, y, -0.079, 0.234, 0.34, 0.008, tint)
    k.box(2.624, y + 0.097, -0.073, 0.181, 0.026, 0.005, '#593c42')
    k.box(2.624, y - 0.029, -0.073, 0.131, 0.131, 0.005, '#f5eee0')
  }
  k.box(0.697, 0.406, -0.594, 1.104, 0.812, 0.444, oak)
  satchel(k, 0.469, 0.812, -0.576, '#98402c')
  satchel(k, 0.888, 0.812, -0.61, '#2c4145')
  for (const [x, cloth, dress] of [
    [3.184, '#302932', false],
    [4.234, '#e4dabc', true],
  ] as const) {
    k.box(x, 0.183, -0.617, 0.65, 0.366, 0.512, '#e5d9c5')
    k.at(0, 0, -0.83, 0, () => mannequin(k, x, cloth, dress, 0.366))
  }
  // Dark scarf on the pale dress.
  k.cyl(4.234, 1.847, -0.614, 0.092, 0.109, 0.081, '#3c3739', 9)
  k.box(4.282, 1.642, -0.491, 0.077, 0.415, 0.023, '#3c3739', -0.093, 0, 0.115)
  k.at(0.416, 0, -3.14, Math.PI / 2, () => coatRail(k, 3.35, 5))
  k.at(3.57, 0, -2.1, 0, () => coatRail(k, 1.97, 2))
  k.at(3.58, 0, -5.91, 0, () => shelves(k, 2.3, oak, fabric, 3))
  k.at(1.483, 0, -4.365, 0, () => counter(k, 2.09, oak, '#fff7ea'))
  for (const [w, height] of [
    [0.686, 0.207],
    [0.207, 0.686],
  ])
    k.box(1.48, 1.724, -6.092, w, height, 0.036, '#d8232a')
}
