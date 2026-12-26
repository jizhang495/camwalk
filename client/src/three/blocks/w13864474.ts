import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import {
  coping,
  eaves,
  eye,
  hip,
  lantern,
  lead,
  light,
  oriel,
  pipe,
  podium,
  ribbon,
  shadow,
  slate,
  steel,
  stock,
  stone,
} from './blueBoarCourt'
import type { BuildingDetail } from './types'

function staircase(k: Kit, x: number, letter?: string) {
  k.at(x, 0, 0, 0, () => {
    k.box(0, 3.324, 0.066, 2.11, 1.837, 0.099, stone)
    for (const s of [-1, 1]) {
      k.box(s * 1.036, 3.352, 0.124, 0.119, 1.789, 0.098, coping)
      k.box(s * 0.746, 4.204, 0.125, 0.7, 0.096, 0.095, coping)
    }
    eye(k, 0, 4.154, 0.62, 0.112)
    k.box(0, 0.965, 0.083, 1.068, 2.618, 0.141, shadow)
    panel(k, 0, 0.902, 0.164, 0.923, 2.467, '#8a5836')
    panel(k, -0.34, 0.902, 0.177, 0.062, 2.446, '#a67950')
    panel(k, 0.14, 1.762, 0.183, 0.266, 0.176, steel)
    k.box(0.336, 1.1, 0.202, 0.035, 0.419, 0.09, 'metal:#c39a5b')
    if (letter) k.sign(0, 2.49, 0.187, 0.359, 0.34, letter, '#e1cda8', '#7a6b54', 0, { font: 'serif' })
  })
}

// Both of the podium openings meet solid collision in the current map.
// Keep their timber leaves shut until there is a continuous raised walk.
function passage(k: Kit, x: number, w: number, h: number) {
  k.box(x, h / 2 - 0.13, 0.085, w + 0.27, h + 0.26, 0.164, shadow)
  for (const s of [-1, 1]) {
    const u = x + (s * w) / 4
    panel(k, u, h / 2 - 0.201, 0.176, w / 2 - 0.04, h + 0.103, '#47362a')
    for (const y of [0.38, h - 0.58]) panel(k, u, y, 0.188, w / 2 - 0.139, 0.111, steel)
    k.box(x + s * 0.109, 1.14, 0.2, 0.047, 0.397, 0.058, 'metal:#ac926a')
  }
  k.box(x, h + 0.087, 0.096, w + 0.429, 0.174, 0.247, coping)
}

function turret(k: Kit, w: number, d: number, rise: number) {
  k.box(0, rise / 2 - 0.07, 0, w, rise + 0.14, d, stock)
  for (const s of [-1, 1])
    k.at(0, 0, (s * d) / 2, s > 0 ? 0 : Math.PI, () => {
      k.box(0, rise - 0.82, 0.026, w + 0.055, 1.63, 0.142, steel)
      for (const side of [-1, 1]) light(k, side * w * 0.364, rise - 0.805, 0.107, w * 0.23, 1.505)
    })
  k.at(0, rise, 0, 0, () => hip(k, w + 0.47, d + 0.41, 0.76, lead))
}

