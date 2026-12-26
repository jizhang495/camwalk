import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archBehind, foldBack, passageLamp, passagePlaster, passageRoom, type Room } from './jesusPassage'
import { passages } from './jesusPassagePlan'
import {
  archLine,
  both,
  collegeShift,
  courtEdge,
  courtHole,
  courtLead,
  courtLight,
  courtPlinth,
  courtQuoins,
  courtStone,
  courtString,
  courtWorn,
  crocket,
  haunches,
  headAt,
  level,
  lift,
  moulding,
  openLeaf,
  overhead,
  sheet,
  stepParapet,
  tudorBrown,
  wall,
  type Arch,
  type CourtLight,
  type Point,
} from './jesusWork'

// The gate tower of Jesus College at the end of the Chimney, about 1500,
// with a statue of Bishop Alcock from the 19th century and windows of 1880.
// Every size on the front is scaled from the frontal view of 26 December
// 2025, 87 pixels to the metre, on the 12.0 m of the leads in the laser survey.
// https://www.geograph.org.uk/photo/8222017
// https://www.geograph.org.uk/photo/8222015
// https://commons.wikimedia.org/wiki/File:Olympus_digital_camera_(8575168211).jpg (18 March 2013)
// https://www.british-history.ac.uk/rchme/cambs/pp81-98
const yellow = 'stock:#d0bd96',
  gold = 'metal:#d9b04c',
  oak = '#6a5b48',
  fold = '#5b4e3e',
  oakDark = '#4b4033',
  cement = 'plaster:#b0a48e'

const crenel = 12.94,
  steps = [13.6, 14.25, 14.85]
/** Corner merlons and one in the middle, each in three steps, on every side. */
function battlements(w: number): Vec2[] {
  const m = w / 2,
    half: Vec2[] = [
      [0, steps[2]],
      [0.48, steps[2]],
      [0.48, steps[1]],
      [0.92, steps[1]],
      [0.92, steps[0]],
      [1.35, steps[0]],
      [1.35, crenel],
      [m - 1.17, crenel],
      [m - 1.17, steps[0]],
      [m - 0.77, steps[0]],
      [m - 0.77, steps[1]],
      [m - 0.31, steps[1]],
      [m - 0.31, steps[2]],
    ]
  return [...half, ...half.map(([x, y]): Vec2 => [w - x, y]).reverse()]
}

