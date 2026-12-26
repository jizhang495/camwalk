import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { flags, kerbside } from '../regional/castleEndGround'
import { gutter, pale, plainHouse, red, slates } from '../regional/castleStreetHouses'
import { course, soldiers, type Item } from '../regional/catharineParts'
import { lights, onFront, sill, type Opening } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// 26 to 32 Castle Street, a narrow block of three floors from the late twentieth
// century in pale brick, with red bricks on end over the windows.
// Seen: https://www.geograph.org.uk/photo/3969303 (15 March 2014, the left part of
// the front) and https://www.geograph.org.uk/photo/2838483 (March 2012, from above).
// Measured: roof in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the right half of the front, the door and the back.
const frame = '#4a3d35',
  cast = '#c9bda4'
export const modern = (at: number, w: number, low: number, top: number, parts = 1): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.08,
  paint: (k: Kit, o: Opening) => {
    lights(k, o, { frame, parts, transom: low + (top - low) * 0.45 })
    if (parts > 1) k.box(o.x, (low + top) / 2, -0.02, 0.17, top - low, 0.16, cast)
    soldiers(k, o.x - w / 2 - 0.12, o.x + w / 2 + 0.12, top, red, { high: 0.24 })
    sill(k, o, cast, 0.06)
  },
})

export default {
  id: 'w146204615',
  name: '26 to 32 Castle Street',
  view: [-265.4, -863.4, -259.4, -869.7, 5.2],
  mass: (k, b) => {
    onFront(k, b, 3, (s) => {
      const w = s.width,
        y = s.grade(w / 2, 0.5),
        eaves = y + 9.7,
        deep = 8.9
      plainHouse(
        k,
        s,
        [0, w],
        {
          deep,
          eaves,
          ridge: y + 12.65,
          back: 4,
          rear: y + 8.6,
          bands: [[99, pale]],
          roof: slates,
          front: [
            modern(1.55, 1.7, y + 0.8, y + 2.55, 2),
            {
              from: 3.0,
              to: 3.95,
              top: y + 2.3,
              deep: 0.5,
              paint: (kit, o) => lights(kit, o, { frame, parts: 1, transom: y + 2.02 }),
            },
            modern(5.05, 1.3, y + 0.8, y + 2.55),
            ...[1.45, 4.75].flatMap((x) => [
              modern(x, 1.1, y + 3.75, y + 5.35),
              modern(x, 1.1, y + 6.75, y + 8.35),
            ]),
          ],
          behind: [1.6, 4.5].flatMap((x) => [
            modern(x, 1.1, y + 3.75, y + 5.2),
            modern(x, 1.1, y + 6.4, y + 7.7),
          ]),
          left: [modern(4.4, 0.8, y + 9.1, y + 10.2)],
          right: [modern(4.4, 0.8, y + 6.6, y + 8)],
        },
        () => {
          course(k, 0, w, y + 2.86, y + 2.94, red, 0.006)
          k.cyl(w - 0.12, y + 4.8, 0.07, 0.05, 0.05, 9.8, gutter, 7)
        }
      )
      // Low store behind, up to the mapped outline.
      const [p0, p1] = [s.ring[1], s.ring[2]]
      const low = y + 2.9
      const z = (p0[1] + p1[1]) / 2
      k.box(w / 2, low / 2 + y / 2 - 0.4, (z - deep) / 2, w - 0.02, low - y + 0.8, deep + z > 0 ? 0.1 : -(z + deep), pale.tint) // prettier-ignore
      k.box(w / 2, low + 0.04, (z - deep) / 2, w + 0.1, 0.1, -(z + deep) + 0.1, '#8d9296')
    })
    if (k.scope === 'district')
      kerbside(k, [b.points[3], b.points[0]] as Vec2[], ['w148815865', 'w1426200051'], flags, 7)
    return true
  },
} satisfies BuildingDetail
