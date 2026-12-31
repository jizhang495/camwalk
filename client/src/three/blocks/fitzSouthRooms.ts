import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { side } from '../regional/fitzroyParts'
import { level, type Hole } from '../regional/fitzroySouthParts'
import { counter, shelves } from './displayJoinery'

// All plans use the building's own wall axes. The skew of the side walls
// matters here, in places the shops shift a whole bay in ten metres.
export const pane = 'plateGlass:#b9cdcf'
const white = '#f3ebdc',
  ink = '#272729',
  chrome = 'metal:#b9b9ad'

/** The first edges face the street. Line the other edges on the inside. */
export function room(k: Kit, outline: Vec2[], open: number, h: number, wall: string, floor: string) {
  level(k, outline, 0, floor, 1)
  level(k, outline, h, '#e0d9ca')
  // Close the narrow gap above the ceiling behind transoms and fascias.
  for (let i = 0; i < open; i++)
    side(k, outline[i], outline[i + 1], (w) => {
      k.box(w / 2, h + 0.116, -0.272, w, 0.234, 0.101, wall)
    })
  for (let i = open; i < outline.length; i++)
    side(k, outline[i], outline[(i + 1) % outline.length], (w) => {
      k.box(w / 2, h / 2, -0.036, w, h, 0.071, wall)
      k.box(w / 2, 0.062, -0.08, w, 0.124, 0.023, '#675949')
    })
}

/** The brick returns on Eden Street and at the former bank are single faces.
 * Give them an inside, leaving all of the shop windows unobstructed. */
export function returns(k: Kit, w: number, holes: Hole[], y: number, top: number, tint: string) {
  const block = (l: number, r: number, b: number, t: number) => {
    if (l < r && b < t) k.box((l + r) / 2, (b + t) / 2, -0.092, r - l, t - b, 0.17, tint)
  }
  let edge = 0
  for (const h of holes) {
    block(edge, h.l, y, top)
    block(h.l, h.r, y, h.b)
    block(h.l, h.r, h.t, top)
    edge = h.r
  }
  block(edge, w, y, top)
}

export function stripLight(k: Kit, x: number, h: number, d: number, length: number) {
  k.box(x, h - 0.026, -d, 0.167, 0.052, length, chrome)
  k.box(x, h - 0.06, -d, 0.124, 0.017, length - 0.05, 'light:#fff0ca')
}

export function hanging(k: Kit, x: number, h: number, d: number, w: number, text: string, tint: string) {
  for (const s of [-1, 1]) k.box(x + s * w * 0.36, h - 0.17, -d, 0.02, 0.34, 0.018, ink)
  k.box(x, h - 0.474, -d, w, 0.312, 0.056, tint)
  k.sign(x, h - 0.474, 0.034 - d, w * 0.92, 0.237, text, 'transparent', white, 0, {
    border: false,
    height: 0.8,
  })
}

// A brushed metal bench, two laptops with open lids and ticket cards.
export function computers(k: Kit) {
  k.box(0, 0.43, 0, 1.32, 0.86, 0.51, '#404751')
  k.box(0, 0.88, 0, 1.39, 0.04, 0.56, chrome)
  for (const s of [-1, 1]) {
    const x = s * 0.313
    k.box(x, 0.916, 0, 0.419, 0.032, 0.27, s < 0 ? white : ink)
    k.box(x, 0.936, -0.025, 0.384, 0.009, 0.141, '#4c5659')
    k.box(x, 1.059, -0.152, 0.417, 0.273, 0.021, ink, -0.206)
    k.box(x, 1.059, -0.14, 0.388, 0.243, 0.007, s < 0 ? '#408a9b' : '#2d5483', -0.206)
    k.box(x, 1.068, -0.13, 0.19, 0.117, 0.013, '#a6bfd6', -0.206)
    k.box(x, 0.961, 0.199, 0.159, 0.119, 0.018, white, -0.33)
    k.box(x, 0.992, 0.2, 0.139, 0.021, 0.013, '#b73321', -0.33)
  }
}

