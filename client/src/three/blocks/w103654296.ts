import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { rigid, terrain, type Kit } from '../kit'
import { fanlight, houseSash, archRing, flatArch, panelledDoor, roundHead } from '../regional/jesusLaneHouses'
import { bend, bollards, lampStation, onFront, refuge } from '../regional/littleTrinityPlan'
import { laneApron, slope } from '../regional/wesleyCourt'
import { yawOf } from '../streetPlan'
import { elevation, opening, panel, sheet, type Opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 19 to 22 Jesus Lane, five equal houses of about 1840 that follow the bend of
// the lane. Nos. 20 to 22 are listed Grade II. David Marshall kept a garage in
// No. 19, and its wide opening still leads to Marshall Court behind.
// https://britishlistedbuildings.co.uk/101126202-20-22-jesus-lane-cambridge-market-ward
// https://capturingcambridge.org/centre/jesus-lane/22-jesus-lane/ (22 March 2020, whole front)
// https://capturingcambridge.org/centre/jesus-lane/19-jesus-lane/ (June 2026, plates on No. 19)
// https://www.geograph.org.uk/photo/7438441 (23 March 2023, front and east gable)
// https://www.geograph.org.uk/photo/8224259 (26 December 2025, west gable)
// https://www.geograph.org.uk/photo/7602071 (doors and shopfront, close)
//
// S runs along the front from the west corner and heights start at the
// foundation. The roof is fitted to the height survey of 2019.
const gault = 'stock:#d3d4c0',
  // Facing brick of straw and pink, renewed on two houses, with its darker joints.
  renewed = 'paintedStock:#c3a182',
  joint = 'paintedStock:#a3816a',
  facing = ['#cdb291', '#c4a182', '#d2ba9a', '#bd9779', '#caac8c', '#b88f70', '#c7a488'].map(
    (tint) => 'paintedStock:' + tint
  ),
  freshArch = 'paintedStock:#c59a78',
  rubbed = 'stock:#cecbc5',
  sooted = 'stock:#818382',
  lime = '#f1efe8',
  stone = 'portland:#c7bca6',
  white = '#edeae1',
  boards = '#6b4434',
  brown = '#4c3429',
  blue = 'enamel:#22336b',
  groove = 'enamel:#152149',
  black = 'metal:#252527',
  soffit = '#2f2b2b',
  slates = 'slate:#77727b',
  zinc = '#747b82',
  sheen = '#868d94',
  pot = '#37322f',
  lead = '#868b90',
  glass = 'glass:#39434b',
  curtain = 'glass:#5b242b'
const both = [-1, 1]
export const house = 6.974
const eaves = 9.8,
  rear = 9.6,
  band = 3.62
/** Ridge at the west gable, above the bend and at the east gable. */
const ridge: Point[] = [
  [220.26, 12.5, -509.45],
  [233.95, 12.65, -516.45],
  [252.4, 13, -523.7],
]
const doorAt = 5.3,
  windowAt = 1.95,
  secondAt = 5.1

type Top = [number, number][]
/** A wall under any roofline, with its openings cut out. Works in upright strips
 * from the left end, so the bond runs on unbroken above and below each hole. */
function wall(k: Kit, l: number, r: number, low: number, top: Top, tint: string, holes: Opening[], foot = 1) {
  const height = (x: number) => {
    for (let i = 1; i < top.length; i++) {
      const [a, h] = top[i - 1],
        [b, H] = top[i]
      if (x <= b + 1e-6) return h + ((H - h) * (x - a)) / (b - a)
    }
    return top[top.length - 1][1]
  }
  const inside = holes.filter((o) => o.x > l && o.x < r && o.sill > low - 0.5 && o.sill < height(o.x))
  const cuts = [
    ...new Set([l, r, ...top.map(([x]) => x), ...inside.flatMap((o) => [o.x - o.w / 2, o.x + o.w / 2])]),
  ]
    .filter((x) => x >= l - 1e-6 && x <= r + 1e-6)
    .sort((a, b) => a - b)
  for (let i = 1; i < cuts.length; i++) {
    const [a, b] = [cuts[i - 1], cuts[i]],
      mid = (a + b) / 2
    if (b - a < 0.002) continue
    const rows = inside.filter((o) => Math.abs(mid - o.x) < o.w / 2).sort((p, q) => p.sill - q.sill)
    let y = low
    const strip = (h: number, H: number) => {
      if (Math.min(h, H) - y < 0.002) return
      // Splashes darken the lowest courses.
      const m = y === low && foot < 1 ? Math.min(y + 0.6, h, H) : y
      if (m > y) sheet(k, [a, y, 0], [b, y, 0], [b, m, 0], [a, m, 0], tint, foot, 1)
      sheet(k, [a, m, 0], [b, m, 0], [b, H, 0], [a, h, 0], tint)
    }
    for (const o of rows) {
      strip(o.sill, o.sill)
      y = o.head
    }
    strip(height(a), height(b))
  }
  for (const { x, w, sill, head, depth } of inside) {
    const a = x - w / 2,
      b = x + w / 2,
      z = -depth
    sheet(k, [a, head, 0], [a, sill, 0], [a, sill, z], [a, head, z], tint, 0.95, 0.7)
    sheet(k, [b, sill, 0], [b, head, 0], [b, head, z], [b, sill, z], tint, 0.95, 0.7)
    sheet(k, [a, sill, 0], [b, sill, 0], [b, sill, z], [a, sill, z], tint, 1, 0.8)
    sheet(k, [b, head, 0], [a, head, 0], [a, head, z], [b, head, z], tint, 0.7, 0.45)
  }
}

/** Sash of three panes between two narrow lights. */
function wideSash(k: Kit, o: Opening) {
  const side = 0.27,
    centre = o.w - 2 * side - 0.16
  houseSash(k, { ...o, w: centre }, { trim: white, sill: white })
  for (const s of both) {
    houseSash(k, { ...o, x: o.x + s * (o.w / 2 - side / 2), w: side }, { columns: 1, trim: white, sill: white })
    k.box(
      o.x + s * (centre / 2 + 0.04),
      (o.sill + o.head) / 2,
      0.05 - o.depth,
      0.1,
      o.head - o.sill,
      0.13,
      white
    )
  }
  k.box(o.x, o.sill - 0.075, 0.035, o.w + 0.24, 0.17, 0.2, white)
}

/** Arched entrance in two orders. The step meets the pavement at the given height. */
function entrance(k: Kit, x: number, ground: number, brick: string, arch = rubbed) {
  const spring = 2.4,
    sill = ground + 0.36,
    foot = ground - 0.2,
    outer = 0.64,
    inner = 0.46,
    deep = 0.14
  roundHead(k, x, spring, outer, outer, deep, brick, arch)
  archRing(k, x, spring, outer, outer, 0.3, 0.006, arch)
  k.at(0, 0, -deep, 0, () => {
    roundHead(k, x, spring, inner, inner, 0.21, brick, arch)
    archRing(k, x, spring, inner, inner, 0.18, 0.005, arch)
    for (const s of both) {
      panel(k, x + s * 0.55, (spring + foot) / 2, 0, 0.18, spring - foot, brick, 0.75, 0.95)
      // Fill beside the inner head as far as the outer curve.
      panel(k, x + s * 0.55, spring + 0.34, -0.002, 0.18, 0.68, brick)
      const near: [number, number] = [x + s * inner, 0],
        far: [number, number] = [x + s * inner, -0.21]
      const [f, g] = s > 0 ? [near, far] : [far, near]
      sheet(
        k,
        [f[0], foot, f[1]],
        [g[0], foot, g[1]],
        [g[0], spring, g[1]],
        [f[0], spring, f[1]],
        brick,
        0.8,
        0.9
      )
    }
    panel(k, x, spring + 0.56, -0.004, 1.28, 0.21, brick)
  })
  for (const s of both) {
    // Stone imposts turn into the opening, and stone blocks guard its foot.
    const wide = s < 0 ? 0.5 : 0.42
    k.box(x + s * (outer + wide / 2 - 0.01), spring - 0.135, 0.0, wide + 0.02, 0.27, 0.05, stone)
    k.box(x + s * 0.55, spring - 0.135, -0.13, 0.2, 0.27, 0.05, stone)
    k.box(x + s * 0.55, ground + 0.24, -0.13, 0.2, 0.52, 0.05, stone)
    k.box(x + s * (outer + 0.06), ground + 0.24, -0.01, 0.14, 0.52, 0.05, stone)
  }
  // Tall keystone up to the string course.
  k.box(x, spring + 0.93, 0.012, 0.17, 0.6, 0.05, arch)
  k.box(x, ground + 0.04, -0.06, 0.94, 0.3, 0.34, stone)
  k.box(x, ground + 0.27, -0.2, 0.92, 0.18, 0.28, stone)
  const z = -0.36
  fanlight(k, x, spring + 0.03, 0.44, 0.42, z + 0.02, 0)
  k.box(x, spring - 0.03, z + 0.04, 0.92, 0.13, 0.1, white)
  for (const s of both) k.box(x + s * 0.435, (spring + sill) / 2, z + 0.04, 0.05, spring - sill, 0.1, white)
  panelledDoor(
    k,
    x,
    sill,
    0.82,
    spring - 0.1 - sill,
    z,
    blue,
    [
      [0.06, 0.38],
      [0.49, 0.95],
    ],
    groove
  )
}

/** Old basement light below the wide window, bricked up under its flat arch. */
function lowLight(k: Kit, x: number, ground: number) {
  panel(k, x, ground + 0.17, 0.004, 1.5, 0.26, renewed, 0.85, 1)
  flatArch(k, { x, w: 1.6, sill: 0, head: ground + 0.31, depth: 0 }, 0.3, 0.16, rubbed)
  for (const [a, b] of [
    [-1.75, -0.82],
    [0.84, 2.25],
  ])
    panel(k, x + (a + b) / 2, ground + 0.2, 0.003, b - a, 0.44, sooted, 0.8, 1)
  // Air brick, then a boot scraper in its iron-framed niche beside the door.
  panel(k, x + 1.72, ground + 0.24, 0.009, 0.23, 0.15, '#26221f')
  for (let i = -2; i <= 2; i++) k.box(x + 1.72 + i * 0.042, ground + 0.24, 0.012, 0.012, 0.15, 0.01, sooted)
  const u = x + 2.32
  panel(k, u, ground + 0.2, 0.01, 0.26, 0.38, '#1f1c1b')
  for (const s of both) k.box(u + s * 0.13, ground + 0.19, 0.02, 0.05, 0.4, 0.06, black)
  k.box(u, ground + 0.4, 0.02, 0.3, 0.05, 0.06, black)
  k.box(u, ground + 0.13, 0.03, 0.26, 0.03, 0.03, black)
}

/** The former garage in No. 19: a timber frame, gates and a glazed screen. */
function garage(k: Kit, ground: number) {
  const low = ground - 0.2,
    head = 2.75,
    top = 3.4
  const post = (a: number, b: number, deep = 0.4) =>
    k.box((a + b) / 2, (head + low) / 2, 0.02 - deep / 2, b - a, head - low, deep + 0.04, white)
  post(0, 0.38)
  post(4.18, 4.46)
  post(6.68, house)
  for (const [a, b] of [
    [0.02, 0.36],
    [4.2, 4.44],
    [6.7, house - 0.02],
  ])
    k.box((a + b) / 2, ground + 0.16, 0.05, b - a, 0.36, 0.03, white)
  k.box(house / 2, (head + top) / 2, -0.17, house, top - head, 0.42, white)
  for (const [y, h, out] of [
    [head + 0.05, 0.05, 0.03],
    [top - 0.08, 0.06, 0.05],
    [top + 0.02, 0.1, 0.13],
    [top + 0.09, 0.05, 0.17],
  ])
    k.box(house / 2, y, out / 2 + 0.02, house + 0.02, h, out + 0.04, white)
  sheet(k, [0, top + 0.12, 0.19], [house, top + 0.12, 0.19], [house, top + 0.17, 0], [0, top + 0.17, 0], lead)
  // Two boarded leaves with cover strips and a small door on the right.
  const z = -0.34
  panel(k, 2.28, (head + ground) / 2, z, 3.84, head - ground, boards, 0.72, 0.9)
  for (let i = 1; i < 23; i++) {
    const x = 0.38 + (i * 3.8) / 23
    panel(k, x, (head + ground) / 2, z + 0.006, 0.012, head - ground - 0.05, '#442a20')
  }
  for (const x of [2.28, 3.32])
    panel(k, x, (head + ground) / 2, z + 0.01, 0.03, head - ground - 0.06, '#1f1512')
  k.box(2.28, ground + 0.03, z + 0.03, 3.84, 0.06, 0.09, '#3b2a24')
  // Worn slabs run in below the gates.
  k.box(2.28, ground - 0.09, -0.2, 3.84, 0.2, 0.46, 'pavement:#b5afa4')
  for (const x of [0.62, 1.95, 2.62, 3.95])
    for (const y of [ground + 0.45, head - 0.45]) k.box(x, y, z + 0.018, 0.46, 0.05, 0.016, black)
  // Pale plate, read in June 2026.
  k.box(3.68, 1.62, z + 0.012, 0.36, 0.36, 0.012, '#d7e6f0')
  const letters = { font: 'Arial, Helvetica, sans-serif', weight: 400, border: false, pixelsPerMetre: 1400 }
  for (const [text, y, wide, high] of [
    ['MARSHALL', 1.655, 0.32, 0.062],
    ['COURT', 1.59, 0.21, 0.062],
    ['19a Jesus Lane', 1.52, 0.26, 0.044],
    ['Study Centre', 1.48, 0.23, 0.044],
  ] as const)
    k.sign(3.68, y, z + 0.0205, wide, high, text, '#d7e6f0', '#34373b', 0, { ...letters, height: 0.86 })
  k.box(3.68, 1.74, z + 0.021, 0.055, 0.065, 0.005, '#b8403a')
  // Blue plaque to David Marshall in a weathered oak ring.
  k.cyl(0.19, 1.95, 0.062, 0.2, 0.2, 0.04, '#8c8178', 24, Math.PI / 2)
  k.cyl(0.19, 1.95, 0.084, 0.172, 0.172, 0.01, '#5b9fd6', 24, Math.PI / 2)
  const lines: [string, number, number][] = [
    ['David Gregory Marshall MBE', 2.041, 0.24],
    ['1873 \u2013 1942', 2.016, 0.1],
    ['University caterer, sportsman,', 1.991, 0.25],
    ['early pioneer of motoring and flying.', 1.966, 0.31],
    ['Founder of Marshall of Cambridge', 1.941, 0.3],
    ['This was the site of the', 1.916, 0.19],
    ['Head Office from 1912 to 1939', 1.891, 0.25],
    ['and continued as a garage', 1.866, 0.21],
    ['until 2000', 1.841, 0.09],
  ]
  for (const [text, y, wide] of lines)
    k.sign(0.19, y, 0.0905, wide, 0.023, text, '#4b8dc2', '#1b2b57', 0, {
      font: 'Georgia, "Times New Roman", serif',
      weight: 600,
      border: false,
      pixelsPerMetre: 2600,
      height: 0.8,
    })
  // Brown-framed screen on a white stall riser.
  const l = 4.46,
    r = 6.68,
    mid = (l + r) / 2
  k.box(mid, (0.42 + low) / 2, -0.12, r - l, 0.42 - low, 0.16, white)
  k.box(mid, 0.45, -0.1, r - l, 0.06, 0.24, white)
  panel(k, mid, (head + 0.48) / 2, -0.2, r - l, head - 0.48, 'glass:#3a4348', 1, 0.75)
  for (const x of [l + 0.05, l + 0.75, l + 1.48, r - 0.05])
    k.box(x, (head + 0.48) / 2, -0.16, 0.085, head - 0.48, 0.1, brown)
  for (const y of [0.52, 2.08, head - 0.05]) k.box(mid, y, -0.16, r - l, 0.085, 0.1, brown)
}

const columns = Array.from({ length: 5 }, (_, i) => i * house)
/** Every opening on the front, by distance from the west corner. */
export const upperLights: Opening[] = columns.flatMap((s) =>
  [s + windowAt, s + secondAt].flatMap((x) => [opening(x, 1, 4.1, 5.95, 0.11), opening(x, 1, 7.2, 8.7, 0.11)])
)
/** Windows with red curtains in the view of 22 March 2020. */
const curtained = new Set([6, 12, 13, 16, 17, 18, 19])
const lowerLights: Opening[] = columns
  .slice(1)
  .map((s, i) =>
    i < 2 ? opening(s + windowAt, 1, 1, 2.95, 0.11) : opening(s + windowAt, 1.9, 0.98, 2.95, 0.12)
  )

/** The renewed facing brick by brick, long and short in turn, cut to the openings and the arch. */
function facework(k: Kit, l: number, r: number, top: number, grade: (s: number) => number, holes: Opening[]) {
  if (r - l < 0.05) return
  const next = rng(1922 + Math.round(l * 10)),
    here = holes.filter((o) => o.x > l && o.x < r)
  const first = Math.floor(Math.min(grade(l), grade(r)) / 0.075) - 1
  for (let row = first; (row + 1) * 0.075 <= top; row++) {
    const y = (row + 0.5) * 0.075
    // The two courses between the storeys cover the wall.
    if (Math.abs(y - band - 0.04) < 0.12) continue
    const cuts = here.flatMap((o): [number, number][] => {
      if (o.w > 1.2) {
        const up = y - 2.4,
          half = up < 0 ? o.w / 2 : up < 0.94 ? Math.sqrt(0.94 ** 2 - up * up) : 0.09
        return [[o.x - half, o.x + half]]
      }
      if (y < o.sill || y > o.head + 0.32) return []
      const half = o.w / 2 + (y > o.head ? ((y - o.head) / 0.32) * 0.05 : 0)
      return [[o.x - half, o.x + half]]
    })
    for (let i = 0, x = l - (row % 2 ? 0.17 : 0); x < r; i++) {
      const long = i % 2 ? 0.1025 : 0.215
      let [a, b] = [Math.max(l, x), Math.min(r, x + long)]
      x += long + 0.01
      for (const [p, q] of cuts) {
        if (b <= p || a >= q) continue
        if (a < p) b = p
        else if (b > q) a = q
        else b = a
      }
      const tint = facing[Math.floor(next() * facing.length)]
      if (b - a > 0.02) panel(k, (a + b) / 2, y, 0.0035, b - a, 0.065, tint)
    }
  }
}

/** One straight length of the front, painted by distance from the west corner. */
function front(k: Kit, from: number, to: number, base: number, grade: (s: number) => number) {
  const on = (o: Opening) => o.x > from && o.x < to
  const doors = columns.slice(1).map((s) => opening(s + doorAt, 1.28, base, 2.4 + 0.64, 0.14))
  const change = 2 * house + 4.28
  const holes = [...lowerLights, ...doors]
  const part = (a: number, b: number, low: number, high: number, tint: string, list: Opening[], foot = 1) => {
    const [l, r] = [Math.max(a, from), Math.min(b, to)]
    if (r - l > 0.01)
      wall(
        k,
        l,
        r,
        low,
        [
          [l, high],
          [r, high],
        ],
        tint,
        list,
        foot
      )
  }
  // The renewed pink brick of the middle houses stops just above the band.
  part(house, change, base, 3.95, joint, holes, 0.72)
  facework(k, Math.max(house, from), Math.min(change, to), 3.95, grade, holes)
  part(change, 5 * house, base, 3.95, gault, holes, 0.6)
  part(0, house, 3.4, 3.95, gault, [])
  part(0, 5 * house, 3.95, eaves, gault, upperLights)
  for (const o of upperLights.filter(on)) {
    const red = curtained.has(upperLights.indexOf(o))
    houseSash(k, o, { trim: white, sill: 'stone:#cdbb9f', glass: red ? curtain : glass })
    flatArch(k, o, 0.3, 0.1, rubbed)
  }
  lowerLights.forEach((o, i) => {
    if (!on(o)) return
    const brick = i < 2 ? renewed : rubbed
    flatArch(k, o, 0.32, i < 2 ? 0.05 : 0.14, brick)
    if (i < 2) houseSash(k, o, { trim: white, sill: 'stone:#d2bda2' })
    else {
      wideSash(k, o)
      k.box(o.x, 3.28, 0.012, 0.16, 0.66, 0.05, rubbed)
      lowLight(k, o.x, grade(o.x))
    }
  })
  doors.forEach((o, i) => {
    // The first door lost its old arch when the brick round it was renewed.
    if (on(o)) entrance(k, o.x, grade(o.x), i ? gault : renewed, i ? rubbed : freshArch)
  })
  // Two courses project between the storeys, darkened by the weather.
  for (const [a, b, tint, top] of [
    [house, change, renewed, '#a98d78'],
    [change, 5 * house, sooted, '#5c5245'],
  ] as const) {
    const [l, r] = [Math.max(a, from), Math.min(b, to)]
    if (r <= l) continue
    k.box((l + r) / 2, band, 0.012, r - l, 0.13, 0.06, tint)
    k.box((l + r) / 2, band + 0.105, 0.02, r - l, 0.08, 0.08, tint)
    panel(k, (l + r) / 2, band + 0.155, 0.056, r - l, 0.02, top)
  }
  // Boarded eaves, a black gutter and one pipe on each party wall.
  const mid = (from + to) / 2,
    w = to - from + 0.12
  k.box(mid, eaves - 0.09, 0.17, w, 0.12, 0.4, soffit)
  k.box(mid, eaves - 0.02, 0.42, w, 0.12, 0.12, black)
  for (let s = 1; s < 5; s++) {
    const x = s * house
    if (x < from || x > to) continue
    const wide = s === 4 ? 0.062 : 0.048
    k.rod(x, eaves - 0.08, 0.42, x, eaves - 0.3, 0.36, wide, black, 8)
    k.rod(x, eaves - 0.3, 0.36, x, eaves - 0.62, 0.09, wide, black, 8)
    const g = grade(x)
    k.cyl(x, (eaves - 0.62 + g) / 2, 0.09, wide, wide, eaves - 0.62 - g, black, 8)
    for (let y = g + 0.5; y < eaves - 0.6; y += 1.83)
      k.cyl(x, y, 0.09, wide + 0.018, wide + 0.018, 0.09, black, 8)
  }
}

/** Cottage casements of the white gable: transom lights over two leaves. */
function casement(k: Kit, o: Opening, transom: boolean) {
  const { x, w, sill, head, depth } = o,
    z = -depth,
    y = (sill + head) / 2,
    split = transom ? head - 0.42 : head
  panel(k, x, y, z, w, head - sill, glass, 1, 0.75)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.035), y, z + 0.03, 0.07, head - sill, 0.07, white)
    k.box(x, y + s * ((head - sill) / 2 - 0.035), z + 0.03, w, 0.07, 0.07, white)
    k.box(x + (s * w) / 4, (sill + split) / 2, z + 0.02, 0.024, split - sill, 0.03, white)
    if (transom) k.box(x + (s * w) / 4, (split + head) / 2, z + 0.02, 0.024, head - split, 0.03, white)
  }
  k.box(x, y, z + 0.03, 0.08, head - sill, 0.07, white)
  if (transom) k.box(x, split, z + 0.03, w, 0.07, 0.07, white)
  for (const t of [1 / 3, 2 / 3]) k.box(x, sill + (split - sill) * t, z + 0.02, w - 0.08, 0.024, 0.03, white)
  k.box(x, sill - 0.03, 0.03 - depth / 2, w + 0.1, 0.06, 0.12 + depth, white)
}

