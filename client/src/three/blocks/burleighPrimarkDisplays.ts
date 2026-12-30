import type { Kit } from '../kit'
import { clothesRail, dummy, foldingTable } from './burleighClothes'
import { lining } from './displayJoinery'

const steel = 'metal:#929da2'
const graphite = '#24333b'
const cyan = '#26bcce'
const white = '#f7f3e6'
const denim = ['#293957', '#466f94', '#9bb6cc', '#394760']
const coats = ['#4f565e', '#757951', '#916748', '#273340']
const dresses = ['#317864', '#a14561', '#e8c377', '#82638d']
const sport = ['#85c8b6', '#599592', '#565968', '#43537c']
const night = ['#a0beb0', '#dda398', '#f5e8d3', '#98b1c7']
const tops = ['#dca2ac', white, '#627765', '#a86574']
const sections = [denim, coats, dresses, dresses, tops, tops, sport, night, night, tops, denim]

// One continuous sales floor behind the ten window bays. The narrow last
// bay has a short return in the footprint. The room stops well before it.
export function primarkRoom(k: Kit, w: number, entrance: number) {
  lining(k, w - 0.574, 3.38, 8.82, '#d8d2c4', '#ac9d89')
  k.box(0, 2.381, -8.742, w - 0.683, 0.423, 0.056, graphite)
  k.box(0, 2.16, -8.742, w - 0.683, 0.027, 0.057, cyan)
  // Mirror-finished columns punctuate a broad cross aisle.
  for (const x of [-30.57, -15.93, -1.99, 12.79, 27.48]) {
    k.box(x, 1.69, -5.305, 0.464, 3.38, 0.464, 'metal:#adbbbb')
    for (const y of [0.114, 3.266]) k.box(x, y, -5.305, 0.488, 0.228, 0.488, graphite)
    k.box(x, 3.128, -5.305, 0.49, 0.048, 0.49, cyan)
  }
  // Two width-matched lanes under the projecting canopy.
  k.at(entrance, 0, 0, 0, () => {
    k.box(0, 0.012, -1.119, 3.444, 0.024, 2.265, '#404548')
    for (const x of [-1.54, 0, 1.54]) {
      k.box(x, 0.072, -1.806, 0.156, 0.144, 0.592, graphite)
      for (const z of [-2.034, -1.578]) k.box(x, 0.781, z, 0.087, 1.367, 0.078, steel)
      k.box(x, 1.446, -1.806, 0.091, 0.078, 0.53, graphite)
      k.box(x, 1.451, -1.534, 0.078, 0.034, 0.016, cyan)
    }
    for (const s of [-1, 1]) {
      k.at(s * 2.098, 0, -5.065, -s * 1.4, () => clothesRail(k, 2.728, tops))
      k.at(s * 1.794, 0, -7.742, 0, () => foldingTable(k, 2.577, s < 0 ? denim : tops, white))
    }
  })
}

// Vary the depth, scale and stock behind the brick piers. A short accent
// panel picks out the front display without obscuring the whole floor.
export function primarkBay(k: Kit, w: number, i: number) {
  const fabric = sections[i]
  const short = w < 4
  const side = i % 3 ? 1 : -1
  const x = short ? 0 : side * 0.23 * w
  k.box(x, 1.257, -1.397, short ? 1.467 : 1.971, 2.514, 0.099, fabric[3])
  k.box(x, 2.379, -1.338, short ? 1.27 : 1.78, 0.032, 0.022, cyan)
  dummy(k, x - side * 0.352, -0.566, fabric[0], i % 3 !== 0, 0.515)
  if (short) {
    dummy(k, x + side * 0.399, -0.78, fabric[2], false, 0.64)
  } else {
    if (i % 2) dummy(k, x + side * 0.459, -0.808, fabric[2], false, 0.65)
    else k.at(x + side * 0.508, 0, -0.741, 0, () => foldingTable(k, 0.933, fabric, white))
    k.at(-x, 0, -0.9, side * 0.148, () => {
      if (i % 2) foldingTable(k, 2.66, fabric, white)
      else clothesRail(k, 2.642, fabric, i === 2)
    })
    k.at(-side * 0.847, 0, -4.964, side * 0.858, () => clothesRail(k, 2.873, fabric, i === 1))
  }
  k.at(0, 0, -8.39, 0, () => {
    clothesRail(k, short ? 2.197 : 3.548, fabric, i < 4)
    k.box(0, 1.832, -0.014, w - 0.32, 0.052, 0.55, steel)
    const n = short ? 3 : 7
    for (let j = 0; j < n; j++) {
      const x = ((j + 0.5) / n - 0.5) * (w - 0.479)
      k.box(x, 1.982, -0.017, (w - 0.627) / n, 0.248, 0.442, fabric[j % fabric.length])
      k.box(x, 1.99, 0.208, 0.124, 0.069, 0.009, white)
    }
  })
}
