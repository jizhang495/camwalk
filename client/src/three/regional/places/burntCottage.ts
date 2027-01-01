import { rng } from '../../../art/pixel'
import type { Feature, Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import { foliage, leafSprays } from '../../plants'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import { coat, sheet as panel, type Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { gravelUV, pave, sheet } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  base,
  depth,
  drive,
  end,
  fence,
  leaves,
  origin,
  plum,
  rear,
  stem,
  wide,
  yard,
  yaw,
} from './plans/burntCottage'

const buff = coat('gault:#976b4a:#765139:.57')
const clay = 'slate:#78513d',
  timber = 'wood:#67432e',
  white = '#e2dfd3',
  iron = 'metal:#38332c'
const ridge = 7.598,
  low = 2.52,
  turn = 5.29,
  centre = 3.35,
  steep = 0.419
const light = (x: number, w: number, lo: number, top: number, lights = 2): Hole => ({
  kind: lights ? 'window' : 'recess',
  x,
  w,
  low: lo,
  top,
  lights,
  deep: 0.102,
})

// Thin diagonal leads across the two kitchen lights. Behind these are
// the counter, oak cabinets and dark beams visible in the letting photos.
function kitchenLight(k: Kit, { x, w, low, top }: Hole) {
  const h = top - low,
    finish = 'metal:#65574b'
  panel(k, x - w / 2, x + w / 2, low, top, -0.101, 'plateGlass:#98a5a0')
  for (const s of [-1, 1]) {
    bar(k, x + (s * (w - 0.065)) / 2, low + h / 2, -0.062, 0.065, h, 0.075, white)
    bar(k, x, s < 0 ? low + 0.034 : top - 0.034, -0.062, w, 0.068, 0.077, white)
    // Trim each lead at the edge of the reveal.
    for (let i = -5; i <= 5; i++) {
      const y = h / 2 + i * 0.311,
        m = s * 1.62
      const a = Math.max(-w / 2, Math.min(-y / m, (h - y) / m)),
        b = Math.min(w / 2, Math.max(-y / m, (h - y) / m))
      if (b - a < 0.02) continue
      const lo = low + y + a * m,
        hi = low + y + b * m
      sheet(
        k,
        [
          [x + a, lo, -0.092],
          [x + b, hi, -0.092],
          [x + b, hi + 0.009, -0.092],
          [x + a, lo + 0.009, -0.092],
        ],
        finish
      )
    }
  }
  if (w > 1) bar(k, x, low + h / 2, -0.059, 0.069, h, 0.08, white)
}

function wall(k: Kit, w: number, h: number, holes: Hole[], foot = -0.589) {
  paintWall(k, {
    w,
    base: foot,
    tops: [
      [0, h],
      [w, h],
    ],
    holes,
    paint: () => buff,
  })
  for (const item of holes) {
    const { x, w, low, top, deep, lights } = item
    if (lights) casement(k, x, low, w, top - low, -deep, lights, 'plain', white, 2)
    else if (low > 0.6) kitchenLight(k, item)
    else {
      k.box(x, 1.146, -0.099, w, 2.109, 0.091, timber)
      casement(k, x, 1.094, w - 0.141, 1.017, -0.052, 2, 'plain', '#96704b', 7)
      k.box(x, 1.012, -0.027, 0.317, 0.104, 0.069, iron)
      k.box(x, 0.071, 0.083, w + 0.151, 0.171, 0.417, 'stone:#86715d')
    }
    if (low > 0.4) k.box(x, low - 0.027, -0.021, w + 0.129, 0.072, 0.235, 'stone:#948172')
  }
}

function kitchen(k: Kit) {
  const oak = 'wood:#925326',
    stone = 'stone:#3d3229',
    plaster = '#c5b391'
  k.box(1.399, 0.049, -1.622, 2.665, 0.151, 3.164, '#884c33')
  k.box(1.399, 2.355, -1.622, 2.665, 0.16, 3.164, plaster)
  k.box(1.399, 1.179, -3.183, 2.665, 2.355, 0.123, plaster)
  k.box(2.674, 1.179, -1.622, 0.137, 2.355, 3.164, plaster)
  k.box(0.353, 0.518, -1.716, 0.512, 0.855, 2.952, oak)
  k.box(0.396, 0.967, -1.716, 0.621, 0.083, 2.952, stone)
  k.box(1.54, 0.518, -0.361, 1.927, 0.855, 0.559, oak)
  k.box(1.606, 0.969, -0.396, 1.921, 0.082, 0.621, stone)
  k.box(1.433, 1.113, -0.519, 0.037, 0.275, 0.037, 'metal:#89857b')
  for (let i = 0; i < 4; i++) {
    k.box(0.663, 0.526, -0.693 - i * 0.648, 0.045, 0.768, 0.587, 'wood:#754022')
    k.box(1.352, 2.196, -0.52 - i * 0.73, 2.644, 0.149, 0.113, '#413329')
  }
  k.box(1.346, 1.019, -2.961, 2.515, 0.131, 0.513, stone)
  for (let i = 0; i < 3; i++) k.box(0.48 + i * 0.578, 1.781, -2.945, 0.534, 0.719, 0.386, oak)
}

function gable(k: Kit, front: boolean) {
  wall(k, wide, low, front ? [light(1.28, 1.232, 1.107, 2.03, 0), light(4.853, 1.253, 1.011, 2.071)] : [])
  k.at(steep, 0, 0, 0, () =>
    wall(
      k,
      wide - 2 * steep,
      turn,
      front
        ? [light(4.548 - steep, 1.222, 3.592, 4.846)]
        : [light(1.819 - steep, 1.206, 3.54, 4.838), light(4.825 - steep, 1.299, 3.603, 4.861)],
      low
    )
  )
  const top = front ? centre : wide - centre
  sheet(
    k,
    [
      [steep, turn, 0],
      [wide - steep, turn, 0],
      [top, ridge, 0],
    ],
    buff.tint
  )
  sheet(
    k,
    [
      [0, low, 0],
      [steep, low, 0],
      [steep, turn, 0],
      [0, low + 0.922, 0],
    ],
    buff.tint
  )
  sheet(
    k,
    [
      [wide - steep, low, 0],
      [wide, low, 0],
      [wide, low + 0.922, 0],
      [wide - steep, turn, 0],
    ],
    buff.tint
  )
  if (!front) return
  for (let i = 0; i < 5; i++) k.box(1.387 + i * 0.638, 3.279, 0.05, 0.047, 3.02, 0.063, 'wood:#73593c')
  for (let i = 0; i < 6; i++) k.box(2.65, 2.402 + i * 0.411, 0.061, 2.671, 0.046, 0.064, 'wood:#73593c')
}

// Both sides break to a much steeper run below the first upstairs light.
function roof(k: Kit) {
  for (const side of [-1, 1]) {
    const x = (u: number) => (side < 0 ? u : wide - u)
    function run(a: number, y: number, b: number, h: number) {
      const face: Point[] = [
        [a, y, -depth - 0.141],
        [a, y, 0.133],
        [b, h, 0.133],
        [b, h, -depth - 0.141],
      ]
      sheet(k, side < 0 ? face : face.reverse(), clay)
      for (const z of [-depth - 0.119, 0.097]) k.rod(a, y, z, b, h, z, 0.052, timber, 5)
    }
    run(x(-0.224), low, x(steep), turn)
    run(x(steep), turn, centre, ridge)
    k.box(x(-0.2), low - 0.092, -depth / 2, 0.142, 0.166, depth + 0.322, timber)
    k.box(x(-0.276), low - 0.068, -depth / 2, 0.117, 0.104, depth + 0.329, iron)
    k.cyl(x(-0.079), low / 2, -0.346, 0.048, 0.048, low, iron, 6)
  }
  k.box(centre, ridge + 0.019, -depth / 2, 0.191, 0.123, depth + 0.361, clay)
  const pitch = Math.atan2(turn - low, steep + 0.224)
  const lightHeight = 4.281,
    lightX = steep - (turn - lightHeight) / Math.tan(pitch) - 0.035
  for (const z of [-2.731, -1.501]) {
    k.box(lightX, lightHeight, z, 1.135, 0.077, 0.79, iron, 0, 0, pitch)
    k.box(lightX - 0.044, lightHeight + 0.011, z, 1.027, 0.029, 0.709, '#91aab4', 0, 0, pitch)
  }
  k.at(-0.336, 0, -5.853, -Math.PI / 2, () => {
    k.box(0, 3.948, -0.43, 1.539, 2.285, 0.86, 'wood:#4f3e35')
    casement(k, 0, 2.904, 0.892, 1.845, 0.015, 1, 'top', white, 2)
    k.box(0, 5.162, -0.423, 1.779, 0.144, 1.231, clay, 0.227)
    k.box(0, 5.014, 0.201, 1.788, 0.184, 0.133, clay)
  })
  k.box(centre, 7.693, -3.431, 0.743, 0.899, 0.794, buff.tint)
  k.box(centre, 8.087, -3.431, 0.82, 0.12, 0.858, 'stone:#776453')
  k.cyl(centre, 8.246, -3.431, 0.127, 0.141, 0.251, '#8e4f38', 7)
  k.rod(centre + 0.053, 7.504, 0.076, centre + 0.053, 8.198, 0.076, 0.014, iron, 4)
  k.rod(centre - 0.059, 8.02, 0.076, centre + 0.211, 8.02, 0.076, 0.018, iron, 4)
}

function house(k: Kit, site: Feature) {
  k.at(origin[0], k.scope === 'building' ? 0 : base - foundationLevel(site), origin[1], yaw, () => {
    gable(k, true)
    k.at(wide, 0, -depth, Math.PI, () => gable(k, false))
    k.at(0, 0, -depth, -Math.PI / 2, () =>
      wall(k, depth, low + 0.922, [
        light(depth - 9.24, 1.29, 1.034, 2.012),
        light(depth - 6.776, 1.05, 0.085, 2.186, 0),
        light(depth - 4.268, 1.078, 1.106, 2.058),
        light(depth - 2.458, 0.536, 1.202, 2.034, 0),
        light(depth - 1.038, 1.36, 1.082, 2.038, 0),
      ])
    )
    k.at(wide, 0, 0, Math.PI / 2, () =>
      wall(k, depth, low + 0.922, [light(2.115, 1.374, 1.074, 2.117), light(6.071, 1.461, 0.355, 2.092)])
    )
    kitchen(k)
    roof(k)
    for (const [x, w, z, d] of [
      [(wide + 0.23) / 2, wide - 0.23, -(depth + rear) / 2, rear - depth],
      [(end + wide) / 2, end - wide, -(8.237 + rear) / 2, rear - 8.237],
    ]) {
      k.box(x, 1.042, z, w, 2.891, d, buff.tint)
      k.box(x, x > wide ? 2.534 : 2.541, z, w + 0.127, 0.143, d + 0.147, iron)
    }
  })
}

function gate(k: Kit, [a, b]: Vec2[], cross: boolean) {
  const [x, z] = a,
    [u, v] = b,
    w = Math.hypot(u - x, v - z)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
      for (let i = 0; i <= 4; i++) k.box(w / 2, 0.187 + i * 0.225, 0, w, 0.074, 0.052, white)
      for (const x of [0, w]) {
        k.box(x, 0.582, 0, 0.123, 1.266, 0.112, white)
        k.cyl(x, 1.232, 0, 0.019, 0.079, 0.097, white, 4)
      }
      if (cross) {
        for (const s of [-1, 1])
          k.box(
            w / 2,
            0.634,
            s * 0.037,
            Math.hypot(0.901, w),
            0.078,
            0.049,
            white,
            0,
            0,
            s * Math.atan2(0.901, w)
          )
        k.box(0.061, 1.12, 0, 0.145, 0.072, 0.151, iron)
      } else k.box(w / 2, 0.576, 0, 0.084, 1.215, 0.101, white)
    })
  )
}

