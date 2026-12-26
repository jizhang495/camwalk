import type { Kit } from '../kit'
import { downpipe, factoryLight, iron } from './freeSchoolCourts'
import type { BuildingDetail } from './types'

const dress = 'stone:#e1cda7'
const lip = 'stone:#cbbb9e'
const sash = '#d5cebc'

// The short south wall turns the same rusticated corner as the west face
// above the Mond annex. Return the long blocks as short ones in alternate
// courses, pausing at the wide smooth band part way up the quoin.
function corner(k: Kit, w: number, h: number, side: number) {
  const x = (side * w) / 2
  for (let i = 0; i < 36; i++) {
    const y = 0.598 + i * 0.362
    if (y > 6.912 && y < 8.141) continue
    const span = i % 2 === (side === 1 ? 0 : 1) ? 0.862 : 0.574
    k.box(x - side * (span / 2 - 0.037), y, 0.061, span, 0.333, 0.162, i % 3 ? dress : lip)
  }
  k.box(x - side * 0.37, 7.506, 0.065, 0.811, 1.218, 0.175, dress)
  for (const y of [6.941, 8.112]) k.box(x - side * 0.354, y, 0.098, 0.907, 0.094, 0.246, lip)
  k.box(0, h - 0.42, 0.047, w + 0.1, 0.216, 0.212, dress)
  k.box(0, h - 0.197, 0.091, w + 0.208, 0.208, 0.319, lip)
  k.box(0, h - 0.036, 0.076, w + 0.266, 0.106, 0.449, dress)
}

function window(k: Kit, x: number, y: number, w: number, h: number) {
  factoryLight(k, x, y, w, h, 3, 4, sash, 'glass:#626d6a')
  k.box(x, y + h + 0.097, 0.047, w + 0.303, 0.197, 0.158, dress)
  k.box(x, y + h / 2, 0.126, w, 0.082, 0.048, sash)
  k.box(x, y - 0.079, 0.071, w + 0.292, 0.097, 0.229, lip)
}

export default {
  id: 'w131662299',
  name: 'Balfour Building courtyard return',
  view: [127.3, 98.38, 138.84, 96.02, 6.48],
  wall: 'stock:#deceb5',
  roof: 'slate:#aaa69a',
  facade(k, { w, h, x, z }) {
    if (z < 85 || (x > 144 && z < 91)) return true // Cockcroft and Mond party walls.
    const west = x < 140
    const lower = west ? w / 2 + 0.275 : w
    const shift = (w - lower) / 2
    k.box(shift, -0.103, 0.018, lower, 1.042, 0.124, 'stone:#a29986')
    k.box(shift, 0.452, 0.044, lower, 0.104, 0.173, dress)
    corner(k, w, h, west ? 1 : -1)
    for (const y of [6.933, 8.12]) {
      k.box(0, y, 0.022, w, 0.121, 0.164, dress)
      k.box(0, y - 0.083, 0.037, w, 0.064, 0.204, lip)
    }
    if (west) {
      // Keep the former bridge landing solid at the south corner. The
      // first half of this elevation begins over the low adjoining roof.
      for (const u of [-4.258, -0.949, 2.283]) {
        window(k, u, 8.852, 1.866, 3.136)
        k.box(u, 12.84, 0.056, 0.515, 0.276, 0.117, 'perforated:#68645b')
      }
      window(k, 2.283, 3.971, 1.854, 2.385)
      downpipe(k, 0.693, h - 0.482, iron)
      k.box(2.283, 1.92, 0.018, 1.831, 1.222, 0.069, 'stock:#b3a287')
      k.box(2.283, 1.94, 0.068, 1.344, 0.671, 0.097, 'perforated:#464641')
      for (const y of [1.727, 1.931, 2.132]) k.box(2.283, y, 0.129, 1.364, 0.045, 0.073, iron)
      k.box(4.696, 1.679, 0.069, 0.357, 0.467, 0.081, 'metal:#938f84')
    } else {
      for (const u of [-1.18, 1.854]) {
        window(k, u, 8.851, 1.654, 3.136)
        window(k, u, 4.036, 1.654, 2.32)
        window(k, u, 1.014, 1.654, 1.962)
      }
      downpipe(k, w / 2 - 0.293, h - 0.456)
      k.box(-2.655, 1.651, 0.064, 0.282, 0.308, 0.084, 'enamel:#38567c')
    }
    return true
  },
} satisfies BuildingDetail