/** Brick stack on a party wall with a row of black octagonal pots. */
function stack(k: Kit, s: number, back: number, w: number, d: number, top: number, count: number, low = 10.6) {
  const [x, z] = onFront(s, -back)
  const [a] = [onFront(s - 0.05, 0)],
    b = onFront(s + 0.05, 0)
  k.at(x, 0, z, yawOf(a, b), () => {
    k.box(0, (low + top) / 2, 0, w, top - low, d, gault)
    k.box(0, top - 0.27, 0, w + 0.08, 0.08, d + 0.08, rubbed)
    k.box(0, top - 0.16, 0, w + 0.14, 0.14, d + 0.14, sooted)
    k.box(0, top - 0.04, 0, w + 0.06, 0.09, d + 0.06, sooted)
    // Lead flashing where the slates meet the brick.
    k.box(0, 9.8 + back * 0.64 + 0.18 - d * 0.32, d / 2 + 0.012, w + 0.04, 0.3, 0.02, lead)
    const step = (d - 0.06) / count
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5 - count / 2) * step
      k.cyl(0, top + 0.26, u, 0.135, 0.17, 0.54, pot, 8, 0, Math.PI / 8)
      k.cyl(0, top + 0.54, u, 0.175, 0.15, 0.08, pot, 8, 0, Math.PI / 8)
      k.cyl(0, top + 0.05, u, 0.18, 0.18, 0.09, pot, 8, 0, Math.PI / 8)
      k.cyl(0, top + 0.583, u, 0.11, 0.11, 0.01, '#141211', 8)
      // Moulded square on each side face.
      for (const e of both) k.box(e * 0.148, top + 0.29, u, 0.012, 0.13, 0.11, '#4a4440')
    }
  })
}

