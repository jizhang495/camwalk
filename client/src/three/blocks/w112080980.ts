import type { Feature, Vec2 } from '../../geo'
import { rng } from '../../art/pixel'
import { foundationLevel, roofProfiles } from '../foundations'
import type { Kit } from '../kit'
import {
  archRing,
  fanlight,
  flatArch,
  houseSash,
  leadwork,
  outline,
  panelledDoor,
  pots,
  shaft,
} from '../regional/jesusLaneHouses'
import { gault, littleTrinityGarden } from '../regional/littleTrinityGarden'
import { axisU, houseTurn, inGarden } from '../regional/littleTrinityPlan'
import { carvedVase, turned } from '../regional/turnedStone'
import { prism, slope } from '../regional/wesleyCourt'
import { walkHeight } from '../walkHeight'
import { masonry, opening, panel, sheet, type Opening, type Point } from './botolphMasonry'
import { roofHeight, type Pitch } from './roofPitches'
import type { BuildingDetail } from './types'

// Little Trinity, 16 Jesus Lane, a town house of about 1725 that stands back
// behind a walled garden. Listed Grade I. The map draws one solid block. The
// measured plan of 1959 and the 2019 height survey show an L with an open
// yard, so each range is built on its own.
// https://britishlistedbuildings.co.uk/101331853-little-trinity-cambridge-market-ward
// https://capturingcambridge.org/centre/jesus-lane/16-jesus-lane-little-trinity/ (plan and plate of 1959)
// https://www.geograph.org.uk/photo/2533115 (3 June 2011, frontal)
// https://www.geograph.org.uk/photo/744477 (22 March 2008, frontal)
// https://www.geograph.org.uk/photo/8224257 (26 December 2025)
// https://www.geograph.org.uk/photo/8224259 (26 December 2025, wing and its gable)
//
// X runs along the front from its west corner and Z towards the street, in
// metres. Floors and roofs are above the foundation.
const brown = 'stock:#a09fa2',
  red = 'brick:#d1b8a6',
  mixed = 'stock:#b5a7a8',
  stone = 'portland:#cdc7ba',
  worn = 'portland:#b5b0a5',
  lead = '#8f979d',
  tile = 'slate:#d6ac8a',
  lime = 'plaster:#eadfd2',
  white = '#efebe0',
  timber = '#ece8dd',
  pane = 'glass:#3a434b',
  curtain = 'glass:#5b242b',
  pale = 'stock:#cad2cb'
const both = [-1, 1]
const parapet = 10.38,
  cornice = 9.68,
  ridge = 12.5,
  eaves = 9.7,
  ridgeZ = -2.95,
  back = -5.9
const left = 0.2,
  right = 13.7

/** Paint in the space of the wall from a to b, left to right as seen outdoors. */
function face(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () =>
    paint(Math.hypot(b[0] - a[0], b[1] - a[1]))
  )
}

/** Rubbed red bricks round an opening: a strip on each side and a flat arch. */
function dressed(k: Kit, o: Opening) {
  for (const s of both)
    panel(k, o.x + s * (o.w / 2 + 0.1), (o.sill + o.head) / 2, 0.005, 0.2, o.head - o.sill, red)
  flatArch(k, { ...o, w: o.w + 0.4 }, 0.3, 0.05, red, 0.005)
}

// Short runs of paler, darker and mossy tiles, as in every photograph.
const patches = ['slate:#e2bd92', 'slate:#9c6f5c', 'slate:#ead4ae', 'slate:#8b7a69', 'slate:#c07f60']
function mottle(
  k: Kit,
  a: Point,
  b: Point,
  up: Point,
  count: number,
  seed: number,
  cut = (_u: number, _v: number) => true
) {
  const r = rng(seed)
  const lerp = (u: number, v: number): Point =>
    [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * u + (up[i] - a[i]) * v + (i === 1 ? 0.012 : 0)) as Point
  const w = Math.hypot(b[0] - a[0], b[2] - a[2]),
    h = Math.hypot(up[0] - a[0], up[1] - a[1], up[2] - a[2])
  for (let i = 0; i < count; i++) {
    const long = (0.22 + r(0.75)) / w,
      high = 0.105 / h,
      row = Math.floor(r(0.94) / high) * high + 0.02 / h,
      u = 0.01 + r(0.98 - long)
    if (!cut(u, row) || !cut(u + long, row + high)) continue
    const tint = patches[Math.floor(r(patches.length))]
    slope(k, tint, lerp(u, row), lerp(u + long, row), lerp(u + long, row + high), lerp(u, row + high))
  }
}

