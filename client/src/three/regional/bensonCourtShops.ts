import { counter, lining } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { bead, cup } from './shopProps'

import { clothesRail } from '../blocks/marketStreetDisplays'
import { shopWindow, streetDoor } from './magdaleneStreet'
import { apothecary } from './magdaleneTea'
import { stylingChair } from './millTenisonDisplays'

const oak = 'weatheredOak:#956f4d',
  tin = 'metal:#99897b',
  rose = '#d88b95'
const colours = ['#ba4355', '#f6b137', '#e2828a', '#d3c1d4', '#f2e4cc', '#b94b70']

// Small bouquets in metal buckets and terracotta pots.
// https://www.whatthefleur.co.uk/about
export function bouquet(k: Kit, x: number, y: number, z: number, n: number) {
  const h = 0.177 + 0.039 * (n % 3)
  const top = y + h
  cup(k, x, y + h / 2, z, 0.132, 0.096, h, n % 3 === 2 ? '#74564a' : tin, 7)
  cup(k, x, top, z, 0.145, 0.145, 0.028, tin, 7)
  for (let i = 0; i < 5; i++) {
    const t = n * 0.6 + i * 2.4,
      a = Math.cos(t),
      b = Math.sin(t)
    const rise = 0.174 + ((i + n) % 3) * 0.049
    bead(
      k,
      x + a * 0.096,
      top + rise / 2,
      z + b * 0.096,
      0.074,
      rise * 0.674,
      0.078,
      i % 2 ? '#6d823f' : '#4b693a'
    )
    bead(
      k,
      x + a * 0.115,
      top + rise,
      z + b * 0.115,
      0.063,
      0.068,
      0.064,
      colours[(n + (i > 3 ? 2 : 0)) % colours.length]
    )
  }
  bead(k, x, top + 0.296, z, 0.086, 0.081, 0.076, colours[n % colours.length])
}

function hanging(k: Kit, x: number, z: number, high: number) {
  const y = high - 0.861,
    cord = '#b58767'
  cup(k, x, y, z, 0.134, 0.073, 0.196, '#e3d2be', 8)
  k.rod(x, high, z, x, high - 0.4, z, 0.02, cord, 5)
  for (const s of [-1, 1]) {
    k.rod(x, high - 0.4, z, x + 0.149 * s, y, z, 0.012, cord, 4)
    k.rod(x + 0.149 * s, y, z, x, y - 0.147, z, 0.012, cord, 4)
    k.rod(x + 0.149 * s, y + 0.153, z, x + 0.215 * s, y - 0.191, z + 0.018, 0.012, '#304331', 4)
    for (let j = 0; j < 4; j++)
      bead(k, x + (0.137 + j * 0.025) * s, y + 0.111 - j * 0.09, z + 0.023, 0.058, 0.047, 0.031, '#537349')
  }
  k.rod(x, y - 0.124, z, x, y - 0.293, z, 0.022, cord, 5)
  bead(k, x, y + 0.129, z, 0.138, 0.107, 0.137, '#4e6538')
}

export function florist(k: Kit, step: number) {
  k.sign(17.863, 2.876, 0.096, 1.837, 0.239, 'WHAT THE FLEUR', 'transparent', '#352922', 0, {
    font: 'Georgia, serif',
    weight: 400,
    border: false,
    height: 0.771,
    pixelsPerMetre: 442,
  })
  k.box(15.55, step + 0.995, -0.05, 0.259, 0.048, 0.062, 'metal:#44372e')
  const h = 2.834 - step
  k.at(17.9, step, -0.024, 0, () => {
    lining(k, 6.413, h, 4.489, '#e6c8ba', oak)
    k.at(-1.287, 0, -3.084, 0, () => counter(k, 2.31, '#bc9e80', oak))
    // The pink-backed shelving in the current shop photographs.
    k.box(0.948, 1.339, -4.383, 2.059, 2.608, 0.051, rose)
    for (const s of [-1, 1]) k.box(0.948 + s * 0.799, 1.006, -4.052, 0.069, 2.119, 0.358, oak, -0.085)
    for (let j = 0; j < 3; j++) {
      const y = 0.36 + 0.636 * j
      k.box(0.948, y, -4.001 + 0.011 * j, 1.76, 0.076, 0.352, oak)
      for (let i = 0; i < 3; i++) bouquet(k, 0.948 + (i - 1) * 0.479, y + 0.038, -3.987, i + 2 * j)
    }
    for (const [x, w] of [
      [-0.58, 2.246],
      [1.94, 2.32],
    ]) {
      const sill = 1.134 - step
      k.box(x, sill - 0.013, -0.302, w, 0.048, 0.53, oak)
      for (let j = 0; j < 4; j++) bouquet(k, x + (j - 1.5) * 0.483, sill + 0.011, -0.315, j + (x > 0 ? 2 : 0))
    }
    for (const x of [1.182, 1.986, 2.638]) hanging(k, x, -0.806, h)
  })
}

