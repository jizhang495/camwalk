import { roofProfiles } from '../foundations'
import { later, rigid, type Kit } from '../kit'
import { limestone } from '../limestone'
import {
  archLine,
  archRing,
  buttress,
  decorated,
  foil,
  light,
  plate,
  pointedWindow,
  reveal,
  ribbon,
  tileSlope,
  windowHole,
  type Arch,
  type Pt,
} from '../regional/bodleyMasonry'
import {
  aisle,
  choir,
  door,
  east,
  entry,
  half,
  nave,
  origin,
  piers,
  porch,
  tower,
  yaw,
} from '../regional/grantchesterChurchPlan'
import { churchInterior } from '../regional/grantchesterNave'
import { coat, type Coat } from '../regional/homeFinish'
import { frameAt } from '../regional/solidSpans'
import type { BuildingDetail } from './types'

// St Andrew and St Mary, Grantchester. The EA composite resolves three
// different roofs and a square bell tower. Align the parapet and porch
// with Geograph 7512497 and 8343096, the east gables with 6197941 and 8188434.
const north = Math.PI,
  across = Math.PI / 2
const splay = limestone('#d1c5ae', 0.23)
const coping = limestone('#b7ac97', 0.48)
// More of the pale lime survives at the foot of the tower. The flint
// pebbles in the upper stages read more distinctly through the mortar.
const clunch = { ...coat('flint:#f1e9d5'), scale: 3.71 }
const fieldstone = { ...coat('flint:#c9bba5'), scale: 1.93 }
const flint = { ...coat('flint:#e1d8bf'), scale: 2.83 }
const ashlar = coat('portland:#d7cbb4').tint
const plaster = 'render:#f1dcb6'
const oak = 'weatheredOak:#49382e'
const iron = 'metal:#383735'
const tile = coat('agedClay:#625149').tint
const lead = 'metal:#696564'
const ground = -1.57
const dressing = { stone: splay, glass: 'leaded:#505657', mould: coping }

// The clock face photographed 14 June 2026 has IIII, a fine gold
// circumference, twelve triangular ticks and hands at about 4:15.
function clock(k: Kit) {
  const gold = '#f9e6a1'
  k.box(0, 0, 0.042, 1.29, 1.42, 0.13, coping)
  for (const s of [-1, 1]) k.box(0, s * 0.717, 0.064, 1.48, 0.073, 0.213, s > 0 ? coping : lead)
  for (const [r, z, tint] of [
    [0.621, 0.127, '#181716'],
    [0.601, 0.141, gold],
    [0.59, 0.151, '#151622'],
  ] as const)
    k.cyl(0, 0, z, r, r, 0.026, tint, 48, across)
  const numbers = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
  for (let i = 0; i < 60; i++) {
    const a = (i * Math.PI) / 30,
      c = Math.cos(a),
      s = Math.sin(a)
    const at = (x: number, y: number): Pt => [c * x + s * y, c * y - s * x]
    const serif = (x: number, w: number, y: number) =>
      plate(k, [at(x - w, y), at(x + w, y), at(x + w, y + 0.012), at(x - w, y + 0.012)], [], 0.168, gold)
    if (i % 5) {
      plate(k, [at(-0.006, 0.536), at(0.006, 0.536), at(0.006, 0.564), at(-0.006, 0.564)], [], 0.168, gold)
      continue
    }
    plate(k, [at(-0.016, 0.561), at(0.016, 0.561), at(0, 0.536)], [], 0.168, gold)
    const numeral = numbers[i / 5]
    const widths = [...numeral].map((char) => (char === 'I' ? 0.029 : 0.066))
    const w = widths.reduce<number>((a, b) => a + b, 0) / 2
    let x = -w
    for (const [j, char] of [...numeral].entries()) {
      const mid = x + widths[j] / 2
      const stroke = (l: number, r: number) =>
        plate(
          k,
          [at(l - 0.008, 0.36), at(l + 0.008, 0.36), at(r + 0.008, 0.51), at(r - 0.008, 0.51)],
          [],
          0.168,
          gold
        )
      if (char === 'I') stroke(mid, mid)
      else {
        const spread = char === 'X' ? 0.027 : 0
        stroke(mid - spread, mid + 0.027)
        stroke(mid + spread, mid - 0.027)
      }
      x += widths[j]
    }
    for (const y of [0.351, 0.508]) serif(0, w + 0.006, y)
  }
  k.box(0.26, 0, 0.19, 0.544, 0.037, 0.025, gold)
  k.box(0.124, -0.097, 0.203, 0.349, 0.049, 0.025, gold, 0, 0, -0.662)
  k.box(0.216, -0.169, 0.203, 0.08, 0.09, 0.026, gold, 0, 0, 0.123)
  k.cyl(0, 0, 0.219, 0.043, 0.043, 0.047, gold, 12, across)
}

