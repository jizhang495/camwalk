import { counter, lining, shelves } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { bead, cup, disc } from './shopProps'

// Checked scarves, flags, a rack of cards and small bears on the front shelves.
// https://commons.wikimedia.org/wiki/File:1126263_II_29,_BRIDGE_STREET_Cambridge_20250614_0001.jpg
const white = '#f6f0dc',
  crimson = '#b22931',
  navy = '#1b365d',
  gold = '#c9a46b',
  charcoal = '#322e34'
const stock = [white, navy, crimson, gold, '#537376', '#aa8055']
const sign = { border: false, height: 0.78, font: 'Georgia, serif', pixelsPerMetre: 356 }

function flag(k: Kit, x: number, y: number, z: number, w: number) {
  k.box(x, y, z, w, w * 0.584, 0.013, navy)
  for (const t of [-1, 1]) {
    k.box(x, y, z + 0.009, w * 1.058, 0.118 * w, 0.006, white, 0, 0, t * 0.523)
    k.box(x, y, z + 0.014, w * 1.058, 0.046 * w, 0.005, crimson, 0, 0, t * 0.523)
  }
  k.box(x, y, z + 0.019, w, 0.166 * w, 0.005, white)
  k.box(x, y, z + 0.019, w * 0.175, w * 0.584, 0.005, white)
  k.box(x, y, z + 0.025, w, 0.101 * w, 0.005, crimson)
  k.box(x, y, z + 0.025, w * 0.105, w * 0.584, 0.005, crimson)
}

function bear(k: Kit, x: number, y: number, z: number, coat: string) {
  const fur = '#b08251'
  k.ball(x, y + 0.105, z, 0.086, 0.099, 0.076, coat)
  k.ball(x, y + 0.222, z, 0.087, 0.079, 0.079, fur)
  for (const s of [-1, 1]) {
    bead(k, x + s * 0.057, y + 0.284, z, 0.037, 0.036, 0.032, fur)
    bead(k, x + s * 0.093, y + 0.132, z, 0.035, 0.063, 0.039, fur)
    bead(k, x + s * 0.051, y + 0.026, z + 0.044, 0.037, 0.025, 0.048, fur)
    disc(k, x + s * 0.026, y + 0.232, z + 0.077, 0.008, charcoal, 5)
  }
  k.box(x, y + 0.226, z + 0.074, 0.034, 0.049, 0.019, '#e1b480')
  bead(k, x, y + 0.226, z + 0.09, 0.013, 0.012, 0.014, charcoal)
}

// A scarf folded round the shoulders with the checked ends hanging down.
function stand(k: Kit, x: number, y: number, cloth: string, stripe: string) {
  k.at(x, y, -0.743, 0, () => {
    k.cyl(0, 0.193, 0, 0.021, 0.019, 0.381, gold, 6)
    k.box(0, 0.505, 0, 0.362, 0.426, 0.156, cloth)
    k.box(0, 0.774, 0, 0.423, 0.146, 0.201, cloth)
    k.cyl(0, 0.847, 0, 0.067, 0.072, 0.139, '#b58551', 6)
    k.box(0, 0.756, 0.068, 0.307, 0.148, 0.138, stripe, 0.146)
    for (const s of [-1, 1]) {
      k.at(0.103 * s, 0.501, 0.132 + s * 0.014, 0, () => {
        k.box(0, 0, 0, 0.138, 0.529, 0.043, stripe)
        for (const d of [-1, 1]) k.box(0.036 * d, 0, 0.023, 0.013, 0.519, 0.006, cloth)
        for (let i = 0; i < 6; i++) k.box(0, -0.219 + i * 0.083, 0.028, 0.138, 0.016, 0.007, cloth)
      })
    }
  })
}

export function gifts(k: Kit, w: number) {
  k.at(w / 2, 0.336, -0.19, 0, () => lining(k, w - 0.19, 2.583, 4.132, '#cbb891', '#78604a'))
  for (const x of [1.112, 3.442]) k.at(x, 0.342, -4.055, 0, () => shelves(k, 1.858, '#805d3d', stock))
  k.at(0.722, 0.342, -2.114, Math.PI / 2, () => counter(k, 1.747, navy, white))
  // Full-depth display ledges meet the raised front sill.
  for (const [a, b] of [
    [0.204, 2.971],
    [4.18, w - 0.175],
  ]) {
    k.box((a + b) / 2, 1.054, -0.547, b - a, 0.057, 0.795, white)
    k.box((a + b) / 2, 0.711, -0.852, b - a, 0.673, 0.075, navy)
    for (let i = 0; i < 5; i++) {
      const x = a + 0.069 + i * 0.121
      cup(k, x, 1.156, -0.304, 0.046, 0.041, 0.143, stock[i], 7)
      k.box(x, 1.154, -0.265, 0.04, 0.074, 0.011, gold)
    }
  }
  stand(k, 0.576, 1.104, white, charcoal)
  stand(k, 1.319, 1.164, charcoal, '#838582')
  stand(k, w - 0.546, 1.108, '#405065', '#8fabb4')
  flag(k, 0.616, 2.519, -0.398, 0.692)
  flag(k, 2.337, 2.06, -0.934, 0.722)
  // White stepped boxes hold the bears and smaller souvenirs.
  for (let i = 0; i < 3; i++) {
    const y = 1.122 + i * 0.223,
      z = -0.256 - i * 0.158
    k.box(2.213, y, z, 1.029, 0.039, 0.169, white)
    for (const x of [1.736, 2.684]) k.box(x, y + 0.099, z, 0.023, 0.188, 0.163, white)
    for (let j = 0; j < 5; j++) {
      const x = 1.846 + j * 0.18
      if (i === 2) bear(k, x, y + 0.019, z, stock[(j + 1) % 3])
      else k.box(x, y + 0.107, z, 0.134, 0.164, 0.133, stock[(i + j) % stock.length])
    }
  }
  k.box(2.218, 1.426, -0.692, 0.976, 0.715, 0.032, white)
  // Cards inside the narrow return of the doorway.
  k.box(2.77, 1.316, -1.022, 0.35, 1.86, 0.061, navy)
  for (let j = 0; j < 9; j++) {
    for (const s of [-1, 1])
      k.box(
        2.77 + s * 0.078,
        0.568 + j * 0.19,
        -0.978,
        0.137,
        0.152,
        0.052,
        stock[(j + (s + 1)) % stock.length]
      )
    k.box(2.77, 0.509 + j * 0.19, -0.948, 0.36, 0.02, 0.016, white)
  }
  k.sign(3.618, 1.714, -0.31, 0.429, 0.193, 'Typically British', navy, white, 0, sign)
  flag(k, w / 2 + 0.719, 3.06, 0.152, 0.273)
}