export function phones(k: Kit, w: number) {
  const colours = ['#639699', '#bc6463', '#cfc4a3', '#454052', '#7e9fc5']
  const n = Math.floor(w / 0.154)
  k.box(0, 1.332, 0, w, 1.452, 0.059, ink)
  for (let i = 0; i < 4; i++) {
    const y = 0.856 + 0.317 * i
    k.box(0, y - 0.121, 0.085, w, 0.046, 0.19, chrome)
    for (const s of [-1, 1]) k.box(s * w * 0.268, y - 0.121, 0.185, 0.099, 0.039, 0.01, white)
    for (let j = 0; j < n; j++) {
      const x = ((j + 0.5 - n / 2) * (w - 0.042)) / n
      const code = i + Math.floor(j / 2)
      if (code % 4 === 1) {
        // Slim packaged cables amongst the rows of coloured phone shells.
        k.box(x, y, 0.092, 0.123, 0.207, 0.041, white, -0.147)
        k.box(x, y + 0.067, 0.106, 0.115, 0.047, 0.011, colours[i], -0.147)
        k.box(x, y - 0.024, 0.118, 0.068, 0.082, 0.014, ink, -0.147)
      } else {
        k.box(x, y, 0.091, 0.124, 0.211, 0.038, colours[(code + i) % 5], -0.147)
        k.box(x - 0.033, y + 0.068, 0.105, 0.039, 0.051, 0.018, ink, -0.147)
      }
    }
  }
}

// Fit the repair bench between the two straight walls of the curved kiosk.
export function kiosk(k: Kit, r: Vec2[], y: number) {
  k.at(0, y, 0, 0, () => {
    const h = 2.91 - y
    room(k, r, 6, h, '#bcc1bc', '#686662')
    for (const x of [1.21, 3.01]) stripLight(k, x, h, 3.41, 3.8)
    for (const [i, d] of [
      [0, 0.75],
      [3, 0.763],
      [5, 0.89],
    ]) {
      side(k, r[i], r[i + 1], (w) => k.at(w / 2, 0, -d, 0, () => computers(k)))
    }
    side(k, r[7], r[0], () => {
      for (const x of [2.25, 4.62]) k.at(x, 0, -0.123, Math.PI, () => phones(k, 2.15))
    })
    side(k, r[6], r[7], (w) => {
      k.at(w / 2, 0, -0.351, Math.PI, () => shelves(k, 3.9, '#43505e', [white, ink, '#66949c', '#5272a5'], 3))
    })
    k.at(2.97, 0, -4.446, 0.372, () => {
      counter(k, 3.31, '#344b66', white)
      k.at(-0.756, 0.94, 0, 0, () => {
        k.box(0, 0.211, 0, 0.245, 0.422, 0.431, ink)
        k.box(0, 0.344, 0.22, 0.208, 0.056, 0.01, chrome)
        k.cyl(0, 0.12, 0.218, 0.062, 0.062, 0.014, '#5b909a', 8, Math.PI / 2)
      })
      // Desktop screen on a pedestal beside the open service tower.
      k.box(-0.153, 0.958, 0, 0.258, 0.036, 0.225, chrome)
      k.box(-0.153, 1.118, -0.03, 0.057, 0.285, 0.05, chrome)
      k.box(-0.153, 1.323, -0.031, 0.636, 0.387, 0.054, ink)
      k.box(-0.153, 1.323, 0, 0.589, 0.331, 0.011, '#437292')
      for (let i = 0; i < 4; i++) k.box(-0.388, 1.416 - i * 0.058, 0.009, 0.038, 0.036, 0.008, white)
      k.box(-0.154, 0.964, 0.187, 0.477, 0.033, 0.115, ink)
      hanging(k, 0, h, 0, 1.684, 'REPAIRS', '#344b66')
    })
  })
}