function bellFace(k: Kit, turn: number) {
  const h = tower / 2
  const edge = (y: number, top: number): Pt[] => [
    [-h, y],
    [h, y],
    [h, top],
    [-h, top],
  ]
  const west = turn === -across
  const upper: Pt[] = [
    [-0.77, 11.98],
    [0.77, 11.98],
    [0.77, 13.92],
    [0.72, 14.1],
    [0.49, 14.31],
    [0, 14.43],
    [-0.49, 14.31],
    [-0.72, 14.1],
    [-0.77, 13.92],
  ]
  const westLight = { x: 0, w: 1.78, sill: 2.78, spring: 5.48, apex: 6.77 }
  plate(k, edge(ground, 5.46), [], 0, clunch)
  plate(k, edge(5.46, 10.02), [], 0, flint)
  plate(k, edge(10.02, 15.28), [upper], 0, fieldstone)
  reveal(k, upper, upper, 0, 0.28, splay)
  plate(k, upper, [], -0.28, '#201e1d')
  ribbon(k, upper.slice(1), 0.119, -0.012, 0.087, coping)
  k.box(0, 11.97, -0.089, 1.68, 0.133, 0.42, coping)
  k.box(0, 13.07, -0.119, 0.1, 2.21, 0.195, splay)
  for (const s of [-1, 1]) {
    k.rod(0, 13.97, -0.117, s * 0.27, 14.25, -0.117, 0.067, splay, 5)
    k.rod(s * 0.27, 14.25, -0.117, s * 0.61, 14.29, -0.117, 0.066, splay, 5)
    k.box(s * 1.79, 14.38, 0.018, 0.56, 0.047, 0.059, iron)
    k.box(s * (h - 0.151), 12.64, 0.021, 0.303, 5.25, 0.056, ashlar)
  }
  for (let j = 0; j < 21; j++) k.box(0, 12.08 + j * 0.104, -0.207, 1.52, 0.071, 0.104, '#3a3836', -0.35)
  for (const [y, d] of [
    [0.54, 0.23],
    [5.46, 0.147],
    [10.02, 0.12],
    [15.28, 0.19],
  ])
    k.box(0, y, 0, tower + d, 0.099, d, coping)
  k.box(0, -0.55, 0.023, tower, 2.12, 0.18, ashlar)
  k.box(0, 15.58, -0.17, tower, 0.56, 0.34, ashlar)
  for (const u of [-2.4, -0.8, 0.8, 2.4]) {
    k.box(u, 16.025, -0.17, 0.78, 0.4, 0.34, ashlar)
    k.box(u, 16.246, -0.17, 0.86, 0.084, 0.435, coping)
  }
  if (turn === north) k.at(0, 10.776, 0, 0, () => clock(k))
  if (turn !== across) {
    k.box(0, 9.122, 0.019, 0.35, 0.74, 0.053, ashlar)
    k.box(0, 9.127, 0.051, 0.062, 0.48, 0.018, '#645f56')
    for (const s of [-1, 1])
      buttress(
        k,
        s * (h - 0.32),
        0.65,
        ground,
        [
          [0.58, 0.96],
          [2.67, 0.87],
          [5.41, 0.79],
          [8.21, 0.575],
          [10.03, 0.48],
        ],
        splay,
        coping
      )
  }
  if (!west) return
  // The listed west doorway is glazed. Its square head sits below
  // a restored three-light window. The tower remains closed.
  k.at(0, 0, 0.318, 0, () => {
    const opening = archRing({ ...westLight, sill: ground }, 0.15, 0.02)
    reveal(k, opening, opening, 0, 0.311, splay)
    ribbon(k, opening.slice(1), 0.158, -0.319, 0.07, splay)
    pointedWindow(k, westLight, decorated(westLight, 3), dressing, { depth: 0.166, drop: 0.15, thick: 0.114 })
    k.box(0, 2.56, -0.14, 1.91, 0.23, 0.37, coping)
    k.box(0, 1.05, -0.249, 1.84, 2.82, 0.103, splay)
    for (const s of [-1, 1]) k.box(s * 0.872, 1, -0.098, 0.17, 2.96, 0.33, splay)
    const jamb = archRing({ x: 0, sill: -0.24, w: 1.49, spring: 1.524, apex: 2.367 })
    plate(k, jamb, [], -0.179, 'leaded:#757b71')
    ribbon(k, jamb.slice(1), 0.101, -0.197, -0.066, coping)
    k.box(0, 1.063, -0.143, 0.049, 2.49, 0.037, oak)
    for (const y of [0.454, 1.524]) k.box(0, y, -0.14, 1.468, 0.054, 0.035, oak)
  })
}

