import type { Vec2 } from '../../geo'
import { onEdge, slope, verge } from '../regional/gwydirParts'
import { black, drain, front, inYard, oldTile, outside, plainDoor, run } from '../regional/sturtonYardParts'
import {
  cream,
  eaves,
  gaultFront,
  houseRidge,
  houseSlope,
  houseWall,
  ridgeAt,
  sashAt,
  soilPipe,
  steppedStack,
  top,
  westFront,
  westWall,
} from '../regional/sturtonYardHouse'
import { annexe } from '../regional/sturtonYardPlan'
import type { BuildingDetail } from './types'

// No. 19 Sturton Street, the yard half of the south house: four sashes under
// pink arches, the fat soil pipe at the corner, half of the wide gable and the
// tiled lean-to with its black door. Sources are in sturtonYardHouse.ts.
const party = 11.8,
  south = 17.1
const model: BuildingDetail = {
  id: 'w48204296',
  name: '19 Sturton Street',
  partOf: 'w37802818',
  tenantUnverified: true,
  view: [1559.7, 264.4, 1568.6, 261.2, 3.2],
  mass(k, building) {
    inYard(k, building, (s) => {
      const yardSide = westFront(party, south)
      houseWall(
        k,
        s,
        yardSide,
        cream,
        [
          sashAt(12.25, 13.2, 3.42, 5),
          sashAt(15.1, 16.1, 3.42, 5, undefined, 'glass:#9db0ba'),
          sashAt(12.36, 13.02, 0.92, 2.56),
          sashAt(14.5, 15.6, 0.76, 2.56, undefined, 'glass:#566d82'),
        ],
        {},
        (x) => {
          soilPipe(k, x(16.62), outside(s, yardSide, 16.6))
          k.box(x(14.6), 5.44, 0.05, 0.24, 0.2, 0.1, '#ddd6c4')
          k.box(x(14.98), 5.3, 0.01, 0.2, 0.2, 0.02, '#a9a596')
        }
      )
      const [a, b] = [westWall(south), ridgeAt(south)]
      const gable = run('south', south, a, b)
      houseWall(k, s, gable, gaultFront, [sashAt(41.2, 41.9, 3.5, 5.02)], {
        tops: [
          [a, eaves],
          [b, top],
        ],
      })
      onEdge(k, gable.p, gable.q, (w) =>
        verge(
          k,
          [
            [-0.14, eaves - 0.07],
            [w, top + 0.01],
          ],
          0.03,
          '#3a3b3d',
          0.1,
          0.08
        )
      )
      houseSlope(k, s, westWall, ridgeAt, party, south, top, [0, 0.07])
      houseRidge(k, party, south + 0.07)
      steppedStack(k, [39.4, 16.66], 0.86, 0.6, 6.4)

      // Lean-to under the string course.
      const { west, east, south: line } = annexe,
        [low, high] = [2.35, 3.14]
      const foot = run('south', line, west, east)
      front(k, s, foot, { eaves: low, coats: [gaultFront] }, (x) => {
        drain(k, x(38.05), outside(s, foot, 38), low - 0.1)
        k.box((x(west) + x(east)) / 2, low - 0.1, 0.12, east - west + 0.1, 0.12, 0.22, black)
      })
      const tops = (from: number, to: number): Vec2[] => [
        [from, high],
        [to, low],
      ]
      front(k, s, run('west', west, south, line), {
        eaves: high,
        coats: [gaultFront],
        tops: tops(south, line),
        items: [plainDoor(17.34, 18.2, 2.16, '#23282c', -1)],
      })
      front(k, s, run('east', east, south, line), { eaves: high, coats: [gaultFront], tops: tops(south, line) })
      slope(
        k,
        s,
        [
          [west - 0.08, low - 0.12, line + 0.2],
          [east + 0.08, low - 0.12, line + 0.2],
          [east + 0.08, high, south],
          [west - 0.08, high, south],
        ],
        oldTile,
        low
      )
      k.box((west + east) / 2, high + 0.02, south + 0.03, east - west, 0.1, 0.05, '#8a9a80')
    })
    return true
  },
}
export default model
