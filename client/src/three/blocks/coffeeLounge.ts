import type { Kit } from '../kit'
import { bistro, counter, shelves } from './displayJoinery'

// The opening photographs show oval lights, timber work, pink botanical
// prints and an upholstered banquette between the tables and the bar.
// https://www.railpen.com/news/2025/starbucks-opens-redesigned-coffeehouse-at-railpens-cambridge-retail-park/
const oak = '#ae815a'
const iron = 'metal:#463e35'
const ivory = 'light:#fff2db'

function pendant(k: Kit, x: number, z: number, run: number) {
  const y = 2.586,
    r = 0.463
  for (const side of [-1, 1]) {
    k.box(x, y, z + side * r, run, 0.054, 0.055, ivory)
    k.box(x + (side * run) / 2, 2.85, z + r, 0.012, 0.536, 0.012, iron)
    for (let i = 0; i < 7; i++) {
      const a = (Math.PI * i) / 7,
        b = (Math.PI * (i + 1)) / 7,
        u = x + (side * run) / 2
      k.rod(
        u + side * r * Math.sin(a),
        y,
        z + r * Math.cos(a),
        u + side * r * Math.sin(b),
        y,
        z + r * Math.cos(b),
        0.029,
        ivory,
        6
      )
    }
  }
}

// Low tables face the double-sided booth in the centre of the room.
function booth(k: Kit) {
  k.box(0, 0.201, 0, 4.46, 0.339, 1.042, oak)
  k.box(0, 0.481, 0, 4.41, 0.893, 0.242, '#a67544')
  for (const s of [-1, 1]) {
    k.box(0, 0.439, s * 0.321, 4.328, 0.134, 0.467, '#c59b51')
    k.box(s * 2.201, 0.404, 0, 0.104, 0.801, 1.133, oak)
    for (let i = -7; i <= 7; i++) k.box(i * 0.285, 0.751, s * 0.134, 0.276, 0.478, 0.113, '#c9984b')
    for (let i = -1; i <= 1; i++) {
      const x = i * 1.273
      k.cyl(x, 0.039, s * 0.866, 0.194, 0.205, 0.078, iron, 8)
      k.cyl(x, 0.391, s * 0.866, 0.046, 0.046, 0.659, iron, 8)
      k.cyl(x, 0.741, s * 0.866, 0.339, 0.339, 0.051, '#c6a173', 12)
      k.box(x, 0.224, s * 1.363, 0.225, 0.449, 0.201, iron)
      k.box(x, 0.478, s * 1.363, 0.426, 0.078, 0.426, '#815b47')
      for (const a of [-1, 0, 1]) k.box(x + a * 0.158, 0.714, s * 1.563, 0.031, 0.464, 0.03, oak, -s * 0.117)
      k.box(x, 0.929, s * 1.593, 0.423, 0.144, 0.049, oak)
    }
  }
}

function print(k: Kit, x: number, pink: boolean) {
  k.box(x, 1.948, 0, 1.156, 1.592, 0.081, ivory)
  k.box(x, 1.947, 0.048, 1.088, 1.534, 0.038, pink ? '#e69d94' : '#d2c2a3')
  for (let i = 0; i < 6; i++) {
    const t = 0.66 + 1.02 * i,
      a = Math.sin(t),
      b = Math.cos(t)
    k.tri(
      [x + 0.396 * a - 0.156 * b, 1.898 + b * 0.351 + 0.153 * a, 0.082],
      [x, 1.898, 0.08],
      [x + 0.49 * a, 1.898 + b * 0.656, 0.08],
      i % 2 ? '#698568' : pink ? '#a43e38' : '#75533c'
    )
  }
}

// Local origin on the floor beneath the centre of the fascia.
export function coffeeLounge(k: Kit) {
  k.at(1.611, 0, -3.691, 0, () => booth(k))
  for (const z of [-2.386, -5.523, -8.321]) {
    k.box(-0.301, 3.061, z, 13.188, 0.116, 0.148, '#706558')
    for (const x of [-4.146, -0.602, 3.528]) pendant(k, x, z, 1.364)
  }
  for (const x of [-5.134, -2.868, 4.829]) k.at(x, 0, -1.137, 0, () => bistro(k, oak, '#986d51'))
  k.at(-5.444, 0, -3.823, Math.PI / 2, () => bistro(k, oak, '#8a795f'))
  k.box(-0.232, 1.507, -9.777, 13.782, 3.147, 0.224, '#ad835e')
  k.box(-3.439, 1.591, -9.654, 4.817, 2.697, 0.054, '#53604e')
  k.at(-3.73, 0, -7.452, 0, () => counter(k, 5.153, oak, '#ebd7b6'))
  k.at(-3.572, 0, -9.419, 0, () =>
    shelves(k, 3.142, '#684936', ['#477064', '#493c32', '#ecdfc8', '#728d6e'], 3)
  )
  k.at(4.487, 0, -9.423, 0, () => shelves(k, 1.821, oak, ['#875857', '#383c43', '#767b62', '#eee3ce'], 4))
  for (const x of [-5.094, -3.581, -2.129]) k.box(x, 2.613, -9.164, 1.302, 0.641, 0.065, '#373e34')
  k.at(0, 0, -9.648, 0, () => {
    print(k, 0.186, true)
    print(k, 1.565, false)
  })
}
