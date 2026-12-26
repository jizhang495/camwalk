import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  boatDoor,
  flagpole,
  flight,
  footing,
  lights,
  onPlan,
  railing,
  slab,
  stud,
  underside,
  yard,
  type RailLook,
} from '../regional/boathouseParts'
import { peterStair, peterStep, peterWalls } from '../regional/boathousePlan'
import {
  coat,
  dim,
  flat,
  on,
  panel,
  roof,
  slope,
  stack,
  wall,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { sheet } from '../regional/homeFinish'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// Peterhouse Boathouse beside Fort St George Bridge. The two river gables, their
// dates and arms and the black timber balcony follow photographs of 19 April
// 2015 (https://www.geograph.org.uk/photo/4794534), 30 June 2017
// (https://www.geograph.org.uk/photo/5626558) and 23 August 2025
// (https://www.geograph.org.uk/photo/8137498). The dates 1828, 1928 and 1992
// read clearly in them. The Environment Agency survey of 2022 gives the hipped
// main roof and the two low ranges behind. North and east walls are estimates.
const look: Look = {
  brick: coat('brick:#a88468'),
  red: coat('brick:#97664a'),
  stone: '#dcdad2',
  frame: '#22252a',
}
const black = '#23262a',
  white = '#e9e8e3',
  blue = '#22396b',
  gold = '#d2a63c',
  lead = '#a9b2b8'
const slates = coat('plain:#5a5450'),
  brown = coat('plain:#6d5044')
const slip = -0.5
const { wide, deep } = peterWalls
const floor = 2.86,
  plinth = 0.8
/** The gabled part of the front, its middle and the depth of the balcony beside it. */
const part = 7.4,
  mid = 3.75,
  bay = 1.65
const gable = { top: 9.6, foot: 5.72, half: 3.95, verge: 0.72 }
const under = (u: number) => gable.top - (Math.abs(u - mid) / gable.half) * (gable.top - gable.foot)

/** Two crossed keys, one gilt and one silver. */
function keys(k: Kit, x: number, y: number, size: number, z = 0.02) {
  for (const [s, tint] of [
    [-1, '#a9b0b4'],
    [1, gold],
  ] as const) {
    stud(
      k,
      [x - s * size, y - size * 0.7],
      [x + s * size, y + size * 0.7],
      size * 0.2,
      tint,
      z + s * 0.004,
      0.012
    )
    k.box(x + s * size * 0.85, y + size * 0.45, z, size * 0.34, size * 0.3, 0.014, tint, 0, 0, s * 0.61)
    k.cyl(x - s * size, y - size * 0.7, z, size * 0.24, size * 0.24, 0.014, tint, 8, Math.PI / 2)
  }
}
function crown(k: Kit, x: number, y: number, w: number, z = 0.02) {
  k.box(x, y - w * 0.25, z, w * 0.8, w * 0.2, 0.014, gold)
  for (const s of [-1, 0, 1])
    k.tri(
      [x + s * w * 0.32 - w * 0.17, y - w * 0.16, z + 0.006],
      [x + s * w * 0.32 + w * 0.17, y - w * 0.16, z + 0.006],
      [x + s * w * 0.42, y + w * (s ? 0.26 : 0.4), z + 0.006],
      gold
    )
}

function front(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  const low = (x: number) => footing(grade, x, x < 5 ? 2.68 : 0.86)
  wall(k, [0, 0], [wide, 0], floor - 0.1, look, {
    base: foot,
    lights: [
      { x: 3.72, w: 2.68, low: low(3.72), top: 2.02, panes: 'open', head: 'none', deep: 0.16 },
      { x: 8.2, w: 0.86, low: low(8.2), top: 1.96, panes: 'open', head: 'none', deep: 0.1 },
      { x: 9.75, w: 0.95, low: 1.02, top: 2.14, panes: 'open', head: 'none', deep: 0.1 },
      { x: 11.25, w: 0.86, low: low(11.25), top: 1.96, panes: 'open', head: 'none', deep: 0.1 },
    ],
    more: () => {
      boatDoor(k, 3.72, low(3.72), 2.02, 2.68, blue, { look: 'roller', z: -0.13, dark: 0.7 })
      // White lintel with splayed ends over the roller door.
      k.box(3.72, 2.18, 0.02, 3.2, 0.32, 0.08, look.stone)
      for (const s of [-1, 1]) {
        k.box(3.72 + s * 1.47, 1.93, 0.02, 0.26, 0.2, 0.08, look.stone)
        const [a, b]: Point[] = [
          [3.72 + s * 1.34, 1.72, 0.03],
          [3.72 + s * 1.0, 2.04, 0.03],
        ]
        const c: Point = [3.72 + s * 1.34, 2.04, 0.03]
        if (s < 0) k.tri(a, b, c, look.stone)
        else k.tri(a, c, b, look.stone)
      }
      for (const x of [8.2, 11.25]) {
        boatDoor(k, x, low(x), 1.96, 0.86, '#2b2e32', { z: -0.07, leaves: 1 })
        k.box(x, 2.06, 0.02, 1.22, 0.2, 0.06, look.stone)
      }
      lights(k, 9.75, 1.02, 2.14, 0.95, [3, 3], black, { z: -0.06, bar: 0.03 })
      k.box(9.75, 2.24, 0.02, 1.25, 0.2, 0.06, look.stone)
      k.box(9.75, 0.98, 0.03, 1.1, 0.07, 0.1, dim(look.stone, 0.8))
      tar(k, 0, wide, foot, [
        [2.38, 5.06],
        [7.77, 8.63],
        [10.82, 11.68],
      ])
      k.box(wide / 2, floor - 0.04, 0.03, wide + 0.1, 0.2, 0.12, black)
    },
  })
  k.at(0, 0, 0, 0, () => {
    // White boards over the brick, with sunk panels beside the great window.
    panel(k, 0, part, floor, gable.foot, 0, flat(white))
    for (const [a, b] of [
      [0.22, 1.62],
      [5.92, 7.2],
    ]) {
      const [x, w] = [(a + b) / 2, b - a]
      for (const y of [3.12, 5.5]) k.box(x, y, 0.012, w, 0.06, 0.035, dim(white, 0.86))
      for (const s of [-1, 1]) k.box(x + (s * w) / 2, 4.31, 0.012, 0.05, 2.4, 0.035, dim(white, 0.92))
    }
    const [l, r] = [1.9, 5.62]
    k.box((l + r) / 2, 4.74, 0.02, r - l, 2.1, 0.08, black)
    const each = (r - l) / 3
    for (let i = 0; i < 3; i++)
      lights(k, l + each * (i + 0.5), 3.76, 5.72, each - 0.08, [4, 4], black, {
        z: 0.066,
        bar: 0.026,
        edge: 0.07,
        glass: i === 1 ? 'glass:#39444b' : 'glass:#4c585e',
      })
    k.box((l + r) / 2, 3.68, 0.1, r - l + 0.3, 0.11, 0.24, black)
    for (const [x, year] of [
      [2.42, '1828'],
      [5.1, '1928'],
    ] as const)
      k.sign(x, 3.31, 0.014, 0.96, 0.42, year, 'transparent', '#1f3f78', 0, {
        font: 'Georgia,serif',
        weight: 700,
        height: 0.9,
        border: false,
      })
    crown(k, mid + 0.03, 3.33, 0.3)
    k.ball(6.95, 5.4, 0.14, 0.1, 0.08, 0.1, black)
    // The gable over a heavy tie beam.
    k.box(mid, 5.86, 0.07, part - 0.1, 0.26, 0.18, black)
    const t = gable.half - 0.32
    k.tri(
      [mid - t, under(mid - t), 0.03],
      [mid + t, under(mid + t), 0.03],
      [mid, gable.top - 0.12, 0.03],
      white
    )
    for (let u = mid - 3; u <= mid + 3.01; u += 1)
      k.box(u, (6 + under(u)) / 2 - 0.05, 0.034, 0.02, under(u) - 6.15, 0.012, dim(white, 0.88))
    arms(k)
    // Black edges down the corner and under the roof.
    k.box(part - 0.03, (floor + 5.7) / 2, 0.01, 0.1, 5.7 - floor, 0.1, black)
  })
}
/** Tar on the foot of the walls. */
function tar(k: Kit, a: number, b: number, foot: number, gaps: Vec2[] = []) {
  let from = a
  for (const [l, r] of [...gaps, [b, b] as Vec2]) {
    if (l - from > 0.02) sheet(k, from, l, foot, plinth, 0.012, black)
    from = r
  }
}
/** Red and gold pallets for the college, under keys and a mitre. */
function arms(k: Kit) {
  const [x, y, z] = [mid, 6.98, 0.045]
  k.box(x, y, z, 0.6, 0.86, 0.016, '#a8443a')
  for (let i = 0; i < 4; i++) k.box(x + (i - 1.5) * 0.125, y - 0.03, z + 0.012, 0.055, 0.7, 0.012, '#e0b24a')
  k.box(x, y + 0.38, z + 0.012, 0.66, 0.07, 0.014, '#a8443a')
  keys(k, x, y + 0.66, 0.16, z)
  for (const s of [-1, 1]) keys(k, x + s * 1.05, y + 0.05, 0.19, z)
  k.box(x, y + 1.28, z, 0.36, 0.09, 0.014, gold)
  k.ball(x, y + 1.42, z, 0.17, 0.17, 0.016, gold)
  k.box(x, y + 1.42, z + 0.016, 0.05, 0.24, 0.01, '#9d6d22')
  k.box(x, y + 1.63, z, 0.09, 0.03, 0.014, gold)
  k.box(x, y + 1.64, z, 0.03, 0.11, 0.014, gold)
}

const rail: RailLook = { high: 0.95, bay: 1.7, bars: [0.14], thick: 0.08, tint: black }
function balusters(k: Kit, a: Vec2, b: Vec2, y: number) {
  on(k, a, b, (w) => {
    const n = Math.round(w / 0.17)
    for (let i = 1; i < n; i++) k.box((w * i) / n, y + 0.52, 0, 0.07, 0.74, 0.05, black)
  })
}

function balcony(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  slab(k, [part, wide], [0, bay], floor, 0.1, '#55504a')
  on(k, [part, 0], [part, bay], (w) => panel(k, 0, w, floor, 5.4, 0, flat(dim(white, 0.94))))
  on(k, [part, bay], [wide, bay], (w) => {
    panel(k, 0, w, floor, 5.6, 0, flat(white))
    k.box(0.62, floor + 1.02, 0.02, 0.88, 2.04, 0.06, '#2b2e32')
    k.box(2.75, 4.42, 0.02, 2.2, 1.34, 0.07, black)
    for (const s of [-1, 1])
      lights(k, 2.75 + s * 0.54, 3.8, 5.04, 0.98, [3, 3], black, {
        z: 0.06,
        bar: 0.028,
        glass: 'glass:#51626c',
      })
  })
  underside(
    k,
    [
      [part, 5.32, 0.4],
      [wide + 0.4, 5.32, 0.4],
      [wide + 0.4, 5.32, -bay],
      [part, 5.32, -bay],
    ],
    '#3a3b3d'
  )
  k.box((part + wide) / 2 + 0.1, 5.22, -0.06, wide - part + 0.2, 0.22, 0.16, black)
  // Posts with brackets carry the roof at the corner.
  for (const [u, v] of [
    [wide - 0.85, 0.06],
    [wide - 0.06, 0.06],
    [wide - 0.06, bay - 0.1],
  ]) {
    k.box(u, (floor + 5.2) / 2, -v, 0.13, 5.2 - floor, 0.13, black)
    k.box(u - 0.17, 4.96, -v, 0.42, 0.07, 0.07, black, 0, 0, 0.7)
  }
  railing(k, [part, floor, 0.04], [wide, floor, 0.04], rail)
  balusters(k, [part, 0.04], [wide, 0.04], floor)
  // Landing and stair at the end of the balcony.
  const [l, r, far] = [wide, peterStair.head, peterStair.foot]
  slab(k, [l, r], [0.1, bay], floor, 0.12, black)
  const low = grade(far, 0.9)
  for (const v of [0.14, bay - 0.05]) {
    railing(k, [l, floor, v], [r, floor, v], rail)
    balusters(k, [l, v], [r, v], floor)
    railing(k, [r, floor, v], [far, low, v], rail)
  }
  for (const u of [l + 0.1, r - 0.05])
    for (const v of [0.2, bay - 0.12])
      k.box(u, (grade(u, v) + floor) / 2, -v, 0.13, floor - grade(u, v), 0.13, black)
  flight(k, [far, low, 0.87], [r, floor, 0.87], 1.35, black, '#4a4743')
  k.box(r - 0.35, grade(r, 1.2) + 0.55, -0.9, 0.55, 1.1, 0.6, '#3a3f45')
}

function mainRoof(k: Kit) {
  const [l, r, f, b] = [-0.5, wide + 0.5, -0.45, deep + 0.4]
  const [low, top, ridge] = [5.12, 9.22, 4.9]
  const [a, c] = [3.4, 9.35]
  // The river side is cut out where the gable stands.
  slope(
    k,
    [
      [7.35, low, -f],
      [r, low, -f],
      [c, top, -ridge],
      [4.3, top, -ridge],
      [7.35, 5.5, -0.05],
    ],
    slates
  )
  slope(
    k,
    [
      [l, low, -f],
      [0.02, low, -f],
      [0.3, low + 0.76 * 0.9, -f - 0.9],
      [a, top, -ridge],
    ],
    slates
  )
  slope(
    k,
    [
      [l, low, -b],
      [r, low, -b],
      [c, top, -ridge],
      [a, top, -ridge],
    ],
    slates
  )
  slope(
    k,
    [
      [l, low, -f],
      [l, low, -b],
      [a, top, -ridge],
    ],
    slates
  )
  slope(
    k,
    [
      [r, low, -f],
      [r, low, -b],
      [c, top, -ridge],
    ],
    slates
  )
  // Lead on the hips, dark tiles on the ridge.
  for (const [u, v, w] of [
    [l, f, a],
    [l, b, a],
    [r, f, c],
    [r, b, c],
  ])
    k.rod(u, low + 0.01, -v, w, top, -ridge, 0.085, lead, 5)
  k.rod(a, top + 0.02, -ridge, c, top + 0.02, -ridge, 0.085, '#4a4543', 6)
  for (const [u0, v0, u1, v1] of [
    [part, f, r, f],
    [r, f, r, b],
    [l, b, r, b],
    [l, f, l, b],
    [l, f, 0.3, f],
  ])
    k.rod(u0, low - 0.03, -v0, u1, low - 0.03, -v1, 0.06, black, 6)
  const soffit = (p: Vec2[]) =>
    underside(
      k,
      p.map(([u, v]): Point => [u, low - 0.04, -v]),
      '#4c4a48'
    )
  soffit([
    [l, f],
    [0, f],
    [0, b],
    [l, b],
  ])
  soffit([
    [wide, f],
    [r, f],
    [r, b],
    [wide, b],
  ])
  soffit([
    [l, deep],
    [r, deep],
    [r, b],
    [l, b],
  ])
  // The steeper roof of the river gable runs into the main one.
  const { top: peak, foot, half, verge } = gable
  for (const s of [-1, 1]) {
    const u = mid + s * half
    slope(
      k,
      [
        [u, foot, verge],
        [mid, peak, verge],
        [mid, peak, -6],
        [u, foot, -6],
      ],
      slates
    )
    underside(
      k,
      [
        [u, foot - 0.09, verge],
        [mid, peak - 0.09, verge],
        [mid, peak - 0.09, -0.02],
        [u, foot - 0.09, -0.02],
      ],
      '#2f3134'
    )
    k.at(0, 0, verge, 0, () => {
      stud(k, [u - s * -0.12, foot - 0.33], [mid, peak - 0.24], 0.42, black, 0, 0.09)
      stud(k, [u - s * -0.05, foot - 0.02], [mid, peak], 0.1, '#3b3a3a', 0.04, 0.08)
    })
    // Purlin ends below the barge boards.
    for (const t of [0.22, 0.72])
      k.box(mid + s * half * t, under(mid + half * t) - 0.4, 0.36, 0.13, 0.2, 0.74, black)
    if (s > 0) k.rod(part + 0.2, 5.2, 0.42, 4.7, 9.0, -4.6, 0.03, lead, 4)
  }
  k.box(mid, peak - 0.42, verge + 0.03, 0.22, 0.5, 0.09, black)
  k.rod(mid, peak + 0.03, verge, mid, peak + 0.03, -5.4, 0.085, '#4a4543', 6)
  stack(k, {
    u: [6.05, 6.6],
    v: [6.3, 6.85],
    foot: 7,
    top: 10.15,
    brick: coat('brick:#a55f45'),
    flare: 0.07,
    pots: 0,
  })
}

function rest(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  const eaves = 5.12
  const boards = (w: number) => panel(k, 0, w, floor, eaves, 0, flat(white))
  const band = (w: number) => k.box(w / 2, floor - 0.04, 0.03, w + 0.1, 0.2, 0.12, black)
  on(k, [0, deep], [0, 0], (w) => {
    panel(k, 0, w, foot, floor, 0, look.brick, 0, 0.92, 1)
    sheet(k, 0, w, foot, plinth, 0.012, black)
    boards(w)
    band(w)
    for (const v of [4.9, 7.6]) lights(k, w - v, 4.25, 4.98, 1.2, [4, 2], black, { z: 0.03, bar: 0.026 })
    downpipe(k, w - 0.5, 5, floor + 0.1, white)
  })
  on(k, [wide, 0], [wide, deep], (w) => {
    panel(k, 0, w, foot, floor, 0, look.brick, 0, 0.92, 1)
    sheet(k, 0, w, foot, plinth, 0.012, black)
    panel(k, bay, w, floor, eaves, 0, flat(white))
    band(w)
    for (const v of [3.6, 7.4]) lights(k, v, 3.9, 4.98, 1.3, [4, 3], black, { z: 0.03, bar: 0.026 })
  })
  on(k, [wide, deep], [0, deep], (w) => {
    panel(k, 0, w, foot, floor, 0, look.brick, 0, 0.92, 1)
    sheet(k, 0, w, foot, plinth, 0.012, black)
    boards(w)
    band(w)
    for (const v of [2.4, 6.2, 9.8]) lights(k, v, 3.9, 4.98, 1.3, [4, 3], black, { z: 0.03, bar: 0.026 })
  })
  // The two low ranges of 1992 behind and beside it.
  const { l, r, front, back } = peterWalls.low,
    m = 0.4
  const top = 4.72,
    low = 2.95
  roof(k, {
    u: [l, m],
    v: [front, back],
    along: 'v',
    eaves: low,
    ridge: top,
    at: -2.7,
    ends: ['gable', 'gable'],
    over: [0.42, 0.05],
    verge: 0.42,
    cover: brown,
    board: black,
    gutter: black,
  })
  roof(k, {
    u: [m, r],
    v: [deep, back],
    along: 'v',
    eaves: low,
    ridge: top - 0.15,
    ends: ['gable', 'gable'],
    over: [0.05, 0.42],
    verge: 0.3,
    cover: brown,
    board: black,
    gutter: black,
  })
  const doors: Light = {
    x: 3.15,
    w: 2.5,
    low: Math.min(grade(-3.7, front - 0.3), grade(-1.3, front - 0.3)) + 0.01,
    top: 1.85,
    panes: 'open',
    head: 'none',
    deep: 0.12,
  }
  wall(k, [l, front], [0, front], low, look, {
    base: foot,
    lights: [doors],
    more: (w) => {
      boatDoor(k, doors.x, doors.low, doors.top, doors.w, blue, { z: -0.07 })
      k.box(doors.x, 1.97, 0.02, 3.0, 0.22, 0.07, look.stone)
      tar(k, 0, w, foot, [[1.9, 4.4]])
      const x = -2.7 - l
      const h = low + 0.06
      k.tri([0, h, 0.01], [w, h, 0.01], [x, top - 0.12, 0.01], white)
      k.box(w / 2, h - 0.03, 0.03, w, 0.1, 0.08, black)
      k.sign(x, 3.4, 0.024, 0.96, 0.42, '1992', 'transparent', '#1f3f78', 0, {
        font: 'Georgia,serif',
        weight: 700,
        height: 0.9,
        border: false,
      })
      keys(k, x, 3.93, 0.15, 0.03)
    },
  })
  wall(k, [l, back], [l, front], low, look, {
    base: foot,
    more: (w) => {
      sheet(k, 0, w, foot, 0.7, 0.012, black)
      downpipe(k, 0.4, low - 0.1, foot + 0.2)
    },
  })
  wall(k, [r, deep], [r, back], low, look, {
    base: foot,
    lights: [4, 8.5].map((x) => ({ x, w: 1.2, low: 1.4, top: 2.4, panes: [2, 1], head: 'none' })),
    more: (w) => sheet(k, 0, w, foot, 0.7, 0.012, black),
  })
  wall(
    k,
    [r, back],
    [l, back],
    [
      [0, low],
      [r - (m + r) / 2, top - 0.25],
      [r - m, low],
      [r + 2.7, top - 0.1],
      [r - l, low],
    ],
    look,
    { base: foot, more: (w) => sheet(k, 0, w, foot, 0.7, 0.012, black) }
  )
}

const model: BuildingDetail = {
  id: 'w14021911',
  name: 'Peterhouse Boathouse',
  view: [729, -935, 740.8, -969.8, 3.6],
  wall: look.brick.tint,
  roof: 'slate:#5f5955',
  eaves: 5,
  mass(k, site) {
    onPlan(k, site, 2, slip, (grade) => {
      const foot = Math.min(-0.3, grade(0, -0.2), grade(-5.6, 6.6), grade(wide, -0.2), grade(-5.8, 15)) - 0.25
      front(k, foot, grade)
      balcony(k, foot, grade)
      mainRoof(k)
      rest(k, foot, grade)
      // Concrete step along the west wall.
      k.box(
        peterStep.u,
        (grade(-0.4, 1) + 0.12 + foot) / 2,
        -peterStep.v,
        peterStep.w,
        grade(-0.4, 1) + 0.52 - foot,
        peterStep.d,
        'concrete:#8f8a80'
      )
      flagpole(k, 9.65, -0.2, floor - 0.1, 9.75)
      if (k.scope !== 'district') return
      yard(k, slip, [
        [-5.7, 6.8],
        [0, 6.8],
        [0, -10],
        [-5.2, -5.4],
      ])
      yard(k, slip, [
        [0, 0],
        [15, -0.6],
        [13, -16],
        [0, -10],
      ])
    })
    return true
  },
}
export default model
