import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { openLeaves, orchardGate, orchardHeight, orchardWall, yews } from './jesusPlan'
import { along, both, courtIron, courtStone, courtWorn, tudorPatch } from './jesusWork'
import { border, groundOver, shrub, type Ground } from './magdaleneGrounds'
import { hedge } from './selwynIvy'

// The ground of Outer Court, Jesus College. The mapped paths of York stone
// have broad margins of pebbles. A border of flowers with clipped yews lies
// between the west path and the low wall with railings.
// https://www.geograph.org.uk/photo/1062931 (12 May 2007, pebbles and flags)
// https://www.geograph.org.uk/photo/1057675 (6 October 2002, the border)
// https://commons.wikimedia.org/wiki/File:Olympus_digital_camera_(8576264874).jpg (19 March 2013)
// The Royal Commission describes the wall, its wrought-iron railing and the
// scroll standards. The photograph of 2013 shows such a railing at the
// college without naming the place, so the gate and all heights are estimates.
const pebble = 'cobble:#cdc8bc',
  flags = 'flags:#c9c2b4',
  turf = 'grass:#78a556'
const orange = '#e08a26',
  gold = '#e3bd3a',
  cream = '#ece7d6',
  violet = '#7a5c98',
  red = '#b8432f'
const yew = ['#6f8a4c', '#62803f', '#7c9655', '#587339']

/** A flat piece just under the mapped paths and lawns, with its corners in any order. */
function patch(k: Kit, ring: Vec2[], y: number, tint: string) {
  let area = 0
  ring.forEach(([x, z], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    area += x * v - u * z
  })
  terrain(k, () => k.convexGround(area > 0 ? [...ring].reverse() : ring, y, tint))
}
/** A strip to the right of the line from a to b, between two distances from it. */
function verge(k: Kit, a: Vec2, b: Vec2, near: number, far: number, y: number, tint: string) {
  const w = length(a, b),
    [u, v] = [(a[1] - b[1]) / w, (b[0] - a[0]) / w]
  const at = ([x, z]: Vec2, d: number): Vec2 => [x + u * d, z + v * d]
  patch(k, [at(a, near), at(b, near), at(b, far), at(a, far)], y, tint)
}

/** Small flower head: a low pyramid with four petals. */
function bloom(k: Kit, x: number, y: number, z: number, r: number, turn: number, tint: string) {
  const at = (i: number): [number, number, number] => [
    x + r * Math.cos(turn - (i * Math.PI) / 2),
    y,
    z + r * Math.sin(turn - (i * Math.PI) / 2),
  ]
  for (let i = 0; i < 4; i++) k.tri(at(i), at(i + 1), [x, y + r * 0.75, z], tint)
}
/** A leaning leaf with a fold along its middle, seen from both sides. */
function blade(
  k: Kit,
  x: number,
  y: number,
  z: number,
  turn: number,
  l: number,
  w: number,
  lift: number,
  tint: string
) {
  const [c, s] = [Math.cos(turn), Math.sin(turn)],
    p = (u: number, v: number, h: number): [number, number, number] => [
      x + c * u - s * v,
      y + h,
      z + s * u + c * v,
    ]
  const mid = p(l * 0.5, 0, lift * 0.72),
    tip = p(l, 0, lift)
  for (const e of both) {
    const edge = p(l * 0.46, e * w, lift * 0.8),
      foot = p(0, 0, 0)
    k.tri(foot, edge, mid, tint)
    k.tri(foot, mid, edge, tint)
    k.tri(mid, edge, tip, tint)
    k.tri(mid, tip, edge, tint)
  }
}
const spread = (i: number, j: number) => {
  const s = Math.abs(Math.sin(i * 12.9898 + j * 78.233)) * 43758.5453
  return s - Math.floor(s)
}
const greens = ['#5d7d36', '#4b6b2b', '#74903f', '#6a8747']

/** Four rows, as in the autumn of 2002: white edging, marigolds, taller
 * herbs, then dark cannas with orange spikes against the wall. */