function bellTower(k: Kit) {
  k.at(-tower / 2, 0, 0, 0, () => {
    for (const turn of [0, across, north, -across])
      k.at((Math.sin(turn) * tower) / 2, 0, (Math.cos(turn) * tower) / 2, turn, () => bellFace(k, turn))
    k.box(0, 15.47, 0, tower - 0.2, 0.082, tower - 0.2, lead)
    k.cyl(0, 17.201, 0, 0.064, 1.16, 3.408, 'slate:#c1c3c9', 8)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      k.rod(1.16 * Math.sin(a), 15.49, 1.16 * Math.cos(a), 0, 18.95, 0, 0.026, lead, 4)
    }
    k.at(0, 0.49, 0, 0, () => {
      k.cyl(0, 19.13, 0, 0.023, 0.04, 1.74, iron, 6)
      for (const y of [18.51, 19.57]) k.cyl(0, y, 0, 0.079, 0.079, 0.093, iron, 8)
      for (const a of [0, across])
        k.at(0, 0, 0, a, () => {
          k.box(0, 19.47, 0, 0.97, 0.035, 0.037, iron)
          for (const s of [-1, 1]) k.rod(0, 19.52, 0, s * 0.18, 18.62, 0, 0.014, iron, 4)
        })
      plate(
        k,
        [
          [-0.27, 20.15],
          [-0.18, 20.12],
          [-0.14, 20.25],
          [-0.08, 20.24],
          [0, 20.12],
          [0.16, 20.21],
          [0.41, 20.27],
          [0.26, 20.1],
          [0.18, 20.11],
          [0.07, 19.98],
          [-0.07, 19.98],
          [-0.17, 20.08],
        ],
        [],
        0,
        iron
      )
    })
  })
}

// The crossing branches at the head of the east glass are visible from
// both Mill Way and the nave. Reserve the richest colour for its inside.
function eastLights() {
  const holes = [-2, -1, 0, 1, 2].map((i) => light(i * 0.51, 0.425, 1.32, 3.35, 3.77 + (i ? 0 : 0.096), 0.38))
  for (const s of [-1, 1]) {
    holes.push(foil(s * 0.794, 4.16, 0.313, 4), foil(s * 0.29, 4.175, 0.178, 3, 0.48))
    holes.push(foil(s * 0.37, 4.793, 0.342, 4, 0.56 * s))
    holes.push(foil(s * 0.849, 4.682, 0.136))
  }
  holes.push(foil(0, 5.334, 0.339, 4))
  return holes
}

