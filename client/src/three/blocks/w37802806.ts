import {
  drain,
  front,
  inYard,
  letterBox,
  outer,
  outside,
  ridgeLine,
  run,
  skylight,
  slates,
  windowAt,
  yardDoor,
} from '../regional/sturtonYardParts'
import { darkTile, south, southWalls } from '../regional/sturtonYardSouth'
import type { BuildingDetail } from './types'

// South range of The Courtyard, west part: four pairs of dark casements and a
// glass door in a low white wall, from the west range to the bay set back.
// Sources are in sturtonYardSouth.ts. The south side is not on a photograph.
const { west: from, party: to } = southWalls
const model: BuildingDetail = {
  id: 'w37802806',
  name: 'The Courtyard, south range with the glass door',
  partOf: 'w37802809',
  tenantUnverified: true,
  view: [1548, 263.2, 1542.5, 267.5, 1.9],
  mass(k, building) {
    inYard(k, building, (s) => {
      const yardSide = run('north', southWalls.north, from, to)
      front(
        k,
        s,
        yardSide,
        {
          eaves: south.eaves,
          items: [
            windowAt(6.05, 7.78, 1, 2.08),
            windowAt(9.75, 11.48, 1, 2.08),
            yardDoor(13.4, 14.3, 2.06, { hinge: -1 }),
            windowAt(15.36, 17.09, 1, 2.08),
            windowAt(18.2, 19.93, 1, 2.08),
          ],
        },
        (x) => {
          const low = outside(s, yardSide, 14)
          for (const u of [8.7, 14.85]) drain(k, x(u), outside(s, yardSide, u), 3.36)
          letterBox(k, x(13.05), low + 1.1)
          k.box(x(13.85), 2.3, 0.05, 0.28, 0.08, 0.09, '#eceeed')
          // Air bricks near the ground.
          for (const u of [6.9, 10.6, 16.2, 19]) k.box(x(u), low + 0.42, 0.006, 0.22, 0.14, 0.012, '#8a979c')
          skylight(k, x(10.6), 1.5, south, 1, 1.05, '#3d3a37')
        }
      )
      const back = run('south', southWalls.south, from, to)
      front(k, s, back, { eaves: south.eaves, coats: [outer] })
      slates(k, s, yardSide, south, darkTile)
      slates(k, s, back, south, darkTile)
      const middle = southWalls.north + south.span
      ridgeLine(k, [from, middle], [to, middle], south.eaves + south.rise * south.span, '#3f3b38')
    })
    return true
  },
}
export default model
