import type { Kit } from '../kit'
import { panel } from './botolphMasonry'

// The oriel seats and passage fittings seen from the street side
// of the former Wesley House, adapted from Peter Cook's views for Cowper
// Griffith. The collection and movable furniture were not part of the fabric.
// https://www.cowpergriffith.co.uk/wesley-college/ (CGA-WH-0025, 0033, 0044)
const oak = '#b58656',
  ash = '#d0ab7b',
  line = '#6b513d',
  light = '#f6eedb'

/** A deep window seat with two drawers between fitted bookshelves. */
export function orielSeat(k: Kit) {
  // Only the seat projects over the sloping bronze tray. Keep the drawer
  // carcase behind the inner face of the metalwork.
  k.box(0, 3.956, -0.42, 2.99, 0.477, 0.41, oak)
  k.box(0, 4.21, -0.175, 3, 0.062, 0.955, ash)
  k.box(0, 6.854, -0.185, 3, 0.113, 0.935, light)
  for (const s of [-1, 1]) {
    k.box(s * 0.733, 3.978, -0.635, 1.45, 0.38, 0.033, '#bd925d')
    panel(k, s * 0.733, 4.146, -0.658, 0.34, 0.023, line)
    k.box(s * 1.433, 5.524, -0.208, 0.122, 2.574, 0.842, light)
    // The reveal widens in three steps towards the inside of the room.
    for (let i = 0; i < 3; i++) {
      const x = 1.45 + i * 0.074,
        z = -0.53 - i * 0.073
      k.box(s * x, 5.396, z, 0.07, 3.377, 0.081, ash)
      if (s < 0) k.box(0, 6.836 + 0.067 * i, z, 2 * x, 0.057, 0.081, ash)
    }
    const mid = s * 2.087
    panel(k, mid, 5.429, -0.27, 0.91, 3.45, '#73503a', 0.68, 0.75)
    for (const x of [mid - 0.451, mid + 0.451]) k.box(x, 5.43, -0.474, 0.049, 3.41, 0.417, oak)
    for (let i = 0; i <= 8; i++) k.box(mid, 3.81 + i * 0.401, -0.484, 0.86, 0.05, 0.426, ash)
  }
}

/** The two bronze bays face each other across this floor. */
export function readingRoom(k: Kit, u: number, back: number) {
  const x = 3.07 + u / 2
  for (const y of [3.665, 7.228]) k.box(x, y, -back / 2, 5.38, 0.11, back - 0.5, y > 6 ? '#dcd3c1' : ash)
  for (const s of [-1, 1]) {
    k.box(x + s * 2.6, 5.44, -back / 2, 0.28, 3.5, back - 0.48, oak)
    k.box(x + s * 0.8, 7.146, -back / 2, 0.085, 0.05, back - 1.2, light)
    k.at(x + s * 2.434, 0, -back / 2, (-s * Math.PI) / 2, () => {
      panel(k, 0, 5.442, -0.001, back - 1.26, 3.42, '#72533a', 0.58, 0.81)
      for (let i = 0; i <= 8; i++) k.box(0, 3.81 + i * 0.401, 0.148, back - 1.25, 0.05, 0.286, ash)
      for (let i = -4; i <= 4; i++) k.box(i * 1.152, 5.41, 0.151, 0.059, 3.345, 0.305, oak)
    })
  }
}

/** Fitted timber stalls along the west wall. Face into the closed passage. */
export function gatePassage(k: Kit, u: number, back: number) {
  k.at(1.67 + u / back, 0, -1, Math.atan2(back, u), () => {
    k.box(2.7, 1.41, 0.033, 4.46, 2.107, 0.054, oak)
    k.box(2.7, 2.42, 0.179, 4.48, 0.313, 0.347, ash)
    k.box(2.7, 0.41, 0.23, 4.48, 0.096, 0.475, ash)
    for (let i = 0; i <= 5; i++) {
      const x = 0.47 + i * 0.892
      k.box(x, 1.343, 0.234, 0.061, 1.795, 0.386, i % 2 ? '#aa794d' : '#ba8d59')
      k.box(x, 1.313, 0.433, 0.165, 0.023, 0.051, light)
      k.box(x, 1.297, 0.435, 0.026, 0.197, 0.05, light)
      if (i < 5) panel(k, x + 0.446, 1.344, 0.066, 0.015, 1.777, line)
    }
    k.box(0, 0.52, 0.22, 0.125, 1.24, 0.135, 'metal:#777165')
    panel(k, 0, 1.029, 0.291, 0.089, 0.092, '#23342e')
    panel(k, 0, 1.047, 0.295, 0.051, 0.014, '#70b78d')
    for (let i = 0; i < 5; i++) k.box(1.03 + 2.1 * i, 2.784, 1.42, 0.112, 0.028, 0.112, light)
  })
}