function glass(k: Kit, a: Arch, count: number, depth: number) {
  const stained = count === 5
  const holes = stained ? eastLights() : decorated(a, count)
  pointedWindow(k, a, holes, dressing, { depth: 0.14, thick: 0.073, drop: 0.16 })
  const outline = archRing(a)
  plate(k, outline, [], -0.222, stained ? 'light:#e4c981' : 'light:#eee9cf')
  if (stained) {
    const colours = ['#627b8d', '#934836', '#c79d47', '#687a48', '#883c2c']
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.51
      // Pale haloes and small pieces of ruby, green and blue glass in
      // the five lower lights. The individual figures are simplified.
      const tint = 'light:' + colours[i + 2]
      plate(k, foil(x, 3.118, 0.191, 5), [], -0.226, 'light:#f6e6ad')
      plate(
        k,
        [
          [x - 0.179, 1.68],
          [x + 0.184, 1.68],
          [x + 0.157, 2.21],
          [x + 0.19, 2.673],
          [x + 0.058, 2.865],
          [x - 0.054, 2.841],
          [x - 0.176, 2.703],
          [x - 0.145, 2.277],
        ],
        [],
        -0.228,
        tint
      )
      plate(
        k,
        [
          [x - 0.143, 1.763],
          [x + 0.12, 2.677],
          [x + 0.166, 2.502],
          [x + 0.044, 2.139],
          [x + 0.121, 1.786],
        ],
        [],
        -0.231,
        'light:#eedfaa'
      )
      k.cyl(x, 2.859, -0.231, 0.133, 0.133, 0.006, 'light:#f9e49b', 10, across)
      k.cyl(x - i * 0.014, 2.851, -0.236, 0.078, 0.078, 0.004, 'light:#ac7746', 8, across)
      for (const s of [-1, 1]) {
        k.box(x + 0.19 * s, 2.39, -0.229, 0.028, 2.08, 0.014, '#a57837')
        for (let j = 0; j < 8; j++)
          plate(k, foil(x + 0.172 * s, 1.561 + j * 0.241, 0.031, 4, 0, 2), [], -0.239, 'light:#ffecc1')
      }
      for (const y of [1.48, 1.656, 2.33, 3.053, 3.339]) k.box(x, y, -0.241, 0.422, 0.024, 0.004, '#504c38')
    }
    for (const h of holes.slice(5)) {
      const x = h.reduce((s, p) => s + p[0], 0) / h.length,
        y = h.reduce((s, p) => s + p[1], 0) / h.length
      plate(k, foil(x, y, 0.123, 4), [], -0.23, x > 0 ? 'light:#a94a31' : 'light:#447581')
    }
  } else {
    for (const y of [a.sill + 0.67, a.sill + 1.34]) k.box(a.x, y, -0.23, a.w, 0.022, 0.012, '#847968')
  }
  plate(k, outline, holes, -0.245, splay)
  reveal(k, windowHole(a, 0.16), outline, -depth, 0.245 - depth, plaster)
}

type Bay = Arch & { count: number }
const windowAt = (x: number, count = 3, w = 1.71, apex = 4.31): Bay => ({
  x,
  count,
  w,
  sill: 1.11,
  spring: apex - w * 0.589,
  apex,
})

// The outer and inner faces share their openings. The door goes all the
// way through, with the leaves standing back against the porch returns.
function wall(k: Kit, outline: Pt[], tint: string | Coat, depth: number, windows: Bay[], entrance?: Arch) {
  const holes = windows.map((a) => windowHole(a, 0.16))
  if (entrance) {
    const jamb = archRing(entrance)
    holes.push(jamb)
    reveal(k, jamb, jamb, 0, depth, splay)
    ribbon(k, archLine(entrance, 0.095), 0.184, -0.025, 0.126, splay)
  }
  plate(k, outline, holes, 0, tint)
  plate(k, outline, holes, -depth, plaster)
  for (const a of windows) glass(k, a, a.count, depth)
}
const rectangle = (l: number, r: number, h: number): Pt[] => [
  [l, ground],
  [r, ground],
  [r, h],
  [l, h],
]
function pipe(k: Kit, x: number, y: number) {
  k.cyl(x, y / 2 - 0.35, 0.122, 0.054, 0.054, y + 0.42, iron, 7)
  k.rod(x, y - 0.15, 0.122, x - 0.21, y, 0.175, 0.056, iron, 7)
  for (const h of [1.36, y - 0.5]) k.cyl(x, h, 0.122, 0.077, 0.077, 0.068, iron, 7)
}

