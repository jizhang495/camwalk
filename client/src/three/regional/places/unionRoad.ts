import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { clippedHedge } from '../clippedHedge'
import { railings } from '../hillsVillas'
import type { Place } from '../placePainters'
import { gardenWall, pave, sheet, shrub, type P3 } from '../placeParts'
import { like } from '../unionRoadParts'
import {
  boat,
  clipped,
  eastWall,
  flight,
  hedgeHeights,
  landingLevel,
  lowWall,
  on,
  posts,
  rampFoot,
  statue,
  west,
} from './plans/unionRoad'

// Forecourts of the Scott Polar Research Institute and of the chemical laboratories.
// Seen: hedge, iron gate, statue and front steps in https://www.geograph.org.uk/photo/4982798 of
// 12 March 2016 and 1960478 of 2010, the west court with its boat, tree, ramp and yellow lines in
// 8315105 of 9 May 2026, the planes and the low wall in
// https://www.cambridge2000.com/cambridge2000/html/0004/P4090675.html of 9 April 2000 and the garden on
// Union Road in https://www.cambridge2000.com/cambridge2000/html/2018/P70114731m.html of 11 July 2018.
// Measured: trees from the Environment Agency 1 m height survey flown on 11 December 2019.
// Estimated: paths and statue position, hedge and wall lengths, ramp incline and the west sill height.
const iron = '#24272a',
  bronze = 'metal:#4a5650',
  flags = 'flags:#c2bba9',
  yellow = 'marking:#d8b13a'

/** Bronze youth with his arms spread wide, on a stone pedestal over two steps. */
function youth(k: Kit) {
  const [x, z] = statue
  terrain(k, () =>
    k.at(x, 0, z, yawOf(on(1, 0), on(0, 0)) + Math.PI, () => {
      k.box(0, 0.08, 0, 2, 0.36, 2, 'portland:#d2c4a0')
      k.box(0, 0.36, 0, 1.2, 0.24, 1.2, 'portland:#dccda8')
      k.box(0, 0.95, 0, 0.78, 1, 0.78, 'portland:#e2d4b0')
      k.box(0, 1.5, 0, 0.92, 0.14, 0.92, 'stone:#a9bba6')
      k.box(0, 1.76, 0, 0.56, 0.4, 0.56, bronze)
      for (const s of [-1, 1]) {
        k.rod(s * 0.09, 1.96, 0, s * 0.1, 2.42, 0.02, 0.06, bronze, 6)
        k.rod(s * 0.1, 2.42, 0.02, s * 0.09, 2.84, 0, 0.085, bronze, 6)
        k.rod(s * 0.18, 3.36, 0, s * 0.52, 3.38, 0.02, 0.05, bronze, 6)
        k.rod(s * 0.52, 3.38, 0.02, s * 0.9, 3.44, 0.06, 0.035, bronze, 6)
        k.ball(s * 0.93, 3.45, 0.07, 0.05, 0.04, 0.04, bronze)
      }
      k.ball(0, 2.88, 0, 0.17, 0.16, 0.13, bronze)
      k.ball(0, 3.2, 0, 0.2, 0.3, 0.14, bronze)
      k.ball(0, 3.62, -0.02, 0.095, 0.13, 0.11, bronze)
    })
  )
}

