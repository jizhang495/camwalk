import { counter, lining, shelves } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { cornerRoom } from './hillsDisplay'

const blue = '#194678',
  navy = '#182437',
  white = '#f4f2e7',
  steel = 'metal:#c4c9cb'
const drinks = ['#cf5144', '#4b8572', '#efb555', '#a3c6d8', '#7084ac', '#f4e6bf']
const groceries = ['#cf952e', '#b54a35', '#dfc597', '#688757', '#2e6f98', '#dda04c']

function produce(k: Kit) {
  k.box(0, 0.389, 0, 1.75, 0.778, 0.84, '#93734b')
  for (const y of [0.16, 0.36, 0.56]) k.box(0, y, 0.424, 1.72, 0.019, 0.012, '#5d4830')
  for (const [i, colour] of ['#bd4136', '#dfa342', '#8ea84e'].entries()) {
    const x = (i - 1) * 0.568
    k.box(x, 0.84, 0, 0.548, 0.124, 0.81, '#365143')
    for (const u of [-0.151, 0, 0.151]) {
      for (const z of [-0.24, -0.08, 0.08, 0.24]) k.ball(x + u, 0.929, z, 0.078, 0.075, 0.078, colour)
    }
    panel(k, x, 0.836, 0.409, 0.17, 0.087, '#fecc42')
  }
}

function chiller(k: Kit, w: number, stock: string[]) {
  shelves(k, w, '#505b62', stock, 5)
  k.box(0, 2.17, 0, w, 0.14, 0.4, blue)
  k.box(0, 2.08, 0.18, w - 0.1, 0.032, 0.014, 'light:#edf6ff')
  for (const i of [-1, 0, 1]) {
    const x = (i * w) / 3
    panel(k, x, 1.1, 0.193, w / 3 - 0.03, 1.89, 'plateGlass:#9fbcc9')
    k.box(x - w / 6 + 0.016, 1.1, 0.196, 0.032, 1.92, 0.028, steel)
    k.box(x - w / 6 + 0.067, 1.12, 0.228, 0.029, 0.54, 0.034, navy)
  }
}

// Gondolas with broad blocks of cartons down the sides and on the ends.
function aisle(k: Kit, seed: number) {
  k.box(0, 0.094, 0, 0.89, 0.188, 2.58, '#464e54')
  k.box(0, 0.74, -0.125, 0.067, 1.11, 2.33, steel)
  for (let j = 0; j < 3; j++) {
    const y = 0.207 + j * 0.361
    k.box(0, y, 0, 0.932, 0.038, 2.65, white)
    k.box(0, y, 1.333, 0.93, 0.036, 0.018, blue)
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const h = 0.213 + ((i + seed + j) % 3) * 0.042
        k.box(
          s * 0.256,
          y + 0.019 + h / 2,
          (i - 2) * 0.505,
          0.392,
          h,
          0.482,
          groceries[(j + i + seed + s + 1) % groceries.length]
        )
      }
      panel(k, s * 0.256, y + 0.143, 1.259, 0.249, 0.07, white)
      panel(k, s * 0.249, y, 1.345, 0.107, 0.035, '#ffdb56')
    }
  }
  k.box(0, 1.299, 0, 0.932, 0.038, 2.65, white)
}

function till(k: Kit) {
  counter(k, 1.04, blue, steel)
  k.box(-0.175, 1.22, -0.037, 0.399, 0.57, 0.2, '#53596a')
  k.box(-0.175, 1.321, 0.075, 0.31, 0.235, 0.024, 'light:#91c5cd')
  k.box(-0.175, 1.061, 0.069, 0.25, 0.107, 0.04, '#322b32')
  k.box(-0.175, 1.047, 0.092, 0.21, 0.013, 0.011, '#e0462f')
}

// The access guide places tills to the left of the doors. The shelving
// positions and visible depth of the shop are estimates.
// https://www.accessable.co.uk/tesco/access-guides/tesco-hills-road-cambridge-express
export function expressCorner(k: Kit) {
  cornerRoom(
    k,
    [
      [0.08, 0],
      [14.34, 0],
      [15.374, -1.39],
      [14.51, -6.05],
      [14.26, -7.5],
      [0.08, -7.5],
    ],
    3,
    3.02,
    '#e3dfd1',
    '#c6c5ba'
  )
  for (const x of [1.4, 3.8, 6.1, 8.55, 11, 13.54]) {
    k.box(x, 2.98, -3.82, 0.17, 0.08, 5.64, steel)
    k.box(x, 2.933, -3.82, 0.13, 0.016, 5.6, 'light:#f7f7ef')
  }
  for (const [i, x] of [1.68, 4.83, 7.98, 11.13].entries())
    k.at(x, 0, -7.26, 0, () => chiller(k, 3.11, i > 1 ? drinks : groceries))
  for (const [i, x] of [5.81, 8.36, 10.91, 13.46].entries()) k.at(x, 0, -4.38, 0, () => aisle(k, i))
  for (const x of [0.9, 2.06]) k.at(x, 0, -1.86, 0, () => till(k))
  k.at(1.47, 0, -4.85, 0, () => counter(k, 2.24, blue, steel))
  k.at(6, 0, -1.17, 0, () => produce(k))
  k.at(13.25, 0, -1.32, -Math.PI / 3, () => produce(k))
  for (const [i, text] of ['Checkouts', 'Fresh food', 'Drinks'].entries()) {
    const x = [1.56, 6, 11.02][i]
    k.box(x, 2.44, -2.83, 2.02, 0.37, 0.061, blue)
    k.sign(x, 2.44, -2.793, 1.94, 0.32, text, blue, white, 0, { border: false })
    for (const s of [-1, 1]) k.box(x + s * 0.812, 2.82, -2.83, 0.015, 0.393, 0.015, steel)
  }
}

// The Cashpoint breaks the line of glazing under Nos 29–31.
export function expressNorth(k: Kit) {
  lining(k, 7.96, 2.93, 7.1, '#e3dfd1', '#c6c5ba')
  for (const x of [-2.47, 0, 2.47]) k.at(x, 0, -6.82, 0, () => chiller(k, 2.43, drinks))
  for (const x of [0.92, 2.68]) k.at(x, 0, -3.11, 0, () => till(k))
  k.at(-0.63, 0, -3.41, 0, () => aisle(k, 3))
  k.at(-2.91, 0, -2.63, 0, () => aisle(k, 1))
  k.sign(1.74, 2.44, -7.03, 2.63, 0.32, 'Post Office', '#be2934', white, 0, { border: false })
}