/** Shield with a pointed foot, standing 5 cm off the wall. The painter gets a unit of half its width. */
function shield(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  tint: string,
  paint: (u: number, z: number) => void
) {
  const u = w / 2,
    ring: Vec2[] = [
      [-1, 1.1],
      [-1, 0.1],
      [-0.86, -0.45],
      [-0.5, -0.88],
      [0, -1.15],
      [0.5, -0.88],
      [0.86, -0.45],
      [1, 0.1],
      [1, 1.1],
    ]
  k.at(x, y, z, 0, () => {
    const at = ([a, b]: Vec2, by: number, d: number): Point => [a * u * by, b * u * by, d]
    for (let i = 1; i < ring.length - 1; i++) {
      k.tri(at(ring[0], 1.09, 0.03), at(ring[i], 1.09, 0.03), at(ring[i + 1], 1.09, 0.03), courtStone)
      k.tri(at(ring[0], 1, 0.05), at(ring[i], 1, 0.05), at(ring[i + 1], 1, 0.05), tint)
    }
    paint(u, 0.056)
  })
}
function crown(k: Kit, x: number, y: number, z: number, s: number) {
  k.box(x, y - s * 0.3, z, s * 0.86, s * 0.22, 0.02, gold)
  for (const t of [-1, 0, 1]) {
    const m = x + t * s * 0.36
    k.tri(
      [m - s * 0.17, y - s * 0.2, z + 0.004],
      [m + s * 0.17, y - s * 0.2, z + 0.004],
      [m + t * s * 0.12, y + s * 0.42, z + 0.004],
      gold
    )
  }
}
function cock(k: Kit, x: number, y: number, z: number, s: number) {
  // An erased head with its comb and beak, turned to the left.
  const t = '#23211f'
  k.tri([x - s * 0.24, y - s * 0.5, z], [x + s * 0.3, y - s * 0.42, z], [x + s * 0.1, y + s * 0.25, z], t)
  k.tri([x - s * 0.24, y - s * 0.5, z], [x + s * 0.1, y + s * 0.25, z], [x - s * 0.22, y + s * 0.3, z], t)
  k.tri([x - s * 0.55, y + s * 0.12, z], [x + s * 0.1, y - s * 0.02, z], [x + s * 0.02, y + s * 0.4, z], t)
  k.tri(
    [x - s * 0.18, y + s * 0.26, z],
    [x + s * 0.2, y + s * 0.2, z],
    [x + s * 0.08, y + s * 0.56, z],
    '#a8332b'
  )
}
function arms(k: Kit) {
  shield(k, -1.18, 4.98, 0, 0.52, '#c24334', (u, z) => {
    for (const [a, b] of [
      [-0.45, 0.5],
      [0.45, 0.5],
      [0, -0.4],
    ])
      crown(k, a * u, b * u, z, u * 0.7)
  })
  shield(k, 1.2, 4.98, 0, 0.52, '#ece8dc', (u, z) => {
    k.box(0, 0.08 * u, z, 2 * u, 0.44 * u, 0.012, '#25231f')
    for (const a of [-0.56, 0, 0.56])
      k.tri(
        [a * u - 0.2 * u, -0.08 * u, z + 0.01],
        [a * u + 0.2 * u, -0.08 * u, z + 0.01],
        [a * u, 0.28 * u, z + 0.01],
        gold
      )
    for (const [a, b] of [
      [-0.45, 0.68],
      [0.5, 0.68],
      [0.05, -0.6],
    ])
      cock(k, a * u, b * u, z + 0.004, u * 0.52)
  })
  // France and England quarterly, in the panel under the ogee.
  shield(k, 0.03, 4.7, 0.03, 0.54, '#2f4f9a', (u, z) => {
    k.box(0.5 * u, 0.55 * u, z, u, 1.08 * u, 0.012, '#b8392e')
    k.tri([-u, 0, z + 0.004], [-0.86 * u, -0.45 * u, z + 0.004], [0, 0, z + 0.004], '#b8392e')
    k.tri([-0.86 * u, -0.45 * u, z + 0.004], [0, -1.15 * u, z + 0.004], [0, 0, z + 0.004], '#b8392e')
    for (const [s, t] of [
      [-1, 1],
      [1, -1],
    ])
      for (const [a, b] of [
        [0.3, 0.8],
        [0.72, 0.8],
        [0.5, 0.36],
      ]) {
        const y = t > 0 ? b * u : (b - 0.94) * u
        k.box(s * a * u, y, z + 0.008, 0.07 * u, 0.3 * u, 0.012, gold)
        k.box(s * a * u, y + 0.03 * u, z + 0.008, 0.24 * u, 0.08 * u, 0.012, gold)
      }
    for (const [s, from] of [
      [1, 0.82],
      [-1, -0.14],
    ])
      for (let i = 0; i < 3; i++)
        k.box(
          s * 0.48 * u,
          (from - i * 0.3) * u,
          z + 0.01,
          (0.72 - (s < 0 ? i * 0.17 : 0)) * u,
          0.13 * u,
          0.012,
          gold
        )
  })
}

const gate: Arch = { half: 1.36, spring: 3, rise: 0.78 },
  gateDeep = 0.5,
  gateRoom: Room = { half: 1.74, high: 4.3, wall: passagePlaster }
/** Left to right: the ogee label from its carved stops to the finial over the gate. */
const label: Vec2[] = [
  [1.87, 3.02],
  [1.83, 3.35],
  [1.7, 3.66],
  [1.44, 3.95],
  [1.07, 4.17],
  [0.76, 4.4],
  [0.5, 4.68],
  [0.31, 5.02],
  [0.18, 5.4],
  [0.09, 5.8],
  [0.03, 6.16],
]
const labelAt = (y: number) => {
  for (let i = 1; i < label.length; i++)
    if (y <= label[i][1]) {
      const [a, p] = label[i - 1],
        [b, q] = label[i]
      return a + ((b - a) * (y - p)) / (q - p)
    }
  return 0
}

