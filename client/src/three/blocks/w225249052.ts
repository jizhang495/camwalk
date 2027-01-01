import type { Kit } from '../kit'
import { lights, opening, wall, type Bands, type Opening } from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { facultyBlock } from './aruCampus'
import type { BuildingDetail } from './types'

// Opus One. Open-jointed cumaru boards have weathered much darker
// than the new boards in the original project photos. Stop each
// course at the reveals and keep a black recess behind the gaps.
// https://timberdevelopment.uk/case-studies/opus-one-building-anglia-ruskin-university-cambridge/
const base = 2.318
const top = 12.606
const bands: Bands = [
  [base, coat('brick:#39393e')],
  [top, coat('board:#302d2d')],
  [15.254, coat('board:#302d2d')],
]
function slats(k: Kit, w: number, ops: Opening[]) {
  const tones = ['#655d57', '#675f61', '#605b5a', '#635a55', '#5b534d']
  for (let i = 0; i < 96; i++) {
    const y = base + ((top - base) * (i + 0.506)) / 96
    let l = 0
    const board = (r: number) => {
      if (r - l > 0.015)
        k.box((l + r) / 2, y, 0.037, r - l, 0.072, 0.074, tones[(i * 3 + Math.floor(i / 7)) % tones.length])
    }
    for (const o of ops)
      if (y + 0.036 > o.low && y - 0.036 < o.top) {
        board(o.x - o.w / 2)
        l = o.x + o.w / 2
      }
    board(w)
  }
  for (const y of [base, top - 0.035]) k.box(w / 2, y, 0.034, w, 0.069, 0.163, 'metal:#474442')
}

// Dark brick with two small parking notices in the 2026 street view.
// https://www.geograph.org.uk/photo/8389178
function parking(k: Kit, x: number) {
  sheet(k, x - 0.166, x + 0.166, 1.244, 1.713, 0.018, '#e0e0da')
  sheet(k, x - 0.147, x + 0.147, 1.271, 1.686, 0.027, '#18274b')
  for (const [i, word] of ['Disabled', 'Parking'].entries())
    k.sign(x, 1.589 - 0.067 * i, 0.033, 0.238, 0.058, word, 'transparent', '#f1f0e8', 0, { border: false })
  for (let i = 0; i < 4; i++)
    sheet(
      k,
      x - 0.107 + i * 0.008,
      x + 0.107 - i * 0.008,
      1.432 - 0.027 * i,
      1.444 - 0.027 * i,
      0.036,
      '#8d95ab'
    )
}

export default {
  id: 'w225249052',
  partOf: 'w135077623',
  name: 'Opus One',
  view: [1088.937, 71.822, 1087.873, 53.279, 5.3864],
  mass(k, site) {
    return facultyBlock(k, site, 3, [3, 4, 5], (s) => {
      wall(k, s, s.ring[3], s.ring[4], { tops: top, bands }, (w) => {
        slats(k, w, [])
        parking(k, 3.358)
        parking(k, 7.117)
      })

      // The return steps up beside the taller eastern wing.
      // The source plan joins edges four and five into one run.
      const ops = [
        opening(2.189, 0.776, 3.019, 4.801, 0.104),
        opening(2.189, 0.776, 5.979, 7.912, 0.104),
        opening(5.342, 1.214, 3.019, 4.801, 0.136),
        opening(8.724, 7.116, 5.979, 7.912, 0.172),
        opening(8.724, 7.116, 9.035, 10.976, 0.172),
        opening(10.32, 2.233, 3.019, 4.801, 0.136),
      ]
      const limit = 13.891
      const depth = Math.hypot(s.ring[6][0] - s.ring[4][0], s.ring[6][1] - s.ring[4][1])
      wall(
        k,
        s,
        s.ring[4],
        s.ring[6],
        {
          tops: [
            [0, top],
            [limit, top],
            [limit, 15.254],
            [depth, 15.254],
          ],
          bands,
          ops,
        },
        () => {
          slats(k, limit, ops)
          k.box(limit, 7.43, 0.071, 0.192, 10.226, 0.167, 'metal:#b2aea6')
          for (const o of ops) {
            lights(k, o, { frame: 'metal:#5c5851', parts: Math.ceil(o.w / 1.31) })
            if (o.w > 3) k.box(o.x, o.top + 0.048, 0.168, o.w + 0.211, 0.09, 0.503, 'metal:#66625d')
            if (o.w < 1)
              for (let i = 0; i < 9; i++)
                k.box(o.x, o.low + 0.111 + 0.193 * i, 0.052, o.w, 0.041, 0.114, 'metal:#514f49')
          }
        }
      )
    })
  },
} satisfies BuildingDetail
