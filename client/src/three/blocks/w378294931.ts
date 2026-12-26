import type { Kit } from '../kit'
import { entrance, gault, oldGault, plainHouse, sashes, slates } from '../regional/castleStreetHouses'
import { onFront, stack, type Site } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// Small house on St Peter's Street behind the Castle Street pair. No photograph of
// it was found. Its size and roof are measured in the Environment Agency 1 m survey
// of 11 December 2019. Walls, windows and door are estimates in the manner of the
// gault houses beside it.
function house(k: Kit, s: Site) {
  const w = s.width,
    y = s.grade(w / 2, 0.5)
  plainHouse(k, s, [0, w], {
    deep: 6.75,
    eaves: y + 5.2,
    ridge: y + 7.8,
    bands: [[99, gault]],
    roof: slates,
    front: [
      entrance(1.05, 0.9, y + 2.35, '#3d4f45', { over: 0.32 }),
      sashes(3.35, 1.05, y + 0.85, y + 2.35, { lights: 2, rows: 1 }),
      sashes(1.1, 0.9, y + 3.35, y + 4.7, { lights: 2, rows: 1 }),
      sashes(3.6, 0.9, y + 3.35, y + 4.7, { lights: 2, rows: 1 }),
    ],
    behind: [1.3, 3.6].flatMap((x) => [
      sashes(x, 0.9, y + 0.95, y + 2.2, { lights: 2, rows: 1 }),
      sashes(x, 0.9, y + 3.35, y + 4.6, { lights: 2, rows: 1 }),
    ]),
  })
  stack(k, { x: 0.35, z: -3.4, long: 0.85, low: y + 6.9, top: y + 8.9, pots: 2, brick: oldGault })
}

export default {
  id: 'w378294931',
  name: 'House behind Bell’s Court',
  partOf: 'w192232959',
  view: [-306.6, -843.4, -300.2, -847.5, 3],
  mass: (k, b) => {
    onFront(k, b, 3, (s) => house(k, s))
    return true
  },
} satisfies BuildingDetail