function doorcase(k: Kit, ground: number) {
  const floor = 0.32,
    head = 2.46
  // Two worn steps, following the path in front.
  for (const [top, out, w] of [
    [floor - 0.17, 0.72, 1.9],
    [floor, 0.4, 1.5],
  ])
    k.box(0, (top + ground - 0.3) / 2, out / 2, w, top - ground + 0.3, out, 'portland:#cbc2b0')
  k.box(0, floor + 0.03, 0.05, 1.16, 0.07, 0.24, white)
  panelledDoor(
    k,
    0,
    floor + 0.05,
    1.0,
    head - floor - 0.05,
    -0.05,
    timber,
    [
      [0.04, 0.36],
      [0.43, 0.77],
      [0.83, 0.96],
    ],
    '#c9c4b7'
  )
  // Half-round light in a square frame, with a lead fan.
  panel(k, 0, 2.7, -0.052, 1.04, 0.5, white)
  fanlight(k, 0, head + 0.04, 0.46, 0.36, -0.04, 7)
  k.box(0, head + 0.01, -0.02, 1.04, 0.07, 0.1, white)
  for (const s of both) {
    k.box(s * 0.575, (floor + 3.0) / 2 + 0.02, 0.03, 0.11, 3.0 - floor, 0.16, white)
    k.box(s * 0.525, (floor + 2.95) / 2, 0.02, 0.03, 2.95 - floor, 0.13, timber)
    // Fluted three-quarter columns on square bases, with Ionic volutes.
    const x = s * 0.82
    k.box(x, 1.62, 0.02, 0.4, 2.75, 0.12, white)
    k.box(x, floor - 0.03, 0.14, 0.42, 0.2, 0.36, white)
    k.at(x, 0, 0.13, 0, () => {
      turned(
        k,
        [
          [0.175, 0.39],
          [0.18, 0.43],
          [0.16, 0.47],
          [0.145, 0.5, 0.13],
          [0.128, 2.78, 0.13],
          [0.15, 2.83],
        ],
        0,
        0,
        0,
        1,
        white,
        24
      )
      k.box(0, 2.96, 0, 0.38, 0.055, 0.32, white)
      for (const t of both) {
        k.cyl(t * 0.145, 2.875, 0.12, 0.075, 0.075, 0.06, white, 12, Math.PI / 2)
        k.cyl(t * 0.145, 2.875, 0.153, 0.032, 0.032, 0.02, '#d5cfc0', 8, Math.PI / 2)
      }
      k.box(0, 2.9, 0.12, 0.2, 0.07, 0.05, white)
    })
  }
  // Architrave, cushion frieze and dentils under a pediment dressed with lead.
  k.box(0, 3.04, 0.13, 2.02, 0.11, 0.34, white)
  k.box(0, 3.12, 0.14, 2.06, 0.05, 0.38, white)
  for (const [y, out] of [
    [3.165, 0.31],
    [3.205, 0.35],
    [3.25, 0.36],
    [3.295, 0.35],
    [3.335, 0.31],
  ])
    k.box(0, y, out / 2 - 0.02, 1.7 + out, 0.045, out, white)
  k.box(0, 3.4, 0.17, 2.1, 0.08, 0.4, white)
  k.box(0, 3.53, 0.24, 2.46, 0.07, 0.56, white)
  for (let i = 0; i < 17; i++) k.box((i - 8) * 0.135, 3.465, 0.38, 0.065, 0.055, 0.1, white)
  const half = 1.3,
    rise = 0.56,
    foot = 3.57,
    angle = Math.atan2(rise, half),
    long = Math.hypot(half, rise)
  k.tri([-half, foot, 0.3], [half, foot, 0.3], [0, foot + rise, 0.3], timber)
  for (const s of both) {
    k.box(s * half * 0.5, foot + rise / 2 + 0.01, 0.27, long, 0.09, 0.52, white, 0, 0, -s * angle)
    k.box(s * half * 0.5, foot + rise / 2 + 0.075, 0.28, long + 0.05, 0.03, 0.6, lead, 0, 0, -s * angle)
    for (let i = 1; i < 9; i++)
      k.box(
        s * half * (i / 9),
        foot + rise * (1 - i / 9) - 0.065,
        0.42,
        0.06,
        0.05,
        0.1,
        white,
        0,
        0,
        -s * angle
      )
    // Stepped flashings cut into the brick courses.
    for (let i = 0; i < 7; i++)
      k.box(s * half * ((i + 0.5) / 7), foot + rise * (1 - (i + 0.5) / 7) + 0.15, 0.006, 0.2, 0.07, 0.012, lead)
  }
}