/** Flat dormer in standing-seam zinc. It runs back until the slates pass its roof. */
function dormer(
  k: Kit,
  s: number,
  back: number,
  w: number,
  low: number,
  high: number,
  deep: number,
  lights = 1
) {
  const [x, z] = onFront(s, -back),
    a = onFront(s - 0.05, 0),
    b = onFront(s + 0.05, 0)
  k.at(x, 0, z, yawOf(a, b) + (deep < 0 ? Math.PI : 0), () => {
    const d = Math.abs(deep),
      y = (low + high) / 2
    k.box(0, y, -d / 2, w, high - low, d, zinc)
    k.box(0, high + 0.03, -d / 2 + 0.03, w + 0.1, 0.07, d + 0.1, sheen)
    for (const e of both)
      for (let i = 1; i * 0.45 < d; i++)
        k.box(e * (w / 2 + 0.012), y, -i * 0.45, 0.025, high - low, 0.02, sheen)
    const wide = (w - 0.16) / lights
    for (let i = 0; i < lights; i++) {
      const u = (i + 0.5 - lights / 2) * wide
      k.box(u, y + 0.02, 0.01, wide - 0.04, high - low - 0.16, 0.06, '#c9cccd')
      panel(k, u, y + 0.02, 0.044, wide - 0.16, high - low - 0.3, 'glass:#7f8b90', 1, 0.8)
    }
  })
}

