import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pizzaPaint, pizzaEntrance } from '../regional/bridgePizzeria'
import { boxDormer, fillet, footOf, forecourt, gault, joinery, paving, shopRow } from '../regional/bridgeRow'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { framedSash, stack } from '../regional/magdaleneStreet'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 13 and 14 Bridge Street: cream render with sunk panels, two sashes and a tile
// mansard with two white dormers.
// https://historicengland.org.uk/listing/the-list/list-entry/1121992
// https://commons.wikimedia.org/wiki/File:1331841_II_15_AND_16,_BRIDGE_STREET_Cambridge_20250614_0004.jpg
const cream = 'matte:#ead9b2'
const tile = 'agedClay:#846853'
const at = (s: number, h: number, d: number): Point => [s, h, -d]

const model: BuildingDetail = {
  id: 'w1288750540',
  name: '13 and 14 Bridge Street',
  aliases: ['PizzaExpress, Bridge Street', '14–16 Bridge Street'],
  view: [50.2, -517.6, 55.95, -522.55, 4],
  wall: cream,
  roof: tile,
  eaves: 5.6,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 4) return false
    const [a, b] = [p[3], p[0]],
      F = axes(a, b),
      q = p.map(F.local),
      w = F.w,
      base = footOf(k, site, a, b),
      foot = (s: number) => paving(k, site, a, b, s),
      eaves = 5.6
    // Mansard in section: depth and height.
    const roof: Vec2[] = [
      [-0.2, eaves - 0.1],
      [1.75, 8.75],
      [3.3, 9.8],
      [7.25, 6.6],
    ]
    const left = (d: number) => (q[2][0] * d) / q[2][1],
      right = (d: number) => w + ((q[1][0] - w) * d) / q[1][1]
    forecourt(k, a, b, 0, w, 2.9)
    along(k, a, b, () => {
      plate(k, rect(0, 2.5, w, eaves), [], cream)
      shopRow(
        k,
        [
          { l: 0, r: 0.38, kind: 'brick' },
          { l: 0.38, r: 1.6, kind: 'door', plain: true },
          { l: 1.6, r: 5.05, kind: 'glass', lights: 3 },
          { l: 5.05, r: w, kind: 'brick' },
        ],
        { base, foot, head: 2.45, top: 2.82, paint: pizzaPaint, clear: true }
      )
      pizzaEntrance(k, foot(0.99) + 0.022)
      for (const x of [1.6, 3.85]) {
        framedSash(k, x, 4.18, 1.0, 1.55, joinery)
        // Little iron rails for window boxes.
        for (const y of [3.52, 3.78]) k.box(x, y, 0.2, 1.24, 0.02, 0.02, joinery)
        for (let i = 0; i <= 10; i++) {
          const u = x - 0.6 + i * 0.12
          k.box(u, 3.66, 0.218, 0.014, 0.3, 0.014, joinery)
          // Each wire returns in a little loop above the top rail.
          k.box(u, 3.829, 0.211, 0.014, 0.095, 0.013, joinery, -0.53)
          k.box(u, 3.829, 0.163, 0.014, 0.095, 0.013, joinery, 0.53)
        }
        for (const s of [-0.61, 0.61]) k.box(x + s, 3.53, 0.11, 0.02, 0.02, 0.2, joinery)
      }
      fillet(k, 0.2, 3.3, 0.85, 5.1, cream)
      fillet(k, 2.35, 3.3, 3.1, 5.1, cream)
      fillet(k, 4.6, 3.3, 5.45, 5.1, cream)
      fillet(k, 0.2, 2.98, 2.6, 3.14, cream)
      fillet(k, 2.9, 2.98, 5.45, 3.14, cream)
      k.box(w / 2, eaves - 0.12, 0.1, w, 0.1, 0.2, 'enamel:#3a2f2b')
      k.box(w / 2, eaves - 0.02, 0.2, w, 0.12, 0.12, 'enamel:#24282a')
      for (let i = 1; i < roof.length; i++) {
        const [[d, h], [e, g]] = [roof[i - 1], roof[i]]
        pitch(k, [at(left(d), h, d), at(right(d), h, d), at(right(e), g, e), at(left(e), g, e)], tile)
      }
      k.box(w / 2, 9.82, -3.3, w, 0.12, 0.24, 'slate:#7a523e')
      k.box(w / 2, 8.76, -1.75, w, 0.06, 0.16, 'slate:#7a523e')
      boxDormer(k, 1.55, 6.55, 0.95, 1.15, 0.45, 2.1)
      boxDormer(k, 3.95, 6.55, 0.95, 1.15, 0.45, 2.1)
      // The old stack of two shafts on the wall shared with No. 12.
      stack(k, w - 0.35, -2.7, 0.9, 0.75, 8.4, 11.7, 'stock:#d8c49e', 2)
      stack(k, w - 0.25, -3.5, 0.75, 0.85, 8.4, 11.9, 'stock:#d8c49e', 1)
      downpipe(k, 0.12, foot(0), eaves, 'enamel:#24282a', 0.1)
    })
    // Back wall and the ends that show above the neighbours.
    along(k, p[1], p[2], (run) => plate(k, rect(0, footOf(k, site, p[1], p[2]), run, 6.62), [], gault))
    for (const [i, mirror] of [
      [0, false],
      [2, true],
    ] as const)
      along(k, p[i], p[(i + 1) % 4], (run) => {
        const low = footOf(k, site, p[i], p[(i + 1) % 4])
        const line = roof.map(([d, h]): Vec2 => [Math.min(run, Math.max(0, d)), h - 0.03])
        const ring: Vec2[] = [[0, low], [run, low], ...line.slice().reverse()]
        plate(k, mirror ? ring.map(([x, y]): Vec2 => [run - x, y]).reverse() : ring, [], cream)
      })
    return true
  },
}
export default model
