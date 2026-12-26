import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  archLine,
  both,
  courtLead,
  courtString,
  courtWorn,
  haunches,
  level,
  lift,
  moulding,
  sheet,
  stepParapet,
  wall,
  type Arch,
} from './jesusWork'
import { boards } from './jesusDoors'
import { archBehind, foldBack, passageLamp, passageRoom, type Room } from './jesusPassage'
import { passages, shutLeaf } from './jesusPassagePlan'
import {
  aloft,
  coat,
  lateHole,
  lateLight,
  lateQuoins,
  lateSlate,
  lateStack,
  lateStone,
  rangeEdge,
  type LateLight,
} from './jesusRanges'

// Gate tower in the east range of Chapel Court by R. H. Carpenter and
// B. Ingelow, 1884–6. It repeats the stepped battlements and the ogee of the
// old gatehouse in red brick. The court front is scaled from the frontal
// view of 2012 on the 17.3 m of the battlements in the laser survey, the
// other front from the two views down the avenue.
// https://commons.wikimedia.org/wiki/File:JesusCollegeChapelCourt.jpg (2012)
// https://www.geograph.org.uk/photo/8221935 (26 December 2025)
// https://www.geograph.org.uk/photo/8220942 (26 December 2025)
// https://commons.wikimedia.org/wiki/File:Chapel_Court,_Jesus_Cambridge.png (north side and stacks)
export const carpRed = 'brick:#c8b4a2',
  /** Darker brick with pale headers above the upper string. */
  carpDark = 'brick:#a1948a',
  carpStack = 'brick:#b9857e',
  carpSoot = 'brick:#7d5f5a'
const oak = '#4a3a2e',
  oakDark = '#352a22'

export const towerLevels = {
  strings: [2.89, 5.39, 7.68, 8.28, 11.82, 14.35],
  crenel: 15.72,
  steps: [16.38, 16.98, 17.54],
}
const { strings, crenel, steps } = towerLevels

/** Corner merlons and one in the middle climb in three steps on every side. */
function battlements(w: number): Vec2[] {
  const m = w / 2,
    half: Vec2[] = [
      [0, steps[2]],
      [0.98, steps[2]],
      [0.98, steps[1]],
      [1.55, steps[1]],
      [1.55, steps[0]],
      [2, steps[0]],
      [2, crenel],
      [m - 1.55, crenel],
      [m - 1.55, steps[0]],
      [m - 1.03, steps[0]],
      [m - 1.03, steps[1]],
      [m - 0.5, steps[1]],
      [m - 0.5, steps[2]],
    ]
  return [...half, ...half.map(([x, y]): Vec2 => [w - x, y]).reverse()]
}

const arch: Arch = { half: 1.52, spring: 2.62, rise: 1.09 }
/** The way under the tower, between the frames of its two pairs of gates. */
const hall: Room = { half: 1.78, high: 4.1, wall: carpRed }
const panes: [number, number] = [3, 6]
const one = (x: number, sill: number, h: number, more: Partial<LateLight> = {}): LateLight => ({
  x,
  sill,
  h,
  lights: 1,
  w: 0.54,
  jamb: 0.23,
  panes,
  hood: 'none',
  ...more,
})

/** Carved leaf that curls away from a moulding. It leans to the left when lean is positive. */
function leaf(k: Kit, x: number, y: number, z: number, size: number, lean: number) {
  k.cyl(
    x - Math.sin(lean) * size * 0.3,
    y + Math.cos(lean) * size * 0.3,
    z,
    0.36 * size,
    0.14 * size,
    0.6 * size,
    lateStone,
    5,
    0.3,
    0,
    lean
  )
}

