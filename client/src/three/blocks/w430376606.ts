import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { downpipe, side } from '../regional/catharineParts'
import { eavesBoard, onFront, ridge as crest } from '../regional/gwydirParts'
import { pair as plan } from '../regional/rossPlan'
import { at, P, slates, vergeLine } from '../regional/rossParts'
import type { BuildingDetail } from './types'
import { shared } from './w129692323'

// The shared rear wing of 80 and 82 Ross Street. The map gives this ID the back half of
// both homes, which w129692323 draws. Size and roof follow the survey of 2019, the
// windows are estimates.
const eaves = 4.95,
  ridge = 6.15
const { from, to, end } = plan.wing,
  start = plan.back
const { flank, slate, window } = shared

export default {
  id: 'w430376606',
  name: '80 and 82 Ross Street, rear wing',
  partOf: 'w129692323',
  view: [2093.8, 527.6, 2106.8, 534.4, 4],
  mass: (k) => {
    onFront(k, region.buildings.find((b) => b.id === plan.id)!, plan.edge, (s) => {
      const bands: [number, typeof flank][] = [[99, flank]],
        mid = (from + to) / 2,
        fall = (ridge - eaves) / (mid - from)
      side(k, s, P([to, start]), P([to, end]), {
        tops: eaves,
        bands,
        items: [window(1.5, 0.8, 0.95, 2.2, true), window(1.5, 0.8, 3.4, 4.6, true)],
      })
      side(k, s, P([from, end]), P([from, start]), {
        tops: eaves,
        bands,
        items: [window(1.3, 0.8, 0.95, 2.2, true), window(1.3, 0.8, 3.4, 4.6, true)],
      })
      side(
        k,
        s,
        P([to, end]),
        P([from, end]),
        {
          tops: [
            [0, eaves],
            [mid - from, ridge],
            [to - from, eaves],
          ],
          bands,
          items: [1, to - from - 1].flatMap((x) => [
            window(x, 0.85, 0.95, 2.2, true),
            window(x, 0.85, 3.4, 4.6, true),
          ]),
        },
        (w) => {
          downpipe(k, w / 2, s.grade(mid, -end - 0.1), eaves, 0.07)
          vergeLine(k, [
            [-0.18, eaves - 0.18 * fall + 0.05],
            [w / 2, ridge + 0.05],
            [w + 0.18, eaves - 0.18 * fall + 0.05],
          ])
        }
      )
      // The slopes run on into the roof of the homes.
      const inner = start - 1.4
      for (const [u, t] of [
        [from, -1],
        [to, 1],
      ]) {
        slates(
          k,
          s,
          slate,
          eaves,
          at([u + t * 0.18, start - 0.35], eaves - 0.18 * fall),
          at([u + t * 0.18, end + 0.06], eaves - 0.18 * fall),
          at([mid, end + 0.06], ridge),
          at([mid, inner], ridge)
        )
        const line: Vec2[] =
          t < 0
            ? [
                [u, end],
                [u, start],
              ]
            : [
                [u, start],
                [u, end],
              ]
        eavesBoard(k, P(line[0]), P(line[1]), eaves, {
          trim: '#2b2c2e',
          gutter: '#25272a',
          out: 0.18,
          drop: 0.18 * fall,
        })
      }
      crest(k, at([mid, inner], ridge), at([mid, end + 0.06], ridge))
    })
    return true
  },
} satisfies BuildingDetail