/** One of the two oak leaves of linenfold panels, two across and four up. */
function leaf(k: Kit, side: -1 | 1, base: number, arch: Arch) {
  const { half, spring, rise } = arch,
    head = (u: number) => spring + rise * headAt(u / half) - 0.02,
    n = 8,
    z = 0
  for (let i = side < 0 ? 0 : 4; i < (side < 0 ? 4 : n); i++) {
    const a = -half + (2 * half * i) / n,
      b = a + (2 * half) / n
    sheet(k, [a, base, z], [b, base, z], [b, head(b), z], [a, head(a), z], oakDark)
    const m = (a + b) / 2,
      top = Math.min(head(a), head(b))
    // Folds of the linen on every panel.
    for (const t of [-0.07, 0.07]) k.box(m + t, (base + top) / 2, z + 0.012, 0.05, top - base, 0.03, fold)
    k.box(a, (base + head(a)) / 2, z + 0.03, i === 4 ? 0.12 : 0.07, Math.max(0.05, head(a) - base), 0.06, oak)
  }
  for (const y of [base + 0.08, 0.95, 1.86, 2.72, 2.95])
    k.box((side * half) / 2, y, z + 0.034, half, y < 0.5 ? 0.16 : 0.09, 0.066, oak)
  if (side > 0) return
  // Frame of the wicket in the left leaf.
  for (const x of [-0.96, -0.1]) k.box(x, (base + 1.86) / 2, z + 0.045, 0.05, 1.86 - base, 0.07, oakDark)
  k.ball(-0.2, 1.05, z + 0.09, 0.03, 0.03, 0.03, '#26241f')
}

/** Moulded stone gateway in a square hole of the wall. */
function gateway(k: Kit, x: number, base: number, brick: string) {
  const outer = archLine(gate, base, 0.5, 7)
  k.at(x, 0, 0, 0, () => {
    moulding(
      k,
      [0.5, 0.44, 0.36, 0.27, 0.2, 0.1, 0].map((g) => archLine(gate, base, g, 7)),
      [0.02, 0.05, -0.04, -0.05, -0.2, -0.22, -0.5],
      courtStone
    )
    for (const s of both) {
      k.box(s * (gate.half + 0.27), 0.3, -0.02, 0.6, 0.3 - base + 0.3, 0.26, courtStone)
      k.box(s * (gate.half + 0.27), 0.63, -0.035, 0.57, 0.08, 0.24, courtWorn)
      // Slim shafts on the jambs, with caps at the springing.
      k.rod(s * (gate.half + 0.39), 0.66, 0.02, s * (gate.half + 0.39), gate.spring, 0.02, 0.045, courtStone, 6)
      k.box(s * (gate.half + 0.39), gate.spring, 0.02, 0.13, 0.08, 0.13, courtWorn)
    }
  })
  haunches(k, x, outer, gate.spring + gate.rise + 0.5, brick)
}
const gateHole = (x: number, base: number) => ({
  x,
  w: 2 * (gate.half + 0.5),
  low: base,
  high: gate.spring + gate.rise + 0.5,
})

