import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import { linkRing, road } from '../helmorePlan'
import type { Place } from '../placePainters'
import { along, gardenWall, pave } from '../placeParts'
import { plot } from '../yardPlan'
import {
  bin,
  corner,
  facing,
  fingerpost,
  guide,
  high,
  join,
  low,
  north,
  opposite,
  plate,
  posts,
  slope,
  south,
  tree,
  turn,
  welcome,
  width,
} from './plans/helmoreSouth'

const render = 'render:#e9e7df',
  coping = 'brick:#995f48',
  navy = 'enamel:#162347',
  metal = 'metal:#878e90',
  iron = 'enamel:#33373a'

// Match the flags and the exact end line of matthewSchool.ts at the north.
// Finish against the backs of both pavements at the Bradmore Street corner.
function forecourt(k: Kit) {
  const end = road.local(linkRing[3])[0]
  pave(
    k,
    [corner, join, road.map([end, -0.1]), [1053.7, -11.9], [1028.54, 26.84], [1042.64, 35.38]],
    -0.031,
    'flags:#c9b9a6'
  )

  // The ramp follows the existing walking grade. Its north cheek slopes
  // down to the lower courtyard. Keep the low end upright at the opening.
  gardenWall(k, north, high - 0.06, render, coping, width)
  gardenWall(k, south, opposite - 0.06, render, coping, width)
  // The render darkens at the joint with the paving, including down the ramp.
  for (const line of [north, slope, south])
    along(k, line, 3, (size) => k.box(0, -0.011, 0, size, 0.089, width + 0.012, 'render:#a5a298'))
  const [x, z] = slope[0],
    run = Math.hypot(slope[1][0] - x, slope[1][1] - z),
    half = width / 2
  terrain(k, () =>
    k.at(x, 0, z, turn, () => {
      const a = high - 0.05,
        b = low - 0.05
      k.groundWall([0, a, half], [0, -0.09, half], [run, -0.09, half], [run, b, half], render)
      k.groundWall([run, b, -half], [run, -0.09, -half], [0, -0.09, -half], [0, a, -half], render)
      k.groundWall([run, b, half], [run, -0.09, half], [run, -0.09, -half], [run, b, -half], render)
      k.box(
        run / 2,
        (low + high) / 2 - 0.03,
        0,
        Math.hypot(run, high - low) + 0.025,
        0.06,
        width + 0.06,
        coping,
        0,
        0,
        Math.atan2(low - high, run)
      )
      k.cyl(0.33, 0.135, half, 0.062, 0.062, 0.019, metal, 10, Math.PI / 2)
      k.cyl(0.33, 0.135, half + 0.008, 0.047, 0.047, 0.012, iron, 10, Math.PI / 2)
    })
  )
}

function upright(k: Kit, [x, z]: Vec2, yaw: number, draw: () => void) {
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, draw))
}

// Southern welcome sign in the June 2023 photograph. Plain lettering,
// folded yellow edge and slim dark supports above two courses of grey brick.
function totem(k: Kit) {
  upright(k, welcome, facing, () => {
    // Two courses, stepped back half a brick. Leave mortar visible at the joints.
    for (const row of [0, 1]) {
      const count = 8 - row,
        depth = row ? 0.48 : 0.65
      k.box(
        0,
        row ? 0.102 : -0.01,
        0,
        count * 0.206 - 0.016,
        row ? 0.075 : 0.149,
        depth - 0.01,
        'honedStone:#46484a'
      )
      for (let i = 0; i < count; i++)
        k.box(
          (i + 0.5 - count / 2) * 0.206,
          row * 0.075 + 0.035,
          0,
          0.2,
          0.069,
          depth,
          i % 3 === row ? 'honedStone:#626568' : 'honedStone:#55595d'
        )
    }
    for (const x of [-0.48, 0.48]) k.box(x, 0.206, 0, 0.085, 0.15, 0.115, iron)
    k.rod(0.11, 0.15, 0, 0.39, 0.28, 0, 0.016, iron)
    k.box(0, 1.705, 0, 1.18, 2.89, 0.2, navy)
    k.box(-0.592, 1.705, 0, 0.047, 2.87, 0.204, 'enamel:#efce36')
    k.box(0, 3.141, 0, 1.194, 0.018, 0.209, 'enamel:#232b47')
    const font = 'Arial,sans-serif'
    k.sign(-0.105, 2.89, 0.104, 0.54, 0.265, 'a.r.u.', 'transparent', '#ffdb40', 0, {
      font,
      height: 0.84,
      weight: 500,
      pixelsPerMetre: 460,
    })
    for (const [i, words] of ['Welcome to', 'Cambridge'].entries())
      k.sign(-0.04, 2.648 - i * 0.172, 0.104, 0.675, 0.161, words, 'transparent', '#f3f3ee', 0, {
        font,
        height: 0.76,
        weight: 500,
        pixelsPerMetre: 460,
      })
  })
  // Reverse of the leaning plate between the pavement and the plinth.
  upright(k, plate, facing, () => {
    k.rod(0, -0.08, 0, 0.235, 2.54, 0, 0.033, metal)
    k.box(0.214, 2.335, -0.052, 0.295, 0.44, 0.041, 'metal:#67757d', 0, 0, -0.09)
    for (const y of [2.16, 2.51]) k.box(y * 0.09, y, -0.022, 0.29, 0.026, 0.05, metal, 0, 0, -0.09)
  })
}