function front(k: Kit, base: number, door: number) {
  const w = right - left
  face(k, [left, 0], [right, 0], () => {
    const columns = [-4.8, -2.4, 0, 2.4, 4.8]
    const windows = columns.flatMap((x) => [
      ...(x ? [opening(x, 1, 1.15, 2.88, 0.07)] : []),
      opening(x, 1, 4.3, 6.1, 0.07),
      opening(x, 1, 7.55, 9.05, 0.07),
    ])
    masonry(k, w, base, cornice - 0.2, brown, [...windows, opening(0, 1.04, base, 2.95, 0.06)], white)
    // Plum and grey headers lie over the bond in a loose scatter.
    const r = rng(1725)
    for (let i = 0; i < 520; i++) {
      const x = Math.round((r(12.4) - 6.2) / 0.1125) * 0.1125,
        y = Math.round((0.3 + r(9)) / 0.075) * 0.075
      if (windows.some((o) => Math.abs(x - o.x) < o.w / 2 + 0.28 && y > o.sill - 0.15 && y < o.head + 0.36))
        continue
      if (Math.abs(x) < 1.35 && y < 4.35) continue
      panel(k, x, y, 0.0035, 0.1, 0.062, ['stock:#757a84', 'stock:#8b8e95', 'stock:#bab2b0'][i % 3])
    }
    for (const o of windows) {
      dressed(k, o)
      houseSash(k, o, { trim: white, glass: pane, sill: stone })
    }
    for (const s of both) {
      // Quoins of the same red brick, toothed into the field.
      for (let i = 0; i < 31; i++) {
        const y = 0.16 + i * 0.3
        panel(k, s * (w / 2 - (i % 2 ? 0.17 : 0.225)), y, 0.005, i % 2 ? 0.34 : 0.45, 0.3, red)
      }
    }
    for (const y of [3.46, 6.66]) {
      k.box(0, y, 0.025, w + 0.05, 0.22, 0.07, 'brick:#b6aba3')
      k.box(0, y + 0.135, 0.04, w + 0.08, 0.05, 0.13, lead)
    }
    // Stone cornice across the front, then the parapet with a thin coping.
    for (const [y, h, out] of [
      [cornice - 0.2, 0.07, 0.07],
      [cornice - 0.125, 0.08, 0.15],
      [cornice - 0.045, 0.09, 0.27],
    ])
      k.box(0, y, out / 2 - 0.05, w + 2 * out, h, out + 0.1, stone)
    k.box(0, cornice + 0.012, 0.09, w + 0.56, 0.03, 0.42, '#7d807c')
    k.box(0, (cornice + parapet) / 2 - 0.1, -0.17, w + 0.02, parapet - cornice + 0.2, 0.34, mixed)
    k.box(0, parapet + 0.03, -0.17, w + 0.08, 0.08, 0.44, worn)
    pediment(k)
    k.box(3.6, 6.6, 0.05, 0.075, 6.3, 0.075, '#54504b')
    k.box(3.6, 9.42, 0.07, 0.2, 0.2, 0.14, '#54504b')
    k.at(0, 0, 0, 0, () => doorcase(k, door))
  })
  for (const x of [left + 0.3, right - 0.3]) {
    k.box(x, parapet + 0.17, -0.2, 0.42, 0.24, 0.42, worn)
    carvedVase(k, x, parapet + 0.28, -0.2, 0.98, worn)
  }
}

