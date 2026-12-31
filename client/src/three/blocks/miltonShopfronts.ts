import type { Kit } from '../kit'
import { flat } from '../regional/hillsVillas'
import { shopDoor, shopGlass } from './andrewArcadeRow'
import { lining } from './displayJoinery'

export const white = '#e9e9de',
  iron = 'metal:#343337'
export type Board = { name: string; paint: string; ink: string; frame?: string; lettering?: number }
export function fascia(k: Kit, w: number, top: number, h: number, { name, paint, ink, lettering }: Board) {
  const y = top - h / 2
  k.box(w / 2, y, 0.071, w, h, 0.178, paint)
  k.box(w / 2, top - 0.007, 0.127, w + 0.03, 0.051, 0.19, 'metal:#85827b')
  k.box(w / 2, top - h + 0.022, 0.113, w, 0.04, 0.144, paint)
  k.sign(
    w / 2,
    y,
    0.169,
    lettering ?? Math.min(w - 0.24, name.length * 0.339 + 1.023),
    h * 0.69,
    name,
    'transparent',
    ink,
    0,
    { border: false, font: 'Arial,sans-serif', height: 0.873, weight: 600 }
  )
}

export function leaf(k: Kit, x: number, h: number, frame = white) {
  shopDoor(k, x, 1.031, h, frame)
  flat(k, x - 0.447, x + 0.447, 0.126, h - 0.05, 0.024, 'plateGlass:#a3b9c0')
  if (h > 2.245) k.box(x, 2.167, 0.09, 1.031, 0.066, 0.097, frame)
}

export function window(k: Kit, l: number, r: number, h: number, frame = white, sill = 0.372) {
  const w = r - l
  shopGlass(k, (l + r) / 2, w, h, frame, sill)
  const n = Math.ceil(w / 1.748)
  for (let j = 1; j < n; j++) k.box(l + (w * j) / n, h / 2, 0.061, 0.058, h, 0.086, frame)
  if (h > 2.245) k.box((l + r) / 2, 2.167, 0.066, w, 0.053, 0.088, frame)
}

// The door is a closed leaf in the shop window. Fit out only the first
// 3.66 m of the room. Local x starts at the left jamb of the window.
export function storefront(k: Kit, w: number, top: number, door: number, board: Board, room: () => void) {
  const h = top - 0.564
  window(k, 0, door - 0.516, h, board.frame)
  leaf(k, door, h, board.frame)
  window(k, door + 0.516, w, h, board.frame)
  fascia(k, w, top, top - h, board)
  k.at(w / 2, 0, -0.025, 0, () => {
    lining(k, w, h + 0.138, 3.663, '#cbbc9f', '#8c7157')
    room()
  })
}

export function backDoor(k: Kit, x: number, paint = '#515652') {
  k.box(x, 1.073, 0.041, 1.097, 2.196, 0.084, iron)
  k.box(x, 1.027, 0.091, 0.951, 2.113, 0.048, paint)
  k.box(x + 0.32, 0.99, 0.126, 0.067, 0.189, 0.092, 'metal:#9f9f93')
}

// Board samples at 111 and 141, seen through the windows.
// https://www.chesterton-carpetscambridge.co.uk/our-showroom/
// https://artofflooring.co.uk/
export function samples(k: Kit, wood: boolean) {
  const palette = wood
    ? ['#b3885e', '#d1ad79', '#e2cb9d', '#987759', '#ccad8d']
    : ['#79888d', '#bdac8e', '#796867', '#c6b9ad', '#8b7660']
  k.box(0, 0.069, -0.111, 0.982, 0.138, 0.761, iron)
  for (let i = 0; i < 7; i++) {
    const h = 0.924 + i * 0.144
    const z = 0.176 - i * 0.088
    k.box(0, h / 2 + 0.098, z, 0.876, h, 0.068, palette[i % palette.length], -0.067)
    k.box(0.317, h + 0.042, z + 0.012, 0.151, 0.074, 0.016, white, -0.067)
  }
}
