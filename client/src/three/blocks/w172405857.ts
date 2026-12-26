import type { Vec2 } from '../../geo'
import {
  bare,
  backs,
  chimney,
  colonnette,
  dormer,
  eaves,
  frontSlope,
  gable,
  gutter,
  mainRoof,
  onFace,
  pipe,
  ridge,
  rowOf,
  slates,
  splay,
  turret,
  wall,
  window,
} from '../regional/richmondParts'
import { cream, painted, passage, richmondHouses } from '../regional/richmondHouses'
import { cornerCuts, richmondLevel } from '../regional/richmondYards'
import type { BuildingDetail } from './types'

// 1 to 4 Richmond Terrace, 1860s to about 1890, seen from Thompson's Lane. The turret on
// the corner is the twin of the one at 1 St John's Road, with the door of No. 1 in the
// cut-off corner below it. Its bare brick, brown stone and small side sashes follow the
// 2016 council appraisal of Thompson's Lane (picture 3). The painted fronts follow
// Geograph 4620785 (19 August 2015) and picture 1 of the appraisal. Colours by number,
// the order of doors at 2 to 4 and the whole garden side are estimates.
const soldiers = 'stock:#a7aaa6'
const cut = cornerCuts.richmond,
  crest = 4
const rear: Vec2[] = [
  [0, 8.25],
  [12.4, 7.95],
  [21.55, 7.46],
]
const houses = [
  { x: 0, w: 5.35, hand: -1, wall: painted, door: '#22335c', head: 'splay', upper: 'two' },
  { x: 5.35, w: 5.35, hand: 1, wall: painted, door: '#1d1e20', head: 'splay', upper: 'two' },
  { x: 10.7, w: 5.3, hand: -1, wall: cream, door: '#1f3b30', head: 'splay', upper: 'two' },
] satisfies Parameters<typeof richmondHouses>[1]
const model: BuildingDetail = {
  id: 'w172405857',
  name: '1–4 Richmond Terrace',
  view: [27.8, -735.6, 32.2, -728.4, 3.6],
  wall: bare,
  roof: slates,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const row = rowOf(p[10], p[11], richmondLevel),
      side = rowOf(p[11], p[0], richmondLevel)
    onFace(k, site, richmondLevel, row.a, row.b, (w, base, grade) => {
      const end = w - cut
      richmondHouses(k, houses, base, grade)
      // No. 1 has no door here. A brown stone post divides the pair upstairs.
      const room = 17.75
      wall(k, 16, end, base, eaves + 0.09, bare, [
        colonnette(k, room, 1.56, 0.86, 2.4, soldiers),
        colonnette(k, room, 1.5, 3.55, 5.15, soldiers, 'stone:#c0a47c'),
      ])
      k.sign(17.45, 3.08, 0.02, 1.1, 0.15, 'RICHMOND TERRACE', '#e8e3d2', '#2a2a28', 0, { border: true })
      dormer(k, 18.1, frontSlope(crest), 0.8)
      gutter(k, 0, end - 0.1)
      for (const x of [5.35, 16, end - 0.45]) pipe(k, x, grade(x))
      const start: Vec2 = [w - 4.1, crest]
      mainRoof(
        k,
        [
          [0, -0.2],
          [w - cut, -0.2],
          [w - 0.35, 0.35],
        ],
        rear,
        [[0, crest], start],
        slates,
        [[[w - 0.35, 0.35], [w + 0.2, 1.1], [w + 0.16, 7.46], start]]
      )
      chimney(k, 5.35, crest, 6, '#a8593f')
      chimney(k, 10.7, crest, 6, '#c29a68')
      chimney(k, 16.4, crest, 5, '#a8593f')
    })
    onFace(k, site, richmondLevel, side.a, side.b, (w, base) => {
      const holes = [
        window(k, 2.55, 0.5, 1.05, 2.45, { tint: bare }),
        window(k, 4.2, 0.5, 3.45, 4.85, { tint: bare }),
      ]
      wall(k, cut, w, base, eaves + 0.09, bare, holes)
      gutter(k, cut + 0.1, w + 0.1)
    })
    const [l, r] = [row.map(row.length - cut, 0), side.map(cut, 0)]
    onFace(k, site, richmondLevel, l, r, (w, base, grade) =>
      k.at(w / 2, 0, 0, 0, () => {
        splay(k, w, base, bare, 'stone:#b9ad9a', { colour: '#1c2b26', floor: grade(w / 2) })
        turret(k, { moulding: 'stone:#a89e90', relief: 'stone:#948a7b' })
      })
    )
    gable(
      k,
      site,
      row,
      9,
      [
        [0, eaves + 0.09],
        [crest, ridge - 0.03],
        [8.05, eaves + 0.09],
      ],
      bare
    )
    backs(
      k,
      site,
      row,
      [9, 10, 11],
      (x) => 8.07 - 0.0385 * x,
      () => 1,
      bare,
      slates
    )
    passage(k, site, row, 'richmond', painted, slates)
    return true
  },
}
export default model