/** Sir Ernest Shackleton on low chocks. Section widths and rigging are estimated from the court view. */
function whaler(k: Kit) {
  const [x, z] = boat,
    ground = k.ground(x, z)
  rigid(k, ground, () =>
    k.at(x, 0, z, yawOf(on(1, 0), on(0, 0)), () => {
      const dark = 'matte:#393837',
        white = 'enamel:#e9e7db',
        mast = 'matte:#e0e0d2'
      // From the keel through the rubbing strake to the gunwale. The deck
      // follows the taper of the hull all the way to the two stems.
      const section = (u: number, side: number): P3[] => {
        const t = Math.max(0, (Math.abs(u) - 1.1) / 1.6),
          w = side * 0.79 * (1 - t * t),
          rise = 0.21 * t * t
        return [
          [u, 0.105 + rise, 0],
          [u, 0.39 + rise, 0.73 * w],
          [u, 0.79 + rise, 0.97 * w],
          [u, 0.837 + rise, w],
          [u, 1.13 + rise, w],
          [u, 1.18 + rise, w],
        ]
      }
      const colours = [dark, white, 'matte:#92897b', white, 'matte:#564f43']
      const stations = [-2.7, -2.34, -1.8, -1.1, 1.1, 1.8, 2.34, 2.7]
      for (let i = 1; i < stations.length; i++) {
        const a = stations[i - 1],
          b = stations[i]
        for (const side of [-1, 1]) {
          const l = section(side > 0 ? a : b, side),
            r = section(side > 0 ? b : a, side)
          colours.forEach((colour, j) => sheet(k, [l[j], r[j], r[j + 1], l[j + 1]], colour))
        }
        sheet(k, [section(a, 1)[4], section(b, 1)[4], section(b, -1)[4], section(a, -1)[4]], 'matte:#aa9677')
      }
      k.sign(0, 0.994, 0.798, 2.09, 0.2, 'Sir Ernest Shackleton', 'transparent', '#28261f', 0, {
        font: 'Georgia,serif',
        weight: 600,
        height: 0.76,
        border: false,
      })
      for (const side of [-1, 1]) {
        const u = side * 1.4,
          low = k.ground(u, 0) - ground - 0.045
        k.box(u, (low + 0.14) / 2, 0, 0.52, 0.14 - low, 1.18, dark)
        for (const d of [-0.43, 0.43]) k.box(u, 0.225, d, 0.31, 0.19, 0.24, dark)
        const end = 2.7 * side
        k.rod(end, 0.31, 0, end, 1.46, 0, 0.047, white, 6)
        k.rod(0.45, 5.91, 0, end, 1.41, 0, 0.009, 'metal:#8d8475', 5)
      }
      k.rod(0.45, 1.12, 0, 0.45, 6.35, 0, 0.051, mast, 8)
    })
  )
}

function gate(k: Kit) {
  for (const [i, [x, z]] of posts.entries())
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yawOf(on(1, 0), on(0, 0)), () => {
        k.box(0, 0.68, 0, 0.37, 1.56, 0.37, iron)
        k.box(0, 0.14, 0, 0.45, 0.38, 0.45, iron)
        k.box(0, 1.37, 0, 0.4, 0.03, 0.4, iron)
        k.box(0, 1.46, 0, 0.47, 0.06, 0.47, iron)
        k.box(0, 1.51, 0, 0.42, 0.04, 0.42, 'metal:#616670')
        k.at(0, 1.59, 0, Math.PI / 4, () => k.cyl(0, 0, 0, 0.02, 0.28, 0.12, 'matte:#535964', 4))
        // Ring pulls on the road face and return of each post.
        for (const turn of [0, i ? Math.PI / 2 : -Math.PI / 2])
          k.at(0, 0.6, 0, turn, () => {
            const ring = (j: number, r: number): P3 => [
              Math.cos((Math.PI * j) / 6) * r,
              Math.sin((Math.PI * j) / 6) * r,
              -0.203,
            ]
            for (let j = 0; j < 12; j++)
              sheet(
                k,
                [ring(j, 0.102), ring(j + 1, 0.102), ring(j + 1, 0.129), ring(j, 0.129)],
                'metal:#525357'
              )
            k.box(0, 0.117, -0.204, 0.047, 0.054, 0.049, iron)
          })
      })
    )
  railings(k, on(19.73, 7.27), on(19.5, 9.3), 1.24, { pitch: 0.12, posts: 1 })
  railings(k, on(17.27, 7.27), on(17.5, 9.3), 1.24, { pitch: 0.12, posts: 1 })
}

