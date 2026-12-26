import {
  drawPiers,
  finish,
  flatRoof,
  inFrame,
  onSide,
  paintFront,
  soffit,
  type Window,
} from '../regional/sidgwickRaised'
import { southTerrace } from '../regional/sidgwickRaisedCourt'
import { bay, corner, wings } from '../regional/sidgwickRaisedPlan'
import { cornerRoom, stairHall } from '../regional/sidgwickRaisedRooms'
import type { BuildingDetail } from './types'

// South wing of the Raised Faculty Building, with its terrace. The first thirteen
// bays of this front are read from the photograph of 6 September 2000 and that of
// 14 April 2008. The last five stand behind trees and are an estimate, as is the
// court side. Sources are listed in w26378136.ts.
// https://cambridge2000.com/cambridge2000/html/0009/P9062405.html
// https://www.geograph.org.uk/photo/783137
const wing = wings.south,
  pitch = bay(wing)
const at = (bays: number, row: Window['row'], kind?: Window['kind']): Window => ({ x: bays * pitch, row, kind })
const three = ['low', 'mid', 'top'] as const,
  two = ['low', 'mid'] as const

export default {
  id: 'w164110938',
  name: 'Raised Faculty Building, south wing',
  partOf: 'w26378136',
  view: [-566, 346, -574.5, 330.4, 6],
  mass(k, site) {
    inFrame(k, site, wing, () => {
      onSide(k, wing, 'front', (w) =>
        paintFront(k, w, {
          windows: [
            ...three.map((row) => at(0.56, row)),
            ...[1.5, 2.5].flatMap((n) => two.map((row) => at(n, row))),
            // Small squares and shorter windows below the high library window.
            ...[3.5, 4.5, 5.5].flatMap((n) => [at(n, 'square'), at(n, 'short')]),
            ...[6.5, 7.5, 8.5, 9.4].flatMap((n) => two.map((row) => at(n, row))),
            ...three.flatMap((row) => [
              at(10.5, row),
              ...[11.5, 12.5, 13.5, 14.5].map((n) => at(n, row, 'wide')),
              at(15.6, row),
            ]),
          ],
          strip: [
            { from: 1.05 * pitch, to: 2.95 * pitch, sill: 11 },
            { from: 2.95 * pitch, to: 5.94 * pitch, sill: 9.48 },
            { from: 5.94 * pitch, to: 9.9 * pitch, sill: 11 },
          ],
          slits: [16.75 * pitch],
          joints: [2.95 * pitch, 5.75 * pitch, 9.92 * pitch, 14 * pitch],
          bars: 'metal:#8d9391',
          panes: finish.curtains,
        })
      )
      onSide(k, wing, 'back', (w) =>
        paintFront(k, w, {
          from: w - corner.south,
          ends: [-1, 1],
          windows: Array.from({ length: 15 }, (_, i) => i + 2.65).flatMap((n) =>
            n > 7 && n < 11 ? [at(n, 'tall')] : two.map((row) => at(n, row))
          ),
          strip: [{ from: 2.6 * pitch, to: 17.4 * pitch, sill: 11 }],
          joints: [7.1 * pitch, 11.15 * pitch],
        })
      )
      onSide(k, wing, 'right', (w) =>
        paintFront(k, w, { ends: [1, 0], windows: three.map((row) => ({ x: w / 2, row })) })
      )
      onSide(k, wing, 'left', (w) => paintFront(k, w, { windows: three.map((row) => ({ x: w / 2, row })) }))
      const [l, r, back, front] = [-0.35, wing.long + 0.35, -wing.deep - 0.35, 0.35]
      flatRoof(k, wing, [
        [l, front],
        [r, front],
        [r, -wing.deep],
        [corner.south - 0.35, -wing.deep],
        [corner.south - 0.35, back],
        [l, back],
      ])
      soffit(k, wing)
      drawPiers(k, 'south', wing)
      stairHall(k)
      cornerRoom(k)
    })
    southTerrace(k)
    return true
  },
} satisfies BuildingDetail