/** Founder in a canopied niche between the two middle windows. */
function niche(k: Kit) {
  k.box(0, 6.55, 0, 1.05, 2.1, 0.1, lateStone)
  k.box(0, 6.5, 0.052, 0.52, 1.75, 0.02, courtWorn)
  // Carved bracket under the feet.
  k.cyl(0, 5.55, 0.17, 0.27, 0.1, 0.26, lateStone, 8)
  k.box(0, 5.7, 0.17, 0.56, 0.08, 0.4, courtWorn)
  for (const s of both) {
    k.box(s * 0.31, 6.55, 0.12, 0.09, 1.7, 0.16, lateStone)
    k.cyl(s * 0.31, 7.6, 0.12, 0.001, 0.08, 0.4, lateStone, 4)
  }
  const robe = 'portland:#d9cdb6'
  k.cyl(0, 6.12, 0.2, 0.15, 0.21, 0.78, robe, 8)
  k.cyl(0, 6.62, 0.2, 0.12, 0.17, 0.4, robe, 8)
  k.ball(0, 6.93, 0.21, 0.09, 0.12, 0.1, robe)
  for (const s of both) k.rod(s * 0.17, 6.68, 0.22, s * 0.05, 6.44, 0.36, 0.05, robe, 6)
  // Canopy of three little gables under a crocketed cap.
  k.cyl(0, 7.28, 0.2, 0.3, 0.26, 0.26, lateStone, 6)
  for (const [x, z] of [
    [-0.23, 0.3],
    [0, 0.42],
    [0.23, 0.3],
  ])
    k.cyl(x, 7.45, z, 0.001, 0.13, 0.34, courtWorn, 4)
  k.cyl(0, 7.66, 0.18, 0.16, 0.27, 0.52, lateStone, 6)
  k.cyl(0, 7.98, 0.18, 0.22, 0.13, 0.16, lateStone, 6)
  k.ball(0, 8.08, 0.18, 0.15, 0.1, 0.13, courtWorn)
}

/** One of the oak gates as it stands when shut, with its face at z = 0. */
function oakGate(k: Kit, s: -1 | 1, step: number) {
  boards(k, arch, step + 0.03, 0, oak, [s])
  for (const y of [0.5, 1.6, 2.45]) k.box(s * 0.76, step + y, 0.03, 1.42, 0.12, 0.025, oakDark)
}

/** Arch with its crocketed ogee, two standards and a deep reveal with oak gates.
 * Towards the drive the right-hand gate is shut. */
function gate(k: Kit, base: number, step: number, drive: boolean) {
  const outer = archLine(arch, base, 0.6, 6),
    at = (g: number) => archLine(arch, base, g, 6)
  moulding(
    k,
    [outer, at(0.5), at(0.36), at(0.22), at(0.12), at(0)],
    [0.05, 0.09, -0.1, -0.14, -0.34, -0.5],
    lateStone
  )
  haunches(k, 0, outer, arch.spring + arch.rise + 0.6, carpRed)
  // Deep reveal behind the arch, then the gates.
  const deep = at(0),
    back = -shutLeaf.in
  moulding(k, [deep, deep], [-0.5, back], carpDark)
  archBehind(k, arch, base, shutLeaf.in, hall)
  foldBack(k, arch.half, back, arch.spring, (s) => (drive && s > 0 ? undefined : oakGate(k, s, step)), oakDark)
  if (drive) {
    k.at(0, 0, back - 0.03, 0, () => oakGate(k, 1, step))
    k.at(0, 0, back - 0.09, Math.PI, () => oakGate(k, -1, step))
    k.box(0.04, step + 1.7, back - 0.06, 0.08, 3.3, 0.07, oakDark)
  }
  k.box(0, step - 0.08, -0.7, 2 * arch.half + 0.6, 0.12, 1.7, 'flags:#bdb4a3')

  // Hood: it follows the arch, then turns up to a finial under the niche.
  const half: Vec2[] = []
  for (let i = 0; i <= 5; i++) {
    const t = (Math.PI * i) / 14
    half.push([
      2.2 * Math.cos(t),
      arch.spring + (arch.rise + 0.7) * (0.86 * Math.sin(t) + 0.14 * (1 - Math.cos(t))),
    ])
  }
  half.push([0.62, 4.42], [0.3, 4.66], [0.12, 4.95], [0.05, 5.2])
  for (const s of both) {
    for (let i = 1; i < half.length; i++) {
      const [a, y] = half[i - 1],
        [b, v] = half[i],
        l = Math.hypot(b - a, v - y),
        turn = Math.atan2(v - y, s * (b - a))
      k.box((s * (a + b)) / 2, (y + v) / 2, 0.08, l + 0.05, 0.13, 0.17, lateStone, 0, 0, turn)
      if (i > 1 && i < half.length - 1) leaf(k, s * a, y + 0.06, 0.12, 0.3, s * -0.5)
    }
    // Sunk panel between the ogee and the arch.
    k.tri([s * 0.62, 4.36, 0.05], [0, 4.3, 0.05], [0, 5.1, 0.05], lateStone)
    k.tri([0, 4.3, 0.05], [s * 0.62, 4.36, 0.05], [0, 5.1, 0.05], lateStone)
    k.box(s * 0.13, 4.52, 0.055, 0.09, 0.26, 0.02, courtWorn, 0, 0, s * 0.5)
    // Standards with crocketed tops, on carved heads at the springing.
    k.ball(s * 2.25, 2.78, 0.1, 0.15, 0.17, 0.14, courtWorn)
    k.box(s * 2.24, 4.0, 0.045, 0.13, 2.3, 0.13, lateStone)
    k.cyl(s * 2.24, 5.2, 0.07, 0.001, 0.1, 0.36, lateStone, 4)
    for (const y of [4.8, 5.02]) for (const t of both) leaf(k, s * 2.24, y, 0.1, 0.17, t * 0.9)
  }
  k.ball(0, 5.22, 0.14, 0.14, 0.12, 0.12, lateStone)
}