function bedding(k: Kit, a: Vec2, b: Vec2, ground: Ground) {
  const w = length(a, b),
    n = Math.round(w / 0.32),
    [u, v] = [(a[1] - b[1]) / w, (b[0] - a[0]) / w]
  const rows: [out: number, high: number, tints: string[], heads: number, size: number][] = [
    [0.76, 0.13, [cream], 6, 0.028],
    [0.54, 0.26, [gold, orange, gold, orange, cream], 6, 0.042],
    [0.31, 0.42, [violet, gold, cream, '#c98aa0'], 5, 0.035],
  ]
  for (let i = 0; i < n; i++)
    rows.forEach(([out, high, tints, heads, size], j) => {
      const r = spread(i, j),
        q = along(a, b, ((i + 0.2 + 0.6 * r) * w) / n),
        x = q[0] + u * (out + 0.08 * (r - 0.5)),
        z = q[1] + v * (out + 0.08 * (r - 0.5)),
        y = ground(x, z) - 0.02,
        h = high * (0.8 + 0.4 * spread(j, i)),
        // Plants of one kind stand in groups of a few metres.
        tint = tints[Math.floor(i / 7 + 3 * spread(Math.floor(i / 7), j)) % tints.length]
      for (let m = 0; m < 5; m++)
        blade(k, x, y, z, r * 6 + m * 1.26, 0.2, 0.055, h * (0.75 + 0.2 * (m % 2)), greens[(i + j + m) % 4])
      for (let m = 0; m < heads; m++) {
        const t = r * 9 + m * 2.4,
          d = 0.05 + 0.028 * m
        bloom(k, x + d * Math.cos(t), y + h * (0.92 + 0.14 * spread(m, i)), z + d * Math.sin(t), size, t, tint)
      }
    })
  for (let i = 0; i < 17; i++) {
    const q = along(a, b, 1.1 + i * 1.62 + 0.3 * Math.sin(i * 5)),
      x = q[0] + u * 0.12,
      z = q[1] + v * 0.12,
      y = ground(x, z) - 0.02,
      h = 0.95 + 0.25 * Math.sin(i * 2.3),
      leaf = i % 4 === 3 ? '#6b8a3c' : ['#4a2b36', '#5a3341', '#53303d'][i % 3]
    for (let m = 0; m < 9; m++) blade(k, x, y + h * 0.07 * m, z, i + m * 2.4, 0.36, 0.075, 0.42, leaf)
    k.rod(x, y, z, x, y + h, z, 0.012, '#5f4a3c', 5)
    for (let m = 0; m < 9; m++)
      bloom(
        k,
        x + 0.045 * Math.cos(m * 2.2),
        y + h - 0.02 + 0.026 * m,
        z + 0.045 * Math.sin(m * 2.2),
        0.055 - 0.003 * m,
        m,
        i % 4 === 1 ? red : orange
      )
  }
}

function scroll(k: Kit, x: number, y: number, side: number, r: number) {
  // One turn and a half of flat iron that winds in towards its eye.
  const at = (i: number): Vec2 => {
    const t = (i / 7) * Math.PI * 1.7,
      s = r * (1 - i / 10)
    return [x + side * (r - s * Math.cos(t)), y + s * Math.sin(t)]
  }
  for (let i = 0; i < 7; i++) {
    const [a, b] = [at(i), at(i + 1)]
    k.rod(a[0], a[1], 0, b[0], b[1], 0, 0.011, courtIron, 4)
  }
}

/** Upright bars with spikes between two rails, from one end of a panel to the other. */
function bars(k: Kit, l: number, r: number, low: number, high: number, foot: (x: number) => number) {
  const n = Math.max(2, Math.round((r - l) / 0.125)),
    turn = Math.atan2(foot(r) - foot(l), r - l),
    m = (l + r) / 2
  for (const y of [low + 0.06, high - 0.12])
    k.box(m, foot(m) + y, 0, r - l, 0.032, 0.014, courtIron, 0, 0, turn)
  for (let i = 0; i < n; i++) {
    const x = l + ((r - l) * (i + 0.5)) / n,
      y = foot(x)
    k.box(x, y + (low + high) / 2, 0, 0.016, high - low - 0.05, 0.016, courtIron)
    k.cyl(x, y + high, 0, 0.001, 0.016, 0.08, courtIron, 4)
  }
}

function boundary(k: Kit, ground: Ground) {
  const [a, b] = orchardWall,
    { brick, rail, depth } = orchardHeight,
    from = orchardGate.size / 2,
    w = length(a, b) - from,
    n = Math.round(w / 2.1),
    bay = w / n
  for (let i = 0; i < n; i++) {
    const [p, q] = [along(a, b, from + i * bay), along(a, b, from + (i + 1) * bay)],
      [l, r] = [ground(...p), ground(...q)]
    k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yawOf(a, b), () => {
      const foot = (x: number) => (l + r) / 2 + ((r - l) * x) / bay,
        m = (l + r) / 2,
        turn = Math.atan2(r - l, bay)
      k.box(0, m + (brick - 0.35) / 2, 0, bay + 0.01, brick + 0.15, depth, tudorPatch, 0, 0, turn)
      k.box(0, m + 0.09, 0, bay + 0.01, 0.2, depth + 0.1, tudorPatch, 0, 0, turn)
      k.box(0, m + brick - 0.05, 0, bay + 0.01, 0.1, depth + 0.1, courtWorn, 0, 0, turn)
      bars(k, -bay / 2, bay / 2, brick, rail, foot)
      // A tall standard with scrolls on both sides begins each bay.
      const x = -bay / 2,
        y = foot(x)
      for (const s of both) {
        k.box(x + s * 0.09, y + (brick + rail) / 2, 0, 0.022, rail - brick, 0.022, courtIron)
        scroll(k, x + s * 0.005, y + rail + 0.02, s, 0.05)
        for (const t of [0.18, 0.42]) scroll(k, x, y + brick + t, s, 0.04)
      }
      k.rod(x, y + brick, 0, x, y + rail + 0.3, 0, 0.013, courtIron, 5)
      k.cyl(x, y + rail + 0.32, 0, 0.001, 0.026, 0.13, courtIron, 4)
    })
  }
  // Two brick piers with balls, and the leaves folded back into the Orchard.
  orchardGate.piers.forEach(([x, z], i) => {
    const y = ground(x, z),
      s = orchardGate.size
    k.at(x, y, z, yawOf(a, b), () => {
      k.box(0, 1.02, 0, s, 2.3, s, tudorPatch)
      k.box(0, 0.1, 0, s + 0.1, 0.24, s + 0.1, courtStone)
      k.box(0, 2.2, 0, s + 0.12, 0.09, s + 0.12, courtWorn)
      k.box(0, 2.29, 0, s + 0.2, 0.09, s + 0.2, courtStone)
      k.cyl(0, 2.42, 0, 0.09, 0.3, 0.17, courtStone, 12)
      k.cyl(0, 2.56, 0, 0.11, 0.06, 0.12, courtStone, 12)
      k.ball(0, 2.77, 0, 0.17, 0.17, 0.17, courtStone)
    })
    const [p, q] = openLeaves[i],
      wide = length(p, q)
    k.at(p[0], ground(...p) + 0.06, p[1], yawOf(p, q), () => {
      bars(k, 0, wide, 0, 1.8, () => 0)
      k.box(wide / 2, 0.72, 0, wide, 0.05, 0.016, courtIron)
      for (const e of [0.02, wide - 0.02]) k.box(e, 0.95, 0, 0.035, 1.9, 0.035, courtIron)
      for (const e of both) scroll(k, wide / 2, 1.9, e, 0.09)
    })
  })
}

