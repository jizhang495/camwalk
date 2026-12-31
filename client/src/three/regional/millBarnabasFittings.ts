import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bar } from './kingstonTerraces'
import { quad } from './millPanels'
import { taper } from './millSpiceWindows'
import { table } from './millTenisonShops'
import { sheet, type P3 } from './placeParts'

// These three shops turn a corner. The first three edges are the two
// glazed returns and their connecting splay. Coordinates are station and
// depth, measured from the street, in the same order as the outside walls.
export function cornerRoom(k: Kit, ring: Vec2[], h: number, paint: string, floor: string) {
  const at = (i: number, y: number): P3 => [ring[i][0], y, -ring[i][1]]
  sheet(
    k,
    ring.map((_, i) => at(i, 0)),
    floor
  )
  sheet(k, ring.map((_, i) => at(i, h)).reverse(), '#e5dfd4')
  for (let i = 3; i < ring.length; i++) {
    const j = (i + 1) % ring.length
    sheet(k, [at(j, 0), at(i, 0), at(i, h), at(j, h)], paint)
  }
}

export function wineRack(k: Kit, w: number, wood: string) {
  const end = w / 2 - 0.04
  panel(k, 0, 1.55, -0.1, w, 0.9, wood)
  for (const s of [-1, 1]) {
    const x = s * (end + 0.02)
    bar(k, [x - 0.02, x + 0.02], [1.1, 2], [-0.1, 0.11], wood, 'lrtb')
  }
  // On the rear wall only the shoulders, labels and front facets face the window.
  const count = Math.floor(w / 0.2)
  for (const [row, y] of [1.12, 1.54, 1.98].entries()) {
    bar(k, [-end, end], [y - 0.02, y + 0.02], [-0.1, 0.11], wood, 'tb')
    if (row === 2) break
    for (let i = 0; i < count; i++) {
      const x = ((i + 0.5) / count - 0.5) * (w - 0.09)
      const n = (i + 2 * row) % 5
      if (n === 4) continue
      const tint = ['#49302a', '#233022', '#374c28', '#623a35'][n]
      taper(k, x, y + 0.133, 0.015, 0.055, 0.06, 0.226, tint)
      quad(
        k,
        [x - 0.027, y + 0.246, 0.063],
        [x + 0.027, y + 0.246, 0.063],
        [x + 0.019, y + 0.344, 0.032],
        [x - 0.019, y + 0.344, 0.032],
        tint
      )
      panel(k, x, y + 0.12, 0.068, 0.055, 0.084, n % 2 ? '#f0dfc6' : '#d8af76')
    }
  }
}

// A small two-top, laid for service. Drop the cloth over the front edge
// and stand folded napkins on the plates to show above a high stallriser.
export function tableForTwo(k: Kit, seat: string, cloth: string, napkin: string) {
  table(k, 0, 0, cloth, seat)
  k.box(0, 0.632, 0.298, 0.68, 0.276, 0.018, cloth)
  for (const s of [-1, 1]) {
    const x = s * 0.183
    k.cyl(x, 0.782, 0.02, 0.116, 0.098, 0.024, '#fff5df', 10)
    k.tri([x - 0.067, 0.794, 0.04], [x + 0.064, 0.794, 0.04], [x, 0.938, -0.003], napkin)
    k.cyl(x, 0.825, -0.18, 0.008, 0.008, 0.11, '#b0a697', 6)
    k.cyl(x, 0.924, -0.18, 0.045, 0.03, 0.088, 'plateGlass:#e5d9b8', 8)
  }
}