function chancel(k: Kit) {
  for (const side of [-1, 1])
    k.at(0, 0, side * choir, side > 0 ? 0 : north, () => {
      const bays = [1.56, 4.97, 8.46].map((x) => windowAt((nave + x) * side, 2, 1.51, 4.73))
      const span = rectangle(side * nave, side * east, 5.47)
      wall(k, span, ashlar, 0.5, bays)
      const centre = ((east + nave) * side) / 2
      k.box(centre, 0.033, 0.018, east - nave, 2.17, 0.135, splay)
      k.box(centre, 1.096, 0.026, east - nave, 0.093, 0.211, coping)
      for (const x of [nave + 3.19, nave + 6.85, east - 0.3])
        buttress(
          k,
          x * side,
          0.544,
          ground,
          [
            [1.12, 0.72],
            [2.63, 0.563],
            [3.97, 0.348],
          ],
          splay,
          coping
        )
      for (const x of [nave + 3.5, east - 0.73]) pipe(k, x * side, 5.342)
    })
  k.at(east, 0, 0, across, () => {
    const a: Bay = { x: 0, w: 2.64, sill: 1.32, spring: 3.73, apex: 5.83, count: 5 }
    const span = rectangle(-choir, choir, 5.47)
    span.splice(3, 0, [0, 9.98])
    wall(k, span, ashlar, 0.5, [a])
    plate(
      k,
      [
        [choir, 5.46],
        [1.37, 5.21],
        [1.12, 5.46],
        [0, 6.27],
        [-1.12, 5.46],
        [-1.37, 5.37],
        [-choir, 5.46],
        [0, 9.98],
      ],
      [],
      0.017,
      fieldstone
    )
    k.box(0, -0.07, 0.021, 2 * choir, 2.47, 0.131, coping)
    k.box(0, 1.136, 0.051, 2 * choir, 0.107, 0.155, splay)
    for (const x of [-1.18, 0, 1.18]) k.box(x, 0.62, 0.117, 1.039, 0.84, 0.071, 'stone:#bfb9b3')
    for (const s of [-1, 1]) {
      const x = 2.07 * s
      k.box(x, 2.835, 0.062, 1.031, 0.914, 0.161, coping)
      k.box(x, 2.835, 0.149, 0.856, 0.693, 0.034, 'stone:#bdbab6')
      k.box(x, 2.39, 0.097, 1.095, 0.082, 0.158, splay)
      ribbon(
        k,
        [
          [x - 0.585, 3.246],
          [x, 3.415],
          [x + 0.585, 3.246],
        ],
        0.103,
        -0.015,
        0.24,
        coping
      )
      for (let i = 0; i < 3; i++)
        k.box(s * (choir - 0.169), 5.42 - i * 0.23, 0.019, 0.321 + (i % 2) * 0.149, 0.208, 0.049, coping)
    }
  })
}

function naveWalls(k: Kit) {
  k.at(0, 0, -half, north, () => {
    const lower = windowAt(-13.76, 3, 1.365, 3.47)
    const lights = [windowAt(-4.64), windowAt(-9.18), lower]
    wall(k, rectangle(-nave, 0, 5.62), clunch, 0.54, lights, {
      x: -porch,
      w: door,
      sill: -0.46,
      spring: 1.93,
      apex: 2.86,
    })
    // A larger blocked opening survives around the lower east bay.
    const blocked = archRing({ x: lower.x, w: 2.84, sill: 0.43, spring: 2.06, apex: 4.205 })
    plate(k, blocked, [windowHole(lower, 0.16)], 0.009, flint)
    ribbon(k, blocked.slice(1), 0.118, -0.021, 0.062, splay)
    for (const x of [-2.96, -11.24, -18.16]) pipe(k, x, 5.475)
    k.box(-10.7, -0.52, 0.032, 16.76, 1.947, 0.145, coping)
    k.box(-10.7, 0.463, 0.04, 16.76, 0.112, 0.201, splay)
  })
  k.at(-0.019, 0, 0, -across, () => {
    const gable = rectangle(-half, half, 5.62)
    gable.splice(3, 0, [0, 9.83])
    wall(k, gable, clunch, 0.48, [])
  })
  for (const side of [-1, 1])
    k.at(side > 0 ? nave : 0, 0, 0, side * across, () => {
      const x = -side
      wall(
        k,
        [
          [x * half, ground],
          [x * aisle, ground],
          [x * aisle, 4.91],
          [x * half, 5.17],
        ],
        fieldstone,
        0.5,
        [windowAt(x * 5.633, 3, 1.56, 3.946)]
      )
      k.box(x * 5.72, 4.913, -0.243, 3.87, 0.132, 0.587, coping)
    })
  k.at(0, 0, aisle, 0, () => {
    const lights = piers.slice(1).map((x) => windowAt(x - 2.285, 3, 1.81, 3.938))
    wall(k, rectangle(0, nave, 4.886), fieldstone, 0.52, lights)
    for (const x of piers)
      buttress(
        k,
        x,
        0.537,
        ground,
        [
          [0.63, 0.532],
          [2.13, 0.451],
          [3.94, 0.284],
        ],
        splay,
        coping
      )
    for (const y of [0.51, 4.43, 4.894]) k.box(nave / 2, y, -0.187, nave + 0.115, 0.119, 0.749, coping)
    for (let i = 0; i < 53; i++) k.box(0.151 + i * 0.361, 4.66, 0.024, 0.137, 0.231, 0.094, ashlar)
    for (const x of [5.32, 14.43]) pipe(k, x, 4.41)
  })
}

