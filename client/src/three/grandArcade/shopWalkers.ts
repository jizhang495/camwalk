import type { Vec2 } from '../../geo'
import { hallEnd } from '../arcadePlan'
import { jlHeights } from './jlPlan'
import { first, second } from './levels'
import { mallFar, mallNear, rise } from './plan'
import { shops } from './retailPlan'
import { shopPoint } from './retailTypes'
import type { Section } from './sightlines'
import type { Visitor } from './visitor'

type Stop = [x: number, s: number, seconds?: number, facing?: number]
type Room = Section | ((x: number, s: number) => Section)
type Step = { start: number; seconds: number; pose: (v: Visitor, t: number) => number }
const strideMetres = 1.35
const turnSeconds = 1.35
const right = Math.PI / 2
const left = -right
const back = Math.PI
const turn = Math.PI * 2

function towards([x, s]: Stop, [u, d]: Stop, metres: number): Vec2 {
  const f = metres / Math.hypot(u - x, d - s)
  return [x + (u - x) * f, s + (d - s) * f]
}

function look(from: number, to: number, t: number) {
  const angle = Math.atan2(Math.sin(to - from), Math.cos(to - from))
  return from + angle * t * t * (3 - 2 * t)
}

// Cut the corners of each circuit with quadratic arcs. At a window the
// repeated control points instead ease to rest and back up to walking speed.
function circuit(points: Stop[], speed: number) {
  const steps: Step[] = []
  let duration = 0,
    length = 0
  function add(seconds: number, pose: Step['pose']) {
    steps.push({ start: duration, seconds, pose })
    duration += seconds
  }
  function walk([x, s]: Vec2, [u, d]: Vec2, [a, b]: Vec2) {
    const dx = u - x,
      ds = d - s,
      ex = a - u,
      es = b - d
    const from = length
    const l = Math.hypot(dx, ds),
      r = Math.hypot(ex, es)
    const seconds = (2 * Math.max(l, r)) / speed
    // Integrate the tangent at the two ends and midpoint. Shorter strides
    // on the inside of a turn keep the rig's feet planted as it slows.
    const arc = (l + 2 * Math.hypot(a - x, b - s) + r) / 3
    length += arc
    add(seconds, (v, t) => {
      const q = 1 - t
      const vx = dx * q + ex * t,
        vs = ds * q + es * t
      v.x = u - dx * q * q + ex * t * t
      v.s = d - ds * q * q + es * t * t
      v.yaw = l === 0 && t === 0 ? Math.atan2(ex, -es) : Math.atan2(vx, -vs)
      v.action = 'walk'
      v.pace = (2 * Math.hypot(vx, vs)) / seconds
      return from + arc * t * t * (3 - 2 * t) + 2 * q * t * (q * l - t * r)
    })
  }
  const corners = points.map((p, i) => {
    const before = points.at(i - 1)!,
      after = points[(i + 1) % points.length]
    const cut = Math.min(
      p[2] ? speed * 0.37 : 1.16,
      0.4 * Math.hypot(before[0] - p[0], before[1] - p[1]),
      0.4 * Math.hypot(after[0] - p[0], after[1] - p[1])
    )
    return { a: towards(p, before, cut), b: towards(p, after, cut) }
  })
  for (const [i, [x, s, seconds, facing = 0]] of points.entries()) {
    const { a, b } = corners[i]
    const p: Vec2 = [x, s]
    if (seconds) {
      walk(a, p, p)
      const at = length
      const arrive = Math.atan2(x - a[0], a[1] - s),
        leave = Math.atan2(b[0] - x, s - b[1])
      add(seconds, (v, t) => {
        v.x = x
        v.s = s
        v.action = 'browse'
        v.pace = 0
        v.yaw =
          t < 0.5
            ? look(arrive, facing, Math.min(1, (seconds * t) / turnSeconds))
            : look(leave, facing, Math.min(1, (seconds * (1 - t)) / turnSeconds))
        return at
      })
      walk(p, p, b)
    } else walk(a, p, b)
    const c = corners[(i + 1) % points.length].a
    walk(b, [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2], c)
  }
  // Complete a whole number of strides around the loop, even when
  // re-entering a room after many minutes away.
  const cadence = (turn * Math.round(length / strideMetres)) / length
  return (v: Visitor, time: number, phase: number, offset: number) => {
    const clock = (((time + phase * duration) % duration) + duration) % duration
    let i = 0
    while (i + 1 < steps.length && steps[i + 1].start <= clock) i++
    const step = steps[i]
    const distance = step.pose(v, (clock - step.start) / step.seconds)
    v.stride = (distance * cadence + offset) % turn
  }
}

