import { onEdge } from '../regional/gwydirParts'
import {
  black,
  casements,
  drain,
  front,
  gableBoards,
  inYard,
  letterBox,
  outside,
  plainDoor,
  ridgeLine,
  run,
  slates,
  windowAt,
  yardDoor,
  type Roof,
} from '../regional/sturtonYardParts'
import { greyTile, yellow } from '../regional/sturtonYardSouth'
import type { BuildingDetail } from './types'

// No. 11 Sturton Street beside the gate of The Courtyard: one storey under old
// concrete tiles, yellow brick to the street and white paint to the yard. The
// north gable, its boards and the corner to the street were seen on 12
// September 2021 at https://capturingcambridge.org/sturton-town/sturton-street/17-sturton-street/
// The yard front is in the brochures named in sturtonYardSouth.ts. The street
// door follows the floor plan, its look is an estimate.
const west = 38.62,
  east = 45.21,
  north = 23.84,
  end = 30.43,
  half = (east - west) / 2
const roof: Roof = { eaves: 3.27, rise: 0.575, span: half }
const model: BuildingDetail = {
  id: 'w37802804',
  name: '11 Sturton Street',
  partOf: 'w37802809',
  tenantUnverified: true,
  view: [1580.6, 269.2, 1574.9, 272.4, 1.9],
  mass(k, building) {
    inYard(k, building, (s) => {
      const street = run('east', east, north, end)
      front(
        k,
        s,
        street,
        {
          eaves: roof.eaves,
          coats: [yellow],
          items: [
            {
              from: 25,
              to: 25.88,
              low: 1.6,
              top: 2.66,
              deep: 0.09,
              arch: 0.11,
              paint: (kit, o) => {
                casements(kit, o, { parts: 1, bar: 2.18, frame: '#cfc9b6', pane: '#87908f' })
                kit.box(o.x, o.low - 0.04, 0.02, o.w + 0.2, 0.09, 0.14, '#3a332d')
              },
            },
            plainDoor(28.4, 29.3, 2.08, '#3b4346'),
          ],
        },
        (x) => {
          const low = outside(s, street, 24.5)
          // Buff pipe bent round under the gutter, air bricks and a vent.
          drain(k, x(24.22), low, 2.98, '#cdbd9c', 0.06)
          k.rod(x(24.22), 2.98, 0.06, x(23.9), 3.04, 0.1, 0.045, '#cdbd9c', 7)
          for (const [v, y] of [
            [24.72, 1.98],
            [24.82, 0.3],
            [27.4, 0.3],
          ])
            k.box(x(v), low + y, 0.008, 0.2, 0.17, 0.016, '#d8cfa6')
        }
      )
      const gable = run('north', north, west, east)
      const top = roof.eaves + roof.rise * half
      front(
        k,
        s,
        gable,
        {
          eaves: roof.eaves,
          items: [
            {
              from: 39.2,
              to: 40.05,
              low: 1.42,
              top: 2.5,
              deep: 0.09,
              arch: 0.1,
              paint: (kit, o) => casements(kit, o, { parts: 1 }),
            },
          ],
          tops: [
            [west, roof.eaves],
            [west + half, top],
            [east, roof.eaves],
          ],
        },
        (x) => {
          // Boards of the tenants, left blank, with their flood lamp.
          k.box(x(41.1), 2.62, 0.02, 0.9, 0.42, 0.03, '#b7bdc0')
          for (const [i, tint] of ['#ebecea', '#dfe2e2', '#ebecea'].entries())
            for (const t of [-0.23, 0.23]) k.box(x(41.1) + t, 2.27 - i * 0.24, 0.02, 0.43, 0.21, 0.03, tint)
          k.box(x(42), 2.98, 0.22, 0.3, 0.16, 0.08, '#24282b', 0.5)
          k.rod(x(42), 3.02, 0.02, x(42), 3, 0.2, 0.018, '#24282b', 5)
          // Black pipe down behind the gate pier.
          k.rod(x(45.05), 3.2, 0.1, x(44.82), 2.72, 0.07, 0.042, black, 7)
          drain(k, x(44.82), outside(s, gable, 44.8), 2.74)
        }
      )
      onEdge(k, gable.p, gable.q, (w) => gableBoards(k, w, roof.eaves, top, 0.14, 0.17))
      const yardSide = run('west', west, north, end)
      front(
        k,
        s,
        yardSide,
        {
          eaves: roof.eaves,
          items: [
            yardDoor(24.45, 25.38, 2.05, { hinge: -1 }),
            windowAt(25.4, 26.66, 0.98, 2.05),
            windowAt(27.45, 29.78, 0.98, 2.05, { parts: 4 }),
          ],
        },
        (x) => {
          drain(k, x(27.02), outside(s, yardSide, 27), 3.08)
          letterBox(k, x(24.15), outside(s, yardSide, 24.2) + 1.15)
        }
      )
      // The higher end of No. 9 stands against this side.
      front(k, s, run('south', end, west, east), {
        eaves: roof.eaves,
        coats: [yellow],
        tops: [
          [west, roof.eaves],
          [west + half, top],
          [east, roof.eaves],
        ],
      })
      slates(k, s, street, roof, greyTile, { ends: [0.16, 0] })
      slates(k, s, yardSide, roof, greyTile, { ends: [0.16, 0] })
      ridgeLine(k, [west + half, north - 0.16], [west + half, end], top, '#5f564c')
    })
    return true
  },
}
export default model
