import type { Feature, Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import {
  block,
  disc,
  face,
  glazing,
  onSide,
  punched,
  rect,
  ring,
  sweep,
  type Opening,
} from '../regional/judgeParts'
import { pave, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Castle Building of the Judge Business School, by John Outram, 1991 to 1995:
// five storeys of lecture rooms and plant beside Tennis Court Road.
// https://www.geograph.org.uk/photo/7167497 (lane face, about 2022), from which
// bays and storeys are scaled.
// M J Richardson, 23 April 2010, https://www.geograph.org.uk/photo/1837891
// shows the radial brickwork, projecting blue rims and two different recesses.
// https://www.cambridge2000.com/cambridge2000/html/0006/P6061127.html (lane and
// south faces, 6 June 2000).
// The survey shows a square tower of 21 by 19 m. The map gives its western third
// to the main building, so the whole tower is drawn here and left out there.
// Heights of the cornice and roof: Environment Agency 1 m survey. The north face
// follows the others and is an estimate, like the bins and the stair.
const plinth = 'stock:#b4c5db:#85888a:0.32',
  orange = 'paintedStock:#c28c55',
  white = '#e9e6dc',
  panel = '#23252b',
  blue = '#27418f',
  glass = 'glass:#33454f',
  green = '#6f8a66',
  dark = '#1d2433'
const long = 21,
  deep = 19,
  foot = -0.45,
  /** Head of the leaning base, and the line of the brick bays behind the piers. */
  base = 4.4,
  back = -0.2,
  eaves = 13.6

/** Face of the leaning base at a height. */
const lean = (y: number) => (0.24 * (base - y)) / (base - foot)

type Bay = 'plain' | 'round' | 'lowSill' | 'stacked'
type Side = {
  piers: Vec2[]
  bays: Bay[]
  /** Openings of the base in each bay: windows, a doorway or a goods door. */
  ground: ('windows' | 'paired' | 'delivery' | 'door' | 'goods' | 'blind' | 'grilles')[]
  studs?: boolean
}

/** Two storeys of piers with black panels, then an attic. */
function pier(k: Kit, [x, X]: Vec2, stud: boolean) {
  const inset = 0.27,
    lift = 0.012
  block(k, [x, X], [base + 0.4, 10.95], [back, 0], white, 'flr')
  block(k, [x, X], [10.95, eaves], [back, 0], orange, 'flr')
  rect(k, x, X, 12.45, 12.82, lift, white)
  rect(k, x, X, 12.82, eaves, lift, panel)
  rect(k, x + inset, X - inset, 6.45, 9.5, lift, orange)
  for (const [y, Y] of [
    [5.08, 5.88],
    [9.6, 10.5],
  ])
    rect(k, x + inset, X - inset, y, Y, lift, panel)
  sweep(
    k,
    x - 0.06,
    X + 0.06,
    [
      [0, 5.98],
      [0.13, 6.05],
      [0.13, 6.2],
      [0, 6.36],
    ],
    white
  )
  if (!stud) return
  const c = (x + X) / 2
  disc(k, c, 11.65, lift, 0.46, white, 14)
  disc(k, c, 11.65, lift * 2, 0.3, '#2c3a44', 12)
}

/** Round window in a ring of brick, with a small square light below it. */
function roundel(k: Kit, x: number, y: number, half: number, small: number) {
  const n = 36,
    brick = 'stock:#ffeeca:#d3aa79:0.46',
    pane = y < 7 ? 'glass:#8095a4' : 'glass:#a3c2d8'
  // Turn the courses around the opening. Four 2 m repeats give 104 radial
  // joints at a mean radius of 1.21 m. The inner bevel seats the single pane.
  const edge = (i: number) => {
    const a = (2 * Math.PI * i) / n
    const at = (r: number, dz: number): P3 => [x + r * Math.cos(a), y + r * Math.sin(a), back + dz]
    return [at(0.98, 0.024), at(1.02, 0.067), at(1.1, 0.067), at(1.32, 0.012)]
  }
  let [a, b, c, d] = edge(0)
  for (let i = 1; i <= n; i++) {
    const [A, B, C, D] = edge(i),
      v = (8 * (i - 1)) / n,
      V = (8 * i) / n
    k.tri([x, y, back + 0.024], a, A, pane)
    face(k, [a, b, B, A], '#29323c')
    face(k, [b, c, C, B], '#415d91')
    k.tri(c, d, D, brick, [
      [0, v],
      [0.22, v],
      [0.22, V],
    ])
    k.tri(c, D, C, brick, [
      [0, v],
      [0.22, V],
      [0, V],
    ])
    a = A
    b = B
    c = C
    d = D
  }
  for (const s of [-1, 1]) {
    const [l, r] = s < 0 ? [x - half, x - 1.1] : [x + 1.1, x + half]
    block(k, [l, r], [y - 0.15, y - 0.045], [back, back + 0.12], white, 'ftu')
    block(k, [l, r], [y - 0.045, y + 0.14], [back, back + 0.105], 'metal:#abb1ad', 'flrt')
  }
  const light = (small < base ? lean(small - 0.48) : back) + 0.024
  glazing(k, [x - 0.53, x + 0.53], [small - 0.48, small + 0.48], light, '#405d92', pane)
  block(k, [x - 0.59, x + 0.59], [small - 0.55, small - 0.48], [light - 0.03, light + 0.1], white, 'ftu')
}

/** Short returns of the white piers either side of the two offset square lights. */
function shoulders(k: Kit, x: number, X: number) {
  const c = (x + X) / 2
  for (const [l, r] of [
    [x, c - 0.54],
    [c + 0.54, X],
  ]) {
    block(k, [l, r], [4.94, 6.22], [back, back + 0.12], white, 'flr')
    rect(k, l + 0.18, r - 0.18, 4.96, 5.88, back + 0.134, orange)
    block(k, [l, r], [6.12, 6.31], [back, 0.06], white, 'flrtu')
  }
}

/** Brick between two piers with its windows. */
function bay(k: Kit, x: number, X: number, kind: Bay) {
  const c = (x + X) / 2,
    half = (X - x) / 2,
    attic: Opening = { y: 11.35, w: Math.min(2.5, 2 * half - 0.3), h: 1.7 }
  if (kind === 'plain') {
    const w = Math.min(3, 2 * half - 0.2),
      rows = [5.95, 8.65]
    punched(
      k,
      [x, X],
      [4.9, eaves],
      back,
      c,
      [...rows.map((y) => ({ y, w, h: 1.55 })), attic],
      orange,
      0.18,
      white
    )
    for (const y of rows) {
      glazing(k, [c - w / 2, c + w / 2], [y, y + 1.55], back - 0.18, blue, glass, {
        posts: [0.25, 0.75],
        rails: [0.72],
        edge: 0.1,
      })
      rect(k, c - 0.13, c + 0.13, y, y + 1.55, back - 0.1, dark)
      block(k, [x, X], [y - 0.24, y - 0.02], [back, back + 0.12], white, 'ftu')
    }
  } else if (kind === 'round' || kind === 'lowSill') {
    punched(k, [x, X], [4.9, eaves], back, c, [attic], orange, 0.18, white)
    // Left light raised above the delivery entrance. The next sits on the base roll.
    roundel(k, c, 8.45, half, kind === 'round' ? 6.42 : 5.48)
    shoulders(k, x, X)
  } else {
    // The lower round window drops into the base, which rises to meet it.
    rect(k, x, X, 4.9, eaves, back, orange)
    rect(k, x, X, base - 0.1, 6.6, back + 0.006, plinth)
    roundel(k, c, 11.5, half, 9.4)
    roundel(k, c, 6, half, 3.8)
    return
  }
  // Pair of arched lights in the attic.
  const z = back - 0.18,
    r = attic.w / 4 - 0.1
  rect(k, c - attic.w / 2, c + attic.w / 2, attic.y, attic.y + attic.h, z, dark)
  for (const s of [-1, 1]) {
    const q = c + (s * attic.w) / 4,
      spring = attic.y + attic.h - r - 0.05
    const outline = (size: number, d: number): P3[] => [
      [q - size, attic.y + 0.05, z + d],
      [q + size, attic.y + 0.05, z + d],
      ...Array.from({ length: 7 }, (_, i): P3 => {
        const a = (i * Math.PI) / 6
        return [q + size * Math.cos(a), spring + size * Math.sin(a), z + d]
      }),
    ]
    face(k, outline(r, 0.012), blue)
    face(k, outline(r - 0.09, 0.024), glass)
    rect(k, q - r, q + r, attic.y + 0.72, attic.y + 0.78, z + 0.036, blue)
  }
  block(k, [x, X], [attic.y - 0.2, attic.y - 0.02], [back, back + 0.1], white, 'ftu')
}

/** Splayed white cheek beside a window of the base. */
function cheek(k: Kit, x: number, y: number, h: number, paired = false) {
  const z = lean(y),
    w = paired ? 0.095 : 0.15,
    toe = y - (paired ? 0.05 : 0.32),
    out = z + 0.3
  sweep(
    k,
    x - w,
    x + w,
    [
      [z - 0.05, toe],
      [out, y + 0.1],
      [out - 0.08, y + h],
      [z - 0.1, y + h + 0.12],
    ],
    white
  )
  for (const s of [-1, 1]) {
    const p: P3[] = [
      [x + s * w, toe, z - 0.05],
      [x + s * w, y + h + 0.12, z - 0.1],
      [x + s * w, y + h, out - 0.08],
      [x + s * w, y + 0.1, out],
    ]
    face(k, s > 0 ? p : p.reverse(), white)
  }
}

/** Three leaves with opposed triangular insets and round louvred vents. */
function deliveryDoors(k: Kit, mid: number, w: number, head: number, z: number, recessed: boolean) {
  const pitch = w / 3,
    inset = recessed ? '#a8997d' : '#e6e5dc',
    frame = recessed ? '#252627' : '#40413e'
  rect(k, mid - w / 2, mid + w / 2, foot, head, z, panel)
  for (let i = -1; i <= 1; i++) {
    const x = mid + i * pitch,
      r = pitch / 2 - 0.07
    for (let row = 0; row < 2; row++) {
      const y = (head + 0.13) / 2 + (row - 0.5) * pitch
      rect(k, x - r - 0.05, x + r + 0.05, y - r - 0.045, y + r + 0.045, z + 0.012, frame)
      const upright = row === 0 ? i !== 0 : i === 0
      for (const s of [-1, 1]) {
        const p = (u: number, v: number): P3 =>
          upright ? [x + s * u, y + s * v, z + 0.024] : [x + s * v, y - s * u, z + 0.024]
        k.tri(p(-r, r), p(0, 0.05), p(r, r), inset)
      }
      if (row && i !== 0) continue
      disc(k, x, y, z + 0.036, 0.225, '#202223', 14)
      ring(k, x, y, z + 0.048, 0.17, 0.223, row ? '#583c39' : '#353734', 14)
      for (let j = -2; j <= 2; j++) {
        const l = 0.15 - j * j * 0.008
        rect(k, x - l, x + l, y + j * 0.05, y + j * 0.05 + 0.022, z + 0.053, frame)
      }
    }
  }
}

/** Twin square grilles in the leaning brickwork, with a smaller round outlet by the door. */
function grilles(k: Kit, x: number, X: number) {
  const mid = (x + X) / 2,
    vent = { y: 1.46, w: 0.56, h: 0.56 },
    z = lean(vent.y + vent.h) - 0.1
  for (const s of [-1, 1]) {
    const c = mid + s * 0.74
    punched(k, s < 0 ? [x, mid] : [mid, X], [foot, base], lean, c, [vent], plinth, 0.11)
    rect(k, c - 0.28, c + 0.28, vent.y, vent.y + vent.h, z, panel)
    for (let i = 1; i < 6; i++) {
      const t = (i * vent.w) / 6
      rect(k, c - 0.28, c + 0.28, vent.y + t, vent.y + t + 0.02, z + 0.03, '#555652')
      rect(k, c - 0.28 + t, c - 0.26 + t, vent.y, vent.y + vent.h, z + 0.04, '#555652')
    }
  }
  const c = x + 0.34,
    d = lean(0.5) + 0.012
  disc(k, c, 0.76, d, 0.24, panel)
  for (let i = -2; i <= 2; i++) {
    const r = 0.17 - 0.01 * i * i
    rect(k, c - r, c + r, 0.75 + i * 0.06, 0.78 + i * 0.06, d + 0.016, '#60625d')
  }
}

/** Leaning base of blue-grey brick with its small windows and doors. */
function ground(k: Kit, x: number, X: number, kind: Side['ground'][number]) {
  const mid = (x + X) / 2,
    high: Opening = { y: 3.05, w: 0.78, h: 1.2 },
    low: Opening = { y: 0.6, w: 0.8, h: 1.25 }
  if (kind === 'grilles') return grilles(k, x, X)
  if (kind === 'blind') {
    // One small vent, closed at the back.
    const vent: Opening = { y: 1, w: 0.4, h: 0.4 }
    punched(k, [x, X], [foot, base], lean, mid, [vent], plinth, 0.1)
    rect(k, mid - 0.2, mid + 0.2, vent.y, vent.y + vent.h, lean(vent.y + vent.h) - 0.095, panel)
    return
  }
  if (kind === 'windows' || kind === 'paired') {
    for (const s of [-1, 1]) {
      const c = mid + s * 0.72
      punched(k, s < 0 ? [x, mid] : [mid, X], [foot, base], lean, c, [low, high], plinth, 0.2)
      for (const o of [low, high]) {
        glazing(k, [c - o.w / 2, c + o.w / 2], [o.y, o.y + o.h], lean(o.y + o.h) - 0.19, blue, glass, {
          edge: 0.1,
        })
        if (kind !== 'paired') continue
        // Each lane light has its own two cheeks. Only the lower pair have separate hoods.
        const z = lean(o.y),
          head = o.y + o.h
        for (const side of [-1, 1]) cheek(k, c + side * (o.w / 2 + 0.095), o.y, o.h, true)
        block(k, [c - 0.56, c + 0.56], [o.y - 0.09, o.y], [z - 0.015, z + 0.31], panel, 'flrtu')
        if (o === low)
          block(k, [c - 0.62, c + 0.62], [head, head + 0.16], [lean(head) - 0.01, z + 0.36], white, 'flrtu')
      }
    }
    if (kind === 'windows')
      for (const { y, h } of [low, high]) for (const s of [-1, 0, 1]) cheek(k, mid + s * 1.3, y, h)
    return
  }
  // The opening below the boards is taller and much deeper than the
  // adjoining door. Keep it closed at the back, outside the walking route.
  const [w, y, depth] =
    kind === 'delivery' ? [2.65, 3.1, 1.65] : kind === 'door' ? [2.4, 2.55, 0.28] : [2.7, 2.9, 0.7]
  punched(k, [x, X], [foot, base], lean, mid, [{ y: foot, w, h: y - foot }], plinth, depth)
  const z = lean(y) - depth + 0.02
  if (kind !== 'goods') {
    deliveryDoors(k, mid, w, y, z, kind === 'delivery')
  } else {
    rect(k, mid - w / 2, mid + w / 2, foot, y, z, 'metal:#6d7275')
    for (let v = 0.2; v < 2.8; v += 0.3) rect(k, mid - w / 2, mid + w / 2, v, v + 0.03, z + 0.01, panel)
  }
  block(k, [mid - w / 2, mid + w / 2], [foot, 0.13], [z, lean(foot) - 0.02], 'pavement:#a9a196', 'tf')
  // Rounded white lintel.
  sweep(
    k,
    mid - w / 2 - 0.2,
    mid + w / 2 + 0.2,
    [
      [lean(y) - 0.02, y],
      [lean(y) + 0.17, y + 0.04],
      [lean(y) + 0.22, y + 0.17],
      [lean(y) + 0.14, y + 0.3],
      [lean(y) - 0.04, y + 0.34],
    ],
    white
  )
}

const roll: Vec2[] = [
  [-0.05, base - 0.08],
  [0.2, base],
  [0.3, base + 0.2],
  [0.24, base + 0.42],
  [back - 0.02, base + 0.56],
]
function facade(k: Kit, w: number, { piers, bays, ground: openings, studs = false }: Side) {
  rect(k, 0, piers[0][1], foot, base, 0, plinth)
  piers.forEach((p, i) => {
    const inner = studs && i > 0 && i < piers.length - 1
    pier(k, p, inner)
    if (i) {
      const x = piers[i - 1][1]
      bay(k, x, p[0], bays[i - 1])
      ground(k, (piers[i - 1][0] + x) / 2, (p[0] + p[1]) / 2, openings[i - 1])
    }
    // Paired round beam ends over every pier.
    const c = (p[0] + p[1]) / 2
    for (const s of [-1, 1]) {
      k.cyl(c + s * 0.42, 13.98, 0.62, 0.22, 0.22, 0.72, white, 10, Math.PI / 2)
      disc(k, c + s * 0.42, 13.98, 0.985, 0.11, '#c3c8ba', 8)
    }
  })
  // The base leans past the corner piers to meet the next side.
  const half = (p: Vec2) => (p[0] + p[1]) / 2
  for (const [a, b, l, r] of [
    [0, half(piers[0]), 1, 0],
    [half(piers[piers.length - 1]), w, 0, 1],
  ])
    face(
      k,
      [
        [a - l * lean(foot), foot, lean(foot)],
        [b + r * lean(foot), foot, lean(foot)],
        [b, base, 0],
        [a, base, 0],
      ],
      plinth
    )
  // White roll above the base. It stops at a stacked bay.
  const gap = bays.indexOf('stacked')
  if (gap < 0) sweep(k, 0, w, roll, white, [1, 1])
  else {
    const stops = [piers[gap][1], piers[gap + 1][0]]
    sweep(k, 0, stops[0], roll, white, [1, 0])
    sweep(k, stops[1], w, roll, white, [0, 1])
    stops.forEach((x, i) => {
      const end = roll.map(([z, y]): P3 => [x, y, z])
      face(k, i ? end : end.reverse(), white)
    })
  }
  // Green cornice and a dark blue roof edge.
  sweep(
    k,
    0,
    w,
    [
      [0, 13.55],
      [0.3, 13.7],
      [0.42, 14.25],
      [0.95, 14.3],
      [0.95, 14.62],
    ],
    [green, green, '#4f6350', dark],
    [1, 1]
  )
}

const lane: Side = {
  piers: [
    [0, 2.2],
    [5.7, 7.2],
    [10, 11.5],
    [14.2, 15.7],
    [18.7, 21],
  ],
  bays: ['plain', 'round', 'lowSill', 'stacked'],
  ground: ['paired', 'delivery', 'door', 'grilles'],
}

/** Two opposed diagonal brick courses. Mirror the metre UVs across the middle joint. */
function chevrons(k: Kit, x: number, X: number, y: number) {
  const finish = 'stock:#ffedcf:#c6a47c:0.42',
    p = (s: number, t: number): P3 => [s, y + t, back + 0.014],
    uv = (s: number, t: number): Vec2 => [(s + Math.abs(t)) * Math.SQRT1_2, (s - Math.abs(t)) * Math.SQRT1_2]
  for (const a of [-0.22, 0]) {
    const b = a + 0.22
    k.tri(p(x, a), p(X, a), p(X, b), finish, [uv(x, a), uv(X, a), uv(X, b)])
    k.tri(p(x, a), p(X, b), p(x, b), finish, [uv(x, a), uv(X, b), uv(x, b)])
  }
}

/** Lane spandrels and the two grilles on the last inner pier. */
function laneTrim(k: Kit) {
  lane.bays.forEach((kind, i) => {
    const x = lane.piers[i][1],
      X = lane.piers[i + 1][0],
      y = kind === 'stacked' ? 8.46 : 10.92
    chevrons(k, x, X, y)
    if (kind === 'plain') {
      chevrons(k, x, X, 8.17)
      return
    }
    // Round-ended pale beams with metal collars over the portholes.
    const profile: Vec2[] = [
      [back, y - 0.6],
      [back + 0.13, y - 0.56],
      [back + 0.18, y - 0.43],
      [back + 0.13, y - 0.3],
      [back, y - 0.28],
    ]
    const collar = 'metal:#a5ada8'
    sweep(k, x, x + 0.28, profile, collar)
    sweep(k, x + 0.28, X - 0.28, profile, white)
    sweep(k, X - 0.28, X, profile, collar)
    block(k, [x, X], [y - 0.31, y - 0.22], [back, back + 0.19], white, 'ftu')
  })
  const [l, r] = lane.piers[3]
  for (const y of [5.08, 9.6])
    for (let i = 0; i < 11; i++) {
      const h = y + 0.042 + i * 0.072
      rect(k, l + 0.29, r - 0.29, h, h + 0.028, 0.03, '#696a63')
    }
}

const flank: Vec2[] = [
  [0, 1.7],
  [4.4, 5.9],
  [8.6, 10.1],
  [12.8, 14.3],
  [16.8, 19],
]

/** White steel escape stair on slim posts, high enough to walk under. */
function stair(k: Kit) {
  const steel = '#dcdcd6',
    z = 0.62
  const levels = [2.9, 5.6, 8.3, 11]
  levels.forEach((y, i) => {
    for (const x of [9.4, 12.6]) k.box(x, y, z, 0.9, 0.08, 0.86, steel)
    if (!i) return
    const [a, b] = i % 2 ? [9.8, 12.2] : [12.2, 9.8]
    for (const [u, v, d] of [
      [0, 0, 0.09],
      [0.95, 0.95, 0.045],
    ])
      face(
        k,
        [
          [a, levels[i - 1] + u, z + 0.38],
          [b, y + v, z + 0.38],
          [b, y + v + d * 2, z + 0.38],
          [a, levels[i - 1] + u + d * 2, z + 0.38],
        ],
        steel
      )
    face(
      k,
      [
        [a, levels[i - 1] + 0.05, z + 0.38],
        [b, y + 0.05, z + 0.38],
        [b, y + 0.05, z - 0.38],
        [a, levels[i - 1] + 0.05, z - 0.38],
      ],
      '#8f928e'
    )
  })
  k.cyl(13.1, 5.6, z + 0.36, 0.06, 0.06, 12.1, '#b0382c', 8)
  k.cyl(8.95, 5.6, z + 0.36, 0.045, 0.045, 12.1, steel, 6)
}

function roof(k: Kit) {
  const out = 0.95,
    y = 14.62,
    top = 16.9,
    p = (x: number, z: number): P3 => [x, y, z],
    a = p(-out, out),
    b = p(long + out, out),
    c = p(long + out, -deep - out),
    d = p(-out, -deep - out),
    e: P3 = [9.5, top, -deep / 2],
    f: P3 = [long - 9.5, top, -deep / 2]
  for (const facet of [
    [a, b, f, e],
    [b, c, f],
    [c, d, e, f],
    [d, a, e],
  ])
    face(k, facet, 'slate:#46536a')
  // Ventilator hood, open towards the south.
  k.at(4.6, 15.6, -9.5, 0, () => {
    block(k, [0, 2], [0, 1.1], [-1, 1], dark, 'fbr')
    face(
      k,
      [
        [-0.5, 1.5, 1.1],
        [2.1, 0.9, 1.1],
        [2.1, 0.9, -1.1],
        [-0.5, 1.5, -1.1],
      ],
      dark
    )
  })
}

/** Name boards beside the first entrance. */
function boards(k: Kit) {
  const z = lean(3.9) + 0.03
  rect(k, 7.5, 9.7, 3.93, 4.28, z, '#e7e4da')
  k.sign(8.6, 4.1, z + 0.01, 2.1, 0.26, 'UNIVERSITY OF CAMBRIDGE', 'transparent', '#26303a', 0, {
    font: 'Arial,sans-serif',
    weight: 600,
    height: 0.6,
    border: false,
  })
  rect(k, 7.7, 9.5, 3.5, 3.9, lean(3.5) + 0.04, '#b3342b')
  for (const y of [3.62, 3.75]) rect(k, 7.85, 9.35, y, y + 0.035, lean(3.5) + 0.05, '#ece7da')
}

/** Asphalt round the lane and south sides, with cone bollards and bins by the walls. */
function yard(k: Kit) {
  // Just over the ribbons of the mapped drives, which stay clear.
  pave(
    k,
    [
      [329.4, 448.9],
      [338.9, 467.6],
      [326.9, 473.9],
      [315.5, 479.9],
      [317.8, 480.1],
      [320, 484.7],
      [310.8, 489.2],
      [311.6, 492.3],
      [325.8, 485.8],
      [327.9, 481],
      [347.8, 471.6],
      [346.9, 469.5],
      [335.9, 444.7],
    ],
    -0.003,
    'asphalt:#a9a59d'
  )
  terrain(k, () =>
    k.at(338.9, 0, 467.6, 2.0408, () => {
      // Concrete slabs along the wall.
      k.convexGround(
        [
          [0, 0],
          [0, 0.95],
          [long, 0.95],
          [long, 0],
        ],
        0.003,
        'pavement:#c9c1b2'
      )
      for (const x of [0.8, 3.9, 6.7, 11.2, 14.9, 17.4])
        k.cyl(x, 0.38, 0.62, 0.15, 0.23, 0.84, 'matte:#e6e2d8', 10)
      for (const [i, z] of [0.7, 1.45].entries())
        k.at(long + 0.5, 0, -z - 1.2, Math.PI / 2, () => {
          k.box(0, 0.55, 0, 0.58, 1, 0.66, i ? '#2f4a39' : '#33373a')
          k.box(0, 1.08, 0.02, 0.62, 0.07, 0.72, i ? '#3d6a4d' : '#3f4447')
        })
    })
  )
}

const model: BuildingDetail = {
  id: 'w169433251',
  name: 'Castle Building, Judge Business School',
  partOf: 'w39640956',
  view: [340.5, 449, 334.2, 458.3, 7],
  wall: plinth,
  eaves: 14.4,
  roofRise: 0,
  mass(k: Kit, site: Feature) {
    if (site.points.length !== 4) return false
    // X runs north along the lane face. The tower goes back past the outline.
    const [x, z] = site.points[1]
    k.at(x, 0, z, 2.0408, () => {
      facade(k, long, lane)
      laneTrim(k)
      boards(k)
      onSide(k, [0, -deep], [0, 0], (w) =>
        facade(k, w, {
          piers: flank,
          bays: ['plain', 'plain', 'plain', 'plain'],
          ground: ['goods', 'goods', 'windows', 'windows'],
          studs: true,
        })
      )
      onSide(k, [long, 0], [long, -deep], (w) => {
        facade(k, w, {
          piers: flank.map(([a, b]): Vec2 => [deep - b, deep - a]).reverse(),
          bays: ['plain', 'plain', 'plain', 'plain'],
          ground: ['windows', 'blind', 'goods', 'blind'],
        })
        stair(k)
      })
      // The main building hides the west side up to its link roof.
      onSide(k, [long, -deep], [0, -deep], (w) => {
        // Just behind the ends of the corner piers
        const z = -0.01
        rect(k, 0, w, foot, 7.8, z, plinth)
        rect(k, 0, w, 7.8, 12.82, z, orange)
        rect(k, 0, w, 12.82, 13.7, z, panel)
        sweep(
          k,
          0,
          w,
          [
            [0, 13.55],
            [0.42, 14.25],
            [0.95, 14.3],
            [0.95, 14.62],
          ],
          [green, '#4f6350', dark],
          [1, 1]
        )
      })
      roof(k)
    })
    if (k.scope === 'district') yard(k)
    return true
  },
}
export default model