// Reuse these poses at each sample of the daylight clock, in seconds.
// Positions and stops are estimates along the clear shopping aisles.
export function shopWalkers() {
  const visitors: Visitor[] = []
  const paths: ((time: number) => void)[] = []
  function route(room: Room, y: number, speed: number, stops: Stop[], phases: number[], pair = false) {
    const sample = circuit(stops, speed)
    function shopper(phase: number, partner = false) {
      const i = visitors.length
      const v: Visitor = { x: 0, s: 0, base: y, yaw: 0, section: 'hall', action: 'walk', bag: i % 5 < 2 }
      visitors.push(v)
      paths.push((time) => {
        sample(v, time, phase, i * 2.37)
        if (partner) v.x += 0.89
        if (y === 0) v.base = rise(v.x, v.s)
        v.section = typeof room === 'string' ? room : room(v.x, v.s)
      })
    }
    for (const phase of phases) shopper(phase)
    if (pair) shopper(phases[0], true)
  }

  // St Andrew's Street. Keep two lanes clear of the directory, bench and
  // seated visitors. Friends stay abreast on the long approach to Costa.
  route(
    (_, s) => (s < hallEnd ? 'hall' : 'court'),
    0,
    1.17,
    [
      [-3, 13.5, 3.5, left],
      [-3.14, 24, 5.1, left],
      [-3.1, 38],
      [-3.17, 55, 6.4, left],
      [-3.14, 65],
      [-5.6, 73.7, 4.2, left],
      [-4, 77.5],
      [-1.27, 74],
      [-1.32, 53],
      [-1.22, 34],
      [-1.29, 16],
    ],
    [0.15, 0.42, 0.71],
    true
  )
  route(
    'hall',
    0,
    1.32,
    [
      [2.96, 19.7, 6, right],
      [2.92, 30.6],
      [3.19, 45.1, 4.8, right],
      [2.65, 58],
      [1.15, 61, 3.4, right],
      [0.7, 49],
      [1.38, 33.8],
      [2.94, 31.4],
      [2.95, 25.7],
    ],
    [0.34, 0.84]
  )

  // Between the department store, South Lifts and the cross-arcade.
  route(
    'court',
    0,
    1.04,
    [
      [-8.65, 80.2, 5.3, left],
      [-0.2, 80.6],
      [8.7, 81.9, 4.7, 0],
      [10.2, 88.4],
      [4.3, 90.7, 6.8, back],
      [-3.1, 87.8],
      [-7.25, 84.75],
    ],
    [0.08, 0.56]
  )
  const link: Room = (x) => (x < 72 ? 'mall' : 'yard')
  route(
    link,
    0,
    1.29,
    [
      [13.1, 84.2],
      [22.1, 83.65, 5, 0],
      [42, 88.95],
      [61.7, 93.2, 4.7, 0],
      [72, 98.18],
      [83, 96.8],
      [93.4, 96.1, 3.8, 0],
      [95, 100.7],
      [86.3, 104, 6.8, back],
      [73.45, 101.44],
      [57.8, 100.91],
      [33.7, 96.85, 5.3, back],
      [14.7, 91.4],
    ],
    [0.05, 0.28, 0.46, 0.68, 0.88]
  )
  route(
    'north',
    0,
    1.24,
    [
      [70.15, 106.8, 2.8, left],
      [70.32, 120],
      [70.68, 128.15, 3.5, right],
      [69.92, 119.3],
    ],
    [0.43]
  )

  // Lion Yard and the two sloping shopping streets.
  route(
    (_, s) => (s < 92.75 ? 'church' : 'yard'),
    0,
    1.21,
    [
      [97.9, 55.6, 3.2, left],
      [97.2, 74, 5, left],
      [97.51, 94],
      [97, 108],
      [95.55, 119, 4, left],
      [98.5, 124.8, 4.2, right],
      [99.72, 106.1],
      [99.47, 91],
      [100.1, 82.6, 4.1, right],
      [99.26, 60.45],
    ],
    [0.17, 0.52, 0.84]
  )
  route(
    (x) => (x > 112.75 ? 'petty' : 'yard'),
    0,
    1.36,
    [
      [104.8, 106.2, 5.3, 0],
      [119, 106.52],
      [138.5, 105.91, 6.2, 0],
      [154, 106.6, 2.9, 0],
      [149, 109.05],
      [126.7, 109.34, 4.8, back],
      [107.5, 108.79],
    ],
    [0.1, 0.49, 0.8]
  )

  // Encircle the open well on the first floor, using both cross-bridges.
  route(
    'mall',
    first,
    1.13,
    [
      [13.8, 95.8],
      [22.8, mallFar(22.8) + 1.65, 5.8, back],
      [51, mallFar(51) + 1.42],
      [69.85, 106.25],
      [69.85, 92],
      [52.6, mallNear(52.6) - 1.64, 6.1, 0],
      [29, mallNear(29) - 1.35],
      [13.8, 78.5],
    ],
    [0.11, 0.29, 0.53, 0.73, 0.91]
  )
  route(
    'court',
    second,
    1.05,
    [
      [3.8, 93.8, 3.6, 0],
      [13.64, 95.7],
      [13.66, 78.8],
      [17.9, 72],
      [18.8, 63.2, 6.4, 0],
      [15.8, 69],
      [13.65, 80],
      [13.76, 95.95],
    ],
    [0.15]
  )
  route(
    'court',
    first,
    0.92,
    [
      [-3.4, 92.25, 5.3, back],
      [5.2, 94.15],
      [10.45, 95.78, 4.6, back],
      [3.1, 93.61],
    ],
    [0.32]
  )
  for (const level of [first, second]) {
    route(
      (x) => (x < -4.1 ? 'approaches' : x < 4.1 ? 'hall' : 'court'),
      level,
      level === first ? 1.18 : 1.07,
      [
        [-14, 62.15, 5.1, back],
        [-3.1, 62.28],
        [7.36, 62.22],
        [15.3, 63.24, 5.5, 0],
        [8.1, 63.1],
        [1.5, 62.14],
      ],
      [level === first ? 0.24 : 0.72]
    )
  }
  route(
    'yard',
    first,
    1.1,
    [
      [75.88, 102.5, 3.3, back],
      [75.84, 90],
      [92.3, 88.95, 4.8, 0],
      [103, 88.88],
      [113.4, 89.35],
      [114, 95.7, 5, right],
      [113.3, 92.1],
      [109.2, 92.14],
      [102.9, 89.82],
      [94.65, 89.83],
      [92.8, 91.68],
      [75.88, 92.27],
    ],
    [0.2, 0.77]
  )
  route(
    'church',
    first,
    1.19,
    [
      [94.93, 85.5, 4.3, left],
      [94.89, 62.36],
      [100.2, 62.35, 4.9, 0],
      [95.06, 62.27],
    ],
    [0.38]
  )

  // John Lewis. Keep the merchandise aisles clear of the two café
  // terraces and leave the four escalator landings to riders.
  route(
    (_, s) => (s > 57 ? 'approaches' : 'ground'),
    0,
    1.14,
    [
      [-15.4, 76.5, 4.3, left],
      [-15.6, 68],
      [-19.6, 57],
      [-19.75, 34],
      [-19.24, 20.5, 6.4, right],
      [-19, 51.9, 5.7, right],
      [-17.7, 61],
    ],
    [0.09]
  )
  for (const [i, room] of (['lower', 'ground', 'first', 'second', 'third'] as const).entries()) {
    const level = jlHeights[i]
    route(
      room,
      level,
      1.06 + (i % 3) * 0.12,
      [
        [-60.4, 18.45],
        [-41.5, 18.32],
        [-41.5, 27],
        [-41.6, 39.6],
        [-41.5, 47.8],
        [-55, 47.7, 4.7 + i, back],
        [-60.4, 47.8],
        [-60.4, 35],
        [-60.6, 21.4, 4.5, right],
      ],
      [(i * 0.23 + 0.17) % 1]
    )
    const east = i === 1 ? -28.83 : -19.55
    route(
      room,
      level,
      1.16 - (i % 3) * 0.1,
      [
        [-30.4, 18.46],
        [east, 18.2, 4.7, 0],
        [east, 34.7, 6.4, right],
        [east, 47.74],
        [-30.25, 47.75],
        [-30.14, 34.95, 3.8, left],
      ],
      [(i * 0.37 + 0.33) % 1]
    )
  }
  // These visitors need an open shop for the whole circuit, including
  // their walk along the windows. Keep them last for the night cut-off.
  const daytimeStart = visitors.length
  function visit(id: string, phase: number, speed: number, window: number, outside: number, aisles: Stop[]) {
    const shop = shops.find((p) => p.id === id)!
    const inside: Section = `shop:${shop.id}`
    const sin = Math.sin(shop.yaw),
      cos = Math.cos(shop.yaw)
    const entry: Stop = [shop.door, -outside]
    const local: Stop[] = [[window, -outside, 3.8 + phase * 3, back], entry, ...aisles, entry]
    route(
      (x, s) => ((s - shop.s) * cos >= (x - shop.x) * sin ? inside : shop.wing),
      shop.base,
      speed,
      local.map(([u, d, wait, yaw = 0]): Stop => [...shopPoint(shop, u, d), wait, yaw + shop.yaw]),
      [phase]
    )
  }

  // Local shop coordinates. Use the cross aisles between the rails,
  // leaving the opposite wall to browsers and the back of the till to staff.
  visit('hall-uniqlo', 0.29, 1.1, 4.85, 1.34, [
    [0.44, 4.45, 5.6, right],
    [0.44, 6.3],
    [-2.36, 6.3],
    [-2.36, 10.17],
    [-1.35, 10.17, 6.7, back],
    [0.44, 10.17],
  ])
  visit('court-martens', 0.91, 0.94, 2.8, 2.34, [
    [0, 3.26, 4.2, left],
    [0, 5.28],
    [1.79, 5.28, 7.4, back],
    [0, 5.28],
  ])
  visit('court-sostrene', 0.1, 0.86, -3.45, 1.25, [
    [0, 2.02],
    [-3.1, 2.02],
    [-3.1, 3.59, 5.6, left],
    [-3.1, 2.02],
    [0, 2.02],
  ])
  visit('court-castle', 0.74, 1.04, -5.83, 0.7, [
    [0.14, 2.4],
    [3.68, 2.4],
    [3.68, 5.24, 6.1, right],
    [3.68, 7.6],
    [0.14, 7.6, 4.3, back],
  ])
  visit('mall-office', 0.16, 0.92, -3, 1.77, [
    [0, 2.12],
    [2.78, 2.12],
    [2.78, 3.75, 6.3, right],
    [2.78, 5.25],
    [0, 5.25],
  ])
  visit('mall-apple', 0.31, 1.07, -3.12, 0.57, [
    [0, 0.91],
    [2.92, 0.91],
    [2.92, 5.52, 5.6, right],
    [2.92, 8.3, 7.8, left],
    [2.92, 0.91],
    [0, 0.91],
  ])
  visit('mall-jd', 0.48, 1.16, 3.12, 1.12, [
    [0, 3.6, 4.2, left],
    [0, 5.75, 6.5, right],
  ])
  visit('mall-beaverbrooks', 0.82, 0.89, 2.62, 0.93, [
    [0, 3.41, 7.9, right],
    [0, 4.95],
    [1.64, 4.95, 8.3, back],
    [0, 4.95],
  ])
  visit('mall-skechers', 0.23, 1.13, -3.5, 0.81, [
    [0, 2.13],
    [-3.5, 2.13],
    [-3.5, 3.58, 5.1, left],
    [-3.5, 2.13],
    [0, 2.13],
  ])
  visit('yard-holland', 0.68, 0.96, -3.4, 1.28, [
    [0, 2.39],
    [2.96, 2.39],
    [2.96, 4.24, 5.2, right],
    [2.96, 5.84],
    [1.97, 5.84, 7.1, back],
    [0, 5.84],
  ])
  visit('yard-upper-ellis', 0.04, 1.05, 4.7, 0.87, [
    [0, 3.27, 6.4, left],
    [0, 6.16],
    [2.41, 6.16],
    [2.41, 4.39, 5.7, right],
    [2.41, 2.43],
    [0, 2.43],
  ])
  visit('yard-upper-new-look', 0.57, 0.91, 3.25, 0.79, [
    [-1.97, 3.2, 5.9, right],
    [-1.97, 5.47],
    [-4.24, 5.47, 4.4, back],
    [-1.97, 5.47],
  ])
  visit('church-sports', 0.96, 1.17, -6.2, 0.71, [
    [-1.73, 2.07],
    [-4.87, 2.07],
    [-4.87, 3.85, 5.2, left],
    [-4.87, 5.43],
    [-1.73, 5.43],
  ])
  visit('branch-samuel', 0.4, 0.89, 3.71, 0.7, [
    [0, 4.19],
    [3.17, 4.19],
    [3.17, 5.24, 6.1, left],
    [3.17, 4.19],
    [0, 4.19],
  ])
  function walk(time: number) {
    for (const path of paths) path(time)
    return visitors
  }
  walk.daytimeStart = daytimeStart
  return walk
}