export default {
  id: 'w13864474',
  name: 'Blue Boar Court H staircase',
  view: [80.113, -309.849, 84.37, -324.455, 4.65],
  wall: stock,
  roof: slate,
  roofRise: 0,
  eaves,
  facade(k, { x, w }) {
    // Match the mapped wall midpoint in metres.
    const face = Math.round(x * 10) / 10
    if (face === 111.1) return true // party with the common room
    podium(k, w)
    switch (face) {
      case 84.4: // G and H face the fountain
        ribbon(k, 0, w, 15)
        for (const s of [-1, 1]) {
          staircase(k, s * 5.55, s > 0 ? 'H' : 'G')
          oriel(k, s * 2.71, 2.153, 0.216)
          oriel(k, s * 8.39)
          light(k, s * 10.21, 2.883, 0.06, 0.306, 0.679)
          pipe(k, s * 11.01)
        }
        pipe(k, 0)
        break
      case 77.1: // passage from Whewell's Court
        ribbon(k, 0, w, 8)
        passage(k, 0.335, 1.773, 2.695)
        staircase(k, 3.18, 'F')
        oriel(k, -2.99, 2.192, 0.27)
        light(k, -5.203, 3.483, 0.071, 0.481, 1.894)
        light(k, 5.184, 2.887, 0.073, 0.313, 0.681)
        break
      case 93.8: // the other five stairs and Gifford Place
        ribbon(k, 0, w, 21)
        for (const u of [-12.65, -7.75, 1.63, 7.12, 12.64]) staircase(k, u)
        for (const u of [-10.21, -5.49, 4.365, 9.882, 14.514]) oriel(k, u, 1.721)
        passage(k, -2.93, 3.059, 3.113)
        eye(k, -2.93, 4.501, 0.721)
        pipe(k, -0.587)
        pipe(k, 5.828)
        break
      case 97.8: // short return of the stack left of the campanile
      case 95.4:
        light(k, 0, 3.103, 0.075, 0.34, 0.986)
        break
      case 97.7:
        eye(k, 0.974, 4.08, 0.553)
        light(k, 1, 6.787, 0.088, 1.248, 0.975)
        pipe(k, -2.913)
        break
      case 97.6: // Green Street, behind the already modelled shops
        passage(k, 3.3, 3.16, 3.544)
        eye(k, 3.3, 5.366, 0.698)
        light(k, 3.3, 7.235, 0.118, 2.308, 0.864)
        for (const u of [-14.91, -9.221, 13.14, 17.873, 20.524]) {
          light(k, u, 6.767, 0.085, 1.845, 1.883)
          light(k, u, 3.838, 0.065, 1.583, 1.913)
        }
        pipe(k, 0.877)
        pipe(k, 5.727)
        break
      default: {
        // service courts towards Trinity Street and Wolfson
        const bays = Math.round(w / 4.12)
        for (let i = 0; i < bays; i++) {
          const u = w * ((i + 0.5) / bays - 0.5)
          light(k, u, 6.709, 0.088, 1.934, 1.967)
          if (i === 1 && face !== 90.5) oriel(k, u, 2.188, -0.23)
          else if (i % 3 === 2) eye(k, u, 4.181, 0.59)
          else light(k, u, 3.856, 0.074, 1.627, 1.612)
        }
        if (w > 8) pipe(k, w / 2 - 0.459)
      }
    }
    return true
  },
  extra(k) {
    k.at(84.395, eaves, -324.4, 0.424, () => {
      k.at(-6.7, 0, -3.583, 0, () => hip(k, 22.3, 7.944, 1.85))
      k.at(8.49, -0.054, -2.825, 0, () => hip(k, 10.68, 6.511, 1.623))
      k.at(7.05, 0, -3.118, 0, () => turret(k, 5.202, 4.111, 2.283))
      // The two lanterns overlook the gap down to Wolfson.
      for (const [x, z, h] of [
        [13.171, 0.87, 3.821],
        [12.965, -3.069, 3.24],
      ]) {
        k.box(x, h / 2 - 0.078, z, 3.568, h + 0.163, 3.263, stock)
        k.at(x, h, z, 0, () => lantern(k, 3.538, 3.247, 0.701))
      }
    })
    k.at(71.825, eaves, -311.715, -1.0727, () => {
      k.at(0, -0.042, -2.883, 0, () => hip(k, 28.796, 6.579, 1.493))
      for (const x of [-8.84, 7.22]) k.at(x, 0, -2.92, 0, () => turret(k, 9.91, 5.285, 3.13))
    })
    k.at(97.575, eaves, -310.035, 0.5175, () => {
      k.at(-2.926, -0.086, -3.392, 0, () => hip(k, 38.165, 7.349, 1.673))
      k.at(18.388, -0.165, -2.651, 0, () => hip(k, 7.616, 5.878, 1.348))
      k.at(3.273, 0, -3.058, 0, () => turret(k, 5.186, 6.022, 3.754))
    })
  },
} satisfies BuildingDetail
