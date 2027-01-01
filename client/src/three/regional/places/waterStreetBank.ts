import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { coat, roof, slope, stack, wall, white, type Light, type Look } from '../defrevilleParts'
import { door, opening, pipe, type Opening } from '../gwydirParts'
import type { Place } from '../placePainters'
import { glazed } from '../placeParts'
import { paintYard } from '../yardParts'
import { bankGardens, corner, gable } from './plans/waterStreetBank'

const clay = coat('agedClay:#563f30')
const coal = '#343235'

// On these two houses most openings face the water. Keep the screened
// windows closed and set the street thresholds up the slope.
function openings(k: Kit, windows: Opening[], entry?: Opening) {
  const holes = entry ? [...windows, entry] : windows
  return {
    lights: holes.map((o): Light => ({ ...o, panes: 'open' })),
    more() {
      for (const o of windows) {
        k.at(0, 0, -o.deep, 0, () =>
          glazed(k, o.x, o.low, o.w, o.top - o.low, {
            frame: white,
            glass: 'glass:#4f5c61',
            lights: Math.max(1, Math.round(o.w / 0.8)),
            transom: o.w > 1.3 ? 0.748 : 0,
            sill: 'stone:#bcb9ad',
          })
        )
      }
      if (entry) door(k, entry, { paint: '#344140', kind: 'glazed', glass: 'glass:#344447' })
    },
  }
}

// One straight run of roof. V increases towards Water Street. The
// broad pale verge and its darker soffit show against the east gable.
function fall(k: Kit, [left, right]: Vec2, [a, b]: Vec2, [low, high]: Vec2) {
  slope(
    k,
    [
      [left, low, -a],
      [right, low, -a],
      [right, high, -b],
      [left, high, -b],
    ],
    clay
  )
  const angle = Math.atan2(high - low, b - a),
    run = Math.hypot(high - low, b - a)
  const y = (low + high) / 2 - 0.071,
    z = -(a + b) / 2
  k.box((left + right) / 2, y, z, right - left, 0.117, run, '#504537', angle)
  for (const x of [left, right]) k.box(x, y, z, 0.049, 0.142, run, white, angle)
}

// Two unequal pitches and a narrow vertical step, also visible on
// the EA profiles. The lower slope continues down the long return.
// https://www.geograph.org.uk/photo/6237082
function steppedHouse(k: Kit) {
  const { origin, yaw, width: w, depth: d, wing, length } = corner
  const brick = coat('brick:#8a492e:#8b6754:.68')
  const look: Look = { brick, red: brick, stone: white }
  const step = 5.52,
    low = 5.2,
    high = 6.61,
    lip = 5.91
  const fallAt = (v: number) => lip - 0.306 * (v - step)
  rigid(k, k.ground(...origin), () =>
    k.at(origin[0], 0, origin[1], yaw, () => {
      wall(
        k,
        [0, 0],
        [w, 0],
        low,
        look,
        openings(k, [
          opening(2.1, 3.15, 0.41, 2.43),
          opening(5.37, 2.55, 0.41, 2.43),
          opening(8.64, 3.15, 0.41, 2.43),
          opening(2.1, 2.08, 3.27, 4.66),
          opening(5.37, 2.08, 3.27, 4.66),
          opening(8.64, 2.08, 3.27, 4.66),
        ])
      )
      wall(
        k,
        [w, 0],
        [w, step],
        [
          [0, low],
          [step, high],
        ],
        look
      )
      wall(
        k,
        [w, step],
        [w, d],
        [
          [0, lip],
          [d - step, fallAt(d)],
        ],
        look
      )
      wall(
        k,
        [w, d],
        [wing, d],
        fallAt(d),
        look,
        openings(k, [opening(2.56, 2.27, 0.97, 2.38), opening(2.56, 1.94, 3.37, 4.59)])
      )
      wall(
        k,
        [wing, d],
        [wing, length],
        [
          [0, fallAt(d)],
          [length - d, fallAt(length)],
        ],
        look,
        openings(k, [opening(1.81, 1.71, 1.02, 2.37), opening(5.23, 1.09, 1.18, 2.37)])
      )
      wall(
        k,
        [wing, length],
        [0, length],
        fallAt(length),
        look,
        openings(k, [opening(1.38, 1.61, 1.22, 2.44)], opening(wing - 2.45, 1.01, 0.49, 2.51, 0.184))
      )
      wall(
        k,
        [0, length],
        [0, step],
        [
          [0, fallAt(length)],
          [length - step, lip],
        ],
        look,
        openings(k, [opening(3.01, 1.08, 1.35, 2.28), opening(7.82, 1.67, 1.12, 2.32)])
      )
      wall(
        k,
        [0, step],
        [0, 0],
        [
          [0, high],
          [step, low],
        ],
        look
      )

      // The lower roof is continuous across the L. Split at the
      // corner so neither slope projects into the open drive.
      fall(k, [-0.208, w + 0.208], [-0.233, step + 0.134], [low - 0.06, high + 0.034])
      fall(k, [-0.19, w + 0.19], [step, d + 0.19], [lip, fallAt(d + 0.19)])
      fall(k, [-0.19, wing + 0.19], [d + 0.19, length + 0.207], [fallAt(d + 0.19), fallAt(length + 0.207)])
      k.box(w / 2, (high + lip) / 2, -step, w, high - lip, 0.126, coal)
      k.box(w / 2, low - 0.11, 0.23, w + 0.46, 0.106, 0.114, coal)
      k.box(wing / 2, fallAt(length) - 0.09, -length - 0.21, wing + 0.41, 0.099, 0.107, coal)
      for (const x of [0.15, w - 0.15]) pipe(k, x, -0.08, low - 0.14)
      stack(k, {
        u: [w - 0.23, w + 0.36],
        v: [4.07, 4.83],
        foot: -0.15,
        top: 7.23,
        brick,
        pots: 1,
        flare: 0.044,
        high: 0.271,
        tint: '#a36b47',
      })
    })
  )
}