/** Gravel between the end of the Chimney and the gate tower. */
export function gateApron(k: Kit) {
  if (k.scope === 'building') return
  patch(
    k,
    [
      [398.6, -552.4],
      [405.4, -552.1],
      [406.5, -554.2],
      [406.7, -561.2],
      [400, -562.1],
    ],
    -0.03,
    'aggregate:#b69c78'
  )
}

/** Everything between the ranges of Outer Court. Heights count from the foundation of the owner. */
export function outerCourt(k: Kit, site: Feature) {
  if (k.scope === 'building') return
  const ground = groundOver(foundationLevel(site))
  // Pebbles fill the east side of the court up to the range, and make a
  // narrower margin on the side of the lawn.
  patch(
    k,
    [
      [403, -570.4],
      [415.9, -568.4],
      [416.3, -586],
      [404.4, -586],
    ],
    -0.036,
    pebble
  )
  patch(
    k,
    [
      [404.4, -586],
      [416.3, -586],
      [416.7, -608.7],
      [406.6, -609.8],
    ],
    -0.036,
    pebble
  )
  verge(k, [410, -607.1], [380.2, -610.75], 0, 1.75, -0.04, pebble)
  verge(k, [380.2, -610.55], [408, -607.1], 0, 2.5, -0.04, pebble)
  for (const [near, far] of [
    [0.5, 1.9],
    [-1.2, -0.5],
  ])
    verge(k, [378.05, -575.4], [380.55, -610.9], near, far, -0.034, pebble)
  // Flags lead on from the path to the two staircases.
  for (const [x, z, u, v] of [
    [390.2, -609.2, 389.96, -612.2],
    [409.1, -606.9, 409.02, -609.75],
  ])
    verge(k, [x - 0.65, z], [u - 0.65, v], 0, 1.3, -0.026, flags)

  const [a, b] = orchardWall
  // Turf edges the flowers in front of the wall.
  verge(k, along(a, b, 2.6), along(a, b, 36), 0.18, 1.5, -0.03, turf)
  for (const y of yews) {
    const [[x, z], w, h] = y
    k.at(x, ground(x, z) - 0.05, z, 0.4, () =>
      hedge(k, 5 + w + h, [w, h, w], { square: 2.5, loose: 0.012, sprig: 0.15, density: 110, tints: yew })
    )
  }
  const off = (p: Vec2): Vec2 => [p[0] + 0.24, p[1] - 0.02],
    [s, t] = [off(along(a, b, 3.4)), off(along(a, b, 32))]
  verge(k, s, t, -0.06, 0.86, -0.016, 'asphalt:#5c4936')
  bedding(k, s, t, ground)
  boundary(k, ground)
  // Low green against the north range, between the staircases.
  const [front, end]: Vec2[] = [
    [382.2, -613.2],
    [420.3, -608.3],
  ]
  for (const [l, r] of [
    [0.4, 6.7],
    [8.9, 25.9],
    [28.1, 34.2],
  ])
    border(k, along(front, end, l), along(front, end, r), 0.62, ground, [])
  // Low shrubs stand against the north range between the windows.
  for (const [x, r, h] of [
    [383.6, 0.45, 1.1],
    [402.3, 0.5, 1.2],
    [405.2, 0.62, 1.7],
    [413.6, 0.42, 1],
  ]) {
    const z = -613.2 + ((x - 382.2) * 4.9) / 38.1 + r + 0.1
    shrub(k, x, z, r, h, ground)
  }
}