/** One of the two show fronts. The court side has a pair of lights in the middle, the drive three. */
function front(k: Kit, w: number, base: number, step: (x: number) => number, drive: boolean) {
  const m = w / 2,
    middle = drive ? 3 : 2,
    inner = [m - 1.07, m + 1.05],
    outer = [m - 2.66, m + 2.64]
  const slit = (x: number): LateLight =>
    one(x, 1.24, 1.32, { w: 0.36, jamb: 0.19, rise: 0.4, leaded: true, panes: [3, 7] })
  const windows: LateLight[] = [
    slit(m - 3.3),
    slit(m + 3.24),
    ...[...outer, ...inner].map((x) => one(x, 5.68, 1.66)),
    ...outer.map((x) => one(x, 8.87, 1.76, { hood: 'label' })),
    ...outer.map((x) => one(x, 12.07, 1.68, { hood: 'label' })),
    one(m, 8.87, 1.76, { lights: middle, w: 0.55 * middle + 0.1 * (middle - 1), hood: 'label' }),
    one(m, 12.07, 1.68, { lights: middle, w: 0.55 * middle + 0.1 * (middle - 1), hood: 'label' }),
  ]
  // The wall is built in three pieces around the passage, so nothing closes it from behind.
  const gap = arch.half + 0.6,
    crown = arch.spring + arch.rise + 0.6,
    [l, r] = [m - gap, m + gap]
  const holes = windows.map(lateHole),
    piece = (from: number, to: number, low: number, high: number) =>
      k.at(from, 0, 0, 0, () =>
        wall(
          k,
          to - from,
          low,
          level(to - from, high),
          carpRed,
          holes
            .filter((h) => h.low >= low && h.low < high && h.x > from && h.x < to)
            .map((h) => ({ ...h, x: h.x - from }))
        )
      )
  piece(0, l, base, crown)
  piece(r, w, base, crown)
  piece(0, w, crown, strings[5])
  for (const o of windows) lateLight(k, o, carpRed)
  k.at(m, 0, 0, 0, () => {
    gate(k, base, step(m), drive)
    niche(k)
  })
  // Stone plinth, then the strings. The lowest one stops at the arch.
  for (const [a, b] of [
    [0, l],
    [r, w],
  ]) {
    k.box((a + b) / 2, (base + 0.36) / 2, 0, b - a, 0.36 - base, 0.14, carpRed)
    k.box((a + b) / 2, 0.41, -0.01, b - a, 0.11, 0.17, lateStone, 0.35)
  }
  courtString(k, w, strings[0], [[l - 0.1, r + 0.1]], { h: 0.11, out: 0.08, tint: lateStone })
  for (const y of [strings[1], strings[2], strings[4]])
    courtString(k, w, y, [], { h: 0.12, out: 0.09, tint: lateStone })
  courtString(k, w, strings[3], [], { h: 0.2, out: 0.14, tint: lateStone })
  // A thin string ties the labels of the upper windows together.
  const reach = (o: LateLight) => o.w / 2 + 0.38
  for (const row of [windows.slice(6, 8), windows.slice(8, 10)]) {
    const mid = windows[row[0].sill < 10 ? 10 : 11],
      y = row[0].sill + row[0].h + 0.23 - 0.26
    for (const [a, b] of [
      [row[0].x + reach(row[0]), mid.x - reach(mid)],
      [mid.x + reach(mid), row[1].x - reach(row[1])],
    ])
      k.box((a + b) / 2, y, 0.02, b - a, 0.07, 0.11, lateStone)
  }
  if (drive)
    for (const [x, field, charge, tint] of [
      [-1.55, '#b23a30', 'lion', '#e0bb63'],
      [-0.72, '#e9e4d6', 'cocks', '#24221f'],
      [0.74, '#b23a30', 'crowns', '#e0bb63'],
      [1.55, '#e9e4d6', 'cocks', '#24221f'],
    ] as const)
      coat(k, m + x, 4.95, 0, 0.5, field, charge, tint)
}

