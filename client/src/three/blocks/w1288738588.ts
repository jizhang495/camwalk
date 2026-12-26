import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { front, gaultArch } from '../regional/bridgeLaneParts'
import {
  board,
  flags,
  iron,
  post,
  rainpipe,
  recess,
  sashIn,
  scroll,
  shell,
  streetWindow,
  terraceShell,
  white,
} from '../regional/johnsRow'
import { stack } from '../regional/magdaleneStreet'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 13 St John's Street: narrow grey gault brick of the eighteenth century, four
// storeys of two windows and a white Victorian shopfront.
// https://historicengland.org.uk/listing/the-list/list-entry/1356125
// https://commons.wikimedia.org/wiki/File:12,_St_John%27s_Street.jpg (Magnus Manske, not dated. It shows No. 13.)
const brick = 'stock:#d8d3c5'

const model: BuildingDetail = {
  id: 'w1288738588',
  name: '13 St John’s Street',
  view: [48.9, -467.2, 52.4, -460.7, 5],
  wall: brick,
  roof: 'slate:#8f959b',
  eaves: 11.7,
  roofRise: 1.4,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 4) return false
    const e = shell(k, site, 2),
      { a, b, w, foot, low } = e,
      head = 2.62,
      top = 3.52
    const section: Vec2[] = [
      [-0.32, 11.62],
      [2.6, 13.15],
      [7.4, 9.7],
    ]
    flags(k, a, b, 2.4)
    k.at(0, e.street, 0, 0, () => {
      terraceShell(k, site, e, {
        section,
        roof: 'slate:#8f959b',
        gable: brick,
        back: brick,
        left: p[1],
        right: p[0],
        yard: 2.6,
      })
      along(k, a, b, () => {
        const rows: [number, number][] = [
          [3.72, 1.86],
          [6.5, 1.74],
          [9.05, 1.46],
        ]
        front(
          k,
          w,
          3.3,
          11.6,
          brick,
          rows.flatMap(([sill, h]) =>
            [1.68, 4.08].map((x) => ({
              x,
              sill,
              w: 1.08,
              h,
              lights: 2 as const,
              frame: '#efede6',
              ledge: 'stone:#c9bfa6',
            }))
          ),
          gaultArch
        )
        // Boarded eaves with the gutter.
        k.box(w / 2, 11.52, 0.16, w, 0.05, 0.34, '#24221f')
        k.box(w / 2, 11.62, 0.35, w, 0.16, 0.05, '#24221f')
        k.box(w / 2, 11.68, 0.42, w, 0.09, 0.11, iron)
        rainpipe(k, w - 0.09, foot(w), 11.5)
        // Shopfront. A panelled door to the rooms above stands on the left.
        post(k, 0.22, 0.44, low, foot(0.2), head, white, true)
        recess(k, 0.9, 0.92, { low, ground: foot(0.9), head, paint: white, solid: true, deep: 0.22 })
        post(k, 1.46, 0.2, low, foot(1.4), head, white)
        const g = foot(2.6)
        streetWindow(k, 2.42, 1.72, 2, {
          low,
          ground: g,
          sill: g + 0.68,
          head,
          paint: white,
          inside: 'shelves',
          seed: 5,
          round: true,
        })
        recess(k, 3.62, 0.68, { low, ground: foot(3.6), head, paint: white })
        streetWindow(k, 4.62, 1.32, 1, {
          low,
          ground: foot(4.6),
          sill: foot(4.6) + 0.68,
          head,
          paint: white,
          inside: 'shelves',
          seed: 2,
          round: true,
        })
        post(k, (5.28 + w) / 2, w - 5.28, low, foot(5.5), head, white, true)
        board(k, 0, w, head, top, white)
        for (const x of [0.22, w - 0.22]) {
          scroll(k, x, top + 0.06, 0.92, 0.3, 0.32, white)
          // Little pedimented caps over the consoles.
          k.box(x, top + 0.24, 0.17, 0.32, 0.36, 0.32, white)
          k.cyl(x, top + 0.42, 0.17, 0.16, 0.16, 0.32, white, 10, Math.PI / 2)
        }
        stack(k, 0.42, -2.9, 0.62, 0.9, 11.6, 14.3, 'stock:#cdc4b0', 2)
      })
      const [q, t] = [e.frame.map([5.1, 7.4]), e.frame.map([-0.33, 7.4])]
      along(k, q, t, (run) => {
        for (const y of [4.7, 7.6]) sashIn(k, run * 0.42, y, 0.95, 1.5, 2, 0.06)
      })
    })
    return true
  },
}
export default model