function gableHouse(k: Kit) {
  const { origin, yaw, width: w, depth: d, lean, out } = gable
  const brick = coat('gault:#b49c75:#a48e72:.8')
  const look: Look = { brick, red: brick, stone: white }
  const eaves = 5.49,
    ridge = 7.84
  const end: Vec2[] = [
    [0, eaves],
    [d / 2, ridge],
    [d, eaves],
  ]
  rigid(k, k.ground(...origin), () =>
    k.at(origin[0], 0, origin[1], yaw, () => {
      wall(
        k,
        [0, 0],
        [w, 0],
        eaves,
        look,
        openings(k, [
          opening(1.78, 1.65, 3.98, 5.02),
          opening(5.21, 1.76, 3.66, 5.02),
          opening(8.4, 1.45, 3.66, 5.02),
          opening(5.21, 1.87, 0.98, 2.47),
          opening(8.4, 1.89, 0.98, 2.47),
        ])
      )
      wall(k, [w, 0], [w, d], end, look)
      wall(k, [0, d], [0, 0], end, look)
      wall(
        k,
        [w, d],
        [0, d],
        eaves,
        look,
        openings(
          k,
          [
            opening(1.96, 2.07, 1.06, 2.45),
            opening(w - 1.96, 2.07, 1.06, 2.45),
            opening(1.96, 1.82, 3.53, 4.87),
            opening(w - 1.96, 1.82, 3.53, 4.87),
          ],
          opening(w - 5.09, 1.02, 0.27, 2.45, 0.184)
        )
      )
      roof(k, {
        u: [0, w],
        v: [0, d],
        eaves,
        ridge,
        along: 'u',
        ends: ['gable', 'gable'],
        cover: clay,
        verge: 0.13,
        over: 0.206,
      })
      stack(k, {
        u: [w - 0.68, w - 0.1],
        v: [d / 2 - 0.41, d / 2 + 0.41],
        foot: 6.91,
        top: 8.47,
        brick,
        pots: 2,
        flare: 0.069,
        high: 0.245,
        tint: '#924d35',
      })

      // The short riverside projection is low enough that the upper
      // window is just clear of it. Leave the eastern side passage open.
      wall(k, [0, -out], [lean, -out], 3.01, look, openings(k, [opening(lean / 2, 3.03, 0.66, 2.63)]))
      wall(
        k,
        [0, 0],
        [0, -out],
        [
          [0, 3.76],
          [out, 3.01],
        ],
        look
      )
      wall(
        k,
        [lean, -out],
        [lean, 0],
        [
          [0, 3.01],
          [out, 3.76],
        ],
        look
      )
      fall(k, [-0.124, lean + 0.124], [-out - 0.16, 0], [2.94, 3.76])
      for (const x of [lean + 0.21, w - 0.15]) pipe(k, x, -0.09, eaves - 0.22)
    })
  )
}

export default {
  homes: { w135978729: steppedHouse, w135978718: gableHouse },
  *paint(k) {
    yield* paintYard(k, bankGardens)
  },
} satisfies Place
