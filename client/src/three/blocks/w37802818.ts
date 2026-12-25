import { onEdge } from '../regional/gwydirParts'
import { drain, inYard, outside, plainDoor, run, windowAt } from '../regional/sturtonYardParts'
import {
  backWall,
  brown,
  cream,
  eastFront,
  eastWall,
  eaves,
  gaultFront,
  houseRidge,
  houseSlope,
  houseWall,
  pairOf,
  ridgeAt,
  sashAt,
  steppedStack,
  top,
  westFront,
  westWall,
} from '../regional/sturtonYardHouse'
import { backCourt, whiteBlock } from '../regional/sturtonYardBlock'
import { link } from '../regional/sturtonYardPlan'
import type { BuildingDetail } from './types'

// No. 21 Sturton Street: the north half of the pair, with its narrower back
// part of brown brick, and the white offices which join it to the yard. Sources
// and estimates are in sturtonYardHouse.ts and sturtonYardBlock.ts. The front
// corner beside No. 23 was seen on 12 September 2021 at
// https://capturingcambridge.org/sturton-town/sturton-street/23-sturton-street/
const step = 5,
  party = 11.8,
  back = 7.85,
  backRidge = (v: number) => eastWall(v) - 3.4
const model: BuildingDetail = {
  id: 'w37802818',
  name: '19 to 21 Sturton Street',
  aliases: ['21 Sturton Street'],
  tenantUnverified: true,
  view: [1556.6, 264, 1569.9, 255.5, 3.4],
  mass(k, building) {
    inYard(k, building, (s) => {
      // Yard front over the flat block.
      const yardSide = westFront(step, party)
      houseWall(
        k,
        s,
        yardSide,
        cream,
        [
          windowAt(6.05, 6.8, 3.42, 5.32, {
            frame: '#dddcd5',
            parts: 1,
            sill: 'white',
            pane: '#6f8795',
          }),
          sashAt(9, 10, 3.42, 5),
        ],
        { base: 2.4 },
        (x) => {
          drain(k, x(10.32), 2.9, eaves - 0.2)
          k.box(x(10.95), 5.42, 0.05, 0.2, 0.2, 0.1, '#e4e2da')
        }
      )
      // Street front of both parts.
      const street = eastFront(0, party)
      houseWall(
        k,
        s,
        street,
        gaultFront,
        [
          ...pairOf(1.6, 3.7, 3.42, 5),
          ...pairOf(7.8, 10.1, 3.42, 5),
          ...pairOf(1.4, 3.65, 0.86, 2.6),
          ...pairOf(7.7, 10.1, 0.86, 2.6),
        ],
        {},
        (x) => {
          drain(k, x(0.22), outside(s, street, 0.3), eaves - 0.2)
          drain(k, x(11.7), outside(s, street, 11.7), eaves - 0.2)
        }
      )
      // Closed gable to the north, and the wall where the house gets wider.
      const end = run('north', 0, backWall(0), eastWall(0))
      houseWall(k, s, end, brown, [], {
        bands: [],
        tops: [
          [backWall(0), eaves],
          [backRidge(0), back],
          [eastWall(0), eaves],
        ],
      })
      const wide = run('north', step, westWall(step), eastWall(step))
      houseWall(k, s, wide, cream, [], {
        bands: [],
        base: 2.4,
        tops: [
          [westWall(step), eaves],
          [ridgeAt(step), top],
          [eastWall(step), eaves],
        ],
      })
      const rear = run('west', [backWall(0), backWall(step)], 0, step)
      houseWall(k, s, rear, brown, [sashAt(0.55, 1.35, 3.4, 4.9), plainDoor(2.05, 2.9, 2.05, '#e7e6df')], {
        bands: [],
      })
      onEdge(k, rear.p, rear.q, () => {
        // Door to the flat roof of the link.
        const at = rear.x(3.95)
        k.box(at, link.top + 1.06, 0.02, 0.86, 2.02, 0.06, '#e7e6df')
        k.box(at, link.top + 1.45, 0.045, 0.6, 1, 0.03, 'glass:#5d6d77')
      })

      houseSlope(k, s, westWall, ridgeAt, step, party, top, [0.06, 0])
      houseSlope(k, s, eastWall, ridgeAt, step, party, top)
      // The front slope of the back part is the foot of the same plane.
      houseSlope(k, s, eastWall, backRidge, 0, step, back, [0.06, 0])
      houseSlope(k, s, backWall, backRidge, 0, step + 0.02, back, [0.06, 0])
      houseRidge(k, step - 0.06, party)
      houseRidge(k, -0.06, step, back, backRidge)
      steppedStack(k, [41.25, 11.1], 1.9, 0.98, 6.6)

      whiteBlock(k, s)
      backCourt(k, s)
    })
    return true
  },
}
export default model