/** Dark rooflight lying on the slates of the front. */
function rooflight(k: Kit, s: number, back: number) {
  const [x, z] = onFront(s, -back),
    a = onFront(s - 0.05, 0),
    b = onFront(s + 0.05, 0),
    t = s / (5 * house),
    rise = (12.5 + 0.5 * t - 9.66) / 4.82
  k.at(x, 9.66 + rise * (back + 0.42) + 0.05, z, yawOf(a, b), () => {
    k.box(0, 0, 0, 0.8, 0.07, 1.2, '#33363a', Math.atan(rise))
    k.box(0, 0.042, 0, 0.62, 0.012, 1.02, 'glass:#4b565c', Math.atan(rise))
  })
}

/** Stout column by the wall, with a lantern arm and the back of a signal. */
function lampAndRefuge(k: Kit) {
  if (k.scope === 'building') return
  const [x, z] = onFront(lampStation, 0.5),
    yaw = yawOf(onFront(lampStation - 0.05, 0), onFront(lampStation + 0.05, 0))
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0.05, z, yaw, () => {
      k.cyl(0, 0.6, 0, 0.085, 0.095, 1.3, black, 10)
      k.cyl(0, 1.27, 0, 0.06, 0.085, 0.06, black, 10)
      k.cyl(0, 3.85, 0, 0.045, 0.06, 5.2, black, 10)
      k.rod(0, 6.4, 0, 0, 6.52, 0.35, 0.035, black, 6)
      k.box(0, 6.53, 0.5, 0.24, 0.09, 0.62, '#a9adae', 0.06)
      k.box(0, 6.475, 0.54, 0.17, 0.02, 0.4, '#d8d8cf', 0.06)
      // The signal faces traffic from the west. Walkers see its casing.
      k.at(-0.06, 0, 0.16, -Math.PI / 2 - 0.25, () => {
        k.box(0, 3.02, 0.1, 0.32, 1.02, 0.16, '#2b2d2f')
        k.box(0, 3.02, 0.19, 0.44, 1.16, 0.02, '#4e5255')
        for (const y of [3.34, 3.02, 2.7]) {
          k.cyl(0, y, 0.215, 0.1, 0.1, 0.03, '#23272a', 14, Math.PI / 2)
          k.box(0, y + 0.12, 0.29, 0.24, 0.02, 0.18, '#23272a', 0.12)
        }
        for (const y of [2.72, 3.32]) k.box(0, y, 0, 0.05, 0.05, 0.14, black)
      })
    })
  )
  // Low island with two internally lit bollards. The kerb stays walkable.
  const { at: c, yaw: turn } = refuge
  terrain(k, () =>
    k.at(c[0], 0, c[1], turn, () => {
      const l = 1.5,
        d = 0.62,
        r = 0.45
      const ring = (g: number): Vec2[] =>
        [
          [l - r, -d, -1],
          [l - r, d, 1],
          [r - l, d, 1],
          [r - l, -d, -1],
        ].flatMap(([u, v], i) =>
          Array.from({ length: 5 }, (_, j): Vec2 => {
            const start = [-Math.PI / 2, 0, Math.PI / 2, Math.PI][i],
              t = start + (j * Math.PI) / 8
            const cx = u,
              cz = v - Math.sign(v) * r
            return [cx + (r - g) * Math.cos(t), cz + (r - g) * Math.sin(t)]
          })
        )
      const edge = ring(0),
        inner = ring(0.13)
      const n = edge.length
      for (let i = 0; i < n; i++) {
        const [a, b, e, f] = [edge[i], edge[(i + 1) % n], inner[(i + 1) % n], inner[i]]
        k.tri([b[0], -0.06, b[1]], [a[0], -0.06, a[1]], [a[0], 0.055, a[1]], 'stone:#b5afa3')
        k.tri([b[0], -0.06, b[1]], [a[0], 0.055, a[1]], [b[0], 0.055, b[1]], 'stone:#b5afa3')
        k.tri([a[0], 0.055, a[1]], [f[0], 0.055, f[1]], [e[0], 0.055, e[1]], 'stone:#c0baae')
        k.tri([a[0], 0.055, a[1]], [e[0], 0.055, e[1]], [b[0], 0.055, b[1]], 'stone:#c0baae')
        k.tri([0, 0.05, 0], [e[0], 0.05, e[1]], [f[0], 0.05, f[1]], 'pavement:#bdb6a9')
      }
    })
  )
  for (const [i, p] of bollards.entries())
    rigid(k, k.ground(...p), () =>
      k.at(p[0], 0.05, p[1], turn, () => {
        // Yellow on both faces in a black case, narrower towards the foot.
        k.box(0, 0.03, 0, 0.36, 0.06, 0.42, '#242527')
        k.box(0, 0.12, 0, 0.13, 0.16, 0.2, '#242527')
        k.box(0, 0.64, 0, 0.17, 0.78, 0.4, '#1f2022')
        k.box(0, 0.23, 0, 0.17, 0.09, 0.33, '#1f2022')
        for (const s of both)
          k.at(s * 0.0855, 0, 0, (s * Math.PI) / 2, () => {
            k.box(0, 0.645, 0, 0.35, 0.73, 0.012, '#e9b21c')
            k.box(0, 0.24, 0, 0.29, 0.1, 0.012, '#e9b21c')
            // Traffic comes from outside the island, so only that face carries the arrow.
            if (s !== (i ? 1 : -1)) return
            k.cyl(0, 0.83, 0.008, 0.145, 0.145, 0.012, '#1c4a96', 20, Math.PI / 2)
            k.box(0.012, 0.842, 0.017, 0.17, 0.036, 0.006, '#eef0ee', 0, 0, Math.PI / 4)
            k.box(-0.055, 0.812, 0.017, 0.034, 0.12, 0.006, '#eef0ee')
            k.box(-0.012, 0.769, 0.017, 0.12, 0.034, 0.006, '#eef0ee')
          })
      })
    )
}