/** The ogee over the arch, its crockets and the panel with the arms. */
function ogee(k: Kit) {
  const deep = 0.1,
    wide = 0.12
  for (const s of both)
    for (let i = 1; i < label.length; i++) {
      const [a, p] = label[i - 1],
        [b, q] = label[i]
      k.box(
        (s * (a + b)) / 2,
        (p + q) / 2,
        deep / 2,
        Math.hypot(b - a, q - p) + 0.05,
        wide,
        deep + 0.04,
        courtStone,
        0,
        0,
        Math.atan2(q - p, s * (b - a))
      )
      k.box(
        (s * (a + b)) / 2 + s * 0.05,
        (p + q) / 2 + 0.03,
        deep + 0.02,
        Math.hypot(b - a, q - p) + 0.03,
        0.045,
        0.06,
        courtWorn,
        0,
        0,
        Math.atan2(q - p, s * (b - a))
      )
    }
  // Pale stone fills the space between the arch and the label.
  const arch = (u: number) => gate.spring + (gate.rise + 0.5) * headAt(Math.min(1, u / (gate.half + 0.5)))
  for (const s of both)
    for (let i = 4; i < label.length; i++) {
      const [a, p] = label[i - 1],
        [b, q] = label[i],
        foot = [arch(a), arch(b)]
      const l: Point[] = [
        [s * a, foot[0], 0.024],
        [s * b, foot[1], 0.024],
        [s * b, q, 0.024],
        [s * a, p, 0.024],
      ]
      if (s > 0) l.reverse()
      sheet(k, l[0], l[1], l[2], l[3], courtStone)
    }
  // Two rows of small leaves beside the arms.
  for (const s of both)
    for (const [x, y] of [
      [0.42, 4.5],
      [0.62, 4.36],
      [0.2, 5.12],
    ])
      crocket(k, s * x, y, 0.05, 0.12, s * 0.5, courtWorn)
  for (const y of [3.95, 4.45, 5.2])
    for (const s of both) crocket(k, s * (labelAt(y) + 0.13), y + 0.06, 0.08, 0.27, -s * 0.7, courtWorn)
  // Finial, then the stem with its cross of leaves up to the niche.
  for (const [y, size] of [
    [6.02, 0.3],
    [7.0, 0.32],
  ])
    for (const s of both) crocket(k, s * 0.14, y, 0.09, size, -s * 0.9, courtStone)
  k.rod(0, 6.0, 0.07, 0, 7.72, 0.07, 0.05, courtStone, 6)
  k.box(0, 7.0, 0.09, 0.17, 0.2, 0.17, courtStone)
  k.cyl(0, 7.72, 0.09, 0.27, 0.07, 0.28, courtStone, 8)
  k.box(0, 7.9, 0.09, 0.66, 0.08, 0.3, courtWorn)
}

/** Bishop Alcock under his canopy, with the gilded cock on top. */
function niche(k: Kit) {
  const low = 7.94
  // Back and sides of the recess.
  sheet(k, [-0.25, low, -0.26], [0.25, low, -0.26], [0.25, 9.4, -0.26], [-0.25, 9.4, -0.26], courtStone)
  for (const s of both) {
    k.box(s * 0.3, 9.05, 0.02, 0.1, 2.25, 0.22, courtStone)
    k.box(s * 0.265, 8.6, -0.12, 0.035, 1.35, 0.28, 'portland:#c4b28f')
  }
  k.at(-0.02, low, -0.06, 0, () => {
    k.box(0, 0.04, 0, 0.36, 0.08, 0.26, courtStone)
    k.cyl(0, 0.4, 0, 0.13, 0.19, 0.66, '#e6dfcf', 8)
    // Dark red cope, open over the white alb.
    k.cyl(0, 0.43, -0.02, 0.15, 0.2, 0.7, '#5b2432', 8)
    k.box(0.02, 0.36, 0.13, 0.15, 0.56, 0.12, '#ddd5c4', -0.06)
    k.box(-0.06, 0.5, 0.15, 0.1, 0.5, 0.1, '#5b2432', 0, 0, 0.35)
    k.ball(0, 0.78, 0, 0.17, 0.11, 0.12, '#63283a')
    k.ball(0, 0.92, 0.02, 0.072, 0.09, 0.075, '#c9a58c')
    k.cyl(0, 1.06, 0.01, 0.02, 0.075, 0.18, gold, 6)
    k.rod(0.19, 0.02, 0.13, 0.19, 1.0, 0.1, 0.014, gold, 6)
    k.ball(0.19, 1.02, 0.1, 0.05, 0.05, 0.03, gold)
    k.rod(0.08, 0.68, 0.1, 0.19, 0.62, 0.13, 0.035, '#5b2432', 6)
  })
  // Three-sided hanging canopy of small traceried panels.
  const y = 9.3,
    ring: Vec2[] = [
      [-0.36, 0],
      [-0.22, 0.24],
      [0.22, 0.24],
      [0.36, 0],
    ]
  for (let i = 1; i < ring.length; i++) {
    const [a, d] = ring[i - 1],
      [b, e] = ring[i],
      w = Math.hypot(b - a, e - d)
    k.at(a, 0, d, Math.atan2(d - e, b - a), () => {
      sheet(k, [0, y, 0], [w, y, 0], [w, 10.02, 0], [0, 10.02, 0], courtStone)
      const n = i === 2 ? 4 : 2
      for (let j = 0; j <= n; j++) {
        k.box((w * j) / n, y + 0.36, 0.02, 0.028, 0.78, 0.05, courtStone)
        if (j < n) {
          k.box((w * (j + 0.5)) / n, y + 0.44, 0.002, (w / n) * 0.55, 0.42, 0.01, '#6f634c')
          k.tri(
            [(w * j) / n, y, 0.004],
            [(w * (j + 0.5)) / n, y - 0.1, 0.004],
            [(w * (j + 1)) / n, y, 0.004],
            courtStone
          )
        }
      }
      k.box(w / 2, 10.03, 0.02, w + 0.04, 0.06, 0.09, courtWorn)
    })
  }
  sheet(k, [-0.36, y, 0], [0.36, y, 0], [0.22, y, 0.24], [-0.22, y, 0.24], '#5c523f')
  // Domical ogee head with leaves, a stone finial and the cock.
  k.cyl(0, 10.16, 0.08, 0.22, 0.3, 0.24, courtStone, 6)
  k.cyl(0, 10.36, 0.08, 0.1, 0.22, 0.18, courtStone, 6)
  for (const s of both) {
    crocket(k, s * 0.22, 10.1, 0.18, 0.18, -s * 0.5, courtWorn)
    crocket(k, s * 0.12, 10.34, 0.16, 0.16, -s * 0.4, courtWorn)
  }
  k.box(0, 9.9, -0.01, 0.74, 1.1, 0.05, courtStone)
  k.box(0, 10.5, 0.08, 0.16, 0.05, 0.16, gold)
  k.ball(0, 10.55, 0.08, 0.07, 0.05, 0.07, gold)
  k.ball(0.01, 10.7, 0.08, 0.1, 0.08, 0.07, '#2a2620')
  for (const s of both) k.ball(s * 0.12, 10.79, 0.08, 0.045, 0.11, 0.04, s < 0 ? gold : '#2a2620')
  k.ball(-0.13, 10.92, 0.08, 0.035, 0.035, 0.03, gold)
}