/** The short flight and the inclined path meet on one landing in front of the glazed west doors. */
function approach(k: Kit) {
  const { door, head, toe, left, split, right } = west
  const yaw = yawOf(on(1, 0), on(0, 0)),
    top = landingLevel,
    foot = rampFoot,
    slab = 'aggregate:#aaa496',
    rail = 'metal:#c4c3b9'
  for (const { a, b, end, height } of flight) {
    const [x, z] = on((a + b) / 2, (left + end) / 2)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.box(0, (height - 0.1) / 2, 0, b - a, height + 0.1, end - left, slab)
        k.box((a - b) / 2 + 0.025, height, (split - end) / 2, 0.06, 0.009, split - left, 'stone:#c5bfae')
      })
    )
  }
  const at = (s: number, d: number, y: number): P3 => {
    const [x, z] = on(s, d)
    return [x, y, z]
  }
  absolute(k, () => {
    const a = at(head, split, top),
      b = at(toe, split, foot),
      c = at(toe, right, foot),
      d = at(head, right, top)
    sheet(k, [a, b, c, d], 'flags:#aea897')
    sheet(k, [d, c, at(toe, right, foot - 0.15), at(head, right, foot - 0.15)], slab)
    sheet(k, [c, b, at(toe, split, foot - 0.15), at(toe, right, foot - 0.15)], slab)
    // Pale retaining wall with a level coping under the inside handrail.
    const [x, z] = on((head + toe) / 2, split)
    k.at(x, top, z, yaw, () => {
      k.box(0, -0.39, 0, toe - head, 0.78, 0.2, 'aggregate:#cdbfa7')
      k.box(0, 0.028, 0, toe - head, 0.056, 0.23, 'portland:#dbd3bf')
    })
    for (const edge of [split, right]) {
      k.rod(...at(head, edge, top + 0.94), ...at(toe, edge, foot + 0.94), 0.028, rail, 7)
      for (let j = 0; j <= 5; j++) {
        const s = head + ((toe - head) * j) / 5,
          y = top + ((foot - top) * j) / 5
        k.rod(...at(s, edge, edge === split ? top + 0.05 : y), ...at(s, edge, y + 0.94), 0.023, rail, 6)
      }
    }
    k.rod(...at(door, right, top + 0.94), ...at(head, right, top + 0.94), 0.028, rail, 7)
  })
}

/** Painted line on the ground. */
function stripe(k: Kit, a: Vec2, b: Vec2, tint: string, wide = 0.1) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [((b[1] - a[1]) / l) * (wide / 2), ((a[0] - b[0]) / l) * (wide / 2)]
  pave(
    k,
    [
      [a[0] + u, a[1] + v],
      [b[0] + u, b[1] + v],
      [b[0] - u, b[1] - v],
      [a[0] - u, a[1] - v],
    ],
    -0.014,
    tint
  )
}

