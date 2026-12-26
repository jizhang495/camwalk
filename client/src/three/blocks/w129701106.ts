import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, ground, side } from '../regional/catharineParts'
import { onFront, stack, type Site } from '../regional/gwydirParts'
import { ameyRange as plan } from '../regional/rossPlan'
import {
  archedDoor,
  black,
  brickSash,
  court,
  courtSlate,
  dormer,
  hoodedBay,
  navy,
  P,
  saddle,
  vergeLine,
} from '../regional/rossParts'
import type { BuildingDetail } from './types'

// Range behind the community centre, between Tom Amey Court and Bill Briggs Court.
// No picture shows this side. The one-and-a-half storeys, the canted bays with slate
// hoods, navy doors and lead dormers follow the range across the court on John
// Sutton's picture of 5 January 2018, https://www.geograph.org.uk/photo/5643827. The
// survey of 2019 gives a ridge of 7.2 m and two gables. The number of homes and the
// places of their doors are estimates.
const eaves = 3.3,
  ridge = 7.2
const { wide, deep, bays, bay } = plan
const mid = deep / 2,
  slope = (ridge - eaves) / mid
const bands: [number, typeof court][] = [[99, court]]

function walls(k: Kit, s: Site) {
  side(
    k,
    s,
    P([0, 0]),
    P([wide, 0]),
    {
      tops: eaves,
      bands,
      items: [
        archedDoor(3.9, 0.95, 2.1, '#e3e5e2', { over: 0 }),
        archedDoor(5.9, 0.95, 2.1, navy),
        brickSash(7.55, 0.8, 0.72, 2.12),
        brickSash(8.75, 0.8, 0.72, 2.12),
        archedDoor(13.9, 0.95, 2.1, navy),
        archedDoor(15.9, 0.95, 2.1, navy),
        brickSash(17.4, 0.8, 0.72, 2.12),
        brickSash(18.6, 0.8, 0.72, 2.12),
      ],
    },
    () => {
      for (const x of [0.2, 9.95, 19.7]) downpipe(k, x, s.grade(x, 0.15), eaves - 0.2, 0.07, black)
    }
  )
  side(
    k,
    s,
    P([wide, deep]),
    P([0, deep]),
    {
      tops: eaves,
      bands,
      items: [1.6, 4, 7, 9.2, 11.6, 14, 16.4, 18.4].map((x, i) =>
        i % 4 === 1 ? archedDoor(x, 0.95, 2.1, navy) : brickSash(x, i % 4 === 2 ? 0.66 : 1, 0.95, 2.12)
      ),
    },
    () => {
      for (const x of [0.2, 10]) downpipe(k, x, s.grade(wide - x, -deep - 0.15), eaves - 0.2, 0.07, black)
    }
  )
  for (const [p, q] of [
    [
      [wide, 0],
      [wide, deep],
    ],
    [
      [0, deep],
      [0, 0],
    ],
  ] as [Vec2, Vec2][])
    side(
      k,
      s,
      P(p),
      P(q),
      {
        tops: [
          [0, eaves],
          [mid, ridge],
          [deep, eaves],
        ],
        bands,
        items: p[0] ? [] : [brickSash(mid, 0.8, 4, 5.3), brickSash(1.5, 0.8, 0.72, 2.12)],
      },
      () =>
        vergeLine(k, [
          [-0.22, eaves - slope * 0.22 + 0.05],
          [mid, ridge + 0.05],
          [deep + 0.22, eaves - slope * 0.22 + 0.05],
        ])
    )
}

export default {
  id: 'w129701106',
  name: 'Tom Amey Court, range behind the community centre',
  partOf: 'w129701096',
  view: [2081.2, 526.6, 2074.4, 521.2, 2.6],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      walls(k, s)
      saddle(k, s, { u: [0, wide], v: [0, deep], eaves, ridge, paint: courtSlate, crest: true })
      for (const u of bays) hoodedBay(k, s, u, bay, court, courtSlate)
      // Path before the doors, as far as the mapped footway.
      ground(k, 0.016, 'pavers:#8f8a86', [0.1, 1.75], [wide - 0.1, 1.75], [wide - 0.1, 0.02], [0.1, 0.02])
      ground(k, 0.014, 'pavers:#8f8a86', [2.6, 5.4], [5, 5.4], [5, 1.7], [2.6, 1.7])
      const front = 0.62,
        [low, top] = [eaves + front * slope + 0.1, eaves + front * slope + 1.12]
      const opening = { front, low, top, run: (top + 0.1 - eaves) / slope }
      for (const u of [1.9, 7.9, 11.9, 17.9]) dormer(k, u, opening)
      k.at(wide, 0, -deep, Math.PI, () => {
        for (const u of [2.4, 7.4, 12.4, 17.4]) dormer(k, u, opening)
      })
      stack(k, {
        x: 9.95,
        z: -mid,
        wide: 0.6,
        long: 0.95,
        low: 6.5,
        top: 8.15,
        pots: 2,
        brick: court,
        clay: '#c3b08c',
        tall: 0.28,
      })
    })
    return true
  },
} satisfies BuildingDetail
