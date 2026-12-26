import type { Vec2 } from '../../geo'
import {
  bare,
  backs,
  chimney,
  eaves,
  gable,
  gutter,
  mainRoof,
  onFace,
  painted,
  pipe,
  ridge,
  rowOf,
  slates,
} from '../regional/richmondParts'
import { cream, johnsHouses } from '../regional/richmondHouses'
import { richmondGround } from '../regional/richmondGround'
import { johnsLevel } from '../regional/richmondYards'
import type { BuildingDetail } from './types'

// 4 to 12 St John's Road, about 1890. Nine houses of 5.2 m: the back wings and stacks of
// the 1 m survey and the door of No. 12 at the far end (Geograph 4620826) settle the
// divisions. Fronts after 4620841 and 4620849 (19 August 2015), 8206954 (5 December
// 2025) and 5333134 (2 April 2017, painted houses and the dark blank gable). Which house
// has cream and which has white paint is an estimate, like the gardens and the back.
const crest = 3.8
const rear: Vec2[] = [
  [0, 8.95],
  [15.9, 8.72],
  [26.3, 8.48],
  [36, 8.15],
  [46.75, 8.05],
]
const houses = [
  { x: 0, w: 5.3, hand: 1, wall: bare },
  { x: 5.3, w: 5.3, hand: -1, wall: bare, three: true, number: '5' },
  { x: 10.6, w: 5.25, hand: 1, wall: bare, three: true, number: '6' },
  { x: 15.85, w: 5.25, hand: -1, wall: bare },
  { x: 21.1, w: 5.2, hand: 1, wall: painted },
  { x: 26.3, w: 5.2, hand: 1, wall: cream },
  { x: 31.5, w: 5.15, hand: -1, wall: painted },
  { x: 36.65, w: 5.15, hand: 1, wall: painted },
  { x: 41.8, w: 4.74, hand: -1, wall: painted, number: '12' },
] satisfies Parameters<typeof johnsHouses>[1]
const model: BuildingDetail = {
  id: 'w172404659',
  name: '4–12 St John’s Road',
  partOf: 'w172404662',
  view: [81.6, -738.7, 75, -742.2, 3],
  wall: bare,
  roof: slates,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const row = rowOf(site.points[0], site.points[1], johnsLevel)
    onFace(k, site, johnsLevel, row.a, row.b, (w, base, grade) => {
      johnsHouses(k, houses, base, grade)
      gutter(k, 0, w)
      for (const x of [5.3, 15.85, 26.3, 31.5, 41.8]) pipe(k, x, grade(x))
      mainRoof(
        k,
        [
          [0, -0.2],
          [w + 0.12, -0.2],
        ],
        rear,
        [
          [0, crest],
          [w + 0.12, crest],
        ],
        slates
      )
      for (const [x, pots, clay] of [
        [5.6, 7, '#c29a68'],
        [15.85, 6, '#c29a68'],
        [26.3, 7, '#a8593f'],
        [31.5, 6, '#a8593f'],
        [41.8, 7, '#a8593f'],
      ] as const)
        chimney(k, x, crest, pots, clay)
    })
    const depth = (x: number) => 8.85 - 0.0225 * x
    const back = (at: number, far: number): Vec2[] => [
      [0, eaves + 0.09],
      [crest, ridge - 0.03],
      [at, eaves + 0.09],
      [at + 0.01, 5],
      [far, 5],
    ]
    gable(k, site, row, 1, back(7.85, 11.31), bare)
    gable(k, site, row, 23, back(8.75, 11.95), bare)
    backs(k, site, row, [0, 1, 23], depth, () => 2, bare, slates)
    richmondGround(k)
    return true
  },
}
export default model