const place: Place = {
  *paint(k) {
    // Lawns and paths before and beside the institute
    pave(
      k,
      [on(6.2, 6.6), on(19.6, 6.6), on(19.6, 13), on(17, 24.5), on(10.4, 24.5), on(6.4, 21.4)],
      -0.034,
      'grass:#739150'
    )
    pave(
      k,
      [on(19.6, 6.6), on(52.4, 6.6), on(52.4, 14.4), on(45, 14.4), on(44.4, 12.3), on(19.6, 13)],
      -0.034,
      'grass:#739150'
    )
    yield
    pave(
      k,
      [on(17.3, 6.4), on(19.5, 6.4), on(19.5, 9.4), on(52.4, 9.2), on(52.4, 10.9), on(17.3, 11.1)],
      -0.022,
      flags
    )
    pave(k, [on(29.4, 11), on(32.6, 11), on(32.6, 12.7), on(29.4, 12.8)], -0.022, flags)
    pave(k, [on(12.8, 10.6), on(17.3, 10.6), on(17.3, 14.2), on(12.8, 14.2)], -0.022, flags)
    yield
    // West court
    pave(
      k,
      [
        on(42.2, 14.4),
        on(53, 14.4),
        on(53, 48),
        on(46.7, 48),
        on(46.2, 35.3),
        on(38, 35.2),
        on(37.6, 24.6),
        on(42.2, 24.4),
      ],
      -0.032,
      'asphalt:#b3a99a'
    )
    // Coarse pale stones around the tree, with a narrow edging against the drive.
    pave(k, [on(37.7, 24.7), on(46, 24.7), on(46, 30.65), on(37.9, 30.3)], -0.024, 'flint:#e6dccb')
    stripe(k, on(46, 24.7), on(46, 30.65), 'metal:#595749', 0.045)
    pave(k, [on(37.9, 30.3), on(46, 30.65), on(46, 33.12), on(37.9, 33.12)], -0.024, 'flags:#aaa290')
    yield
    // Single diagonal hatch at the bottom of the steps, crossed lines beyond the ramp.
    for (const d of [30.8, 32.95]) stripe(k, on(46, d), on(52.6, d), yellow, 0.08)
    for (let s = 46.15; s <= 51.15; s += 1) stripe(k, on(s + 1.4, 30.8), on(s, 32.95), yellow, 0.08)
    for (const s of [46.75, 47.4]) stripe(k, on(s, 32.95), on(s, 36), yellow, 0.07)
    for (let d = 33; d < 35.9; d += 1.45) {
      stripe(k, on(46.75, d), on(47.4, d + 1.42), yellow, 0.07)
      stripe(k, on(47.4, d), on(46.75, d + 1.42), yellow, 0.07)
    }
    for (const s of [47.4, 52.6]) stripe(k, on(s, 36), on(s, 47), yellow)
    for (let d = 36; d < 46; d += 3) {
      stripe(k, on(47.4, d), on(52.6, d + 2.6), yellow)
      stripe(k, on(52.6, d), on(47.4, d + 2.6), yellow)
    }
    yield
    for (const [i, line] of clipped.entries()) {
      clippedHedge(k, line, hedgeHeights[i], 0.88, '#6a864f')
      yield
    }
    gardenWall(k, eastWall, 1.85, like('gault:#8d7a5e'))
    approach(k)
    yield
    gate(k)
    yield
    youth(k)
    whaler(k)
    yield

    // Planted strip before the laboratories
    pave(
      k,
      [
        [563.8, 621.2],
        [566.4, 626.6],
        [572.6, 629.9],
        [499.6, 663.5],
        [500, 652.4],
        [506.6, 646],
        [530.4, 635.7],
      ],
      -0.034,
      'grass:#739150'
    )
    pave(
      k,
      [
        [572.4, 628],
        [573.1, 630],
        [500.4, 663.5],
        [499.6, 661.6],
      ],
      -0.02,
      flags
    )
    yield
    gardenWall(k, lowWall, 0.5, like('brick:#8a6a52'), 'portland:#cec6b2', 0.3)
    yield
    for (const [x, z, size] of [
      [512, 652.6, 1],
      [526, 646.4, 1.2],
      [536.4, 642.2, 0.9],
      [547.4, 636.4, 1.1],
      [557.6, 632.6, 1],
    ])
      shrub(k, x, z, size, '#55713f')
    yield

    // Garden and paving of the newest laboratory on Union Road
    pave(
      k,
      [
        [581.2, 719],
        [602.4, 712.5],
        [600.6, 707],
        [581.7, 712.7],
      ],
      -0.03,
      'pavers:#b5aea2'
    )
    for (const [x, z, size] of [
      [584.4, 723.3, 0.8],
      [587.4, 722.3, 0.9],
      [590.6, 721.4, 0.7],
      [593.6, 720.4, 0.9],
      [585.6, 719.6, 0.8],
      [591.4, 717.8, 0.8],
    ])
      shrub(k, x, z, size, x % 3 > 1.5 ? '#6d8a4a' : '#587742')
    terrain(k, () => {
      k.at(592, 0, 715.1, 0.3, () => k.box(0, 0.24, 0, 5, 0.5, 0.6, 'aggregate:#c9c3b5'))
      for (const x of [597.8, 599.8]) k.cyl(x, 0.5, 717 - (x - 597.8) * 0.3, 0.07, 0.07, 1, 'metal:#a9adad', 8)
    })
  },
}
export default place