// Reuse both slopes for Pip's sight lines. A single eaves height
// misses the clock and belfry and hides the sky above the south aisle.
const pitches = [
  [0, nave, 3.947, 5.47, 9.845],
  [nave, east, 3.211, 5.317, 9.985],
] as const
function profile(level: number) {
  const local = frameAt([0, 0], -yaw)
  return (u: number, v: number) => {
    const [x, z] = local(u - origin[0], v - origin[1])
    if (x < 0) {
      if (x < -tower || Math.abs(z) > tower / 2) return level + 10.62
      return level + Math.max(16.27, 18.95 - 3 * Math.hypot(x + tower / 2, z))
    }
    if (Math.abs(x - porch) < 1.35 && z < -half) return level + 3.988 - 1.28 * Math.abs(x - porch)
    if (x < nave && z > half) return level + 4.93
    const [, , r, eave, top] = pitches[x < nave ? 0 : 1]
    return level + top - (top - eave) * Math.min(1, Math.abs(z) / r)
  }
}

// Two separately tiled ridges, with a low lead aisle to the south.
function roofs(k: Kit) {
  for (const [x, end, r, eave, top] of pitches) {
    for (const s of [-1, 1]) {
      tileSlope(k, [x, eave, s * r], [end, eave, s * r], [end, top, 0], [x, top, 0], tile)
      tileSlope(
        k,
        [x, eave - 0.143, s * r],
        [end, eave - 0.143, s * r],
        [end, top - 0.143, 0],
        [x, top - 0.143, 0],
        oak
      )
      k.box((x + end) / 2, eave - 0.072, s * r, end - x, 0.161, 0.103, iron)
      k.rod(end, eave, s * r, end, top + 0.041, 0, 0.125, coping, 6)
      k.rod(end - 0.079, eave - 0.06, s * r, end - 0.079, top - 0.044, 0, 0.152, splay, 5)
    }
    k.box((x + end) / 2, top, 0, end - x, 0.123, 0.147, '#976651')
    k.box(end, top + 0.39, 0, 0.063, 0.761, 0.078, splay)
    k.box(end, top + 0.573, 0, 0.071, 0.08, 0.482, splay)
    k.cyl(end, top + 0.121, 0, 0.081, 0.166, 0.22, coping, 8)
  }
  for (let i = 0; i < 48; i++) k.box(i * 0.393 + 0.178, 9.926, 0, 0.173, 0.092, 0.118, '#925f49')
  tileSlope(k, [0, 4.543, 7.46], [nave, 4.543, 7.46], [nave, 5.132, 3.49], [0, 5.132, 3.49], lead)
  tileSlope(k, [0, 4.419, 7.46], [nave, 4.419, 7.46], [nave, 5.008, 3.49], [0, 5.008, 3.49], oak)
  for (let i = 0; i < 23; i++)
    k.rod(0.213 + i * 0.845, 4.542, 7.46, 0.213 + i * 0.845, 5.132, 3.49, 0.024, lead, 4)
  // The small stone stack behind the aisle parapet, above the lodge.
  k.cyl(nave - 0.435, 5.65, aisle - 0.372, 0.231, 0.392, 1.83, coping, 8)
  k.cyl(nave - 0.435, 7.009, aisle - 0.372, 0.211, 0.211, 1.114, splay, 8)
  for (const y of [6.58, 7.372, 7.55]) k.cyl(nave - 0.435, y, aisle - 0.372, 0.285, 0.285, 0.082, coping, 8)
}

