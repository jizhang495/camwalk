import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, soldiers, type Item } from '../regional/catharineParts'
import { flatHood, gutter, leaf, pane, roofs, shell, verge } from '../regional/coleridgeVillasParts'
import { onFront, type Bands } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// 1A Coleridge Road, small flats at the end of the lane behind the Romsey Town Labour Club. No
// photograph shows it. The Environment Agency survey of 11 December 2019 has one roof that falls
// from 7.9 m at the east wall to 6.4 m at the west wall. Brick, doors and windows are estimates.
const brick = coat('gault:#b9a077'),
  course = coat('gault:#a88e66'),
  metal = coat('zinc:#80878a'),
  walls: Bands = [[99, brick]],
  frame = '#5a6165'
const [long, deep, high, low] = [11.5, 7.85, 7.95, 6.4]
const look = { frame, head: course, sill: '#b5ae9f' }
const upper = (mid: number, w = 1.5): Item => pane(mid, w, 3.85, 5.1, { ...look, parts: w > 1 ? 2 : 1 }),
  ground = (mid: number, w = 1.5): Item => pane(mid, w, 0.95, 2.2, { ...look, parts: w > 1 ? 2 : 1 })

export default {
  id: 'w132702989',
  name: '1A Coleridge Road',
  view: [2119.6, 799.2, 2126.6, 793.4, 3.2],
  wall: '#b9a077',
  roof: '#80878a',
  roofRise: high - low,
  eaves: low,
  mass: (k: Kit, site) => {
    if (site.points.length !== 4) return false
    onFront(k, site, 0, (s) => {
      const fall = (high - low) / deep,
        o = 0.3
      const slope: Vec2[] = [
        [0, high],
        [deep, low],
      ]
      const edge = (line: Vec2[]) => () => verge(k, line, '#d6d6d0', { z: 0.08, high: 0.2, deep: 0.05 })
      shell(k, s, [0, long], [0, deep], walls, {
        front: { tops: high, items: [upper(2.2), upper(5.75, 0.7), upper(9.3), ground(2.2), ground(9.3)] },
        // The club stands against this end up to its own roof.
        right: { tops: slope, items: [], paint: edge(slope) },
        back: {
          tops: low,
          items: [
            upper(2),
            upper(5.75, 0.75),
            upper(9.4),
            ground(2),
            ground(9.4),
            leaf(5.3, 1, 2.15, '#3f4e55', { frame, lights: 1 }),
            pane(6.6, 0.6, 1.15, 2.15, look),
          ],
          paint: (w) => {
            soldiers(k, 0, w, 2.75, course)
            flatHood(k, 4.6, 7.1, 2.32, 0.7, '#c9cac5')
            downpipe(k, w - 0.15, -0.1, low - 0.1, 0.07, '#33383b')
          },
        },
        left: {
          tops: slope.map(([x, y]): Vec2 => [deep - x, y]).reverse(),
          items: [upper(2.2), upper(5.6), ground(2.2), ground(5.6)],
          paint: edge(slope.map(([x, y]): Vec2 => [deep - x, y]).reverse()),
        },
      })
      roofs(k, s, [
        { u: [-0.12, long], v: [-0.12, deep + o], slopes: [[0, -fall, high + 0.02]], paint: metal, eaves: low },
      ])
      for (let i = 1; i < 23; i++) {
        const u = i * 0.5
        k.rod(u, high + 0.05, 0.1, u, low + 0.05 - fall * o, -deep - o, 0.022, '#6f777b', 4)
      }
      k.box(long / 2, high - 0.02, 0.09, long + 0.1, 0.2, 0.06, '#d6d6d0')
      gutter(k, [long, deep], [0, deep], low, fall, { trim: '#d6d6d0', tint: '#33383b', out: o })
    })
    return true
  },
  facade: () => true,
  extra: () => {},
} satisfies BuildingDetail
