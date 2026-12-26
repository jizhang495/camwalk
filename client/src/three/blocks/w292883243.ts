import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, soldiers, type Item } from '../regional/catharineParts'
import { leaf, pane, shell, verge } from '../regional/coleridgeVillasParts'
import { brick, tiles } from '../regional/denhamPlace'
import { onFront, type Bands } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { saddle } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// Low house south of Redmond Court. No photograph shows it. The Environment Agency survey of
// 11 December 2019 gives one storey with a ridge along its length. All else is an estimate.
const walls: Bands = [[99, brick]],
  course = coat('brick:#704f41'),
  white = '#eceae3',
  black = '#2a2b2c'
const [long, deep, eaves, top] = [14.23, 8.93, 3.35, 5.3]
const win = (mid: number, w = 1.7): Item =>
  pane(mid, w, 0.95, 2.2, { frame: white, parts: w > 1.3 ? 3 : 2, head: course, sill: '#b7b0a2' })
const line: Vec2[] = [
  [0, eaves],
  [deep / 2, top],
  [deep, eaves],
]

export default {
  id: 'w292883243',
  name: 'Low house beside Redmond Court',
  view: [2048.6, 850.6, 2045.6, 855.7, 2.2],
  wall: '#82604f',
  roof: '#66605a',
  roofRise: top - eaves,
  eaves,
  mass: (k: Kit, site) => {
    if (site.points.length !== 4) return false
    onFront(k, site, 0, (s) => {
      const edge = () =>
        verge(
          k,
          [
            [-0.3, eaves - (0.3 * (top - eaves)) / (deep / 2)],
            [deep / 2, top],
            [deep + 0.3, eaves - (0.3 * (top - eaves)) / (deep / 2)],
          ],
          white,
          { z: 0.09, high: 0.17, deep: 0.05 }
        )
      shell(k, s, [0, long], [0, deep], walls, {
        front: {
          tops: eaves,
          items: [
            win(1.9),
            win(4.9, 1.2),
            leaf(7.1, 1, 2.12, '#41586b', { frame: white, lights: 1, light: 0.3 }),
            win(9.3, 1.2),
            win(12.2),
          ],
          paint: (w) => {
            k.box(7.1, 2.4, 0.4, 1.7, 0.12, 0.8, white)
            k.box(7.1, 2.48, 0.4, 1.76, 0.03, 0.86, '#6d6f6c')
            soldiers(k, 0, w, eaves - 0.42, course)
            for (const x of [0.12, w - 0.12]) downpipe(k, x, -0.1, eaves - 0.15, 0.07, black)
          },
        },
        right: { tops: line, items: [win(4.4, 1.2)], paint: edge },
        back: {
          tops: eaves,
          items: [
            win(2.2),
            win(5.6, 1.2),
            leaf(8, 1.7, 2.15, '#eceae3', { frame: white, lights: 2, light: 0.5 }),
            win(11.7),
          ],
        },
        left: { tops: line, items: [win(4.4, 1.2)], paint: edge },
      })
      saddle(k, s, {
        u: [0, long],
        v: [0, deep],
        eaves,
        ridge: top,
        out: 0.3,
        ends: [0.12, 0.12],
        paint: tiles,
        crest: true,
        trim: white,
        gutter: black,
      })
    })
    return true
  },
  facade: () => true,
  extra: () => {},
} satisfies BuildingDetail