function pediment(k: Kit) {
  const half = 3.72,
    rise = 1.5,
    foot = cornice + 0.02,
    angle = Math.atan2(rise, half),
    long = Math.hypot(half, rise)
  k.tri([-half + 0.2, foot, 0.06], [half - 0.2, foot, 0.06], [0, foot + rise - 0.1, 0.06], brown)
  // The back of the pediment stands clear of the roof.
  k.tri([half - 0.2, foot, -0.3], [-half + 0.2, foot, -0.3], [0, foot + rise - 0.1, -0.3], mixed)
  for (const s of both)
    for (const [d, h, z, deep, tint] of [
      [-0.11, 0.07, -0.05, 0.42, stone],
      [-0.04, 0.09, 0.0, 0.54, stone],
      [0.02, 0.03, 0.0, 0.58, '#7d807c'],
    ] as const)
      k.box(
        (s * half) / 2 + s * d * Math.sin(angle),
        foot + rise / 2 + d * Math.cos(angle),
        z,
        long + 0.04,
        h,
        deep,
        tint,
        0,
        0,
        -s * angle
      )
  k.box(0, foot + rise + 0.06, -0.02, 0.34, 0.24, 0.34, worn)
  carvedVase(k, 0, foot + rise + 0.17, -0.02, 0.98, worn)
}

type Roof = { tris: Pitch[]; lay: (tint: string, ...points: Point[]) => void }
function roofer(k: Kit): Roof {
  const tris: Pitch[] = []
  return {
    tris,
    lay(tint, ...points) {
      slope(k, tint, ...points)
      const at = ([x, y, z]: Point): Point => {
        const [u, v] = inGarden(x, z)
        return [u, y, v]
      }
      for (let i = 2; i < points.length; i++) tris.push([at(points[0]), at(points[i - 1]), at(points[i])])
    },
  }
}

// Main range, with raised gables that carry the end stacks, and the staircase
// block behind it under a hipped roof.
function house(k: Kit, base: number, { lay }: Roof) {
  const l = left + 0.34,
    r = right - 0.34
  const gutter = 9.98
  lay('metal:#6f757a', [l, gutter, -0.72], [l, gutter, -0.3], [r, gutter, -0.3], [r, gutter, -0.72])
  const a: Point = [l, gutter, -0.42],
    b: Point = [r, gutter, -0.42],
    top: Point = [l, ridge, ridgeZ]
  lay(tile, a, b, [r, ridge, ridgeZ], top)
  mottle(k, a, b, top, 230, 16)
  const drop = (z: number) => ridge - ((ridge - eaves) * (ridgeZ - z)) / (ridgeZ - back)
  // West of the staircase block the rear slope runs down to its own gutter.
  const hip = (x: number) => 7.2 + 0.951 * (x - 4.6)
  const crest = 11.1,
    crestZ = -6.7,
    valleyZ = -4.7,
    valley = drop(valleyZ)
  const meet = 4.6 + (eaves - 7.2) / 0.951,
    inner = 4.6 + (valley - 7.2) / 0.951,
    apex = 4.6 + (crest - 7.2) / 0.951
  lay(tile, [meet, eaves, back], [l, eaves, back], [l, ridge, ridgeZ], [meet, ridge, ridgeZ])
  lay(tile, [inner, ridge, ridgeZ], [meet, ridge, ridgeZ], [meet, eaves, back], [inner, valley, valleyZ])
  lay(tile, [r, valley, valleyZ], [inner, valley, valleyZ], [inner, ridge, ridgeZ], [r, ridge, ridgeZ])
  k.box((l + r) / 2, ridge + 0.03, ridgeZ, r - l, 0.12, 0.24, 'brick:#acabaa')
  // Rear block.
  const n = -11.4,
    e = 13.9,
    stair = 16.3,
    stairN = -8.6,
    stairS = -5.6
  const north = (z: number) => 7.2 + ((crest - 7.2) * (z - n)) / (crestZ - n)
  const end = (x: number) => crest - 1.2 * (x - 14.4)
  const cut = 14.4 + (crest - north(stairN)) / 1.2,
    cutS = 14.4 + (crest - 10) / 1.2
  lay(
    tile,
    [4.6, 7.2, back],
    [4.6, 7.2, n],
    [apex, crest, crestZ],
    [inner, valley, valleyZ],
    [meet, eaves, back]
  )
  lay(tile, [e, 7.2, n], [4.6, 7.2, n], [apex, crest, crestZ], [e, crest, crestZ])
  lay(tile, [cut, north(stairN), stairN], [e, north(stairN), stairN], [e, crest, crestZ], [14.4, crest, crestZ])
  lay(tile, [r, valley, valleyZ], [inner, valley, valleyZ], [apex, crest, crestZ], [r, crest, crestZ])
  lay(tile, [r, 10, stairS], [cutS, 10, stairS], [14.4, crest, crestZ], [r, crest, crestZ])
  lay(
    tile,
    [stair, end(stair), stairS],
    [stair, end(stair), stairN],
    [cut, north(stairN), stairN],
    [14.4, crest, crestZ],
    [cutS, 10, stairS]
  )
  k.box((apex + 14.4) / 2, crest + 0.03, crestZ, 14.4 - apex, 0.12, 0.24, 'brick:#acabaa')
  // End gables of the main range rise above the tiles.
  for (const s of both) {
    const x = s < 0 ? left : right
    const from: Vec2 = [x, s < 0 ? back : 0],
      to: Vec2 = [x, s < 0 ? 0 : back]
    const profile: [number, number][] = [
      [0, eaves + 0.2],
      [ridgeZ - back, ridge + 0.24],
      [-back - 0.42, parapet],
      [-back, parapet],
    ]
    const turn = profile.map(([d, h]): [number, number] => [-back - d, h]).reverse()
    face(k, from, to, (w) => outline(k, w, s < 0 ? base : 5, s < 0 ? profile : turn, brown, 'brick:#a4a29f'))
    // The inner face of the same gable, down to the tiles.
    face(k, [x - s * 0.34, to[1]], [x - s * 0.34, from[1]], (w) =>
      outline(k, w, 9.4, s < 0 ? turn : profile, mixed)
    )
    const at = x - s * 0.36
    shaft(k, at, -3.05, 0.78, 1.36, 9.6, 13.72, s < 0 ? 'brick:#bbb4b0' : 'stock:#8b9099')
    k.box(at - s * 0.42, 12.05, -1.9, 0.12, 0.5, 1.1, lead, 0.72)
    pots(
      k,
      [
        [at, -2.72],
        [at, -3.4],
      ],
      13.72,
      s < 0 ? '#d9b795' : '#c98f76',
      0.62
    )
  }
  walls(k, base, { n, e, stair, stairN, stairS, north, end, cut, cutS, hip })
}

