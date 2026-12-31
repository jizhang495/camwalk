import type { Kit } from '../kit'
import { panel, quad } from '../regional/millPanels'

// The western party walls turn inwards at Nos 36A, 36, 38, 44 and 46.
// Taper the lining with them so the full glass stays clear at the front.
export function millRoom(
  k: Kit,
  left: number,
  right: number,
  backRight: number,
  depth: number,
  height: number,
  wall: string,
  floor: string
) {
  quad(k, [left, 0, 0], [right, 0, 0], [backRight, 0, -depth], [left, 0, -depth], floor)
  quad(k, [left, height, 0], [left, height, -depth], [backRight, height, -depth], [right, height, 0], '#e9dfcf')
  const run = Math.hypot(depth, right - backRight)
  k.box((left + backRight) / 2, height / 2, -depth, backRight - left, height, 0.04, wall)
  k.box(left, height / 2, -depth / 2, 0.042, height, depth, wall)
  k.box(
    (right + backRight) / 2,
    height / 2,
    -depth / 2,
    0.042,
    height,
    run,
    wall,
    0,
    Math.atan2(right - backRight, depth)
  )
  for (const z of [-depth * 0.29, -depth * 0.72]) {
    for (const x of [left + 0.87, backRight - 0.87]) {
      k.cyl(x, height - 0.021, z, 0.125, 0.125, 0.042, '#876e53', 8)
      k.cyl(x, height - 0.047, z, 0.097, 0.097, 0.011, 'light:#ffe5ae', 8)
    }
  }
}

export function shade(k: Kit, height: number, drop: number, finish: string) {
  k.box(0, height - drop / 2, 0, 0.015, drop, 0.015, '#3d322a')
  k.cyl(0, height - drop - 0.086, 0, 0.063, 0.182, 0.172, finish, 10)
  k.cyl(0, height - drop - 0.178, 0, 0.16, 0.134, 0.015, 'light:#ffd79a', 10)
}

// Three menu boards with prices aligned to the right.
export function menu(k: Kit, titles: string[], background: string, band: string) {
  for (const [i, title] of titles.entries()) {
    const x = (i - (titles.length - 1) / 2) * 1.129
    k.box(x, 0, 0, 1.081, 0.721, 0.075, '#2a2726')
    panel(k, x, 0, 0.04, 1.029, 0.667, background)
    k.sign(x, 0.223, 0.046, 0.991, 0.158, title, band, '#fff3d8', 0, { weight: 700, height: 0.91 })
    for (let j = 0; j < 5; j++) {
      const y = 0.063 - j * 0.075
      const width = 0.311 + ((j * 2 + i) % 5) * 0.064
      panel(k, x - 0.441 + width / 2, y, 0.048, width, 0.02, '#efdebf')
      panel(k, x + 0.381, y, 0.048, 0.107, 0.021, '#edd59c')
    }
  }
}

// Double group espresso machine with drip tray and warming cups.
export function espresso(k: Kit, colour: string) {
  const steel = 'metal:#c1b6a7'
  k.box(0, 0.205, -0.11, 0.744, 0.41, 0.235, colour)
  k.box(0, 0.033, 0.117, 0.742, 0.066, 0.22, steel)
  k.box(0, 0.373, 0.097, 0.774, 0.169, 0.267, colour)
  k.box(0, 0.354, 0.236, 0.681, 0.087, 0.017, steel)
  for (const s of [-1, 1]) {
    const x = s * 0.158
    k.cyl(x, 0.265, 0.128, 0.072, 0.05, 0.051, steel, 8)
    k.box(x + 0.068, 0.252, 0.225, 0.159, 0.032, 0.03, '#292527', 0, -0.52)
    for (const i of [-1, 0, 1]) panel(k, x + i * 0.053, 0.36, 0.248, 0.029, 0.032, '#363431')
    for (const dx of [-0.06, 0.06]) k.cyl(x + dx, 0.504, 0.116, 0.041, 0.053, 0.093, '#fbf2e6', 8)
  }
}
