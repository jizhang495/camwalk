import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { hallEnd } from '../arcadePlan'
import { later, type Kit } from '../kit'
import { courtShadows, escalator } from './courtFixtures'
import { cream, marble, stoneLight } from './floor'
import { floorSpan } from './lionFloor'
import { mallPiers } from './mallShops'
import { court, mallFar, mallNear } from './plan'

// The buff stone opens out into the John Lewis court. Two narrow runs of
// dark mosaic frame the long walk to Lion Yard. Slab lengths estimated.
// https://www.geograph.org.uk/photo/6499387
// https://www.geograph.org.uk/photo/6922894
// https://www.novaloca.com/propertydocuments/34_191A3U00_5c8e7b6f-c8bb-4243-bff6-ddfa1d23fbe7.pdf#page=3
const gap = 0.0015
type Point = [number, number, number]

// Clip a trapezoidal course to the two ends of an individual stone.
function cut(row: Vec2[], x: number, side: number) {
  const out: Vec2[] = []
  let a = row[row.length - 1]
  for (const b of row) {
    const p = a[0] - x,
      q = b[0] - x
    if (p * q < 0) out.push([x, a[1] + ((b[1] - a[1]) * p) / (p - q)])
    if (side * q >= 0) out.push(b)
    a = b
  }
  return out
}

// Bake a soft contact shade at the base of the escalators and café.
// Both align to the same skewed frame.
const cos = Math.cos(escalator.yaw),
  sin = Math.sin(escalator.yaw)
const feet = courtShadows.map(({ points: [a, b, c], height }) => ({
  x: (a[0] + c[0]) / 2,
  s: (a[1] + c[1]) / 2,
  w: Math.hypot(c[0] - b[0], c[1] - b[1]) / 2,
  d: Math.hypot(a[0] - b[0], a[1] - b[1]) / 2,
  shade: height < 2 ? 0.66 : 0.87,
}))

// Light spills from John Lewis and the two shop windows opposite Costa.
const windows = [1, 2, 4, 5].map((i) => {
  const [x, s] = court[i],
    [u, v] = court[i + 1]
  const length = Math.hypot(u - x, v - s)
  return { x, s, length, dx: (u - x) / length, ds: (v - s) / length }
})

function light([x, s]: Vec2, night: boolean) {
  let opening, sky, phase
  let distance = 3.1,
    pier = 2,
    shade = 1
  if (x >= 12 && s >= 79.6) {
    const near = s - mallNear(x),
      far = mallFar(x) - s
    distance = Math.min(near, far)
    if (distance < 3.1)
      for (const at of near < far ? mallPiers.near : mallPiers.far) pier = Math.min(pier, Math.abs(x - at))
    opening = Math.min(x - 15.5, 68 - x)
    sky = opening / 2.4
    phase = x - 0.34 * near
  } else {
    for (const w of windows) {
      const dx = x - w.x,
        ds = s - w.s
      const along = dx * w.dx + ds * w.ds
      const d = Math.abs(dx * w.ds - ds * w.dx)
      if (d < distance && along >= 0 && along <= w.length) {
        distance = d
        pier = Math.min(along, w.length - along)
      }
    }
    opening = Math.max(12 - x, 79.6 - s)
    sky = Math.min((s - hallEnd) / 3, opening / 2.4)
    phase = s + 0.48 * x
    for (const f of feet) {
      const dx = x - f.x,
        ds = s - f.s
      const a = Math.max(0, Math.abs(dx * cos + ds * sin) - f.w)
      const b = Math.max(0, Math.abs(dx * sin - ds * cos) - f.d)
      shade = Math.min(shade, 1 - f.shade / (1 + 7 * (a * a + b * b)))
    }
  }
  // Daylight drops out under the low bridges. Leave the downlights on.
  const bridge = Math.max(0, Math.min(1, 1 - opening / 1.35))
  shade *= 1 - (night ? 0.16 : 0.38) * bridge
  return shade * Math.min(1, 0.7 + distance) * stoneLight(night, distance, pier, sky, phase)
}

export function mallFloor(k: Kit, night = false) {
  later(k, () => mallCourses(k, night))
}

