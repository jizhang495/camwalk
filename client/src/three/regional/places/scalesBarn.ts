import type { Feature, Vec2 } from '../../../geo'
import { entrance, slope } from '../../blocks/grantchesterCottages'
import { foundationLevel } from '../../foundations'
import type { Kit } from '../../kit'
import { coat } from '../homeFinish'
import { casement, paintWall, type Hole } from '../homeFronts'
import type { Place } from '../placePainters'
import { sheet, type P3 } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import { base, boardYaw, depth, nameboard, origin, plate, wide, yard, yaw } from './plans/scalesBarn'

const brick = coat('brick:#ae7750:#bea27a:.61')
const plinth = coat('brick:#694c40:#b99778:.34')
const paint = (y: number) => (y < 0.472 ? plinth : brick)
const frame = 'wood:#383326',
  dark = '#312d27'
const cut = 'thatch:#42372d',
  reed = 'thatch:#5f5041',
  cap = 'thatch:#836849'

function south(k: Kit) {
  // Six deep slots on one course, independent of the older map polygon.
  const lights: Hole[] = Array.from({ length: 6 }, (_, i) => ({
    x: 1.952 + i * 3.379,
    w: 0.486,
    low: 1.939,
    top: 2.944,
    kind: 'window',
    lights: 1,
    deep: 0.156,
  }))
  paintWall(k, {
    w: wide,
    base: -0.513,
    tops: [
      [0, 3.12],
      [wide, 3.12],
    ],
    holes: lights,
    paint,
  })
  for (const { x, w, low, top, deep } of lights) {
    casement(k, x, low, w, top - low, -deep, 1, 'plain', frame)
    k.box(x + 0.036, (top + low) / 2, -0.118, 0.026, top - low, 0.041, frame)
    k.box(x, low - 0.033, -0.043, w + 0.116, 0.079, 0.321, 'stone:#b7af96')
  }
}

function gable(k: Kit, west = false) {
  // The east gable visible behind the low wall is weatherboarded.
  // On the west the hedge hides much of the end wall.
  paintWall(k, {
    w: depth,
    base: -0.508,
    tops: [
      [0, 3.102],
      [depth, 3.102],
    ],
    paint,
  })
  const boards = 'wood:#586160'
  // Trim at the upper edge of each lap, behind the two unequal roof slopes.
  const bounds = (y: number): Vec2 => {
    const near = Math.max(0, ((y - 3.129) * 1.34) / 2.362 - 0.426)
    const far = Math.max(0, ((y - 3.162) * 1.721) / 2.329 - 0.489)
    return west ? [far, depth - near] : [near, depth - far]
  }
  const left = 1.966,
    right = 3.295
  for (let j = 0; j < 13; j++) {
    const y = 3.074 + j * 0.187
    const [a, b] = bounds(y + 0.23)
    const lap = (l: number, r: number) => {
      k.box((l + r) / 2, y + 0.094, 0.011, r - l, 0.197, 0.057, boards, 0.079)
      k.box((l + r) / 2, y + 0.002, 0.043, r - l, 0.014, 0.021, '#3a4343')
    }
    if (j < 4 || j >= 11) lap(a, b)
    else {
      lap(a, left)
      lap(right, b)
    }
  }
  const x = (left + right) / 2
  k.box(x, 4.479, -0.057, right - left + 0.038, 1.363, 0.051, dark)
  casement(k, x, 3.822, right - left, 1.313, -0.023, 2, 'plain', frame)
  k.box(x, 3.796, 0.025, right - left + 0.136, 0.078, 0.185, 'wood:#524636')
}

function walls(k: Kit) {
  south(k)
  k.at(wide, 0, 0, Math.PI / 2, () => gable(k))
  k.at(0, 0, -depth, -Math.PI / 2, () => gable(k, true))
  // Only the roof and part of the enclosed lawn show behind the barn.
  // Keep the screened garden side and private entrance understated.
  k.at(wide, 0, -depth, Math.PI, () => {
    const holes: Hole[] = [2.349, 6.133, 13.864, 17.722, 21.146].map((x) => ({
      x,
      w: 1.126,
      low: 0.862,
      top: 2.154,
      kind: 'window',
      lights: 2,
      deep: 0.125,
    }))
    paintWall(k, {
      w: wide,
      base: -0.53,
      tops: [
        [0, 3.033],
        [wide, 3.033],
      ],
      paint,
      holes,
    })
    for (const { x, w, low, top, deep } of holes) casement(k, x, low, w, top - low, -deep, 2, 'plain', frame)
    entrance(k, 9.997, -0.067, 'wood:#53483c')
  })
}

// Cut off each end of the long ridge and leave the boarded gable below.
// The survey shows a shallower upper pitch on the garden side.
const left = 2.278,
  right = wide - 2.011,
  peak = 7.191