function roof(k: Kit, p: Vec2[]) {
  const [w, m, e] = ridge
  const low = 9.66,
    out = 0.44
  const eave = (s: number): Point => {
    const [x, z] = onFront(s, out)
    return [x, low, z]
  }
  const [a, b] = [onFront(bend - 0.01, out), onFront(bend + 0.01, out)]
  const mitre: Point = [(a[0] + b[0]) / 2, low, (a[1] + b[1]) / 2]
  const shift = (q: Point, s: number, turn: number): Point => [
    q[0] + s * Math.cos(turn),
    q[1],
    q[2] - s * Math.sin(turn),
  ]
  const west = yawOf(p[0], p[1]),
    east = yawOf(p[1], p[2])
  const rw = shift(w, -0.1, west),
    re = shift(e, 0.1, east)
  slope(k, slates, eave(-0.1), mitre, m, rw)
  slope(k, slates, mitre, eave(5 * house + 0.06), re, m)
  // Garden side. The west end stands behind the rear wing.
  const away = (q: Vec2, d: number, turn: number): Point => [
    q[0] - d * Math.sin(turn),
    rear - 0.12,
    q[1] - d * Math.cos(turn),
  ]
  const q: Vec2 = [218.32, -513.39]
  const back = 0.24
  slope(k, slates, away(p[5], back, west), away(q, back, west), rw, m)
  slope(k, slates, away(p[4], back, (west + east) / 2), away(p[5], back, west), m)
  slope(k, slates, shift(away(p[3], back, east), 0.1, east), away(p[4], back, (west + east) / 2), m, re)
  for (const [u, v] of [
    [rw, m],
    [m, re],
  ]) {
    const len = Math.hypot(v[0] - u[0], v[2] - u[2])
    k.at(
      (u[0] + v[0]) / 2,
      (u[1] + v[1]) / 2 + 0.02,
      (u[2] + v[2]) / 2,
      yawOf([u[0], u[2]], [v[0], v[2]]),
      () => k.box(0, 0, 0, len, 0.1, 0.24, '#6f6b71', 0, 0, Math.atan2(v[1] - u[1], len))
    )
  }
  // Rear wing: its own low ridge beside the white wall, then a flat.
  const [sx, sz] = [Math.cos(west), -Math.sin(west)]
  const at = ([s, t, y]: number[]): Point => [
    q[0] + s * sx - t * Math.sin(west),
    y,
    q[1] + s * sz - t * Math.cos(west),
  ]
  for (const face of [
    [
      [0, 4.8, 8.4],
      [0, 0, 8.4],
      [1.14, 0, 9.6],
      [1.14, 3.66, 9.6],
    ],
    [
      [1.14, 3.66, 9.6],
      [1.14, 0, 9.6],
      [2, -1.36, 10.5],
      [2, 2.8, 10.5],
    ],
    [
      [3, 4.8, 8.4],
      [0, 4.8, 8.4],
      [2, 2.8, 10.5],
      [3, 3.75, 9.5],
    ],
    [
      [3, 0, 9.5],
      [3, 3.75, 9.5],
      [2, 2.8, 10.5],
      [2, -1.36, 10.5],
    ],
  ])
    slope(k, slates, ...face.map(at))
  slope(k, lead, at([3, 5.1, 9.5]), at([3, 0, 9.5]), at([8.95, 0, 9.5]), at([8.6, 5.1, 9.5]))
  // The flat stands above the foot of the last slope.
  k.tri(at([3, 4.8, 8.4]), at([3, 3.75, 9.5]), at([3, 4.8, 9.5]), lime)
  k.tri(at([3, 4.8, 9.5]), at([3, 3.75, 9.5]), at([3, 4.8, 8.4]), lime)
}

