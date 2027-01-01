import type { Kit } from '../kit'
import { counter, lining, shelves } from '../blocks/displayJoinery'
import { panel } from '../wallPanel'
import { disc } from './shopProps'

// Closed rooms, viewed through the glass. The services, entrance positions
// and finishes follow the High Street sources. Internal layouts, furnishings
// and equipment counts are estimates, with no public access behind the doors.
const cream = '#e9e6db'
const ink = '#293239'
const oak = '#b3916e'

function room(k: Kit, w: number, h: number, wall: string, floor: string) {
  // Hold the side and rear linings clear of the skew party walls.
  k.at(w / 2, 0, -0.14, 0, () => lining(k, w, h + 0.14, 4.32, wall, floor))
}

// No. 39, closed in 2026. An empty counter, bare shelving and chairs
// tucked away from the window suggest the former use without an active till.
export function closedCafe(k: Kit, w: number, h: number) {
  room(k, w, h, '#d9d6c7', '#a79b8c')
  k.at(w * 0.51, 0, -3.174, 0, () => counter(k, w * 0.69, '#556968', oak))
  for (const y of [1.39, 1.894]) k.box(w * 0.5, y, -4.286, w * 0.649, 0.047, 0.243, oak)
  for (const z of [-1.16, -1.854]) {
    const x = w - 0.529
    k.box(x, 0.448, z, 0.417, 0.056, 0.448, oak)
    k.box(x + 0.199, 0.671, z, 0.053, 0.456, 0.424, oak)
    for (const a of [-0.168, 0.168])
      for (const b of [-0.171, 0.171]) k.box(x + a, 0.218, z + b, 0.043, 0.436, 0.043, ink)
  }
}

// The board and writing desks sit beyond the short glazed entrance at left.
export function bettingShop(k: Kit, w: number, h: number) {
  room(k, w, h, '#e4e1d9', '#565360')
  const blue = '#214475'
  k.at(1.43, 0, -3.16, 0, () => counter(k, 2.24, blue, cream))
  const x = w - 1.42
  k.box(x, 1.54, -4.35, 2.47, 1.39, 0.09, ink)
  for (const dx of [-0.58, 0.58])
    for (const y of [1.24, 1.85]) {
      panel(k, x + dx, y, -4.299, 1.097, 0.546, '#304871')
      panel(k, x + dx, y + 0.19, -4.297, 1.095, 0.11, dx > 0 ? '#957048' : '#3e7673')
      for (let i = 0; i < 3; i++)
        panel(k, x + dx - 0.08, y + 0.05 - i * 0.108, -4.297, 0.78 - i * 0.09, 0.028, '#c3cbd0')
    }
  for (const z of [-1.36, -2.81]) {
    k.box(x, 0.53, z, 1.41, 1.06, 0.24, blue)
    k.box(x, 1.086, z, 1.55, 0.06, 0.53, oak)
    k.box(x + 0.24, 1.126, z + 0.088, 0.37, 0.02, 0.29, cream)
  }
}

// A clear route past the waiting chairs to the reception desk. The clinic
// confirms a step-free entrance and separate testing rooms out of sight.
export function hearingClinic(k: Kit, w: number, h: number) {
  room(k, w, h, '#ece8db', '#b3a490')
  k.at(w * 0.42, 0, -3.19, 0, () => counter(k, 3.15, '#789897', oak))
  const glass = '#657f8b'
  k.box(w * 0.73, 1.06, -4.387, 0.99, 2.12, 0.052, oak)
  panel(k, w * 0.73, 1.57, -4.354, 0.6, 0.69, glass)
  for (const x of [0.96, 1.64, 2.32, w - 1.59, w - 0.91]) {
    k.box(x, 0.445, -1.72, 0.58, 0.102, 0.47, glass)
    k.box(x, 0.7, -1.937, 0.58, 0.469, 0.075, glass, 0.134)
    for (const d of [-0.237, 0.237]) k.box(x + d, 0.198, -1.72, 0.05, 0.394, 0.418, oak)
  }
  for (const x of [1.1, 1.83, w - 1.1]) {
    k.box(x, 1.58, -4.39, 0.58, 0.82, 0.053, oak)
    panel(k, x, 1.58, -4.36, 0.506, 0.74, cream)
    disc(k, x, 1.65, -4.356, 0.173, glass, 12)
  }
}

export function washHouse(k: Kit, w: number, h: number) {
  room(k, w, h, '#e4e3dc', '#838787')
  // The hot dryers rise above the row of front-loaders. Neutral panels
  // keep the equipment recognisable without speculating about brands.
  const metal = 'metal:#a4adae'
  const run = Math.floor((w - 0.46) / 0.94)
  for (let i = 0; i < run; i++) {
    const x = w / 2 + (i - (run - 1) / 2) * 0.94
    const high = i < 3 ? 2.14 : 1.23
    k.box(x, high / 2, -3.89, 0.913, high, 0.962, cream)
    panel(k, x, high - 0.139, -3.403, 0.907, 0.194, metal)
    panel(k, x + 0.2, high - 0.139, -3.4, 0.23, 0.1, ink)
    for (const y of i < 3 ? [0.519, 1.414] : [0.608]) {
      disc(k, x, y, -3.402, 0.345, metal, 12)
      disc(k, x, y, -3.396, 0.286, ink, 12)
      disc(k, x, y, -3.39, 0.231, 'glass:#53616d', 12)
    }
  }
  for (const x of [1.68, w - 1.68]) {
    k.box(x, 0.922, -1.49, 2.14, 0.073, 0.83, cream)
    for (const d of [-0.883, 0.883]) k.box(x + d, 0.442, -1.49, 0.056, 0.885, 0.729, metal)
  }
}

export function supplyShop(k: Kit, w: number, h: number) {
  room(k, w, h, '#ded9c9', '#736f65')
  k.at(w / 2, 0, -4.176, 0, () => shelves(k, w - 0.48, ink, [cream, '#819da2', '#e3c279', '#968877'], 3))
  k.at(w * 0.61, 0, -2.08, 0, () => counter(k, w * 0.57, '#7a837a', oak))
}
