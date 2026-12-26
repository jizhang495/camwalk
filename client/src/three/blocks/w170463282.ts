import type { Vec2 } from '../../geo'
import { plane, soldiers } from '../regional/catharineParts'
import { gutter, leaf, pane, shell, verge } from '../regional/coleridgeVillasParts'
import { lavatories as plan } from '../regional/coleridgeVillasPlan'
import { onFront, ridge, type Bands } from '../regional/gwydirParts'
import { coat, dim, sheet } from '../regional/homeFinish'
import { at, soffit } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// Lavatories on the recreation ground beside Coleridge Road, a low brick house under brown tiles.
//   https://www.geograph.org.uk/photo/4807665 (John Sutton, 28 January 2016, CC BY-SA 2.0)
// The picture shows the south gable and a green door in the east wall behind the trees. Eaves and
// ridge come from the height survey of 2019. All other openings are estimates, and no sign is shown
// because none can be read.
const { wide, deep, entry } = plan,
  brick = coat('brick:#8c5c4a'),
  soldier = coat('brick:#7f4936'),
  tiles = coat('plain:#7a5b49'),
  white = '#e9e7df',
  green = '#6f9a80'
const eaves = 2.85,
  half = deep / 2,
  top = 4.9,
  pitch = (top - eaves) / half,
  over = 0.55
const bands: Bands = [[99, brick]]
const high = (mid: number, w: number) =>
  pane(mid, w, 2, 2.5, { parts: Math.round(w / 0.9), frame: '#dcdcd4', head: soldier, sill: '#8d8578' })
export default {
  id: plan.id,
  name: 'Lavatories on Coleridge recreation ground',
  view: [1990.6, 1250.6, 1976, 1248.4, 2],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      const gable: Vec2[] = [
        [0, eaves],
        [half, top],
        [deep, eaves],
      ]
      shell(k, s, [0, wide], [0, deep], bands, {
        front: {
          tops: eaves,
          items: [
            leaf(1.6, 0.95, 2.1, '#4d5a52', { lights: 0 }),
            high(4.55, 3.6),
            leaf(8.3, 1.15, 2.4, green, { lights: 0 }),
          ],
        },
        right: { tops: eaves, items: [high(2.4, 1.8), high(5.3, 1.8)] },
        back: { tops: eaves, items: [leaf(2.2, 1, 2.1, green, { lights: 0 }), high(5.8, 3.6)] },
        // South gable with a deep entrance between two doors.
        left: {
          tops: gable,
          items: [
            {
              from: entry.v[0],
              to: entry.v[1],
              top: 2.35,
              deep: entry.deep,
              paint: (kit, o) => {
                sheet(kit, ...entry.v, o.low, 2.35, -entry.deep, '#4a3a32')
                for (const x of [3.3, 4.35]) {
                  kit.box(x, (o.low + 2.1) / 2, -0.86, 0.86, 2.1 - o.low, 0.05, green)
                  kit.box(x, 1, -0.82, 0.05, 0.16, 0.05, '#b9bab4')
                }
                soldiers(kit, 2.65, 5, 2.35, soldier)
              },
            },
          ],
          paint: () => {
            for (let i = 0; i < 6; i++) k.box(half, 3.35 + i * 0.09, 0.02, 0.62, 0.05, 0.03, '#54483f')
            verge(
              k,
              [
                [-over, eaves - over * pitch],
                [half, top],
                [deep + over, eaves - over * pitch],
              ],
              white,
              { z: 0.3, high: 0.2, deep: 0.05 }
            )
          },
        },
      })
      const e = 0.3,
        y = eaves - e * pitch,
        hip = wide - half
      plane(
        k,
        s,
        tiles,
        eaves,
        at([-e, -e], y),
        at([wide + e, -e], y),
        at([hip, half], top),
        at([-e, half], top)
      )
      plane(
        k,
        s,
        tiles,
        eaves,
        at([wide + e, deep + e], y),
        at([-e, deep + e], y),
        at([-e, half], top),
        at([hip, half], top)
      )
      plane(k, s, tiles, eaves, at([wide + e, -e], y), at([wide + e, deep + e], y), at([hip, half], top))
      // Underside of the roof where it hangs over the entrance.
      const under = dim(white, 0.7)
      for (const v of [-e, deep + e]) {
        const ring = [
          at([-e, v], y - 0.03),
          at([0, v], y - 0.03),
          at([0, half], top - 0.03),
          at([-e, half], top - 0.03),
        ]
        soffit(
          k,
          under,
          ...((v < 0 ? ring : ring.reverse()) as [
            (typeof ring)[0],
            (typeof ring)[0],
            (typeof ring)[0],
            (typeof ring)[0],
          ])
        )
      }
      ridge(k, at([-e, half], top), at([hip, half], top), '#6f4f40')
      for (const v of [-e, deep + e]) ridge(k, at([wide + e, v], y), at([hip, half], top), '#6f4f40', 0.08)
      const trim = { trim: white, tint: '#5a5d5c', out: e }
      gutter(k, [0, 0], [wide, 0], eaves, pitch, { ...trim, ends: [e, e] })
      gutter(k, [wide, 0], [wide, deep], eaves, pitch, { ...trim, ends: [e, e] })
      gutter(k, [wide, deep], [0, deep], eaves, pitch, { ...trim, ends: [e, e] })
    })
    return true
  },
} satisfies BuildingDetail
