import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onEdge } from '../regional/gwydirParts'
import {
  black,
  casements,
  drain,
  front,
  gableBoards,
  glazed,
  inYard,
  ledge,
  outer,
  outside,
  ridgeLine,
  run,
  skylight,
  slates,
  windowAt,
} from '../regional/sturtonYardParts'
import { beam, cartOpening, darkTile, recess, south, southWalls } from '../regional/sturtonYardSouth'
import { cabinets } from '../regional/sturtonYardPlan'
import type { BuildingDetail } from './types'

// South range of The Courtyard, street end: a wide cart opening closed with
// rough dark boards between two steel doors, and a bay set back under a white
// beam. Sources are in sturtonYardSouth.ts. The south side is not on a
// photograph.
const { party, east } = southWalls
const recessed: Vec2 = [21.3, 24.85]
/** White meter cupboards against the end wall. */
function cupboards(k: Kit, s: { grade: (u: number, v: number) => number }) {
  for (const { u, v, top } of cabinets) {
    const [x, z] = [(u[0] + u[1]) / 2, (v[0] + v[1]) / 2],
      g = s.grade(u[1], z)
    k.box(x, (g + top) / 2 - 0.05, z, u[1] - u[0], top - g + 0.1, v[1] - v[0], '#cfd4d5')
    k.box(x + 0.02, top + 0.03, z, u[1] - u[0] + 0.08, 0.07, v[1] - v[0] + 0.08, '#8d9294')
    for (const t of [-1, 1])
      k.box(u[1] + 0.012, (g + top) / 2, z + (t * (v[1] - v[0])) / 4, 0.024, top - g - 0.2, 0.52, '#56636b')
  }
}
const model: BuildingDetail = {
  id: 'w37802805',
  name: 'The Courtyard, south range with the cart opening',
  partOf: 'w37802809',
  tenantUnverified: true,
  view: [1552.6, 263.3, 1556.9, 269.3, 1.9],
  mass(k, building) {
    inYard(k, building, (s) => {
      const yardSide = run('north', southWalls.north, party, east)
      front(
        k,
        s,
        yardSide,
        {
          eaves: south.eaves,
          items: [
            recess(...recessed, 3.02, (o) => {
              const at = (u: number) => o.x + o.w / 2 - (u - recessed[0])
              const door = { x: at(21.93), w: 0.86, low: o.low, top: o.low + 2.06 },
                pane = { x: at(23.5), w: 1.5, low: 1, top: 2.1 }
              return {
                holes: [door, pane],
                fill: (kit, deep) => {
                  glazed(kit, { ...door, deep }, 1)
                  casements(kit, { ...pane, deep })
                  ledge(kit, { ...pane, deep }, 'frame')
                },
              }
            }),
            cartOpening(25.92, 30.2, 2.62, [
              [25.98, 26.94],
              [29.2, 30.14],
            ]),
          ],
        },
        (x) => {
          const low = outside(s, yardSide, 25)
          beam(k, x(recessed[0] - 0.1), x(east), 3.08)
          drain(k, x(party + 0.2), low, 3.36)
          // Entry telephone on the pier, small lamps over the boards and the flood lamp at the corner.
          k.box(x(25.4), low + 1.45, 0.09, 0.26, 0.36, 0.17, '#30383d')
          k.box(x(25.4), low + 1.5, 0.18, 0.16, 0.18, 0.012, '#8b9499')
          k.box(x(24.55), 2.32, -0.14, 0.13, 0.17, 0.1, black)
          for (const u of [26.6, 27.6, 28.6]) k.box(x(u), 2.9, 0.06, 0.1, 0.12, 0.1, '#c5cccf')
          k.box(x(30.4), 2.86, 0.2, 0.24, 0.17, 0.07, '#2a2f33', 0.5)
          k.rod(x(30.4), 2.92, 0.02, x(30.4), 2.88, 0.18, 0.02, '#2a2f33', 5)
          k.rod(x(30.5), 3.3, 0.05, x(30.5), 2.66, 0.05, 0.035, black, 6)
          for (const [y, tint] of [
            [1.95, '#c9a03c'],
            [1.2, '#c9a03c'],
          ] as const)
            k.box(x(30.45), low + y, 0.014, 0.15, 0.24, 0.02, tint)
          skylight(k, x(22.9), 1.5, south, 1, 1.05, '#3d3a37')
          skylight(k, x(27.3), 1.5, south, 1, 1.05, '#3d3a37')
        }
      )
      const back = run('south', southWalls.south, party, east)
      front(k, s, back, { eaves: south.eaves, coats: [outer] })
      const ridge = south.eaves + south.rise * south.span,
        middle = southWalls.north + south.span
      const end = run('east', east, southWalls.north, southWalls.south)
      front(k, s, end, {
        eaves: south.eaves,
        items: [windowAt(26.75, 28.05, 3.6, 4.6)],
        tops: [
          [southWalls.north, south.eaves],
          [middle, ridge],
          [southWalls.south, south.eaves],
        ],
      })
      onEdge(k, end.p, end.q, (w) => gableBoards(k, w, south.eaves, ridge, 0.13, 0.17))
      cupboards(k, s)
      slates(k, s, yardSide, south, darkTile, { ends: [0, 0.15] })
      slates(k, s, back, south, darkTile, { ends: [0, 0.15] })
      ridgeLine(k, [party, middle], [east + 0.15, middle], ridge, '#3f3b38')
    })
    return true
  },
}
export default model
