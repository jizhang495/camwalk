import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { flatDormer } from '../regional/bridgeLaneParts'
import {
  board,
  flags,
  gault,
  hood,
  iron,
  lead,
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
import { plate, rect } from '../regional/magdaleneRiver'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 14 and 15 St John's Street: off-white render, four sashes a floor with hoods
// on consoles, a dentil cornice and four lead dormers in a tile mansard.
// https://historicengland.org.uk/listing/the-list/list-entry/1331918
// https://commons.wikimedia.org/wiki/File:14_And_15,_St_John%27s_Street.jpg (Magnus Manske, not dated)
// https://commons.wikimedia.org/wiki/File:Cambridge_-_St_John%27s_Street_-_View_SSW_from_Bridge_Street.jpg (12 September 2010)
const render = 'matte:#e4dcd0',
  dark = 'enamel:#747b7f'

const model: BuildingDetail = {
  id: 'w1288738593',
  name: '14 and 15 St John’s Street',
  view: [52.4, -473.6, 57.4, -467.1, 4.6],
  wall: render,
  roof: 'slate:#b89c86',
  eaves: 9.2,
  roofRise: 2.6,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 5) return false
    const e = shell(k, site, 3),
      { a, b, w, foot, low } = e,
      head = 2.62,
      top = 3.55
    const section: Vec2[] = [
      [-0.05, 9.1],
      [1.35, 11.35],
      [2.2, 11.85],
      [6.5, 10.3],
    ]
    flags(k, a, b, 2.4)
    k.at(0, e.street, 0, 0, () => {
      terraceShell(k, site, e, {
        section,
        roof: 'slate:#b89c86',
        gable: gault,
        back: gault,
        left: p[2],
        right: p[0],
        yard: 2.7,
      })
      along(k, a, b, () => {
        plate(k, rect(0, 3.4, w, 9), [], render)
        // Cornice with its dentils and the lead gutter over it.
        k.box(w / 2, 8.62, 0.03, w, 0.14, 0.07, white)
        for (let s = 0.09; s < w; s += 0.17) k.box(s, 8.745, 0.08, 0.09, 0.11, 0.12, white)
        k.box(w / 2, 8.86, 0.1, w, 0.12, 0.26, white)
        k.box(w / 2, 8.96, 0.15, w, 0.09, 0.36, white)
        k.box(w / 2, 9.08, 0.12, w, 0.16, 0.42, lead)
        k.box(w / 2, 8.76, 0.01, w, 0.18, 0.05, white)
        for (const x of [1.42, 4.2, 6.98, 9.76]) {
          sashIn(k, x, 4.52, 1.02, 1.66, 3)
          hood(k, x, 5.44, 1.5, 0.48)
          sashIn(k, x, 6.98, 1.02, 1.6, 3, 0.11)
          flatDormer(k, x, 9.5, -0.42, 1.12, 1.42, 1.6, lead, 3)
        }
        // The shopfront, unlettered: both names on the photographs are older.
        post(k, 0.16, 0.32, low, foot(0.16), head, dark)
        streetWindow(k, 1.32, 2.0, 2, {
          low,
          ground: foot(1.3),
          sill: foot(1.3) + 0.55,
          head,
          paint: dark,
          inside: 'fashion',
          seed: 2,
        })
        recess(k, 2.95, 1.26, { low, ground: foot(2.95), head, paint: dark, leaves: 1 })
        post(k, 3.68, 0.2, low, foot(3.7), head, dark)
        for (const [l, r, n, seed] of [
          [3.78, 5.4, 1, 4],
          [5.4, 7.6, 1, 7],
          [7.6, 9.75, 1, 3],
        ])
          streetWindow(k, (l + r) / 2, r - l, n, {
            low,
            ground: foot(l),
            sill: foot(l) + 0.55,
            head,
            paint: dark,
            inside: 'fashion',
            seed,
          })
        recess(k, 10.32, 1.14, {
          low,
          ground: foot(10.3),
          head,
          paint: dark,
          solid: true,
          leaf: 'enamel:#666d71',
        })
        post(k, (10.89 + w) / 2, w - 10.89, low, foot(11), head, dark)
        board(k, 0, w, head, top, dark)
        for (const x of [0.16, 3.68, 5.4, w - 0.16]) scroll(k, x, top - 0.1, 0.62, 0.14, 0.24, dark)
        k.box(w - 0.16, top + 0.12, 0.16, 0.34, 0.22, 0.34, dark)
        // Black bracket of the hanging sign, without its board.
        k.rod(5.6, 5.1, 0, 5.6, 5.1, 0.85, 0.016, iron, 6)
        k.rod(5.6, 4.75, 0, 5.6, 5.08, 0.6, 0.01, iron, 5)
        // Stacks on both party walls.
        stack(k, 0.42, -3.3, 0.6, 1.5, 9.5, 13.3, 'stock:#cdc4b0', 3)
        stack(k, w - 0.62, -4.3, 0.62, 2.3, 9.5, 13.9, 'stock:#cdc4b0', 5)
        rainpipe(k, 0.1, 3.7, 8.6, white, 0.08)
      })
      // Windows to the yard, estimated.
      const [q, t] = [e.frame.map([10.55, 6.5]), e.frame.map([0.31, 6.5])]
      along(k, q, t, (run) => {
        for (const y of [4.7, 7.3])
          for (const x of [run * 0.25, run * 0.72]) sashIn(k, x, y, 0.95, 1.5, 3, 0.07)
      })
    })
    return true
  },
}
export default model
