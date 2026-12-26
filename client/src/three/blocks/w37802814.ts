import { onEdge } from '../regional/gwydirParts'
import type { Kit } from '../kit'
import {
  archedWindow,
  black,
  boards,
  casements,
  drain,
  front,
  inYard,
  lapped,
  letterBox,
  newSlate,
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

// North range of The Courtyard, middle part: the loft door with its iron hoist
// under a boarded gable, over a workshop with one arched window. The slates of
// the west half end at this gable, the old concrete tiles begin. Seen in the
// letting brochures named in sturtonYardParts.ts.
const from = 14.82,
  to = 23.72,
  change = 19.64
export const loftDoor: Dormer = {
  at: 19.02,
  half: 0.62,
  reach: 1.06,
  apex: 6.46,
  foot: 5.35,
  tile: oldTile,
  boarded: 5.17,
}

/** Swinging bracket which lifted timber to the loft. */
function hoist(k: Kit, x: number) {
  const iron = '#1b1d1f'
  k.cyl(x, 4.5, 0.09, 0.024, 0.024, 1.75, iron, 6)
  for (const y of [3.72, 5.25]) k.box(x, y, 0.05, 0.1, 0.05, 0.12, iron)
  k.rod(x, 5.12, 0.09, x + 0.32, 5.24, 1.02, 0.022, iron, 6)
  k.rod(x, 3.95, 0.09, x + 0.28, 5.2, 0.9, 0.017, iron, 6)
  k.cyl(x + 0.32, 5.2, 1.02, 0.07, 0.07, 0.05, iron, 10, Math.PI / 2, 0.3)
  k.rod(x + 0.32, 5.17, 1.02, x + 0.31, 4.95, 1.02, 0.01, iron, 4)
}

const model: BuildingDetail = {
  id: 'w37802814',
  name: 'The Courtyard, north range with the loft door',
  partOf: 'w37802809',
  tenantUnverified: true,
  view: [1552, 258.2, 1551.3, 249.1, 3],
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
          dormers: [loftDoor],
          items: [
            windowAt(16.45, 17.74, 1.18, 2.42),
            {
              from: 18.56,
              to: 19.48,
              low: 3.36,
              top: 5.16,
              deep: 0.07,
              paint: (kit, o) => {
                const half = 4.22
                casements(kit, { ...o, low: half }, { frame: black, pane: '#2f3b43' })
                lapped(kit, o.x, o.low + 0.02, half, () => o.w - 0.1, -0.05, boards, 0.2)
                for (const t of [-1, 1])
                  kit.box(
                    o.x + t * (o.w / 2 - 0.03),
                    (o.low + half) / 2,
                    -0.03,
                    0.07,
                    half - o.low,
                    0.08,
                    black
                  )
                kit.box(o.x, o.low - 0.03, 0.01, o.w + 0.1, 0.07, 0.16, black)
              },
            },
            archedWindow(20.2, 21.5, 1.12, 2.46, 3.06),
            yardDoor(22.58, 23.44, 2.06, { hinge: -1 }),
          ],
        },
        (x) => {
          const low = outside(s, yardSide, 19)
          hoist(k, x(18.5))
          // White soil pipe along the wall, and the black pipe at the party line.
          drain(k, x(15), low, 3.05, '#dfe2e1', 0.1)
          k.rod(x(15), 3, 0.1, x(18.05), 3.2, 0.1, 0.045, '#dfe2e1', 7)
          k.rod(x(18.05), 3.18, 0.1, x(18.05), 3.5, 0.08, 0.04, '#dfe2e1', 7)
          drain(k, x(23.58), low, 4.62)
          letterBox(k, x(22.36), low + 1)
          k.cyl(x(23.05), 4.22, 0.06, 0.17, 0.17, 0.08, '#e9ebee', 6, Math.PI / 2)
          k.box(x(23.2), 4.5, 0.07, 0.22, 0.12, 0.12, '#eceeed')
          k.rod(x(17.95), 2.95, 0.02, x(17.95), 0.4, 0.02, 0.012, '#d3d8d8', 4)
          k.box(x(19.02), 5.36, 0.12, 0.22, 0.09, 0.14, '#c9cdcc')
          skylight(k, x(16.65), 1.15, north)
          skylight(k, x(22), 1.15, north, 1.3, 0.95, '#3d3a37')
        }
      )
      const back = run('north', 0, from, to)
      front(k, s, back, { eaves: north.eaves, coats: [outer] })
      for (const side of ['south', 'north'] as const) {
        const line = side === 'south' ? 5.05 : 0,
          gaps = side === 'south' ? [loftDoor] : []
        if (side === 'south') {
          slates(k, s, run(side, line, from, loftDoor.at - loftDoor.half), north, newSlate)
          slates(k, s, run(side, line, loftDoor.at - loftDoor.half, change), north, oldTile, {
            gaps,
          })
        } else slates(k, s, run(side, line, from, change), north, newSlate)
        slates(k, s, run(side, line, change, to), north, oldTile)
      }
      const top = north.eaves + north.rise * north.span
      ridgeLine(k, [from, 2.5], [change, 2.5], top, '#5b5f66')
      ridgeLine(k, [change, 2.5], [to, 2.5], top, '#5c5047')
      onEdge(k, back.p, back.q, () => skylight(k, back.x(21), 1.2, north, 1.3, 0.95, '#3d3a37'))
    })
    return true
  },
}
export default model