function northPorch(k: Kit) {
  k.at(porch, 0, entry, north, () => {
    const d = -entry - half
    const bricks = coat('brick:#98735d:#c1ad91:0.46').tint
    const head: Arch = { x: 0, w: door, sill: -0.52, spring: 1.839, apex: 2.661 }
    const opening = archRing(head)
    const tympanum: Pt[] = [
      [-1.181, -0.79],
      [1.181, -0.79],
      [1.181, 2.319],
      [0, 3.855],
      [-1.181, 2.319],
    ]
    for (const z of [0, -0.221]) plate(k, tympanum, [opening], z, bricks)
    reveal(k, opening, opening, 0, 0.221, oak)
    ribbon(k, archLine(head, 0.086), 0.181, -0.061, 0.128, oak)
    for (const s of [-1, 1]) {
      k.box(1.064 * s, 0.899, -d / 2, 0.337, 2.977, d, ashlar)
      k.box(0.891 * s, 1.126, -d / 2, 0.022, 2.59, d - 0.11, 'weatheredOak:#362922')
      k.box(1.065 * s, 2.351, -d / 2, 0.349, 0.142, d + 0.116, oak)
      k.box(s * 0.889, 0.888, 0.051, 0.155, 2.082, 0.162, oak)
      k.box(s * 1.13, 1.181, 0.035, 0.109, 2.472, 0.123, splay)
      k.box(s * 1.038, 0.116, 0.087, 0.392, 0.421, 0.161, splay)
      k.box(s * 0.879, 1.194, -d + 0.432, 0.064, 2.341, 0.788, oak)
      for (let i = 0; i < 6; i++)
        k.box(s * 0.842, 1.143, -d + 0.09 + i * 0.127, 0.021, 2.227, 0.114, 'weatheredOak:#645143')
      for (const y of [0.354, 1.621]) k.box(s * 0.821, y, -d + 0.417, 0.033, 0.067, 0.635, iron)
      k.rod(1.318 * s, 2.242, 0.154, 0, 3.981, 0.154, 0.094, oak, 5)
      k.rod(s * 0.876, 2.637, 0.074, s * 0.118, 3.47, 0.074, 0.059, oak, 4)
      tileSlope(
        k,
        [1.364 * s, 2.245, 0.165],
        [1.364 * s, 2.245, -d],
        [0, 3.988, -d],
        [0, 3.988, 0.165],
        coat('mossyClay:#584437').tint
      )
    }
    k.box(0, 2.709, 0.076, 1.785, 0.149, 0.142, oak)
    k.box(0, 3.271, 0.064, 0.119, 1.119, 0.132, oak)
  })
}

const model: BuildingDetail = {
  id: 'w34617230',
  name: 'St Andrew and St Mary (Grantchester Parish Church)',
  aliases: ['Grantchester Church', 'St Andrew & St Mary, Grantchester'],
  view: [-1531.1, 2780.6, -1523.31, 2796.56, 6.24],
  wall: clunch.tint,
  roof: tile,
  eaves: pitches[0][3],
  roofRise: pitches[0][4] - pitches[0][3],
  mass(k, site) {
    if (site.points.length !== 10) return false
    k.at(origin[0], 0, origin[1], yaw, () => {
      // The churchyard falls a metre from the porch to the east end.
      // Anchor the masonry to the public door and drape the walking floor.
      const level = k.scope === 'district' ? k.ground(porch, entry) : 0
      if (k.scope === 'district') roofProfiles.set(site, profile(level))
      rigid(k, level, () => {
        bellTower(k)
        naveWalls(k)
        chancel(k)
        roofs(k)
        northPorch(k)
        later(k, () => churchInterior(k))
      })
    })
    return true
  },
}
export default model
