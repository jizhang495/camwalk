import type { Vec2 } from '../../geo'
import { leaf, ledge } from './ainsworthParts'
import type { Kit } from '../kit'
import { lights, lintel, opening, wall, type Bands, type Site } from './gwydirParts'
import { boxAlong, lid } from './sturtonParts'
import { coat, flat } from './homeFinish'

// The two homes on one floor in the old yard of the Malt & Hops, 26B and 26C Ainsworth Street.
// Their height is measured. Doors and windows are estimates, as no photograph was found.
const bands: Bands = [[99, coat('gault:#a18f6c')]]
const stone = '#d5cfbf',
  white = '#eeede8',
  lead = '#54575a'
/** One home. `ring` starts at the right end of its front, `door` and `windows` count from the left. */
export function yardHome(
  k: Kit,
  s: Site,
  {
    top,
    way,
    windows,
    paint,
    closed,
  }: { top: number; way: number; windows: number[]; paint: string; closed: number }
) {
  const [right, back, left] = s.ring
  const open = opening(way, 0.95, s.grade(way, 0.3) + 0.06, 2.16, 0.12)
  const ops = windows.map((x) => opening(x, 1.15, 1.05, 2.16, 0.12))
  wall(k, s, [0, 0], right, { tops: top, bands, ops: [open, ...ops] }, () => {
    leaf(k, open, { paint, frame: white, kind: 'boards' })
    lintel(k, open, stone, 0.2)
    for (const o of ops) {
      lights(k, o, { frame: white, parts: 2 })
      lintel(k, o, stone, 0.2)
      ledge(k, o, stone)
    }
  })
  const ring: Vec2[] = [right, back, left, [0, 0]]
  const glass = opening(2.4, 1.8, s.grade(2.5, -7) + 0.1, 2.16, 0.12)
  for (let i = 0; i < 3; i++) {
    if (i === closed) continue
    const ops = i === 1 ? [glass] : []
    wall(k, s, ring[i], ring[i + 1], { tops: top, bands, ops, phase: 6 * (i + 1) }, () => {
      if (i === 1) lights(k, glass, { frame: white, parts: 2 })
    })
  }
  lid(k, s.ring, top - 0.06, flat(lead))
  const edges: Vec2[] = [[0, 0], ...ring]
  for (let i = 0; i < 4; i++) boxAlong(k, edges[i], edges[i + 1], top - 0.02, 0.08, 0.27, -0.1, '#cfc8b8', 0.02)
}