/** Slender pinnacled standards on either side of the gate. */
function standards(k: Kit) {
  for (const s of both) {
    const x = s * 2.0
    k.box(x, 5.5, 0.03, 0.09, 5.0, 0.12, courtStone)
    for (const t of both) k.box(x + t * 0.075, 5.5, 0.01, 0.05, 5.0, 0.06, 'portland:#c4b08a')
    // Bonding stones on the outer side.
    for (let i = 0; i < 7; i++)
      k.box(x + s * (i % 2 ? 0.17 : 0.21), 3.35 + i * 0.69, -0.04, i % 2 ? 0.14 : 0.24, 0.32, 0.105, courtStone)
    for (const y of [7.98, 8.2, 8.42])
      for (const t of both) crocket(k, x + t * 0.07, y, 0.08, 0.15 - (y - 8) * 0.1, -t * 0.7, courtWorn)
    k.cyl(x, 8.42, 0.05, 0.01, 0.06, 0.5, courtStone, 6)
    // The founder’s rebus on the label stops: an eagle, and a cock on an orb.
    k.ball(s * 1.98, 3.02, 0.17, 0.13, 0.15, 0.14, s < 0 ? gold : '#24211d')
    k.ball(s * 1.98 - 0.02, 3.2, 0.2, 0.08, 0.09, 0.09, s < 0 ? '#b98d35' : gold)
    k.box(s * 1.98, 2.86, 0.09, 0.26, 0.08, 0.2, courtWorn)
  }
}

const pair = (x: number, sill: number, h: number, arch = false): CourtLight => ({
  x,
  sill,
  h,
  arch,
  w: 1.0,
  panes: [3, 7],
  hood: arch ? 'brick' : 'label',
})