/** Corners in the order of the outline: north-west, south-west, south-east, north-east. */
export function carpenterTower(k: Kit, site: Feature, datum: number, [nw, sw, se, ne]: Vec2[]) {
  const sides: [Vec2, Vec2][] = [
    [nw, sw],
    [sw, se],
    [se, ne],
    [ne, nw],
  ]
  const sills: Vec2 = [0, 0]
  sides.forEach(([a, b], i) =>
    rangeEdge(k, site, datum, a, b, (w, base, step) => {
      const show = i % 2 === 0
      if (show) sills[i / 2] = step(w / 2)
      if (show) front(k, w, base, step, i === 2)
      else {
        wall(k, w, base, level(w, strings[5]), carpRed)
        // The ranges hide everything below their roofs, apart from the returns.
        courtString(k, w, strings[4], [], { h: 0.12, out: 0.09, tint: lateStone })
      }
      courtString(k, w, strings[5], [], { h: 0.15, out: 0.13, tint: lateStone })
      stepParapet(k, strings[5], battlements(w), { brick: carpDark, low: 14.6, thick: 0.4, string: false })
      for (const s of both) lateQuoins(k, s < 0 ? 0 : w, -s, show ? 0.46 : 10.9, steps[2] - 0.12)
    })
  )
  passageRoom(k, passages.avenue, datum - foundationLevel(site), [shutLeaf.in, shutLeaf.in], hall, sills, {
    every: 1.3,
  })
  aloft(k, site, datum, () => passageLamp(k, passages.avenue, hall.high - 0.05))
  // Low slate roof behind the battlements, and a stack in the middle of each side wall.
  aloft(k, site, datum, () => {
    const mid = (p: Vec2, q: Vec2): Vec2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2],
      west = mid(nw, sw),
      east = mid(se, ne),
      eave = 14.75,
      ridge = 15.95
    for (const [p, q, u, v] of [
      [sw, se, east, west],
      [ne, nw, west, east],
    ])
      sheet(k, lift(p, eave), lift(q, eave), lift(u, ridge), lift(v, ridge), lateSlate, [
        [0, 0],
        [10.9, 0],
        [10.9, 4.7],
        [0, 4.7],
      ])
    k.rod(...lift(west, ridge), ...lift(east, ridge), 0.08, courtLead, 6)
    const n = mid(ne, nw),
      s = mid(sw, se)
    // The north stack breaks through the battlements on its own corbel.
    lateStack(k, n[0] + 0.1, n[1] + 0.35, 13.6, 17.95, stackOf(2.3, 1.05, 6))
    lateStack(k, s[0] + 2.2, s[1] - 0.75, 13.6, 18.05, stackOf(1.5, 1, 4))
    k.box(n[0] + 0.1, 13.5, n[1] + 0.3, 2, 0.4, 0.9, carpSoot)
  })
}
export const stackOf = (size: number, deep: number, pots: number) => ({
  size,
  deep,
  pots,
  tint: carpStack,
  dark: carpSoot,
  shafts: Math.max(2, Math.round(size / 0.36)),
})