// The way in to West Court between the east gable and the next building. Paved
// in the view of 23 March 2023. How far the slabs run back is an estimate.
const rank = region.buildings.find((f) => f.id === 'w329732237')!.points
function eastDrive(k: Kit, corner: Vec2, back: Vec2) {
  if (k.scope === 'building') return
  const near = rank[5],
    far = rank[4]
  laneApron(k, corner, near)
  // The two strips part at the corner of the gable. Close the wedge.
  const out = (q: Vec2, r: Vec2): Vec2 => {
    const yaw = yawOf(q, r)
    return [corner[0] + 1.3 * Math.sin(yaw), corner[1] + 1.3 * Math.cos(yaw)]
  }
  const front = onFront(5 * house - 0.1, 0)
  terrain(k, () => k.convexGround([corner, out(front, corner), out(corner, near)], -0.041, 'pavement:#bbb5a9'))
  terrain(k, () => k.convexGround([near, far, back, corner], -0.041, 'pavement:#bbb5a9'))
}

const model: BuildingDetail = {
  id: 'w103654296',
  name: '19–22 Jesus Lane',
  aliases: ['19 Jesus Lane', '20 Jesus Lane', '21 Jesus Lane', '22 Jesus Lane', 'Marshall Court'],
  view: [245.8, -507.3, 238.6, -513.6, 5],
  wall: gault,
  roof: slates,
  eaves,
  roofRise: 3,
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[0], p[1], (w, base, grade) =>
      k.at(-w / 2, 0, 0, 0, () => {
        front(k, 0, w, base, (s) => grade(s - w / 2))
        garage(k, grade(3 - w / 2))
      })
    )
    elevation(k, site, p[1], p[2], (w, base, grade) =>
      k.at(-w / 2 - bend, 0, 0, 0, () => front(k, bend, bend + w, base, (s) => grade(s - bend - w / 2)))
    )
    // East gable, plain brick with one attic sash and a paler patch below.
    elevation(k, site, p[2], p[3], (w, base, grade) =>
      k.at(-w / 2, 0, 0, 0, () => {
        const attic = opening(4.75, 0.72, 10.35, 11.75, 0.1)
        const top: Top = [
          [0, eaves],
          [4.4, 12.94],
          [w, rear],
        ]
        wall(k, 0, w, base, top, gault, [attic], 0.6)
        houseSash(k, attic, { columns: 2, trim: white, sill: 'stone:#cdbb9f' })
        flatArch(k, attic, 0.28, 0.08, rubbed)
        panel(k, 3.4, 1.65, 0.004, 5.8, 3.5, 'stock:#f6f4dc')
        for (const [y, tint] of [
          [band, sooted],
          [band + 0.105, sooted],
        ] as const)
          k.box(0.15, y, 0.014, 0.32, 0.12, 0.07, tint)
        // Raked barge and the small black plate by the corner.
        for (const [a, b] of [
          [0, 1],
          [1, 2],
        ]) {
          const [x, y] = top[a],
            [u, v] = top[b]
          k.box(
            (x + u) / 2,
            (y + v) / 2 - 0.03,
            0.05,
            Math.hypot(u - x, v - y),
            0.12,
            0.12,
            soffit,
            0,
            0,
            Math.atan2(v - y, u - x)
          )
        }
        k.box(1.15, grade(1.15 - w / 2) + 1.75, 0.012, 0.38, 0.24, 0.02, '#17181a')
      })
    )
    // The garden side is hidden from every public view. Two sashes to each
    // floor, with stair windows between them, are an estimate.
    const garden = (a: Vec2, b: Vec2, bays: number[], stairs: number[]) =>
      elevation(k, site, a, b, (w, base) =>
        k.at(-w / 2, 0, 0, 0, () => {
          const holes = [
            ...bays.flatMap((x) => [
              opening(x, 1, 1, 2.8, 0.11),
              opening(x, 1, 4.1, 5.8, 0.11),
              opening(x, 1, 7.2, 8.6, 0.11),
            ]),
            ...stairs.map((x) => opening(x, 0.8, 5.5, 7, 0.11)),
          ]
          wall(
            k,
            0,
            w,
            base,
            [
              [0, rear],
              [w, rear],
            ],
            gault,
            holes,
            0.6
          )
          for (const o of holes) {
            houseSash(k, o, { columns: o.w < 0.9 ? 2 : 3, trim: white, sill: 'stone:#cdbb9f' })
            flatArch(k, o, 0.28, 0.1, rubbed)
          }
          k.box(w / 2, rear - 0.08, 0.17, w, 0.11, 0.12, black)
        })
      )
    garden(p[3], p[4], [1.7, 7, 9.3, 14, 16.3], [4.4, 11.7, 18.6])
    garden(p[4], p[5], [1.6, 5.2], [])
    garden(p[5], p[6], [2.6], [])
    elevation(k, site, p[6], p[7], (w, base) =>
      k.at(-w / 2, 0, 0, 0, () => {
        const holes = [2, 5.4].flatMap((x) => [opening(x, 1.1, 4.2, 5.5, 0.09), opening(x, 1.1, 7, 8.1, 0.09)])
        wall(
          k,
          0,
          w - 3,
          base,
          [
            [0, 9.6],
            [w - 3, 9.6],
          ],
          lime,
          holes
        )
        wall(
          k,
          w - 3,
          w,
          base,
          [
            [w - 3, 8.4],
            [w, 8.4],
          ],
          lime,
          []
        )
        for (const o of holes) casement(k, o, o.sill < 5)
        k.box((w - 3) / 2, 9.62, 0, w - 3, 0.08, 0.3, lead)
      })
    )
    // White west gable. The rear wing starts 8.8 m from the street corner.
    elevation(k, site, p[7], p[0], (w, base) =>
      k.at(-w / 2, 0, 0, 0, () => {
        const step = w - 8.8,
          at = (d: number) => w - d
        const lights = [
          opening(at(1.75), 1.1, 4.2, 5.5, 0.07),
          opening(at(1.75), 1.1, 7.3, 8.6, 0.07),
          opening(at(4), 1.1, 4.2, 5.5, 0.07),
          opening(at(4), 1.1, 7.3, 8.6, 0.07),
          opening(at(7.3), 1.1, 4.2, 5.5, 0.07),
          opening(at(7.3), 0.95, 6.9, 7.9, 0.07),
          opening(at(11.8), 1.1, 4.2, 5.5, 0.07),
          opening(at(11.8), 1.1, 6.95, 8.1, 0.07),
        ]
        wall(
          k,
          0,
          step,
          base,
          [
            [0, 8.4],
            [step, 8.4],
          ],
          lime,
          lights
        )
        wall(
          k,
          step,
          w,
          base,
          [
            [step, rear],
            [w - 4.4, 12.44],
            [w, eaves],
          ],
          lime,
          lights
        )
        for (const o of lights) casement(k, o, o.w > 1 && o.x > 2)
        k.box(step / 2, 8.38, 0.1, step, 0.11, 0.12, black)
        for (const [x, y, u, v] of [
          [step, rear, w - 4.4, 12.44],
          [w - 4.4, 12.44, w, eaves],
        ])
          k.box(
            (x + u) / 2,
            (y + v) / 2 - 0.02,
            0.05,
            Math.hypot(u - x, v - y),
            0.13,
            0.12,
            white,
            0,
            0,
            Math.atan2(v - y, u - x)
          )
        k.cyl(step + 0.1, 5, 0.07, 0.045, 0.045, 9, black, 8)
      })
    )
    roof(k, p)
    stack(k, house, 3.2, 0.75, 1.3, 13.55, 4)
    stack(k, house, 6, 0.7, 1.3, 13.3, 4, 10.4)
    stack(k, 2 * house, 3.35, 0.7, 2.9, 13.6, 8)
    stack(k, 3 * house, 3.35, 0.7, 2.6, 13.65, 7)
    stack(k, 4 * house, 3.35, 0.7, 3, 13.7, 8)
    for (const s of [2, 4]) dormer(k, s * house + 1.05, 1.3, 1.05, 10.45, 12.45, 2.9)
    for (const s of [house + 2.3, 3 * house + 1.6]) dormer(k, s, 7.9, 2.2, 10.1, 12.2, -2.4, 2)
    for (const [s, back] of [
      [2.6, 2.6],
      [house + 3.2, 2.7],
      [2 * house + 4.6, 2.8],
      [3 * house + 3.4, 2.7],
      [4 * house + 4.6, 2.9],
    ])
      rooflight(k, s, back)
    laneApron(k, p[0], p[1])
    laneApron(k, p[1], p[2])
    eastDrive(k, p[2], p[3])
    lampAndRefuge(k)
    return true
  },
}
export default model