/** The tower from its plan corners: south-west, south-east, north-east, north-west. */
export function gateTower(k: Kit, site: Feature, [sw, se, ne, nw]: [Vec2, Vec2, Vec2, Vec2]) {
  const string = 11.75
  courtEdge(k, site, sw, se, (w, base) => {
    const m = w / 2,
      lights = [
        pair(-1.14, 5.75, 1.52),
        pair(1.12, 5.75, 1.52),
        pair(-1.14, 9.03, 1.6, true),
        pair(1.12, 9.03, 1.6, true),
      ].map((o) => ({ ...o, x: o.x + m }))
    wall(openLeaf(k, w, [gateHole(m, base)]), w, base, level(w, string), tudorBrown, [
      ...lights.map(courtHole),
      gateHole(m, base),
      { x: m, w: 0.5, low: 7.94, high: 9.4 },
    ])
    for (const o of lights) courtLight(k, o, tudorBrown)
    gateway(k, m, base, tudorBrown)
    stepParapet(k, string, battlements(w), { low: 11.9 })
    k.at(m, 0, 0, 0, () => {
      archBehind(k, gate, base, gateDeep, gateRoom)
      foldBack(k, gate.half, -gateDeep, gate.spring, (s) => leaf(k, s, base + 0.14, gate), oakDark)
      ogee(k)
      arms(k)
      niche(k)
      standards(k)
      // The strings step up between the windows and down to the niche.
      for (const s of both) {
        const run = (a: number, b: number, y: number) =>
          k.at(s * ((a + b) / 2) - (b - a) / 2, 0, 0, 0, () => courtString(k, b - a, y))
        const rise = (x: number, low: number, high: number) =>
          k.box(s * x, (low + high) / 2, 0.02, 0.12, high - low + 0.1, 0.18, courtStone)
        run(1.98, m + 0.09, 2.96)
        run(0.42, m + 0.09, 5.47)
        rise(0.42, 5.47, 6.36)
        run(0, 0.44, 6.36)
        run(1.1, m + 0.09, 8.66)
        rise(1.12, 7.84, 8.66)
        run(0.33, 1.1, 7.84)
        // Crosses faced with cement, nearly flush with the brick.
        k.box(s * 2.29, 9.85, -0.03, 0.12, 1.5, 0.09, cement)
        k.box(s * 2.29, 10.26, -0.029, 0.62, 0.12, 0.09, cement)
      }
    })
    for (const s of both) {
      courtQuoins(k, s < 0 ? 0 : w, -s, 0.8, string - 0.08)
      courtQuoins(k, s < 0 ? 0 : w, -s, string + 0.1, steps[2] - 0.12)
      k.box(s < 0 ? 0.47 : w - 0.47, (0.76 + base) / 2, 0, 1, 0.76 - base, 0.16, courtPlinth)
      k.box(s < 0 ? 0.47 : w - 0.47, 0.76, -0.03, 1, 0.1, 0.15, courtStone, 0.35)
      // Iron handrails beside the gate.
      k.rod(m + s * 2.05, 0.95, 0.12, m + s * 2.75, 0.86, 0.75, 0.016, '#23262a', 6)
      k.rod(m + s * 2.75, -0.05, 0.75, m + s * 2.75, 0.86, 0.75, 0.016, '#23262a', 6)
    }
    // Lamp on a bracket at the west side of the gate.
    k.rod(0.42, 3.1, 0.02, 0.42, 3.1, 0.42, 0.016, '#23262a', 6)
    k.cyl(0.42, 2.82, 0.42, 0.11, 0.07, 0.3, 'glass:#d8d2bd', 6)
    k.cyl(0.42, 3.02, 0.42, 0.03, 0.14, 0.12, '#23262a', 6)
  })
  courtEdge(k, site, ne, nw, (w, base) => {
    const m = w / 2,
      lights = [pair(m, 5.75, 1.52), { ...pair(m, 9.03, 1.6, true), hood: 'stone' as const }]
    const way = gateHole(m, base)
    wall(openLeaf(k, w, [way]), w, base, level(w, 8.66), 'stock:#c29a82', [courtHole(lights[0]), way])
    wall(k, w, 8.66, level(w, string), yellow, [courtHole(lights[1])])
    courtLight(k, lights[0], 'stock:#c29a82')
    courtLight(k, lights[1], yellow)
    gateway(k, m, base, 'stock:#c29a82')
    stepParapet(k, string, battlements(w), { brick: yellow, low: 11.9 })
    courtString(k, w, 5.47)
    courtString(k, w, 8.66)
    k.at(m, 0, 0, 0, () => {
      archBehind(k, gate, base, gateDeep, gateRoom)
      const hood = (g: number) => archLine(gate, gate.spring - 0.1, g, 7)
      moulding(k, [hood(0.64), hood(0.62), hood(0.5)], [0, 0.1, 0.03], courtWorn)
      for (const s of both) k.ball(s * (gate.half + 0.6), gate.spring - 0.16, 0.08, 0.14, 0.15, 0.12, courtWorn)
    })
    for (const s of both) {
      courtQuoins(k, s < 0 ? 0 : w, -s, 0.8, string - 0.08)
      courtQuoins(k, s < 0 ? 0 : w, -s, string + 0.1, steps[2] - 0.12)
    }
  })
  for (const [a, b] of [
    [nw, sw],
    [se, ne],
  ] as [Vec2, Vec2][])
    courtEdge(k, site, a, b, (w, base) => {
      wall(k, w, base, level(w, string), a === nw ? tudorBrown : yellow)
      stepParapet(k, string, battlements(w), { brick: yellow, low: 11.9 })
      for (const s of both) {
        courtQuoins(k, s < 0 ? 0 : w, -s, 0.8, string - 0.08)
        courtQuoins(k, s < 0 ? 0 : w, -s, string + 0.1, steps[2] - 0.12)
      }
    })
  overhead(k, site, () => {
    sheet(k, lift(sw, 12), lift(se, 12), lift(ne, 12), lift(nw, 12), courtLead)
    // White flagpole on the leads, with its stays.
    const x = (sw[0] + ne[0]) / 2 + 0.15,
      z = (sw[1] + ne[1]) / 2
    k.cyl(x, 16.6, z, 0.045, 0.085, 9.2, '#f1efe8', 8)
    k.ball(x, 21.24, z, 0.09, 0.07, 0.09, '#f1efe8')
    for (const [u, v] of [
      [1.9, 2.6],
      [-1.9, 2.6],
      [0, -3],
    ])
      k.rod(x, 15.2, z, x + u, 12.1, z + v, 0.022, '#aeb2b0', 6)
  })
  gateHall(k, site, sw, nw)
}

