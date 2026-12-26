import { drawPiers, finish, flatRoof, inFrame, onSide, paintFront, soffit } from '../regional/sidgwickRaised'
import { eastCourt } from '../regional/sidgwickRaisedCourt'
import { courtLevel, plan, wings, type Wing } from '../regional/sidgwickRaisedPlan'
import { hexagonalHall, reception } from '../regional/sidgwickRaisedRooms'
import { terrainHeight } from '@camwalk/shared'
import type { BuildingDetail } from './types'

// East wing of the Raised Faculty Building with the reception under it and the
// hexagonal hall beside it. The court front follows the photographs of 2017. No
// photograph of the east front or of the hall was found, so both are estimates on
// the outline and the surveyed heights. Sources are listed in w26378136.ts.
// https://manchesterhistory.net/architecture/1940/raisedbuilding.html
const wing = wings.east,
  whole = { id: wing.id, at: [0, 0], yaw: 0, long: 0, deep: 0, bays: 1 } satisfies Wing
/** The hall starts here on the east front, measured from the south. */
const neck = 28.1,
  lap = 0.3

export default {
  id: 'w164110937',
  name: 'Raised Faculty Building, east wing',
  partOf: 'w26378136',
  view: [-569, 304, -544.4, 302, 6],
  mass(k, site) {
    inFrame(k, site, wing, () => {
      // Three pairs of windows in three lights, in two rows.
      onSide(k, wing, 'front', (w) =>
        paintFront(k, w, {
          ends: [-1, -1],
          windows: [3.4, 7.5, 15, 19.1, 26.6, 30.7].flatMap((x) => [
            { x, row: 'low' as const, kind: 'triple' as const },
            { x, row: 'mid' as const, kind: 'triple' as const },
          ]),
          strip: [{ from: 2.2, to: w - 2.2, sill: 10.15 }],
          panes: finish.curtains,
          joints: [11.25, 22.85],
        })
      )
      onSide(k, wing, 'back', () =>
        paintFront(k, neck, {
          // The wing is not quite square to the south wing and reaches into it here.
          from: -lap,
          ends: [0, 0],
          windows: Array.from({ length: 6 }, (_, i) => 3.2 + i * 4.12).flatMap((x) => [
            { x, row: 'low' as const },
            { x, row: 'mid' as const },
          ]),
          strip: [{ from: 1.1, to: neck - 1.6, sill: 10.95 }],
        })
      )
      const out = 0.35
      flatRoof(k, wing, [
        [0, out],
        [wing.long, out],
        [wing.long + lap, -wing.deep - out],
        [wing.long - neck, -wing.deep - out],
        [wing.long - neck, -wing.deep],
        [0, -wing.deep],
      ])
      soffit(k, wing, [0, 0])
      drawPiers(k, 'east', wing)
      reception(k)
    })
    inFrame(k, site, whole, () => {
      const low = k.scope === 'building' ? -0.12 : terrainHeight(...plan(81.8, 12)) - courtLevel - 0.35
      hexagonalHall(k, low)
    })
    eastCourt(k)
    return true
  },
} satisfies BuildingDetail