function furniture(k: Kit) {
  // The smaller board is partly hidden behind the south wall. No legible text.
  upright(k, guide, turn, () => {
    k.box(0, 0.78, 0, 0.5, 1.68, 0.14, navy)
    k.box(0, 1.147, 0.071, 0.405, 0.754, 0.012, 'enamel:#aebaa1')
    k.box(0, 1.576, 0.072, 0.41, 0.035, 0.012, 'enamel:#d6be44')
  })
  // Blue direction panel immediately above the board. The lettering is unclear.
  upright(k, fingerpost, turn, () => {
    k.cyl(0, 1.315, 0, 0.049, 0.049, 2.79, metal, 8)
    k.box(0, 2.57, 0.061, 1.59, 0.29, 0.053, 'enamel:#abaead')
    k.box(0, 2.57, 0.088, 1.55, 0.254, 0.012, navy)
  })
  upright(k, bin, turn, () => {
    k.cyl(0, 0.318, 0, 0.243, 0.236, 0.736, iron, 12)
    for (let i = 0; i < 12; i++)
      k.at(0, 0, 0, (i * Math.PI) / 6, () => k.box(0, 0.337, 0.237, 0.112, 0.637, 0.021, 'wood:#795746'))
    for (const x of [-0.205, 0.205]) k.box(x, 0.767, 0, 0.058, 0.201, 0.207, iron)
    k.cyl(0, 0.884, 0, 0.21, 0.255, 0.092, iron, 12)
  })
  for (const { at, height } of posts)
    upright(k, at, turn, () => {
      k.cyl(0, (height - 0.08) / 2, 0, 0.115, 0.115, height + 0.08, 'enamel:#c2c8c7', 12)
      k.cyl(0, 0.052, 0, 0.131, 0.135, 0.18, metal, 12)
    })
}

// In June 2023 the summer crown masks the upper atrium, with just over
// two metres clear below it. The 2019 EA peaks (9.76 and 9.58 m) are
// 4–5 m east of the photographed stem. Estimate a spread of 10 m and
// a height near 11.5 m from the later view, keeping one stem at the pit.
function entranceTree(k: Kit) {
  pave(k, plot(tree, turn, 1.11, 1.11), -0.023, 'stone:#989488')
  pave(k, plot(tree, turn, 1.01, 1.01), -0.014, 'aggregate:#5a4b38')
  upright(k, tree, turn, () => {
    const rand = rng(7523209),
      bark = 'bark:#53483e'
    k.cyl(0, 0.094, 0, 0.194, 0.255, 0.34, bark, 10)
    k.cyl(0, 1.265, 0, 0.161, 0.198, 2.31, bark, 10)
    k.cyl(0, 6.01, 0, 0.048, 0.163, 7.38, bark, 10)
    // Only the fork and inner boughs carry opaque growth. Keep small
    // gaps between the spreading lower limbs and lift the higher tips.
    k.ball(0, 5.79, 0, 1.89, 3.06, 1.73, 'foliage:#77934c')
    const layers = [
      // Limbs, height, reach, horizontal and vertical spread, leaf tint.
      [6, 3.66, 2.84, 2.18, 1.17, '#688644'],
      [5, 5.42, 3.08, 2.29, 1.53, '#7c984c'],
      [4, 7.37, 2.53, 2.21, 1.65, '#8da555'],
      [3, 9.4, 1.55, 2.03, 1.84, '#a2b95d'],
    ] as const
    for (const [count, y, reach, radius, rise, tint] of layers) {
      const { core, tints, light = 1 } = foliage(tint)
      const start = rand(Math.PI)
      for (let i = 0; i < count; i++) {
        const a = start + (2 * Math.PI * i) / count + rand(0.4),
          out = reach + rand(0.62) - 0.31,
          x = Math.cos(a) * out,
          z = Math.sin(a) * out,
          h = y + rand(0.59) - 0.23,
          root = Math.max(2.11, y - 2.43) + rand(0.44)
        k.rod(0, root, 0, x * 0.5, h - 0.62, z * 0.5, 0.122 - y * 0.007, bark, 6)
        k.rod(x * 0.5, h - 0.62, z * 0.5, x, h, z, 0.041, bark, 5)
        k.ball(x * 0.79, h, z * 0.79, radius * 0.62, rise * 0.69, radius * 0.57, core)
        // Short shoots twist independently. Long tangential sprays make a
        // conspicuous lattice at the distance of the opposite pavement.
        for (let j = 0; j < 134; j++) {
          const angle = j * 2.4 + rand(0.63),
            v = rand(2) - 1,
            r = 0.43 + rand(0.57),
            flat = radius * r * Math.sqrt(1 - v * v),
            u = x + flat * Math.cos(angle),
            top = Math.max(2.47, h + v * rise * r),
            w = z + flat * Math.sin(angle)
          const bearing = angle + rand(3.4) - 1.7,
            c = Math.cos(bearing),
            s = Math.sin(bearing),
            tilt = rand(1.76) - 0.78,
            roll = rand(2) - 1,
            length = 0.45 + rand(0.27),
            run = length * Math.sqrt(1 - tilt * tilt),
            up = length * tilt,
            across = length * 0.31 * roll,
            lift = 0.31 * Math.sqrt(1 - roll * roll)
          leafCard(
            k,
            (p, t) => [
              u + c * run * (t - 0.43) - (s * across + c * up * lift) * p,
              top + up * (t - 0.43) + run * lift * p,
              w + s * run * (t - 0.43) + (c * across - s * up * lift) * p,
            ],
            tints[j % tints.length],
            [0.64 * light, (0.72 + r * 0.27) * light]
          )
        }
      }
    }
  })
}

export default {
  *paint(k) {
    forecourt(k)
    yield
    totem(k)
    yield
    furniture(k)
    yield
    entranceTree(k)
  },
} satisfies Place
