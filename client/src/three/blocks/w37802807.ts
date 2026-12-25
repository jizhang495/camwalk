import { onEdge } from '../regional/gwydirParts'
import { dim, sheet } from '../regional/homeFinish'
import {
  aerial,
  black,
  casements,
  drain,
  front,
  gableBoards,
  glazed,
  inYard,
  joinery,
  letterBox,
  newSlate,
  outer,
  outside,
  ridgeLine,
  run,
  skylight,
  slates,
  west,
  type Dormer,
} from '../regional/sturtonYardParts'
import type { BuildingDetail } from './types'

// West range of The Courtyard, south end: the tall arched door to the yard,
// and beside it a loft door behind a white rail under a boarded gable. Seen in
// the letting brochures named in sturtonYardParts.ts. The south range hides
// the rest of the inner wall. The outer sides are not on a photograph.
const from = 21.5,
  to = 30.4
const loft: Dormer = {
  at: 22.34,
  half: 0.66,
  reach: 1.02,
  apex: 6.34,
  foot: 5.3,
  tile: newSlate,
  boarded: 4.98,
}
const model: BuildingDetail = {
  id: 'w37802807',
  name: 'The Courtyard, west range with the arched door',
  partOf: 'w37802809',
  tenantUnverified: true,
  view: [1547.5, 266.6, 1535.7, 265, 2.8],
  mass(k, building) {
    inYard(k, building, (s) => {
      const inner = run('east', 5.5, from, to),
        back = run('west', 0, from, to)
      front(
        k,
        s,
        inner,
        {
          eaves: west.eaves,
          rise: west.rise,
          dormers: [loft],
          foot: 0.36,
          items: [
            {
              from: 23.06,
              to: 24.3,
              top: 2.92,
              deep: 0.12,
              arch: 0.17,
              paint: (kit, o) => {
                glazed(kit, { ...o, top: 2.06 }, 1, 0.42)
                sheet(kit, o.x - o.w / 2, o.x + o.w / 2, 2.06, o.top, -o.deep + 0.02, dim(joinery, 1.25))
                kit.box(o.x, 2.1, -o.deep + 0.05, o.w, 0.09, 0.08, joinery)
              },
            },
            {
              from: 21.93,
              to: 22.75,
              low: 3.3,
              top: 4.94,
              deep: 0.1,
              paint: (kit, o) => {
                casements(kit, o, { frame: black, pane: '#36444c' })
                kit.box(o.x, o.low - 0.05, 0.05, o.w + 0.22, 0.11, 0.2, black)
                for (const y of [3.42, 4.14]) kit.box(o.x, y, 0.1, o.w + 0.12, 0.04, 0.04, '#eef0ef')
                for (let i = 0; i <= 8; i++)
                  kit.box(o.x + (i / 8 - 0.5) * (o.w + 0.08), 3.78, 0.1, 0.028, 0.74, 0.028, '#eef0ef')
              },
            },
          ],
        },
        (x) => {
          const low = outside(s, inner, 23)
          letterBox(k, x(22.86), low + 1.12)
          drain(k, x(21.63), low, 4.66)
          k.box(x(23.68), 3.02, 0.05, 0.26, 0.08, 0.08, '#eceeed')
          k.box((x(24.45) + x(23.02)) / 2, 3.16, 0.03, 1.43, 0.035, 0.04, '#cfd4d4')
          skylight(k, x(25.6), 1.3, west, 0.7, 0.7)
        }
      )
      front(k, s, back, { eaves: west.eaves, coats: [outer] })
      onEdge(k, back.p, back.q, () => {
        for (const v of [25.65, 28.65]) skylight(k, back.x(v), 1.3, west)
      })
      const top = west.eaves + west.rise * west.span
      const end = run('south', to, 0, 5.5)
      front(k, s, end, {
        eaves: west.eaves,
        coats: [outer],
        tops: [
          [0, west.eaves],
          [2.75, top],
          [5.5, west.eaves],
        ],
      })
      onEdge(k, end.p, end.q, (w) => gableBoards(k, w, west.eaves, top, 0.13, 0.17))
      slates(k, s, inner, west, newSlate, { gaps: [loft], ends: [0, 0.15] })
      slates(k, s, back, west, newSlate, { ends: [0, 0.15] })
      ridgeLine(k, [2.75, from], [2.75, to + 0.15], top, '#5b5f66')
      aerial(k, 3.9, 22.4, 5.9, 8.1)
    })
    return true
  },
}
export default model
