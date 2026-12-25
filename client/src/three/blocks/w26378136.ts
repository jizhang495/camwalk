import {
  drawPiers,
  flatRoof,
  inFrame,
  onSide,
  paintFront,
  soffit,
  type Window,
} from '../regional/sidgwickRaised'
import { northCourt } from '../regional/sidgwickRaisedCourt'
import { bay, corner, wings } from '../regional/sidgwickRaisedPlan'
import { northHall, openStair } from '../regional/sidgwickRaisedRooms'
import type { BuildingDetail } from './types'

// Raised Faculty Building, Sidgwick Site, by Casson, Conder and Partners, about 1956
// to 1961, Grade II (1126006). Three wings of Portland stone stand on concrete piers
// round a court. This is the north wing, with the podium and the lawn. The east wing
// is w164110937 and the south wing w164110938.
//
// 6 September 2000, south front from the west, the source of the window rhythm:
// https://cambridge2000.com/cambridge2000/html/0009/P9062405.html
// 17 June 2000, west end of the south front above its steps:
// https://cambridge2000.com/cambridge2000/html/0006/P6171352.html
// 14 April 2008, south front from the car park: https://www.geograph.org.uk/photo/783137
// 2017, court, soffit, piers and seats:
// https://manchesterhistory.net/architecture/1940/raisedbuilding.html
// 15 September 2018, east end of the north front and the steps:
// https://commons.wikimedia.org/wiki/File:Cmglee_Cambridge_University_Faculty_of_Law.jpg
// West part of the north front, date not given:
// https://commons.wikimedia.org/wiki/File:Law_Faculty_University_of_Cambridge.jpg
//
// The camera of the first photograph was solved from its window grid. Together with
// the surveyed roof at 12.7 m it gives a bay of 4.1 m and piers two bays apart.
const wing = wings.north,
  pitch = bay(wing)
const at = (bays: number, row: Window['row'], kind?: Window['kind']): Window => ({ x: bays * pitch, row, kind })
const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i)

export default {
  id: 'w26378136',
  name: 'Raised Faculty Building',
  view: [-590, 266.5, -577, 281, 7],
  mass(k, site) {
    inFrame(k, site, wing, () => {
      // Court front, from the west. Four library windows are two storeys high.
      onSide(k, wing, 'front', (w) =>
        paintFront(k, w, {
          to: corner.north,
          ends: [1, -1],
          windows: [
            ...[1.2, 2.2, 3.2].map((n) => at(n, 'mid')),
            ...[4.23, 5.23, 6.23, 7.23].map((n) => at(n, 'tall')),
            ...range(8, 15).flatMap((n) => [at(n + 0.35, 'low'), at(n + 0.35, 'mid')]),
          ],
          strip: [{ from: 0.6 * pitch, to: 15.55 * pitch, sill: 11.1 }],
          joints: [3.72 * pitch, 7.75 * pitch, 11.85 * pitch],
        })
      )
      // North front, from the east. The reading rooms drop below the strip in three places.
      const deep = (from: number, to: number) => ({
          from: from * pitch,
          to: to * pitch,
          sill: 7.3,
          rail: 8.95,
        }),
        high = (from: number, to: number) => ({ from: from * pitch, to: to * pitch, sill: 9.45 })
      onSide(k, wing, 'back', (w) =>
        paintFront(k, w, {
          windows: [
            ...(['low', 'mid', 'top'] as const).flatMap((row) => [
              at(2.25, row),
              at(3.23, row, 'wide'),
              at(4.25, row, 'wide'),
            ]),
            ...range(5, 17).map((n) => at(n + 0.25, 'low')),
          ],
          strip: [
            deep(4.97, 6.85),
            high(6.85, 9),
            deep(9, 10.85),
            high(10.85, 13),
            deep(13, 14.85),
            high(14.85, 17.3),
          ],
          slits: [4.27],
          joints: [4.75 * pitch, 8.75 * pitch, 12.75 * pitch],
        })
      )
      onSide(k, wing, 'right', (w) =>
        paintFront(k, w, {
          ends: [0, 1],
          windows: (['low', 'mid', 'top'] as const).map((row) => ({ x: w * 0.62, row })),
        })
      )
      onSide(k, wing, 'left', (w) =>
        paintFront(k, w, {
          windows: (['low', 'mid', 'top'] as const).map((row) => ({ x: w / 2, row })),
        })
      )
      const [l, r, back, front] = [-0.35, wing.long + 0.35, -wing.deep - 0.35, 0.35]
      flatRoof(k, wing, [
        [l, front],
        [corner.north - 0.35, front],
        [corner.north - 0.35, 0],
        [r, 0],
        [r, back],
        [l, back],
      ])
      soffit(k, wing)
      drawPiers(k, 'north', wing)
      northHall(k)
      openStair(k)
    })
    northCourt(k)
    return true
  },
} satisfies BuildingDetail
