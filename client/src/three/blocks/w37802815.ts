import { onEdge } from '../regional/gwydirParts'
import {
  archedWindow,
  black,
  drain,
  front,
  gableBoards,
  inYard,
  letterBox,
  north,
  oldTile,
  outer,
  outside,
  ridgeLine,
  run,
  skylight,
  slates,
  windowAt,
  yardDoor,
  type Dormer,
} from '../regional/sturtonYardParts'
import type { BuildingDetail } from './types'

// North range of The Courtyard, street end: a loft window under a boarded
// gable, one arched window and the glass door beside the flat block. Seen in
// the letting brochures named in sturtonYardParts.ts. The windows of the gable
// and of the north side come from the floor plans.
const from = 23.72,
  to = 34.62
const loft: Dormer = {
  at: 25.78,
  half: 0.62,
  reach: 1.06,
  apex: 6.46,
  foot: 5.35,
  tile: oldTile,
  boarded: 5.14,
}
const model: BuildingDetail = {
  id: 'w37802815',
  name: 'The Courtyard, north range at the street end',
  partOf: 'w37802809',
  tenantUnverified: true,
  view: [1556.8, 259.6, 1558.7, 250, 3],
  mass(k, building) {
    inYard(k, building, (s) => {
      const yardSide = run('south', 5.05, from, to)
      front(
        k,
        s,
        yardSide,
        {
          eaves: north.eaves,
          rise: north.rise,
          dormers: [loft],
          items: [
            archedWindow(23.84, 25.14, 1.19, 2.48, 3.04),
            windowAt(25.3, 26.26, 4.2, 5.12),
            windowAt(27.46, 28.7, 1.21, 2.13),
            yardDoor(30.1, 31.22, 2.04, { hinge: 1 }),
          ],
        },
        (x) => {
          const low = outside(s, yardSide, 28)
          drain(k, x(29.5), low, 4.62)
          letterBox(k, x(29.82), low + 1)
          // Twin lamps with their cable, a bell box and an oval lamp.
          for (const u of [28.08, 28.36]) k.box(x(u), 3.72, 0.12, 0.16, 0.34, 0.18, black)
          k.rod(x(28.6), 3.6, 0.03, x(28.6), low + 0.2, 0.03, 0.016, '#d8dcdc', 4)
          k.rod(x(25.3), 3.5, 0.02, x(28), 3.5, 0.02, 0.012, '#d3d8d8', 4)
          k.cyl(x(30.6), 4.32, 0.07, 0.13, 0.1, 0.1, '#27303a', 6, Math.PI / 2)
          k.cyl(x(33.9), 4.34, 0.08, 0.15, 0.17, 0.14, '#e8dfb4', 10, Math.PI / 2)
          k.box(x(25.78), 5.34, 0.12, 0.24, 0.08, 0.12, '#33383b')
          for (const u of [28.05, 31.45]) skylight(k, x(u), 1.15, north, 1.3, 0.95, '#3d3a37')
        }
      )
      const back = run('north', 0, from, to)
      front(k, s, back, {
        eaves: north.eaves,
        coats: [outer],
        items: [windowAt(27.8, 29.6, 1.2, 2.2)],
      })
      const top = north.eaves + north.rise * north.span
      const end = run('east', to, 0, 5.05)
      front(k, s, end, {
        eaves: north.eaves,
        items: [windowAt(1.5, 2.6, 4.2, 5.3)],
        tops: [
          [0, north.eaves],
          [2.5, top],
          [5.05, north.eaves],
        ],
      })
      onEdge(k, end.p, end.q, (w) => gableBoards(k, w, north.eaves, top, 0.13, 0.17))
      slates(k, s, yardSide, north, oldTile, { gaps: [loft], ends: [0, 0.15] })
      slates(k, s, back, north, oldTile, { ends: [0, 0.15] })
      ridgeLine(k, [from, 2.5], [to + 0.15, 2.5], top, '#5c5047')
    })
    return true
  },
}
export default model