type Rear = {
  n: number
  e: number
  stair: number
  stairN: number
  stairS: number
  north: (z: number) => number
  end: (x: number) => number
  cut: number
  cutS: number
  hip: (x: number) => number
}
// No photograph shows the back. The number of windows is an estimate.
function walls(k: Kit, base: number, { n, e, stair, stairN, stairS, north, end, cut, cutS }: Rear) {
  const sashes = (w: number, high: number, holes: Opening[], from = base) => {
    masonry(k, w, from, high, brown, holes, white)
    for (const o of holes) {
      houseSash(k, o, { trim: white, glass: pane, sill: stone })
      flatArch(k, o, 0.28, 0.1, red)
    }
  }
  const gutter = (w: number, y: number) => k.box(0, y - 0.02, 0.09, w + 0.1, 0.12, 0.2, '#55514c')
  face(k, [right, back], [left, back], (w) => {
    sashes(w, eaves, [
      opening(4.4, 1, 1.2, 2.9, 0.08),
      opening(4.4, 1, 4.3, 6.1, 0.08),
      opening(4.4, 1, 7.5, 9, 0.08),
    ])
    k.box(w / 2 - 3.6, eaves - 0.02, 0.09, 7.2, 0.12, 0.2, '#55514c')
  })
  face(k, [4.6, n], [4.6, back], (w) => {
    sashes(w, 7.2, [opening(-0.9, 1, 1.2, 2.9, 0.08), opening(-0.9, 1, 4.4, 6.1, 0.08)])
    gutter(w, 7.2)
  })
  face(k, [e, n], [4.6, n], (w) => {
    sashes(
      w,
      7.2,
      [-3, 0, 3].flatMap((x) => [
        opening(x, 1, x ? 1.2 : 2.6, x ? 2.9 : 5.2, 0.08),
        ...(x ? [opening(x, 1, 4.4, 6.1, 0.08)] : []),
      ])
    )
    gutter(w, 7.2)
  })
  // East side: the staircase projects and its roof rakes down on both walls.
  face(k, [e, stairN], [e, n], (w) =>
    outline(
      k,
      w,
      base,
      [
        [0, north(stairN)],
        [w, 7.2],
      ],
      brown
    )
  )
  face(k, [stair, stairN], [e, stairN], (w) =>
    outline(
      k,
      w,
      base,
      [
        [0, end(stair)],
        [stair - cut, north(stairN)],
        [w, north(stairN)],
      ],
      brown
    )
  )
  face(k, [stair, stairS], [stair, stairN], (w) => {
    sashes(w, end(stair), [opening(0.3, 0.85, 6.9, 8.2, 0.08)], 4.6)
    gutter(w, end(stair))
  })
  face(k, [right, stairS], [stair, stairS], (w) =>
    outline(
      k,
      w,
      5,
      [
        [0, 10],
        [cutS - right, 10],
        [w, end(stair)],
      ],
      brown
    )
  )
}