// Il Barbiere's short pole above the left-hand light. The spiral
// follows the operator’s image at https://www.histonbarbers.uk/
function pole(k: Kit) {
  const chrome = 'metal:#b0b2b2'
  k.at(5.565, 2.756, 0.302, 0, () => {
    k.box(0, 0.166, -0.121, 0.063, 0.05, 0.268, chrome)
    for (const s of [-1, 1]) {
      cup(k, 0, s * 0.156, 0, 0.111, 0.111, 0.053, chrome, 10)
      cup(k, 0, s * 0.202, 0, s > 0 ? 0.048 : 0.093, s > 0 ? 0.093 : 0.048, 0.039, chrome, 10)
    }
    const colours = ['#b33233', '#f8f6ea', '#395886', '#f8f6ea']
    // Each step around the barrel rises one quarter of the painted band.
    const ring = (i: number, j: number): [number, number, number] => {
      const a = (i * Math.PI) / 4
      return [
        Math.sin(a) * 0.092,
        Math.min(0.148, Math.max(-0.148, 0.073 * j + 0.027 * i)),
        Math.cos(a) * 0.092,
      ]
    }
    for (let i = -2; i < 2; i++)
      for (let j = -3; j < 3; j++) {
        const a = ring(i, j),
          b = ring(i + 1, j),
          c = ring(i + 1, j + 1),
          d = ring(i, j + 1)
        const tint = colours[(j + 4) % 4]
        if (b[1] < c[1]) k.tri(a, b, c, tint)
        if (a[1] < d[1]) k.tri(a, c, d, tint)
      }
  })
}

function charity(k: Kit, step: number) {
  const sea = '#4c7a80',
    chalk = '#ebdfc7'
  k.at(9.765, step, -0.021, 0, () => {
    lining(k, 3.025, 2.68 - step, 4.003, '#ebe0ce', oak)
    k.at(0.145, 0, -3.562, 0, () => clothesRail(k, 2.456, [sea, '#9d524b', rose, '#483e50', chalk]))
    k.at(0.846, 0, -2.366, 0, () => counter(k, 1.057, sea, oak))
    // High stall riser with books, a pink blouse and a stepped array
    // of cards as in the August 2022 view of No. 21.
    const y = 1.219 - step
    k.box(0.475, y - 0.031, -0.317, 1.902, 0.062, 0.511, chalk)
    for (let j = 0; j < 7; j++) {
      const x = -0.278 + j * 0.23,
        h = 0.188 + 0.038 * (j % 3)
      k.box(x, y + h / 2, -0.229, 0.19, h, 0.054, [sea, rose, '#937848', '#685c85'][j % 4], -0.124)
      k.box(x, y + h * 0.586, -0.194, 0.122, 0.097, 0.012, chalk, -0.124)
    }
    k.box(0.524, y + 0.679, -0.543, 0.345, 0.413, 0.126, '#dc919b')
    for (const s of [-1, 1])
      k.box(0.524 + s * 0.205, y + 0.778, -0.548, 0.144, 0.18, 0.124, '#dc919b', 0, 0, s * 0.46)
    k.rod(0.524, y + 0.846, -0.529, 0.524, 2.599 - step, -0.529, 0.013, 'metal:#b19563', 4)
  })
}

export function magdaleneShops(k: Kit, g: (x: number) => number, blue: string) {
  const paint = { border: false, font: 'Georgia, serif', weight: 400, height: 0.781, pixelsPerMetre: 442 }
  apothecary(k, g, blue)
  const shop = { ledge: blue, riser: '#d5d9c3', stock: 'clear' as const }
  shopWindow(k, { ...shop, x: 6.4, w: 1.2, sill: 0.8, top: 2.52, cols: 2, foot: g(6.4), seed: 2 })
  shopWindow(k, { ...shop, x: 10.24, w: 1.94, sill: 1.2, top: 2.48, cols: 1, foot: g(10), seed: 21 })
  const barber = g(7.58) + 0.1,
    shopStep = g(8.74) + 0.1
  streetDoor(k, { x: 7.58, w: 0.86, foot: barber, top: 2.52, paint: blue, glass: 0.5, clear: true })
  streetDoor(k, { x: 8.74, w: 0.86, foot: shopStep, top: 2.52, paint: blue, glass: 0.89, clear: true })
  k.box(8.74, shopStep + 0.75, -0.056, 0.221, 0.044, 0.061, 'metal:#ad9064')
  pole(k)
  k.at(6.909, barber, -0.022, 0, () => {
    lining(k, 2.322, 2.782 - barber, 4.666, '#f4ebda', oak)
    for (const z of [-1.334, -3.477]) k.at(-1.086, 0, z, Math.PI / 2, () => stylingChair(k, true, 0.103))
  })
  charity(k, shopStep)
  for (const [x, y, w, h, text] of [
    [2.867, 2.76, 2.429, 0.247, 'TEA APOTHECARY'],
    [6.769, 2.794, 1.254, 0.199, 'IL BARBIERE'],
    [9.785, 2.741, 1.689, 0.181, 'SAVE THE CHILDREN'],
  ] as const)
    k.sign(x, y, 0.098, w, h, text, 'transparent', '#352c28', 0, paint)
}
