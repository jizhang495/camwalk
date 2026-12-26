import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, side, type Item } from '../regional/catharineParts'
import { onFront, type Site } from '../regional/gwydirParts'
import { dormer, P, saddle, stack, vergeLine } from '../regional/rossParts'
import { black } from '../regional/schoolCourtParts'
import { blueSlate, buffBrick, doorOf, fitting, sashBay, sashOf } from '../regional/thodayCourtsParts'
import { briggsFive as plan } from '../regional/thodayCourtsPlan'
import type { BuildingDetail } from './types'

// 5 Bill Briggs Court, a single low house in the manner of 1 to 4 beside it. No free photograph
// shows its front. The ridge and the pitch follow the height survey of 2019. The bay, the door,
// the sashes, the dormer and the stack are estimates from the homes beside it.
const { wide, deep } = plan
const eaves = 3.45,
  ridge = 6.4,
  mid = 3.4
const bands: [number, typeof buffBrick][] = [[99, buffBrick]]

function walls(k: Kit, s: Site) {
  side(
    k,
    s,
    P([0, 0]),
    P([wide, 0]),
    {
      tops: eaves,
      bands,
      items: [doorOf(3.95), ...[5.4, 6.5].map((x) => sashOf(x, 0.76, 0.8, 2.34, 0.06))],
    },
    () => {
      downpipe(k, 3.2, s.grade(3.2, 0.15), eaves - 0.22, 0.07, black)
      fitting(k, 4.75, 1.88, 0.13, 0.24, '#b5a273')
    }
  )
  const gable = (p: Vec2, q: Vec2, m: number, items: Item[]) =>
    side(
      k,
      s,
      P(p),
      P(q),
      {
        tops: [
          [0, eaves],
          [m, ridge],
          [deep, eaves],
        ],
        bands,
        items,
      },
      (w) =>
        vergeLine(k, [
          [-0.24, eaves - 0.15],
          [m, ridge + 0.04],
          [w + 0.24, eaves - 0.15],
        ])
    )
  gable([0, deep], [0, 0], deep - mid, [])
  gable([wide, 0], [wide, deep], mid, [
    sashOf(mid, 0.76, 3.9, 5.1, 0.06),
    sashOf(mid + 1.7, 0.76, 0.95, 2.34, 0.06),
  ])
  side(k, s, P([wide, deep]), P([0, deep]), {
    tops: eaves,
    bands,
    items: [sashOf(1.4, 0.9, 0.95, 2.3, 0.06), doorOf(3.2, 2.1, '#dfe2e2'), sashOf(5.6, 0.9, 0.95, 2.3, 0.06)],
  })
  for (const u of plan.bays) sashBay(k, s, u, plan.bay)
}

export default {
  id: 'w129701098',
  name: '5 Bill Briggs Court',
  partOf: 'w129701099',
  view: [2091.0, 488.4, 2096.5, 480.9, 2.4],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      walls(k, s)
      saddle(k, s, { u: [0, wide], v: [0, deep], mid, eaves, ridge, out: 0.24, paint: blueSlate, crest: true })
      const slope = (ridge - eaves) / mid
      dormer(k, 5.9, { front: 0.72, low: 4.1, top: 5.2, run: (5.3 - eaves) / slope, w: 0.92, lead: '#969ca2' })
      stack(k, {
        x: 0.75,
        z: -mid,
        wide: 0.62,
        long: 0.95,
        low: 5.7,
        top: 7.4,
        pots: 2,
        brick: buffBrick,
        clay: '#c0ab85',
        tall: 0.3,
      })
    })
    return true
  },
} satisfies BuildingDetail
