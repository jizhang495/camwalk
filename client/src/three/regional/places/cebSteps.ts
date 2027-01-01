import { absolute, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { sheet, type Point } from '../westCambridgeLabs'
import {
  apron,
  column,
  end,
  head,
  left,
  level,
  origin,
  outside,
  paving,
  ramp,
  right,
  risers,
  sill,
  toe,
  tread,
  width,
  wing,
  yaw,
} from './plans/cebSteps'

// CEB north approach, AccessAble photographs dated 28 August 2024.
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/department-of-chemical-engineering-and-biotechnology-building
const pavingStone = 'flags:#b8b3a7',
  post = 'metal:#505356',
  oak = '#a57352',
  concrete = 'castConcrete:#beb4a1',
  nosing = 'stone:#635b4e'

function surface(k: Kit, a: Point, b: Point, c: Point, d: Point) {
  const uv = ([x, , z]: Point): [number, number] => [x * 1.67, -z * 2.2]
  k.tri(a, b, c, pavingStone, [uv(a), uv(b), uv(c)])
  k.tri(a, c, d, pavingStone, [uv(a), uv(c), uv(d)])
}

function terrace(k: Kit, l: number, r: number, back: number, front: number, top: number) {
  const foot = 11.73
  k.box(
    (l + r) / 2,
    (top + foot) / 2 - 0.002,
    (back + front) / 2,
    r - l,
    top - foot - 0.004,
    front - back,
    concrete
  )
  surface(k, [l, top, front], [r, top, front], [r, top, back], [l, top, back])
}

function flight(k: Kit) {
  const middle = (left + right) / 2,
    w = right - left
  terrace(k, wing, right, sill, risers[0], level)
  terrace(k, 2.983, right, -1.04, sill, level)
  terrace(k, right, outside(head), -1.04, head, level)
  k.cyl(column[0], level + 1.291, column[1], 0.207, 0.207, 2.582, concrete, 16)
  for (let i = 0; i < risers.length; i++) {
    const z = risers[i],
      h = tread(i)
    if (i) terrace(k, left, right, risers[i - 1], z, h)
    k.box(middle, h - 0.086, z + 0.009, w, 0.144, 0.029, nosing)
    k.box(middle, h - 0.011, z, w + 0.012, 0.023, 0.076, 'stone:#d8d1bd')
    k.box(middle, h + 0.004, z - 0.054, w - 0.014, 0.008, 0.054, '#34332f')
  }
  const foot = risers[4]
  surface(
    k,
    [left, paving(left, apron), apron],
    [right, paving(right, apron), apron],
    [right, tread(5), foot],
    [left, tread(5), foot]
  )
  // Corduroy at the head and foot. Match the crossfall of the apron.
  for (let i = 0; i < 8; i++) {
    const z = foot + 0.232 + i * 0.052
    const h = (x: number) => tread(5) + ((paving(x, apron) - tread(5)) * (z - foot)) / (apron - foot)
    k.box(middle, level + 0.004, risers[0] - 0.198 - i * 0.052, w - 0.18, 0.008, 0.043, '#d8b574')
    k.rod(left + 0.09, h(left) + 0.008, z, right - 0.09, h(right) + 0.008, z, 0.021, '#d8b574', 5)
  }
}

function bypass(k: Kit) {
  const top = (z: number, x = outside(z)): Point => [x, ramp(z), z]
  const a = top(toe, outside(toe) - width),
    b = top(toe),
    c = top(head),
    d = top(head, outside(head) - width)
  const base = ([x, , z]: Point): Point => [x, 11.82, z]
  surface(k, a, b, c, d)
  for (const [p, q] of [
    [b, c],
    [d, a],
  ])
    sheet(k, base(p), base(q), q, p, concrete)

  // The pavement continues across the foot of both approaches.
  // Fall gently to the last guard post instead of leaving a lip.
  const kerb = (x: number): Point => [x, paving(x, end) - 0.029, end]
  const foot = (x: number): Point => [x, paving(x, apron), apron]
  const join = kerb(outside(end) - width)
  surface(k, kerb(left), kerb(right), foot(right), foot(left))
  surface(k, kerb(right), join, a, foot(right))
  surface(k, join, kerb(outside(end)), b, a)
}

// Flat timber capping and a second round handrail on the stair side.
function guard(k: Kit, points: Point[], glass: boolean, hand = 0) {
  for (const [i, [x, y, z]] of points.entries()) {
    k.box(x, y + 0.537, z, 0.054, 1.115, 0.06, post)
    k.box(x, y + 0.014, z, 0.122, 0.039, 0.083, post)
    if (!i) continue
    const [a, b, c] = points[i - 1]
    const w = Math.hypot(x - a, z - c),
      h = y - b
    k.at((a + x) / 2, (b + y) / 2, (c + z) / 2, Math.atan2(x - a, z - c), () => {
      k.box(0, 1.102, 0, 0.122, 0.049, Math.hypot(w, h) + 0.028, oak, -Math.atan2(h, w))
    })
    if (glass)
      sheet(k, [a, b + 0.091, c], [x, y + 0.091, z], [x, y + 1.072, z], [a, b + 1.072, c], 'plateGlass:#b2c3bf')
    if (hand && x === a && z > risers[0]) {
      k.rod(a + hand * 0.074, b + 0.968, c, x + hand * 0.074, y + 0.968, z, 0.022, oak, 7)
      k.rod(x, y + 0.968, z, x + hand * 0.074, y + 0.968, z, 0.013, post, 6)
    }
  }
}
function rails(k: Kit) {
  for (const x of [left, right]) {
    const points: Point[] = risers.map((z, i) => [x, tread(i) - 0.061, z])
    if (x === right) points.unshift([x, level, head], [x, level, (head + risers[0]) / 2])
    else
      points.unshift([wing, level, sill], [wing, level, 0.597], [wing, level, 1.732], [wing, level, risers[0]])
    guard(k, points, x === left, x === left ? 1 : -1)
  }
  const line: Point[] = [
    [right + 0.055, level, -1.04],
    [6.032, level, -1.04],
    [7.344, level, -1.04],
    [outside(head), level, -1.04],
    [outside(head), level, 0.06],
  ]
  for (let i = 0; i <= 8; i++) {
    const z = head + ((toe - head) * i) / 8
    line.push([outside(z), ramp(z), z])
  }
  for (const z of [(toe + end) / 2, end]) line.push([outside(z), paving(outside(z), z) - 0.029, z])
  guard(k, line, true)
}

function border(k: Kit) {
  const shrub = foliage('#53713d')
  for (let i = 0; i < 9; i++) {
    const z = 1.764 + i * 0.78,
      x = (right + outside(z) - width) / 2
    const h = ramp(z) - 0.074
    leafyShrub(
      k,
      [x, h, z],
      outside(z) - width - right - 0.051,
      i === 1 ? 2.944 : i < 4 ? 1.523 : 1.169 - i * 0.072,
      shrub,
      { cards: i === 1 ? 160 : 51, seed: 53 + i }
    )
  }
  sheet(
    k,
    [right, level, head],
    [outside(head) - width, level - 0.033, head],
    [outside(toe) - width, ramp(toe), toe],
    [right, paving(right, apron), apron],
    '#685442'
  )
  k.box(5.013, tread(5) + 0.31, 9.319, 0.047, 0.643, 0.048, post)
  k.cyl(5.07, tread(5) + 0.637, 9.319, 0.094, 0.097, 0.052, post, 8)
}

export default {
  ribbon(k) {
    absolute(k, () =>
      k.at(origin[0], 0, origin[1], yaw, () => {
        flight(k)
        bypass(k)
        rails(k)
        border(k)
      })
    )
  },
} satisfies Place
