import type { Vec2 } from '../../geo'
import {
  bare,
  backs,
  chimney,
  cornerTeeth,
  darkGreen,
  door,
  dormer,
  eaves,
  frontSlope,
  gable,
  gutter,
  humped,
  mainRoof,
  onFace,
  pipe,
  ridge,
  rowOf,
  splay,
  turret,
  wall,
  warmSlates,
  white,
} from '../regional/richmondParts'
import { passage } from '../regional/richmondHouses'
import { cornerCuts, johnsLevel } from '../regional/richmondYards'
import type { BuildingDetail } from './types'

// 1 to 3 St John's Road with 1a, about 1890, on the bend of Thompson's Lane.
// Dark gault brick, sashes under white heads with a hump over each light, and the
// white corner oriel under a lead spire. The positions of doors and sashes come from
// Geograph 746978, 748125 and 748129 (22 March 2008), 6251498 (30 August 2019) and
// 5916870 (28 August 2018, from the hotel roof). Eaves and ridge follow the 1 m survey.
// The roof runs on over the passage to No. 4. The garden side is an estimate.
const cut = cornerCuts.johns
const crest = 4.2
const model: BuildingDetail = {
  id: 'w172404662',
  name: '1–3 St John’s Road',
  view: [61.4, -707.6, 53.6, -715.9, 3.6],
  wall: bare,
  roof: warmSlates,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const [v, b, , west] = site.points
    const row = rowOf(v, b, johnsLevel),
      side = rowOf(west, v, johnsLevel)
    const slope = frontSlope(crest)
    onFace(k, site, johnsLevel, v, b, (w, base, grade) => {
      const holes = [
        humped(k, 2.45, 0.86, 0.86, 2.36, 1),
        humped(k, 2.45, 0.86, 3.6, 5.2, 1),
        door(k, 4.45, grade(4.45), '#1f4037', 'hump', { w: 0.9, high: 2.44, flush: true }),
        ...[6.85, 11.45, 14.75].flatMap((x) => [
          humped(k, x, 1.5, 0.86, 2.36, 2),
          humped(k, x, 1.5, 3.6, 5.2, 2),
        ]),
        ...[9.15, 17.35].flatMap((x) => [
          door(k, x, grade(x), '#1f4037', 'hump', { w: 0.9, high: 2.44, flush: true }),
          humped(k, x, 0.72, 3.6, 5.2, 1),
        ]),
      ]
      wall(k, cut, w, base, eaves + 0.09, bare, holes)
      cornerTeeth(k, cut, 1, base, white)
      gutter(k, cut + 0.1, w)
      for (const x of [1.62, 13.05, 18.4]) pipe(k, x, grade(x))
      k.sign(2.55, 3.21, 0.02, 0.92, 0.15, 'ST JOHN’S ROAD', '#e8e6dc', '#23252a', 0, {
        smallCaps: true,
        border: true,
      })
      for (const x of [5.8, 9.95, 12.7, 16.4]) dormer(k, x, slope)
      // The slates turn round the corner behind the spire.
      const front: Vec2[] = [
        [0.24, 0.32],
        [cut, -0.2],
        [w, -0.2],
      ]
      const start: Vec2 = [3.1, crest]
      mainRoof(
        k,
        front,
        [
          [-2.4, 8.65],
          [19.05, 8.91],
        ],
        [start, [w, crest]],
        warmSlates,
        [[[-2.4, 8.65], [-0.45, 0.97], [0.24, 0.32], start]]
      )
      chimney(k, 3.55, crest + 0.3, 5, '#9c5a45', 1.3)
      chimney(k, 8.05, crest + 0.1, 7)
      chimney(k, 14.6, crest + 0.1, 7)
    })
    onFace(k, site, johnsLevel, west, v, (w, base, grade) => {
      const end = w - cut
      const holes = [1.2, 4.75].flatMap((x, i) => [
        humped(k, x, i ? 1.5 : 0.86, 0.86, 2.36, i ? 2 : 1),
        humped(k, x, i ? 1.5 : 0.86, 3.6, 5.2, i ? 2 : 1),
      ])
      wall(k, 0, end, base, eaves + 0.09, bare, holes)
      cornerTeeth(k, end, -1, base, white)
      gutter(k, -0.1, end - 0.1)
      // Street names as painted plates below the first-floor sill, 2008.
      k.sign(6.55, 3.42, 0.02, 1.36, 0.19, 'THOMPSON’S LANE', '#e8e6dc', '#23252a', 0, {
        smallCaps: true,
        border: true,
      })
      k.sign(6.55, 3.24, 0.02, 1.3, 0.13, 'LEADING TO RICHMOND TERRACE', '#e8e6dc', '#23252a', 0, {
        border: true,
      })
      k.box(3.3, grade(3.3) + 0.55, 0.012, 0.14, 0.16, 0.02, '#4d7fa8')
      dormer(k, 4.35, frontSlope(4.1))
    })
    const [p, q] = [side.map(side.length - cut, 0), row.map(cut, 0)]
    onFace(k, site, johnsLevel, p, q, (w, base) =>
      k.at(w / 2, 0, 0, 0, () => {
        splay(k, w, base, bare, white)
        turret(k, { moulding: white, relief: '#d9d6cc' })
      })
    )
    gable(
      k,
      site,
      row,
      1,
      [
        [0, eaves + 0.09],
        [crest, ridge - 0.03],
        [8.72, eaves + 0.09],
      ],
      bare
    )
    backs(
      k,
      site,
      row,
      [0, 1, 3],
      () => 8.6,
      () => 1,
      bare,
      warmSlates
    )
    passage(k, site, row, 'johns', bare, warmSlates)
    return true
  },
}
export default model