const crest: P3 = [left, peak, -2.466]
const last: P3 = [right, peak, -2.466]
const start = -0.456,
  stop = wide + 0.456
const front: Vec2 = [5.491, -0.914]
const back: Vec2 = [5.491, -4.943]
function thatch(k: Kit) {
  slope(k, start, stop, [3.129, 0.426], front, reed)
  k.at(wide, 0, -depth, Math.PI, () => slope(k, start, stop, [3.162, 0.489], [back[0], -depth - back[1]], reed))
  sheet(k, [[start, ...front], [stop, ...front], last, crest], reed)
  sheet(k, [[stop, ...back], [start, ...back], crest, last], reed)

  for (const western of [true, false]) {
    const x = western ? start : stop,
      under = western ? 0.042 : wide - 0.042
    const a: P3 = [x, ...front],
      b: P3 = [x, ...back]
    sheet(k, western ? [b, a, crest] : [a, b, last], reed)
    // Cut straw wraps down each end and over the window.
    const edge: P3[] = [[x, 3.129, 0.426], a, b, [x, 3.162, -depth - 0.489]]
    for (let j = 1; j < edge.length; j++) {
      const [u, v] = [edge[j - 1], edge[j]]
      const low = (p: P3, end: number): P3 => [end, p[1] - 0.294, p[2] - 0.05 * Math.sign(p[2] + 2.5)]
      const lo = low(u, x),
        hi = low(v, x)
      sheet(k, western ? [u, v, hi, lo] : [v, u, lo, hi], cut)
      sheet(k, [lo, hi, low(v, under), low(u, under)], '#352e23')
    }
  }
}

function ridge(k: Kit) {
  // The November repair photograph has two runs of crossed spars, with
  // a group of V-shaped cuts in the top dressing just right of centre.
  const span = right - left
  const lip = (x: number, t: number, d = 0.112): P3 => [
    x,
    peak - t * 0.739 + d * 0.676,
    -2.466 + t * 0.676 + d * 0.739,
  ]
  const middle = left + span * 0.509
  const cuts: Vec2[] = [[left - 0.088, 0.541]]
  for (let i = -3; i <= 3; i++) cuts.push([middle + i * 0.677, i % 2 ? 0.541 : 0.952])
  cuts.push([right + 0.088, 0.541])
  for (let i = 1; i < cuts.length; i++) {
    const [a, h] = cuts[i - 1],
      [b, j] = cuts[i]
    const low = lip(a, h),
      next = lip(b, j)
    sheet(k, [low, next, lip(b, 0), lip(a, 0)], cap)
    sheet(k, [lip(a, h, -0.011), lip(b, j, -0.011), next, low], cut)
  }
  k.rod(left - 0.102, peak + 0.018, -2.466, right + 0.102, peak + 0.018, -2.466, 0.124, cap, 8)
  const n = Math.round(span / 0.436)
  for (let i = 0; i < n; i++) {
    const x = left + ((i + 0.5) * span) / n
    for (const side of [-1, 1]) {
      const a = x - side * 0.218,
        b = x + side * 0.218,
        d = 0.128 + 0.004 * side
      sheet(
        k,
        [lip(a, 0.467, d), lip(a + 0.022, 0.467, d), lip(b + 0.022, 0.073, d), lip(b, 0.073, d)],
        '#ac8c60'
      )
    }
  }
  for (const d of [0.076, 0.477])
    sheet(
      k,
      [lip(left, d + 0.022, 0.146), lip(right, d + 0.022, 0.146), lip(right, d, 0.146), lip(left, d, 0.146)],
      '#93724f'
    )
}

function barn(k: Kit, site: Feature) {
  k.at(origin[0], k.scope === 'building' ? 0 : base - foundationLevel(site), origin[1], yaw, () => {
    walls(k)
    thatch(k)
    ridge(k)
  })
}

export default {
  homes: { w179316434: barn },
  *paint(k) {
    yield* paintYard(k, yard)
    stand(k, plate, yaw, () => {
      k.cyl(0, 0.527, 0, 0.026, 0.026, 1.204, 'metal:#917b5c', 7)
      k.box(0, 0.932, 0.018, 0.487, 0.623, 0.052, 'metal:#b9a98e')
      for (const y of [0.729, 1.128]) k.box(0, y, 0.051, 0.478, 0.019, 0.017, 'metal:#a89a81')
    })
    stand(k, nameboard, boardYaw, () => {
      for (const side of [-1, 1]) k.box(0.602 * side, 0.361, -0.029, 0.062, 0.989, 0.062, 'metal:#272931')
      k.box(0, 0.766, -0.019, 1.296, 0.203, 0.055, 'metal:#34343a')
      k.sign(0, 0.766, 0.017, 1.227, 0.164, 'PEARCES YARD', '#e1ddd4', '#262b35', 0, {
        height: 0.697,
        border: true,
      })
    })
  },
} satisfies Place