// Kitchen range and the south-east wing, both plastered. The wing is probably
// older than the house. Its bare gault gable stands behind No. 18.
function kitchens(k: Kit, base: number, { lay }: Roof) {
  const f = -0.9,
    top = 7.75,
    crest = -3.4,
    trough = -5.7,
    n = -8.9,
    w0: Vec2 = [19.4, f],
    w1: Vec2 = [19.9, 9.6],
    e1: Vec2 = [24.25, 9.7],
    e0: Vec2 = [23.5, f],
    join = 21.6,
    south = 22.1
  const low = 5.2,
    over = 0.16
  // Eaves a hand's breadth in front of the walls.
  const eave = low - over
  const p: Point = [right, eave, f + over],
    q: Point = [w0[0], eave, f + over]
  lay(tile, p, q, [join, top, crest], [right, top, crest])
  mottle(k, p, q, [right, top, crest], 90, 7)
  lay(tile, [e0[0], top, crest], [right, top, crest], [right, 6, trough], [e0[0], 6, trough])
  lay(tile, [e0[0], 6, trough], [16.3, 6, trough], [16.3, 6.22, -7], [e0[0], 6.22, -7])
  lay(tile, [e0[0], 4.86, n - over], [16.3, 4.86, n - over], [16.3, 6.22, -7], [e0[0], 6.22, -7])
  const a: Point = [w0[0] - over, eave, f + over],
    b: Point = [w1[0] - over, eave, w1[1] + 0.05],
    peak: Point = [south, top, w1[1] + 0.07]
  lay(tile, a, b, peak, [join, top, crest])
  mottle(k, b, a, peak, 130, 41, (u, v) => u < 0.86 - v * 0.1)
  lay(tile, [e1[0], low - 0.1, e1[1] + 0.05], [e0[0], low - 0.1, f], [join, top, crest], peak)
  lay(tile, [e0[0], low - 0.1, f], [e0[0], top, crest], [join, top, crest])
  k.box((right + e0[0]) / 2, top + 0.02, crest, e0[0] - right, 0.11, 0.22, 'brick:#acabaa')
  face(k, [join, crest], [south, w1[1]], (w) => k.box(0, top + 0.02, 0, w, 0.11, 0.22, 'brick:#acabaa'))

  const plaster = (w: number, high: number, holes: Opening[], glass: string[] = [], from = base) => {
    masonry(k, w, from, high, lime, holes, white)
    holes.forEach((o, i) =>
      houseSash(k, o, { trim: white, glass: glass[i % glass.length] ?? pane, sill: white })
    )
    k.box(0, high - 0.05, 0.11, w + 0.06, 0.1, 0.16, '#3d3b39')
  }
  face(k, [right, f], w0, (w) => {
    const at = (u: number) => u - right - w / 2
    plaster(
      w,
      low,
      [
        opening(at(15.4), 0.9, 3.62, 4.88, 0.06),
        opening(at(17.3), 0.9, 3.62, 4.88, 0.06),
        opening(at(18.8), 0.72, 3.75, 4.88, 0.06),
        opening(at(18.7), 0.9, 0.2, 2.2, 0.08),
      ],
      [curtain, curtain, pane, 'glass:#2b2f31']
    )
  })
  // The canted kitchen bay, known only from the plan.
  prism(
    k,
    [
      [15, f],
      [15.6, f + 0.85],
      [17.2, f + 0.85],
      [17.8, f],
    ],
    base,
    2.75,
    lime
  )
  lay('metal:#7d8388', [17.8, 2.78, f], [15, 2.78, f], [15.6, 2.72, f + 0.87], [17.2, 2.72, f + 0.87])
  face(k, [15.6, f + 0.85], [17.2, f + 0.85], () =>
    houseSash(k, opening(0, 1.3, 0.9, 2.4, 0.01), { columns: 4, trim: white })
  )
  // West side of the wing, seen over the garden wall.
  face(k, w0, w1, (w) =>
    plaster(
      w,
      low,
      [
        opening(2.35 - w / 2, 0.92, 3.4, 4.86, 0.06),
        opening(4.75 - w / 2, 0.92, 3.4, 4.86, 0.06),
        opening(2.35 - w / 2, 0.92, 0.95, 2.4, 0.06),
        opening(6.9 - w / 2, 0.92, 0.95, 2.4, 0.06),
      ],
      [pane, curtain]
    )
  )
  face(k, w1, e1, (w) => {
    outline(
      k,
      w,
      base,
      [
        [0, low - 0.02],
        [south - w1[0], top - 0.02],
        [w, low - 0.12],
      ],
      pale
    )
    // Verge tiles are bedded in mortar, and one small light sits low on the right.
    const rake = (x0: number, y0: number, x1: number, y1: number) =>
      k.box(
        (x0 + x1) / 2 - w / 2,
        (y0 + y1) / 2 - 0.05,
        0.02,
        Math.hypot(x1 - x0, y1 - y0),
        0.07,
        0.08,
        'stone:#a99c88',
        0,
        0,
        Math.atan2(y1 - y0, x1 - x0)
      )
    rake(0, low, south - w1[0], top)
    rake(south - w1[0], top, w, low - 0.1)
    k.box(w / 2 - 1.12, 3.86, 0.02, 0.44, 0.56, 0.06, white)
    panel(k, w / 2 - 1.12, 3.86, 0.055, 0.32, 0.44, pane)
  })
  face(k, e1, e0, (w) => plaster(w, low - 0.1, [], [], 3.5))
  // The end wall of the kitchens follows both ridges.
  face(k, e0, [e0[0], n], (w) =>
    outline(
      k,
      w,
      3.5,
      [
        [0, low - 0.1],
        [f - crest, top - 0.02],
        [f - trough, 5.98],
        [f + 7, 6.2],
        [w, 4.95],
      ],
      gault
    )
  )
  face(k, [e0[0], n], [16.3, n], (w) =>
    plaster(
      w,
      4.95,
      [-2.3, 0.2, 2.6].map((x) => opening(x, 0.9, 1.1, 2.4, 0.06))
    )
  )
  face(k, [16.3, n], [16.3, -8.6], (w) => plaster(w, 5, []))
  // Tall red stack of the kitchen, with two dark pots, and the short grey one
  // on the far side of the wing.
  shaft(k, 15.95, -5.05, 1.2, 0.82, 5.4, 11.3, 'brick:#b9adaa')
  pots(
    k,
    [
      [15.66, -5.05],
      [16.24, -5.05],
    ],
    11.3,
    '#3b3634',
    0.72
  )
  shaft(k, 22.95, 3.7, 0.72, 0.95, 5.6, 8.5, pale)
  pots(
    k,
    [
      [22.95, 3.46],
      [22.95, 3.96],
    ],
    8.5,
    '#a9513c',
    0.66
  )
  // The 2019 survey shows something flat and about 2.3 m high against the
  // garden wall. A lead-covered store is a guess.
  k.box(14.95, 1.1, 6.4, 2, 2.3, 4.4, gault)
  k.box(14.95, 2.29, 6.4, 2.16, 0.1, 4.56, leadwork)
  k.box(15.97, 1, 6.9, 0.06, 2, 0.9, '#5d6a5f')
}

const model: BuildingDetail = {
  id: 'w112080980',
  name: 'Little Trinity',
  aliases: ['16 Jesus Lane'],
  view: [208.75, -494.75, 196.65, -517.1, 5.2],
  wall: brown,
  roof: tile,
  eaves: parapet,
  roofRise: ridge - parapet,
  mass(k, site: Feature) {
    const level = foundationLevel(site),
      street = k.scope === 'district'
    const ground = (u: number, v: number) => (street ? walkHeight(...inGarden(u, v)) - level : 0)
    const base = street ? -0.62 : -0.15
    const [west] = site.points
    k.at(west[0], 0, west[1], houseTurn, () => {
      const roof = roofer(k)
      front(k, base, ground(axisU, 0.8))
      house(k, base, roof)
      kitchens(k, base, roof)
      if (street) roofProfiles.set(site, roofHeight(level, roof.tris, 0))
    })
    littleTrinityGarden(k, site, level)
    return true
  },
}
export default model
