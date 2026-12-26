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
  pipe,
  ridge,
  rowOf,
  slates,
} from '../regional/richmondParts'
import { cream, painted, richmondHouses } from '../regional/richmondHouses'
import { richmondLevel } from '../regional/richmondYards'
import type { BuildingDetail } from './types'

// 5 to 14 Richmond Terrace, ten houses of 5.2 m. The round doors with tall keys, the
// shafts between the paired sashes and the two sashes of No. 14 follow Geograph 7731067
// (20 March 2024) and 4620785 (19 August 2015). The bare house with splayed heads
// stands in picture 1 of the 2016 council appraisal of Thompson's Lane. Its number, the
// mix of paint and the plain garden side are estimates. Divisions follow the wings and
// stacks in the 1 m survey.
const crest = 4
const rear: Vec2[] = [
  [-0.12, 8.7],
  [9.5, 8.92],
  [14.2, 8.75],
  [23, 8.45],
  [28.4, 8.1],
  [38, 8.35],
  [48.6, 8.65],
  [52.08, 8.65],
]
const unit = 5.208
const houses = (
  [
    [-1, painted, '#e4e0d4', 'round', 'two'],
    [1, painted, '#e4e0d4', 'round', 'one-pair'],
    [-1, cream, '#1d1e20', 'round', 'two'],
    [1, painted, '#22335c', 'round', 'pair'],
    [1, cream, '#1d1e20', 'round', 'one-pair'],
    [-1, painted, '#1f3b30', 'splay', 'two'],
    [1, painted, '#1d1e20', 'splay', 'two'],
    [-1, painted, '#5b2a2c', 'splay', 'two'],
    [1, bare, '#1d1e20', 'splay', 'two'],
    [-1, painted, '#1f3b30', 'splay', 'two'],
  ] as const
).map(([hand, wall, door, head, upper], i) => ({
  x: i * unit,
  w: unit,
  hand,
  wall,
  door,
  head,
  upper,
  ...(i === 5 ? { curve: true as const } : {}),
}))
const model: BuildingDetail = {
  id: 'w172405859',
  name: '5–14 Richmond Terrace',
  partOf: 'w172405857',
  view: [53.6, -778.6, 59.6, -779, 3],
  wall: painted,
  roof: slates,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const row = rowOf(p[28], p[29], richmondLevel)
    onFace(k, site, richmondLevel, row.a, row.b, (w, base, grade) => {
      richmondHouses(k, houses, base, grade)
      gutter(k, 0, w)
      for (const i of [0.03, 2, 4, 6, 8]) pipe(k, i * unit, grade(i * unit))
      mainRoof(
        k,
        [
          [-0.12, -0.2],
          [w, -0.2],
        ],
        rear,
        [
          [-0.12, crest],
          [w, crest],
        ],
        slates
      )
      for (const [i, pots, clay] of [
        [1.95, 6, '#a8593f'],
        [3, 6, '#c29a68'],
        [4, 7, '#a8593f'],
        [5, 6, '#a8593f'],
        [7, 7, '#c29a68'],
        [9, 6, '#a8593f'],
      ] as const)
        chimney(k, i * unit, crest, pots, clay)
    })
    gable(
      k,
      site,
      row,
      27,
      [
        [0, eaves + 0.09],
        [crest, ridge - 0.03],
        [8.5, eaves + 0.09],
      ],
      painted
    )
    gable(
      k,
      site,
      row,
      29,
      [
        [0, eaves + 0.09],
        [crest, ridge - 0.03],
        [8.45, eaves + 0.09],
        [8.46, 2.55],
        [12.12, 2.55],
      ],
      bare
    )
    const knots: Vec2[] = rear.map(([x, d]) => [x, d - 0.2])
    const depth = (x: number) => {
      const i = Math.max(
        1,
        knots.findIndex((q) => q[0] >= x)
      )
      const [a, b] = [knots[i - 1], knots[i]]
      return a[1] + ((x - a[0]) / (b[0] - a[0])) * (b[1] - a[1])
    }
    backs(k, site, row, [27, 28, 29], depth, (x) => (x < 26 ? 2 : 1), bare, slates)
    return true
  },
}
export default model
