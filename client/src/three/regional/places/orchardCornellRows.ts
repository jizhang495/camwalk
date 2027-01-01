import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { flatRoof } from '../bakerWindows'
import { coat, panel, shaded } from '../homeFinish'
import { balustrade } from '../homeModern'
import { door, light, pipe, slate } from '../orchardFacades'
import type { Place } from '../placePainters'
import { lampColumn, pitched, sheet, stack, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden, lamp, yaw } from './plans/orchardCornellRows'

const pale = coat('render:#e9e5da')
const buff = coat('gault:#cead7c')
const red = coat('brick:#ac6243')
const iron = 'metal:#595852'
const white = 'enamel:#e0e0d9'

// Looking back from Chieftain Way, the dark rail is at the upper floor
// only. The paired entrances step back from the pale walls by the path.
function pocket(k: Kit, x: number, b: number, h: number) {
  const l = x - 1.141,
    r = x + 1.141,
    depth = 0.873
  panel(k, l, r, b, h, -depth, shaded(pale, 0.692))
  k.at(x, 0, -depth, 0, () => light(k, 0, b + 1.172, 1.54, 2.051, 2, true))
  for (const s of [-1, 1]) {
    k.box(x + s * 1.114, (h + b) / 2, -depth / 2, 0.083, h - b, depth + 0.049, buff.tint)
  }
  k.box(x, b, -depth / 2, 2.289, 0.157, depth + 0.161, '#98826d')
  balustrade(k, l, r, b + 0.072, 0.119, 'glass:#747b73', 0.968)
  for (const s of [-1, 0, 1]) k.box(x + s * 1.109, b + 0.527, 0.138, 0.042, 1.048, 0.043, iron)
}

function linked(k: Kit, site: Feature) {
  const p = site.points
  const left = site.id === 'w262723074' || site.id === 'w262723078' || site.id === 'w262723086'
  const end = site.id === 'w262723074' || site.id === 'w262723089'
  const body = left ? [p[0], p[1], p[2], p[5], p[6], p[7]] : [p[4], p[5], p[6], p[7], p[0], p[3]]
  const wing = left ? [p[2], p[3], p[4], p[5]] : [p[2], p[3], p[0], p[1]]
  const h = end ? 8.767 : 8.926,
    head = 7.861
  flatRoof(k, body, h, 0.053, '#9a9890')
  flatRoof(k, wing, head, 0.077, '#989088')
  walls(
    k,
    site,
    h,
    ({ w }, b, i) => {
      const l = -w / 2,
        r = w / 2
      if (i === (left ? 2 : 4)) {
        panel(k, l, r, head, h, 0, buff)
        return
      }
      if (i === 0) {
        const x = left ? -0.833 : 0.833
        panel(k, l, r, b, 5.893, 0, pale)
        panel(k, l, x - 1.141, 5.893, h, 0, buff)
        panel(k, x + 1.141, r, 5.893, h, 0, buff)
        pocket(k, x, 5.893, h)
        light(k, -x * 1.71, 7.286, 0.701, 1.381, 1)
        for (const y of [1.418, 4.166]) {
          light(k, x, y, 1.268, 1.83, 2, true)
          light(k, -x * 1.64, y, 0.79, 1.366, 1)
        }
        pipe(k, left ? r - 0.14 : l + 0.14, h)
        return
      }
      panel(k, l, r, b, h, 0, i === (left ? 4 : 2) ? pale : buff)
      if (i === (left ? 4 : 2)) {
        for (const s of [-1, 1]) for (const y of [1.452, 4.152, 7.042]) light(k, s * w * 0.244, y, 1.148, 1.255)
      } else if (end && i === (left ? 5 : 1)) {
        for (const y of [4.12, 7.016]) light(k, left ? -1.821 : 1.834, y, 0.761, 1.356, 1)
      }
    },
    body
  )
  walls(
    k,
    site,
    head,
    ({ w }, b, i) => {
      if (i % 2 !== 0) return
      panel(k, -w / 2, w / 2, b, head, 0, shaded(pale, 0.84))
      if (i === 0) door(k, 0, white, 'long', false)
      else light(k, 0, 1.475, 0.857, 1.153, 1)
      for (const y of [4.085, 6.645]) light(k, 0, y, 0.75, 1.297, 1)
    },
    wing
  )
}

