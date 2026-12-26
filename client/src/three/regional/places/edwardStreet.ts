import { rigid, terrain } from '../../kit'
import { kerbside } from '../kerbside'
import { climber } from '../newnhamPlanting'
import { besideKerb } from '../norfolkPaving'
import { parkedCar, streetParking } from '../parking'
import type { Place } from '../placePainters'
import { lampColumn, pave, shrub } from '../placeParts'
import { front } from '../sturtonFronts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { edge, stripe, wheeledBin } from '../yardParts'
import {
  bays,
  cars,
  kerbs,
  lamp,
  laneFloor,
  lines,
  mouths,
  on,
  onGwydir,
  sign,
  yard,
} from './plans/edwardStreet'

// Surface of Edward Street and Upper Gwydir Street. Dark tarmac pavements, two rows of granite
// setts in the gutter, double yellow lines, broken bay marks, bins, the boards across the lane and
// the climber at the corner of 25: https://www.geograph.org.uk/photo/5309778 (13 March 2017).
// Lines, cars, lamp and bins further west: https://www.geograph.org.uk/photo/8140159 (2 September
// 2025) and https://www.geograph.org.uk/photo/6381670 (2 February 2020), all John Sutton.
// Estimated: where lines and bays begin and end, the fences at the yards, and the lamp within 3 m.
type Way = keyof typeof kerbs
const ways = Object.keys(kerbs) as Way[]
const sides = new Map(
  ways.map((id) => [
    id as string,
    { [-1]: kerbOf(kerbs[id][-1], mouths[id][-1], []), 1: kerbOf(kerbs[id][1], mouths[id][1], []) },
  ])
)
const setts = 'setts:#a39f96'

export default {
  ribbon(k, f, index, section) {
    const edges = sides.get(f.id)!
    kerbside(k, f, index, section, -1, edges[-1])
    kerbside(k, f, index, section, 1, edges[1])
    streetParking(k, f.id, index)
  },
  *paint(k) {
    for (const way of ways) kerbMarks(k, way, kerbs[way], lines[way], bays[way], sides.get(way)! as never)
    yield
    for (const [line, long] of [
      [besideKerb(on, kerbs.w3987029, -1, [26, 84.8], -0.09), 58.8],
      [besideKerb(onGwydir, kerbs.w3987028, 1, [4.4, 53.6], -0.09), 49.2],
    ] as const)
      stripe(k, line, [0, long], 0, { wide: 0.2, finish: setts, y: -0.004 })
    yield
    pave(k, laneFloor, 0.014, 'asphalt:#aeaaa2')
    for (const e of yard.edges!) edge(k, e)
    for (const [x, z, size, tint] of yard.shrubs!) shrub(k, x, z, size, tint)
    for (const [x, z, yaw, tint] of yard.bins!) wheeledBin(k, x, z, yaw, tint)
    yield
    lampColumn(k, ...lamp.at, Math.atan2(-lamp.turn[1], lamp.turn[0]) + Math.PI, 5.8)
    rigid(k, k.ground(...sign), () =>
      k.at(sign[0], 0, sign[1], 0, () => {
        k.cyl(0, 1.1, 0, 0.03, 0.03, 2.3, '#8b8e8f', 8)
        k.box(0, 2.05, -0.04, 0.24, 0.32, 0.012, '#e8e6df')
        k.box(0, 2.1, -0.048, 0.17, 0.09, 0.006, '#2f4f94')
      })
    )
    yield
    // Bare climber and the cast name plate at the right corner of 25.
    front(k, 'w52114157', () => {
      climber(k, 25, [4.35, 5.1], (x) => 1.4 + (x - 4.3) * 1.6, [], ['#8d8f5a', '#7c7a4c', '#a09a68'], {
        density: 13,
        size: 0.42,
      })
      k.box(4.3, 3.28, 0.02, 1.1, 0.17, 0.03, '#e9e7df')
      k.sign(4.3, 3.28, 0.038, 1.04, 0.13, 'EDWARD STREET', '#e9e7df', '#1d1f21', 0, {
        border: false,
        height: 0.7,
        weight: 700,
      })
    })
    yield
    for (const car of cars) {
      terrain(k, () => parkedCar(k, car))
      yield
    }
  },
} satisfies Place
