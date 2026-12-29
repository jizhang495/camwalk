import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { length } from '../../roadPlan'
import type { Place } from '../placePainters'
import { alongParts, lampColumn, pave, shrub, type P3 } from '../placeParts'
import { roadFinish } from '../roadFinish'
import { strip, thicket } from '../ruralParts'
import { bays, hedges, junction, lamp, rails, walk, yaw } from './plans/scholarsWalk'

// Scholar's Walk Park, Mr Ignavy, 17 April 2022.
// https://www.geograph.org.uk/photo/7172044
// Estimate the pale block apron from the kerb and the wall of w172139023.
// The three small posts in the photo stand across the mapped service lane.
// Leave the route open. The surface changes there, north of the map junction.
const south = hedges[0].a
const north = hedges[1].b
const park = -2.78
const shops = 3.7
const level = -0.004
const at = (s: number, r: number): P3 => {
  const [x, z] = walk(s, r)
  return [x, level, z]
}

// Run the long edges towards the service drive. The staggered flags give
// three blocks per 1.8 m repeat, here 200 mm on average. Fit 56 courses
// across 6.01 m and carry the same joint line through the park opening.
function apron(k: Kit) {
  const left = park + 0.29,
    right = shops - 0.18
  const paving = 'flags:#fff6d9'
  const across = (0.45 * 56) / (right - left)
  const course = (a: number, b: number, l: number, r: number, finish: string) => {
    const uv = (s: number, t: number): Vec2 =>
      finish === paving ? [s * 3, (t - left) * across] : [s * 0.64, t * 1.1]
    const p = at(a, l),
      q = at(b, r)
    k.tri(p, at(a, r), q, finish, [uv(a, l), uv(a, r), uv(b, r)])
    k.tri(p, q, at(b, l), finish, [uv(a, l), uv(b, r), uv(b, l)])
  }
  terrain(k, () => {
    course(south, north, left, right, paving)
    course(south, north, right, shops, 'setts:#dcd7d2')
    // Stop the edging either side of the opening into the park.
    course(hedges[0].b, hedges[1].a, park, left, paving)
    for (const { a, b } of hedges) {
      course(a, b, park, park + 0.11, 'stone:#c9bba3')
      course(a, b, park + 0.11, left, 'setts:#d8cdbb')
    }
  })
}

// Each of the three ribbons ends at the apron. The cross path is very
// slightly skew to it, so intersect its two edges separately with the kerb.
const ribbon: NonNullable<Place['ribbon']> = (k, f, i, section) => {
  const { d, half, point } = section
  const finish = roadFinish(f, false, i)
  const y = -0.021
  if (f.id === 'w906575190' && i === 1) {
    const across = ([x, , z]: P3) => (x - junction[0]) * Math.sin(yaw) + (z - junction[1]) * Math.cos(yaw)
    const cut = (r: number) => {
      const a = across(point(0, r, y)),
        b = across(point(1, r, y))
      return point((park - a) / (b - a), r, level)
    }
    const t = 1 - 4 / d
    strip(k, section, -half, half, finish, y, 0, t)
    const a = point(t, -half, y),
      b = cut(half)
    k.tri(a, point(t, half, y), b, finish)
    k.tri(a, b, cut(-half), finish)
    return
  }
  if (f.id === 'w4196842' && i === 1) {
    const t = 1 - (north + 4) / d
    strip(k, section, -half, half, finish, y, 0, t)
    const a = point(t, -half, y),
      b = at(north, park)
    k.tri(a, point(t, half, y), b, finish)
    k.tri(a, b, at(north, shops), finish)
    return
  }
  if (f.id === 'w386241001') {
    const t = (4 - south) / d
    const a = at(south, shops),
      b = point(t, half, y)
    k.tri(a, at(south, park), b, finish)
    k.tri(a, b, point(t, -half, y), finish)
    strip(k, section, -half, half, finish, y, t)
    return
  }
  strip(k, section, -half, half, finish, y)
}

function* border(k: Kit, { a, b, line, height }: (typeof hedges)[number]) {
  // Loose tips grow past the knee rail. Inset the two rounded ends by the
  // thicket's 30% depth allowance to keep the mapped cross path clear.
  thicket(k, [walk(a + 0.45, -3.89), walk(b - 0.45, -3.89)], 1.5, height - 0.09, {
    core: ['#a0ae61', '#aeb769', '#b9bb70'],
    tints: ['#ffedb8', '#d9df8a', '#ffe18e', '#f1eab2'],
    sprays: 43,
    size: 0.32,
    rough: 0.052,
  })
  yield
  yield* alongParts(k, line, 1.8, (size, _, last) => {
    const wood = 'weatheredOak:#827852'
    k.box(0, 0.48, 0.72, size, 0.066, 0.06, wood)
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.box(x, 0.21, 0.67, 0.08, 0.62, 0.08, wood)
      k.box(x, 0.46, 0.754, 0.062, 0.145, 0.012, 'metal:#b2b6ae')
      k.box(x, 0.517, 0.7, 0.062, 0.012, 0.12, 'metal:#b2b6ae')
    }
  })
}

// Black vertical rails on the park boundary, a post at midspan between
// the buff piers. Follow the terrain and leave the door approach open.
function* fence(k: Kit, line: Vec2[]) {
  const iron = 'enamel:#222527'
  yield* alongParts(k, line, length(line[0], line[1]) / bays, (size, _, last) => {
    const half = size / 2
    for (const x of last ? [-half, half] : [-half]) {
      k.box(x, 1, 0, 0.44, 2.22, 0.44, 'stock:#ffe9c6:#c6b49a:0.57')
      k.box(x, 2.15, 0, 0.49, 0.08, 0.49, 'stone:#d5c4aa')
    }
    for (const y of [0.17, 1.93]) k.box(0, y, 0, size - 0.43, 0.044, 0.052, iron)
    k.box(0, 1, 0, 0.064, 2.16, 0.064, iron)
    const span = half - 0.22,
      count = Math.round(span / 0.145)
    for (let j = 1; j < count; j++)
      for (const side of [-1, 1]) k.box((side * j * span) / count, 1.06, 0, 0.023, 2, 0.023, iron)
  })
}

export default {
  ribbon,
  *paint(k) {
    apron(k)
    lampColumn(k, ...lamp, yaw, 5.1, 'metal:#c0c6c9')
    yield
    for (const hedge of hedges) {
      const { a, b } = hedge
      pave(k, [walk(a, park), walk(b, park), walk(b, -4.86), walk(a, -4.86)], level, 'soil:#6b5239')
      yield* border(k, hedge)
    }
    // Looser shrubs just behind the clipped front of the border.
    for (const s of [-5.5, -3.7, -2.3, 2.6, 4.1, 6.9, 8.05]) {
      shrub(k, ...walk(s, -4.82), 1.22 + Math.cos(s) * 0.15, s < 3 ? '#798d3d' : '#566e35')
      yield
    }
    for (const line of rails) yield* fence(k, line)
  },
} satisfies Place
