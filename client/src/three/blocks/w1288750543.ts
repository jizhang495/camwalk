import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { bridgeDiner, dinerPaint } from '../regional/bridgeDiner'
import { boxDormer, footOf, forecourt, gault, joinery, lead, paving, shopRow } from '../regional/bridgeRow'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { bracket } from '../regional/magdaleneStreet'
import { axes } from '../regional/quaysidePlan'
import { sashWindow } from './sashWindow'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 11 and 12 Bridge Street, about 1600 and much altered: a jettied front with three
// wide sashes under cornices, and a tile mansard behind a parapet. The back
// slope of the roof stands on the outline of Bridge House.
// https://historicengland.org.uk/listing/the-list/list-entry/1121992
// https://commons.wikimedia.org/wiki/File:1331841_II_15_AND_16,_BRIDGE_STREET_Cambridge_20250614_0004.jpg
const grey = 'matte:#5d6a72'
const tile = 'agedClay:#785e49'
const at = (s: number, h: number, d: number): Point => [s, h, -d]

const model: BuildingDetail = {
  id: 'w1288750543',
  name: '11 and 12 Bridge Street',
  aliases: ['Byron Cambridge', 'Byron', '12 Bridge Street'],
  view: [54.4, -509.9, 60.55, -516.2, 4],
  wall: grey,
  roof: tile,
  eaves: 6.3,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 4) return false
    const [a, b] = [p[3], p[0]],
      F = axes(a, b),
      q = p.map(F.local),
      w = F.w,
      base = footOf(k, site, a, b),
      foot = (s: number) => paving(k, site, a, b, s)
    const roof: Vec2[] = [
      [0.3, 6.1],
      [1.85, 8.75],
      [3.3, 9.8],
      [4.4, 9.1],
    ]
    forecourt(k, a, b, 0, w, 2.9)
    along(k, a, b, () => {
      plate(k, rect(0, 2.85, w, 6.3), [], grey)
      const set = -0.22
      shopRow(
        k,
        [
          { l: 0, r: 0.476, kind: 'post' },
          { l: 0.476, r: 2.982, kind: 'glass', lights: 2 },
          { l: 2.982, r: 3.322, kind: 'post' },
          { l: 3.322, r: 4.818, kind: 'door' },
          { l: 4.818, r: 4.98, kind: 'post' },
          { l: 4.98, r: 5.925, kind: 'glass', lights: 1 },
          { l: 5.925, r: 6.37, kind: 'post' },
          { l: 6.37, r: 9.189, kind: 'glass', lights: 2 },
          { l: 9.189, r: 9.36, kind: 'post' },
          { l: 9.36, r: w, kind: 'brick' },
        ],
        { base, foot, head: 2.3, top: 2.7, paint: dinerPaint, set, clear: true }
      )
      k.at(0, 0, set, 0, () => bridgeDiner(k, foot(4.07) + 0.021))
      // Joists of the jetty, with small brackets.
      k.box(w / 2, 2.86, -0.1, w, 0.1, 0.36, '#2f2b28')
      for (let i = 0; i < 24; i++) k.box(0.2 + (i * (w - 0.4)) / 23, 2.77, -0.06, 0.12, 0.12, 0.22, '#2f2b28')
      for (const x of [0.12, 3.4, 6.7, w - 0.12]) bracket(k, x, 2.76, set, 0, 0.32, 0.13, '#2f2b28')
      // Three wide windows: a big sash between two narrow ones.
      for (const x of [1.7, 5.0, 8.25]) {
        const y = 4.42,
          h = 1.5
        k.box(x, y, 0.03, 2.2, h + 0.3, 0.08, joinery)
        sashWindow(k, x, y, 0.07, 1.12, h, 3, joinery)
        for (const s of [-1, 1]) {
          sashWindow(k, x + s * 0.8, y, 0.07, 0.36, h, 1, joinery)
          for (const t of [-0.25, 0.25]) k.box(x + s * 0.8, y + t * h, 0.12, 0.27, 0.022, 0.02, joinery)
          // Scrolled console under the cornice.
          k.box(x + s * 1.13, y + h / 2 + 0.05, 0.12, 0.16, 0.3, 0.22, joinery)
          k.box(x + s * 1.13, y + h / 2 - 0.17, 0.09, 0.12, 0.2, 0.14, joinery)
          k.cyl(x + s * 1.13, y + h / 2 + 0.06, 0.22, 0.07, 0.07, 0.17, joinery, 8, 0, 0, Math.PI / 2)
        }
        k.box(x, y + h / 2 + 0.17, 0.06, 2.2, 0.16, 0.12, joinery)
        k.box(x, y + h / 2 + 0.27, 0.16, 2.6, 0.07, 0.34, joinery)
        k.box(x, y + h / 2 + 0.33, 0.19, 2.72, 0.05, 0.42, lead)
        k.box(x, y - h / 2 - 0.17, 0.12, 2.42, 0.09, 0.26, joinery)
      }
      // Parapet with its lead edge, and the gutter behind it.
      k.box(w / 2, 6.33, -0.08, w, 0.07, 0.3, lead)
      plate(k, rect(0, 6, w, 6.3), [], lead, -0.21)
      pitch(k, [at(0, 6.08, 0.01), at(w, 6.08, 0.01), at(w, 6.12, 0.35), at(0, 6.12, 0.35)], lead)
      const end = (d: number, i: number, s: number) => s + ((q[i][0] - s) * d) / q[i][1]
      for (let i = 1; i < roof.length; i++) {
        const [[d, h], [e, g]] = [roof[i - 1], roof[i]]
        pitch(
          k,
          [at(end(d, 2, 0), h, d), at(end(d, 1, w), h, d), at(end(e, 1, w), g, e), at(end(e, 2, 0), g, e)],
          tile
        )
      }
      k.box(w / 2, 9.82, -3.3, w, 0.12, 0.24, 'slate:#7a523e')
      k.box(w / 2, 8.76, -1.85, w, 0.06, 0.16, 'slate:#7a523e')
      for (const x of [1.6, 5.0, 8.3]) boxDormer(k, x, 6.75, 1.0, 1.15, 0.65, 2.2)
    })
    for (const i of [0, 1, 2])
      along(k, p[i], p[i + 1], (run) => {
        const low = footOf(k, site, p[i], p[i + 1])
        if (i === 1) return plate(k, rect(0, low, run, 9.1), [], gault)
        const line = roof.map(([d, h]): Vec2 => [Math.min(run, d), h - 0.03])
        const ring: Vec2[] = [[0, low], [run, low], ...line.reverse(), [0, 6.3]]
        plate(k, i ? ring.map(([x, y]): Vec2 => [run - x, y]).reverse() : ring, [], i ? 'matte:#ead9b2' : grey)
      })
    return true
  },
}
export default model