export default {
  homes: { w179424770: house },
  *paint(k) {
    yield* paintYard(k, yard)
    pave(k, drive, 0.023, 'looseGravel:#9a8b7b', gravelUV)
    gate(k, fence, false)
    for (const leaf of leaves) gate(k, leaf, true)
    yield
    const random = rng(179424770)
    for (const [p, size, tint] of [
      [plum, 5.173, '#703742'],
      [stem, 3.764, '#687334'],
    ] as const) {
      const [x, z] = p
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, yaw, () => {
          k.rod(0, -0.16, 0, 0.07, size * 0.929, 0, 0.062, timber, 6)
          const leaf = foliage(tint)
          for (let i = 0; i < 7; i++) {
            const a = i * 2.397,
              reach = size * (0.102 + random(0.127))
            const u = Math.sin(a) * reach,
              v = Math.cos(a) * reach
            const y = size * (0.52 + random(0.279))
            k.rod(0.014, size * 0.327, 0, u, y, v, 0.032, timber, 5)
            for (const s of [-1, 1]) {
              const turn = a + s * 0.977
              const X = u + 0.432 * Math.sin(turn),
                Z = v + 0.366 * Math.cos(turn)
              const top = y + size * (0.068 + random(0.139))
              k.rod(u, y, v, X, top, Z, 0.014, timber, 4)
              leafSprays(k, [X, top, Z], size * 0.166, leaf, random, 39)
            }
          }
        })
      )
    }
  },
} satisfies Place