/** Inside the gate: pale walls, a dark timber ceiling and framed notices without a word on them. */
function gateHall(k: Kit, site: Feature, south: Vec2, north: Vec2) {
  let levels: Vec2 = [0, 0]
  courtEdge(k, site, south, [south[0] + 5.94, south[1] + 0.7], (w, _base, step) => (levels[0] = step(w / 2)))
  courtEdge(k, site, [north[0] + 5.94, north[1] + 0.7], north, (w, _base, step) => (levels[1] = step(w / 2)))
  const { gate: way } = passages,
    shift = collegeShift(site)
  passageRoom(k, way, shift, [gateDeep, gateDeep], gateRoom, levels, { every: 0.6 })
  overhead(k, site, () => {
    passageLamp(k, way, gateRoom.high - 0.05)
    const [a, b] = [way.from, way.to]
    k.at(a[0], 0, a[1], Math.atan2(a[0] - b[0], a[1] - b[1]), () => {
      // A long beam carries the joists.
      k.box(0, gateRoom.high - 0.13, -4.25, 0.22, 0.24, 7.4, '#2e2620')
      for (let i = 0; i < 3; i++)
        k.at(gateRoom.half - 0.05, 1.62, -3.1 - 1.35 * i, -Math.PI / 2, () => {
          k.box(0, 0, 0, 1.1, 1.3, 0.07, '#24221f')
          k.box(0, 0, 0.037, 0.98, 1.18, 0.01, '#5d6a5e')
          for (let j = 0; j < 4; j++)
            k.box(-0.24 + 0.48 * (j % 2), 0.28 - 0.56 * (j >> 1), 0.045, 0.34, 0.46, 0.004, '#e6e1d3')
        })
      k.box(-gateRoom.half + 0.25, 0.44 + levels[0], -5.6, 0.36, 0.06, 1.9, '#5a4735')
      for (const z of [-4.8, -6.4])
        k.box(-gateRoom.half + 0.25, 0.21 + levels[0], z, 0.32, 0.42, 0.07, '#4b3b2c')
    })
  })
}
