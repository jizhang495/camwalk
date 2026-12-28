import { rng } from '../art/pixel'
import type { Vec2 } from '../geo'
import { absolute, type Kit } from './kit'
import { leafCard } from './plants'
import { thicket } from './regional/ruralParts'

// Silver Street, from the Fisher gate to the Porters' Lodge. The 2008 view
// shows the full run. In the 2021 reverse view the base has eight courses,
// bricks on end and short projecting piers below the iron standards.
// https://www.geograph.org.uk/photo/712901
// https://www.geograph.org.uk/photo/6829496
const brick = 'brick:#a29994:#807467:1'
const foot = 'brick:#a4aeac:#847a6e:0.98'
const coping = 'brick:#a4897c:#736252:0.9'
const iron = 'enamel:#282827'
const weathered = 'enamel:#3c3731'
const distance = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])

function pier(k: Kit, x: number, y: number) {
  k.box(x, y + 0.327, -0.025, 0.452, 0.974, 0.452, brick)
  k.box(x, y + 0.064, -0.025, 0.457, 0.428, 0.457, foot)
  k.box(x, y + 0.902, -0.025, 0.195, 0.457, 0.458, coping, 0, 0, Math.PI / 2)
  k.box(x, y + 1.875, 0, 0.044, 1.773, 0.05, iron)
  k.cyl(x, y + 2.815, 0, 0, 0.041, 0.144, iron, 4)
  k.rod(x, y + 2.38, -0.018, x, y + 0.13, -0.72, 0.017, iron, 5)
  // Returned feet on the two sides of each standard, above the coping.
  k.box(x, y + 1.1, 0, 0.344, 0.025, 0.04, iron)
  for (const s of [-1, 1]) {
    k.rod(x + s * 0.166, y + 1.1, 0, x + s * 0.214, y + 1.051, 0, 0.013, iron, 5)
    k.box(x + s * 0.214, y + 1.021, 0, 0.026, 0.067, 0.037, iron)
  }
}

// Cut-back woody stems through the leaves behind the uprights. The
// hedge keeps some russet leaves in both views, even in May.
function shoots(k: Kit, a: number, b: number, y: number, seed: number) {
  const random = rng(seed)
  for (let x = a + 0.14; x < b; x += 0.23 + random(0.31)) {
    const u = x + random(0.5) - 0.25
    const z = -0.35 - random(0.28)
    const h = y + 1.69 + random(0.51)
    const bark = random() > 0.4 ? '#503928' : '#76503a'
    k.rod(x, y + 1.02, z - 0.19, u, h, z, 0.012, bark, 4)
    for (let j = 0; j < 4; j++) {
      const t = 0.25 + j * 0.21
      const branch = (j % 2 ? -1 : 1) * (0.18 + random(0.12))
      leafCard(
        k,
        (p, q) => [
          x + (u - x) * t + branch * q,
          y + 1.02 + (h - y - 1.02) * t + 0.18 * q + 0.067 * p,
          z - 0.19 * (1 - t) + q * 0.14 - p * 0.046,
        ],
        j % 3 ? '#c58957' : '#b8bd78'
      )
    }
  }
}

// Within a bay the masonry and both rails follow the slope of the walk.
// The bars stand plumb. Keep the face slightly inside the old hedge line.
function bay(k: Kit, a: number, b: number, rail: boolean, standard: boolean) {
  const left = k.ground(a, 0)
  const right = k.ground(b, 0)
  const mid = (a + b) / 2
  const y = (left + right) / 2
  const tilt = Math.atan2(right - left, b - a)
  const span = Math.hypot(b - a, right - left)
  k.box(mid, y + 0.236, 0, span + 0.014, 0.848, 0.333, brick, 0, 0, tilt)
  // The lowest courses by the pavement have pale, worn faces.
  k.box(mid, y + 0.064, 0, span, 0.428, 0.339, foot, 0, 0, tilt)
  k.box(mid, y + 0.749, 0, 0.189, span + 0.013, 0.342, coping, 0, 0, tilt + Math.PI / 2)
  if (!rail) return
  for (const h of [0.932, 2.595]) k.box(mid, y + h, 0, span + 0.012, 0.024, 0.038, iron, 0, 0, tilt)
  const count = Math.round((b - a) / 0.129)
  for (let j = 1; j <= count; j++) {
    if (standard && j === count) break
    const t = j / count
    const x = a + (b - a) * t
    const base = left + (right - left) * t
    const tint = j % 9 ? iron : weathered
    k.box(x, base + 1.772, 0, 0.022, 1.87, 0.024, tint)
    k.cyl(x, base + 2.751, 0, 0, 0.022, 0.105, tint, 4)
  }
  if (standard) pier(k, b, right)
}

export function fisherRailings(k: Kit, points: Vec2[]) {
  // The gate in w148215558 already occupies 2.755 m either side of
  // n2315743613. Bury each end of the plinth just inside the brick pier.
  const cut = 2.701
  const shrubs: Vec2[] = []
  for (let i = 0; i + 1 < points.length; i++) {
    const a = points[i]
    const b = points[i + 1]
    const length = distance(a, b)
    const yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
    const start = i === 1 ? cut : 0
    const end = i === 0 ? length - cut : length
    const bays = Math.max(1, Math.round((end - start) / 3.57))
    const step = (end - start) / bays
    absolute(k, () =>
      k.at(a[0], 0, a[1], yaw, () => {
        for (let j = 0; j < bays; j++) {
          // The two short chords next to the gate form a single bay.
          bay(k, start + j * step, start + (j + 1) * step, i !== 0, i > 1)
          if (i > 1) {
            const l = start + j * step
            const r = i === points.length - 2 && j === bays - 1 ? end - 1.7 : l + step
            shoots(k, l, r, k.ground(l, 0), i * 6829496 + j * 331)
          }
        }
      })
    )
    if (i < 2) continue
    const inside = (s: number): Vec2 => [
      a[0] + s * Math.cos(yaw) - 1.12 * Math.sin(yaw),
      a[1] - s * Math.sin(yaw) - 1.12 * Math.cos(yaw),
    ]
    shrubs.push(inside(0))
    if (i === points.length - 2) shrubs.push(inside(end - 1.8))
  }
  thicket(k, shrubs, 1.02, 1.91, {
    core: ['#70824a', '#787138', '#83553a'],
    tints: ['#bfc379', '#c69166', '#b97955'],
    rough: 0.08,
    size: 0.56,
    sprays: 7,
  })
}
