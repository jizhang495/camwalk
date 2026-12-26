import type { Vec2 } from '../../geo'
import { basement, eyelets, flats, hordBrown, hordRange, hordStacks } from '../regional/jesusHorder'
import { aloft, parapetRoof, rangeEdge, rangeSide, type Side } from '../regional/jesusRanges'
import type { BuildingDetail } from './types'

// South range of Chapel Court, Jesus College, by P. Morley Horder, 1922–3:
// brown brick in three storeys over a half basement, flush stone windows and
// broad brick stacks. The bays of the court front from its west end to the
// middle and those of the eastern half of the south front are measured. The
// other bays continue their rhythm as an estimate.
// https://www.geograph.org.uk/photo/4261882 (28 August 2009, the court side)
// https://www.geograph.org.uk/photo/5382243 (14 January 2017, the south front)
const range = hordRange(),
  datum = range.datum

/** Bays of the court front in metres from the inner corner at its west end. */
const court = {
  doors: [1.05, 11.7, 26.3],
  eyelets: [2.5, 9.97, 13.4, 24.6, 28],
  ground: [4.65, 7.6, 15.9, 19.5, 22.3, 30.2, 33],
  upper: [1.15, 4.65, 7.65, 11.7, 15.7, 19.5, 22.3, 26.3, 30.2, 33],
  pipes: [0.2, 12.85, 27.3],
}
/** Bays of the south front from its west end, with the lights of each window. */
const south: Vec2[] = [
  [1.8, 2],
  [5.2, 2],
  [8.8, 3],
  [12.5, 3],
  [16.3, 2],
  [20, 3],
  [23.6, 3],
  [27.3, 3],
  [31.2, 2],
  [35, 3],
  [38.5, 3],
  [42.4, 2],
  [45.9, 2],
]

export default {
  id: 'w161063739',
  name: 'Morley Horder Building, Jesus College',
  partOf: 'w161063724',
  view: [505.5, -560, 497, -529.6, 6],
  wall: hordBrown,
  mass: (k, b) => {
    const p = b.points
    const side = (i: number, s: Side = {}, cellar = true) => {
      const a = p[i],
        c = p[(i + 1) % p.length]
      rangeSide(k, b, range, a, c, s)
      const low = (s.flats ?? []).filter((o) => o.sill < 2 && (o.lights ?? 2) > 1)
      if (cellar && low.length)
        rangeEdge(k, b, datum, a, c, (_w, base) =>
          basement(
            k,
            low.map((o) => [o.x, 2]),
            base
          )
        )
    }
    const w = Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]),
      from = (xs: number[]) => xs.map((x) => w - x)
    side(0, { flats: flats([3.4, 5.4], 1), quoins: [true, true] })
    // The stone foot is plain on the court side.
    side(
      1,
      {
        flats: [
          ...flats(from(court.ground), 2, 0, 0),
          ...flats(from(court.upper), 2, 1),
          ...eyelets(from(court.eyelets)),
        ],
        doors: from(court.doors),
        pipes: from(court.pipes),
      },
      false
    )
    side(2, { flats: flats([1.7, 5, 8.3], 2), quoins: [false, true] })
    side(3, { flats: flats([2.2, 6], 2), quoins: [true, true], pipes: [4.1] })
    side(4, { flats: flats([2.3, 6, 9.7, 13.4, 17.1], 2), quoins: [true, true], pipes: [7.8] })
    side(5, {
      flats: [2, 3].flatMap((n) =>
        flats(
          south.filter((s) => s[1] === n).map((s) => s[0]),
          n
        )
      ),
      quoins: [true, true],
      pipes: [14.4, 36.8],
    })
    aloft(k, b, datum, () => {
      const across = (a: Vec2, c: Vec2, t: number): Vec2 => [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t]
      parapetRoof(k, [p[5], p[0], p[1], [p[4][0] - 0.16, p[2][1] - 0.1]], 11.65, {
        hips: [2.6, 2.6],
        eave: 10.1,
      })
      parapetRoof(k, [p[4], across(p[4], p[5], 0.76), [482, -524.5], p[3]], 11.35, {
        hips: [2.4, 0],
        eave: 10.1,
      })
      hordStacks(k, [
        [477, -521.6, 1.6, 1.6, 15],
        [499, -523.5, 1.6, 1.6, 15.2],
        [510.5, -523.4, 1.6, 1.6, 15.2],
        [519.9, -522.5, 1.6, 1.6, 15.4],
        [521.3, -527.4, 2.1, 1.6, 15.2],
      ])
    })
    return true
  },
} satisfies BuildingDetail