function* mallCourses(k: Kit, night: boolean) {
  // A continuous bed catches the three-millimetre joints above the
  // falling street terrain. Sit just below the lap from the old hall.
  const bed = -0.007,
    grout = 'enamel:#917f6a'
  const centre: Point = [0, bed, -78]
  for (let i = 0; i < court.length; i++) {
    const [x, s] = court[i],
      [u, t] = court[(i + 1) % court.length]
    k.tri(centre, [u, bed, -t], [x, bed, -s], grout)
  }
  k.convexGround(
    [
      [12, -mallNear(12)],
      [72, -mallNear(72)],
      [72, -mallFar(72)],
      [12, -mallFar(12)],
    ],
    bed,
    grout
  )

  const next = rng(1539977595)
  function stone(poly: Vec2[], palette: string[]) {
    const finish = 'enamel:' + palette[Math.floor(next(palette.length))]
    const points: Point[] = poly.map(([x, s]) => [x, 0, -s])
    const tint = poly.map((p) => light(p, night))
    for (let i = 2; i < points.length; i++)
      k.tri(points[0], points[i - 1], points[i], finish, undefined, [tint[0], tint[i - 1], tint[i]])
  }
  // The narrow border courses run the full length of the mall. Break
  // those up too, while keeping the random lengths and tints in order.
  let stones = 0
  function* course(start: number, end: number, pitch: number, lay: (a: number, b: number) => void) {
    let at = start
    while (at < end) {
      const stop = at + pitch * (0.7 + next(0.6))
      const to = stop + pitch * 0.55 > end ? end : stop
      lay(at, to)
      at = to
      if (++stones === 40) {
        stones = 0
        yield
      }
    }
  }

  // Split at every change of direction so even the small dogleg at
  // Sunglass Hut stays on the bed.
  const levels = [...new Set(court.map(([, s]) => s))].sort((a, b) => a - b)
  for (let i = 1; i < levels.length; i++) {
    const start = levels[i - 1],
      length = levels[i] - start
    const count = Math.max(1, Math.round(length / 0.57))
    for (let j = 0; j < count; j++) {
      const s = start + (j * length) / count + gap,
        end = start + ((j + 1) * length) / count - gap
      const [a, b] = floorSpan(court, s),
        [d, c] = floorSpan(court, end)
      const row: Vec2[] = [
        [a, s],
        [b, s],
        [c, end],
        [d, end],
      ]
      yield* course(Math.min(a, d), Math.max(b, c), 0.98, (l, r) =>
        stone(cut(cut(row, l + gap, 1), r - gap, -1), cream)
      )
    }
  }

  // Turn joints across the wing, squaring up again at the two bridges.
  // The fraction across the walk lets the borders follow both shop lines.
  function point(x: number, t: number): Vec2 {
    const skew = Math.min(1.3, (x - 12) * 0.16, (72 - x) * 0.16)
    return [x + skew * (1 - 2 * t), (1 - t) * mallNear(x + skew) + t * mallFar(x - skew)]
  }
  const nominalWidth = 13
  function tile(start: number, end: number, near: number, far: number, palette: string[]) {
    const l = start + gap,
      r = end - gap,
      a = near + gap / nominalWidth,
      b = far - gap / nominalWidth
    stone([point(l, a), point(r, a), point(r, b), point(l, b)], palette)
  }
  for (let i = 0; i < 110; i++) {
    const l = 12 + (60 * i) / 110,
      r = 12 + (60 * (i + 1)) / 110
    yield* course(0.22, 0.78, 0.96 / nominalWidth, (a, b) => tile(l, r, a, b, cream))
  }
  function* strips(start: number, width: number, count: number, pitch: number, palette: string[]) {
    for (let i = 0; i < count; i++) {
      const a = start + (i * width) / count,
        b = start + ((i + 1) * width) / count
      yield* course(12, 72, pitch, (l, r) => tile(l, r, a, b, palette))
      yield* course(12, 72, pitch, (l, r) => tile(l, r, 1 - b, 1 - a, palette))
    }
  }
  yield* strips(0, 0.18, 4, 1.02, cream)
  yield* strips(0.18, 0.04, 3, 0.42, marble)
}