// A shallow side slope is visible above the bend of the road. The low
// rear eaves of this separate house reach just over one storey.
function one(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points
  const at = ([x, z]: Vec2, y: number): P3 => [x, y, z]
  const tip = ([x, z]: Vec2, [u, v]: Vec2): P3 => [x + 0.617 * (u - x), 7.632, z + 0.617 * (v - z)]
  const l = tip(a, d),
    r = tip(b, c),
    low = 3.136,
    high = 5.183
  sheet(k, [at(a, low), at(b, low), r, l], slate)
  sheet(k, [at(c, high), at(d, high), l, r], slate)
  sheet(k, [at(b, low), at(c, low), at(c, high), r], red.tint)
  sheet(k, [at(d, low), at(a, low), l, at(d, high)], red.tint)
  k.rod(...l, ...r, 0.109, 'slate:#504d49', 6)
  walls(k, site, high, ({ w }, base, i) => {
    const e = i === 2 ? high : low
    panel(k, -w / 2, w / 2, base, e, 0, red)
    if (i === 2) {
      door(k, 0, white, 'single')
      for (const s of [-1, 1]) {
        for (const y of [1.412, 4.085]) light(k, s * 3.167, y, 1.586, 1.184, 3)
        pipe(k, s * (w / 2 - 0.113), high)
      }
      light(k, 0, 4.085, 0.718, 0.895, 1)
    } else if (i === 0) {
      for (const x of [-3.626, 0, 3.626]) light(k, x, 1.464)
    }
    if (i === 2 || i === 0) k.box(0, e, 0.054, w, 0.128, 0.143, iron)
  })
}

// At the turning head the red gable is closest to the camera. Beyond it
// is the shorter gault end of the west row, with a step in the slate.
function pair(k: Kit, site: Feature) {
  const redRow =
    site.id === 'w262596827' || site.id === 'w262596826' || site.id === 'w262727511' || site.id === 'w262727512'
  const end = site.id === 'w262727516' || site.id === 'w262727515'
  const tall = site.id === 'w262727511' || site.id === 'w262727512'
  const masonry = redRow ? red : buff
  const front = redRow ? 3 : 1
  const low = end ? 4.946 : tall ? 5.734 : 5.302,
    high = end ? 7.714 : tall ? 8.907 : 8.431
  const sign = ['w262727516', 'w262727514', 'w262596825', 'w262596826', 'w262727512'].includes(site.id) ? 1 : -1
  const [x, z] = site.points[1],
    [a, b] = site.points[0],
    depth = Math.hypot(x - a, z - b)
  walls(k, site, low, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, low, 0, masonry)
    if (i === front) {
      k.at(0, 0, -depth / 2, 0, () =>
        pitched(k, {
          w: w / 2,
          d: depth / 2,
          eaves: low,
          ridge: high,
          finish: slate,
          wall: masonry.tint,
          over: 0.116,
          verge: 0.039,
        })
      )
      const u = sign * (w / 2 - 1.125)
      door(k, u, white, 'single')
      light(k, -u, 1.404, 1.419, 1.289)
      light(k, -u, 3.936, 1.346, 1.216)
      light(k, u, 4.229, 0.741, 0.753, 1)
      pipe(k, sign * (w / 2 - 0.119), low)
      if (site.id === 'w262596827' || site.id === 'w262727515')
        stack(k, -(w / 2 - 0.502), -depth / 2, high - 1.114, high + 0.593, masonry.tint, 1)
    } else if (i === 1 || i === 3) {
      light(k, sign * 0.81, 3.901, 1.672, 1.083, 3)
      light(k, sign * 0.88, 1.48, 1.574, 1.128, 3)
      light(k, -sign * 1.206, 1.326, 0.707, 1.454, 1)
    }
  })
}

export default {
  homes: {
    w262723074: linked,
    w262723076: linked,
    w262723078: linked,
    w262723081: linked,
    w262723086: linked,
    w262723089: linked,
    w262596829: one,
    w262727516: pair,
    w262727515: pair,
    w262727514: pair,
    w262727513: pair,
    w262596825: pair,
    w262596827: pair,
    w262596826: pair,
    w262727511: pair,
    w262727512: pair,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    lampColumn(k, ...lamp, yaw, 6.567, 'metal:#62696a')
  },
} satisfies Place
