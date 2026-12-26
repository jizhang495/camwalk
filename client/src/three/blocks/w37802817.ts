import { door, onEdge, verge } from '../regional/gwydirParts'
import { drain, inYard, outside, run, type Item } from '../regional/sturtonYardParts'
import {
  arch,
  eastFront,
  eastWall,
  eaves,
  gaultFront,
  houseSlope,
  houseWall,
  pairOf,
  ridgeAt,
  sashAt,
  top,
} from '../regional/sturtonYardHouse'
import { paintEntrance } from '../regional/sturtonYardGate'
import type { BuildingDetail } from './types'

// No. 19A Sturton Street, the street half of the south house, with the gate of
// The Courtyard beside it. The gable to the gate was seen on 12 September 2021.
// The door and windows to the street follow the measured plan, their style is
// an estimate. Sources are in sturtonYardHouse.ts.
const party = 11.8,
  south = 17.1
const entrance: Item = {
  from: 15.86,
  to: 16.84,
  top: 2.72,
  deep: 0.14,
  arch: 0.1,
  paint: (k, o) => {
    door(k, o, { paint: '#2f3f4d', over: 0.5, step: '#a9a397' })
    arch(k, o, 0.1)
  },
}
const model: BuildingDetail = {
  id: 'w37802817',
  name: '19A Sturton Street',
  partOf: 'w37802818',
  tenantUnverified: true,
  view: [1581.8, 267.8, 1577.1, 261.6, 3.4],
  mass(k, building) {
    inYard(k, building, (s) => {
      const street = eastFront(party, south)
      houseWall(
        k,
        s,
        street,
        gaultFront,
        [...pairOf(12.1, 14.35, 3.42, 5), sashAt(12.4, 13.8, 0.86, 2.6, 0.5), entrance],
        {},
        (x) => drain(k, x(14.75), outside(s, street, 14.7), eaves - 0.2)
      )
      const [a, b] = [ridgeAt(south), eastWall(south)]
      const gable = run('south', south, a, b)
      houseWall(k, s, gable, gaultFront, [], {
        tops: [
          [a, top],
          [b, eaves],
        ],
      })
      onEdge(k, gable.p, gable.q, (w) =>
        verge(
          k,
          [
            [0, top + 0.01],
            [w + 0.14, eaves - 0.07],
          ],
          0.03,
          '#3a3b3d',
          0.1,
          0.08
        )
      )
      houseSlope(k, s, eastWall, ridgeAt, party, south, top, [0, 0.07])
    })
    if (k.scope === 'district') paintEntrance(k, building)
    return true
  },
}
export default model
