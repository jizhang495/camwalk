import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { sheet, type P3 } from './placeParts'

// Several shops turn a corner or taper along the party walls. Fit one floor
// to all the lights of a room and line only the numbered, unglazed sides.
// Clockwise in map coordinates, starting at the left end of the frontage.
export function millRoom(k: Kit, ring: Vec2[], sides: number[], h: number, wall: string, floor: string) {
  const plane = (y: number) => ring.map(([x, z]): P3 => [x, y, z])
  const low = plane(0),
    high = plane(h)
  sheet(k, low, floor)
  sheet(k, [...high].reverse(), '#e4dfd4')
  for (const i of sides) {
    const j = (i + 1) % ring.length
    sheet(k, [low[j], low[i], high[i], high[j]], wall)
  }
}

export function bench(k: Kit, w: number, seat: string) {
  k.box(0, 0.19, 0, w - 0.06, 0.38, 0.47, '#332c29')
  k.box(0, 0.43, 0, w, 0.1, 0.54, seat)
  k.box(0, 0.74, -0.206, w, 0.52, 0.108, seat, -0.04)
}

export function pendant(k: Kit, x: number, z: number, h: number, colour: string) {
  k.cyl(x, (h + 2.22) / 2, z, 0.012, 0.012, h - 2.22, '#302c2a', 5)
  k.cyl(x, 2.15, z, 0.045, 0.165, 0.15, colour, 10)
  k.cyl(x, 2.068, z, 0.145, 0.133, 0.016, 'light:#ffe1a4', 10)
}

// Low cupboard and two backlit shelves of wine and spirits.
export function backBar(k: Kit, w: number) {
  const wood = '#64412c'
  k.box(0, 1.26, -0.166, w, 1.9, 0.05, '#322923')
  k.box(0, 0.45, 0, w, 0.9, 0.39, wood)
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.032), 1.56, 0, 0.064, 1.32, 0.37, wood)
  for (const [row, y] of [0.94, 1.52, 2.18].entries()) {
    k.box(0, y - 0.02, 0, w, 0.04, 0.414, wood)
    if (row) k.box(0, y - 0.05, 0.14, w - 0.16, 0.02, 0.038, 'light:#ffd494')
    if (row === 2) continue
    const n = Math.floor(w / 0.22)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * (w - 0.12)
      const tint = ['#5e3622', '#3d6350', '#b57736', '#88342a', '#758980'][(row + i) % 5]
      const h = 0.198 + ((2 * i + row) % 3) * 0.033
      k.cyl(x, y + h / 2, 0.036, 0.048, 0.064, h, tint, 6)
      k.cyl(x, y + h + 0.048, 0.036, 0.022, 0.024, 0.096, tint, 6)
      panel(k, x, y + h * 0.47, 0.098, 0.075, 0.093, '#f6e2b8')
    }
  }
}
