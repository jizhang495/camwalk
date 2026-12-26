import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { rigid, type Kit } from '../kit'
import {
  balusters,
  cutWall,
  hole,
  lining,
  louvre,
  pane,
  quad,
  type Hole,
  type Point,
} from '../regional/sidgwickFronts'
import {
  bandTop,
  boards,
  boardTurn,
  hall,
  inHall,
  inner,
  slope,
  terraceLevel,
  tower,
  wayColumns,
  wayFloors,
} from '../regional/teachingPlan'
import { hallGround } from '../regional/teachingGarden'
import type { BuildingDetail } from './types'

// Lecture Block A, Sidgwick Site, by Casson, Conder and Partners, 1958 to 1960, Grade
// II with Little Hall (1126005). A block of brown brick on a frame of rough concrete.
//
// 6 September 2000, south front, the source of all its openings:
// https://cambridge2000.com/cambridge2000/html/0009/P9062406.html
// 28 August 2024, north front from the garden, west end with the name board, both
// entrances in the covered way:
// https://www.accessable.co.uk/university-of-cambridge/sidgwick-site/access-guides/lecture-block
// 12 August 2024, west end and south front from the car park:
// https://www.accessable.co.uk/university-of-cambridge/sidgwick-site/access-guides/little-hall
// About 2004, stair tower and north front behind the birches:
// https://alliesandmorrison.com/projects/institute-of-criminology
// 21 November 2006, roofs and north side from the University Library:
// https://www.cai.cam.ac.uk/alumni/stephen-hawking-building
//
// The camera of the first photograph was solved with the surveyed length of 34.4 m. Its
// heights agree with the survey of 2022 at the eaves and on the plant room to 0.2 m.
// All heights below are metres over the top of the concrete band.
const brick = 'stock:#949799',
  concrete = 'portland:#a8abb0',
  rough = 'portland:#989a9e',
  cream = 'matte:#d9d6cb',
  render = 'matte:#e2e3de',
  roofing = 'metal:#b9bdbb',
  white = 'enamel:#e9ebe7',
  glass = 'glass:#48585c',
  dusk = 'glass:#2c3638',
  black = 'enamel:#202427',
  tarnish = 'metal:#4a4038',
  slate = 'enamel:#717c76',
  silver = 'metal:#c4c8c7'
const { long, deep } = hall
const brickTop = 13.47,
  eavesLine = 14.95,
  ridge = 15.72,
  soffit = -0.92,
  middle = deep / 2
const shadow: [string, string, string, string] = [brick, brick, concrete, concrete]

type Opening = Hole & { kind: 'ladder' | 'pair' | 'tiny' | 'head' | 'headPair' }
const at = (kind: Opening['kind'], x: number, y: number, w: number, h: number): Opening => ({
  kind,
  x,
  y,
  w,
  h,
})
/** South front from its west end. The north front is the same, seen in a mirror. */
const openings: Opening[] = [
  ...[2.65, 17.62, 24.8].flatMap((x) => [at('ladder', x, 0.6, 2.2, 4.35), at('ladder', x, 6.32, 2.2, 4.53)]),
  ...[7.64, 10.3, 29.88].flatMap((x) => [at('pair', x, 3.58, 2.24, 1.42), at('pair', x, 9.25, 2.24, 1.5)]),
  ...[6.23, 8.82, 11.46].flatMap((x) => [at('tiny', x, 0.74, 1.06, 0.68), at('tiny', x, 6.54, 1.06, 0.74)]),
  ...[28.57, 31.1].flatMap((x) => [at('tiny', x, 0.84, 0.95, 0.7), at('tiny', x, 6.63, 0.95, 0.75)]),
  at('head', 2.7, 11.92, 2.2, 1.55),
  at('headPair', 10.35, 11.98, 2.26, 1.49),
  at('head', 24.72, 11.95, 2.2, 1.52),
]

const setBack = 0.19
/** White steel window with a wide middle light between two narrow ones, like a ladder. */
function window(k: Kit, o: Opening) {
  const { kind, x, y, w, h } = o,
    z = -setBack,
    bar = 0.065
  lining(k, o, setBack, kind === 'tiny' ? [brick, brick, brick, brick] : shadow)
  pane(k, x, y, z, w, h, kind === 'tiny' ? dusk : glass)
  const tint = kind === 'tiny' ? black : white
  const post = (u: number, from = 0, to = h, wide = bar) =>
    k.box(x + u, y + (from + to) / 2, z + 0.035, wide, to - from, 0.07, tint)
  const rail = (v: number, from: number, to: number, high = bar) =>
    k.box(x + (from + to) / 2, y + v, z + 0.032, to - from, high, 0.064, tint)
  for (const u of [bar / 2, w - bar / 2]) post(u)
  for (const v of [bar / 2, h - bar / 2]) rail(v, 0, w)
  if (kind === 'tiny') return
  if (kind === 'ladder') {
    const [l, r] = [w * 0.24, w * 0.8]
    post(l, 0, h, 0.09)
    post(r, 0, h, 0.09)
    for (const v of [h - 0.52, h - 1.12, 0.74]) rail(v, l, r, 0.085)
    rail(h * 0.51, 0, l)
    rail(h * 0.51, r, w)
  } else if (kind === 'head') {
    const [l, r] = [w * 0.26, w * 0.8]
    post(l)
    post(r)
    rail(h * 0.47, l, r)
  } else {
    // Two casements one over the other to the west, one large pane to the east.
    post(w * 0.54, 0, h, 0.085)
    rail(h * 0.47, 0, w * 0.54, 0.085)
  }
  if (kind === 'headPair') return
  // Projecting concrete sill.
  k.box(x + w / 2, y - 0.045, 0.02, w + 0.1, 0.09, 0.12, concrete)
}

/** Brickwork of a long front with its windows, lintels and the marks of the frame. */
function longFront(k: Kit, north: boolean) {
  const list = !north
    ? openings
    : openings
        // The stair tower stands before the column of windows in the middle, which
        // shows beside it on both later views, 0.9 m further west than on the south.
        .map((o) => ({ ...o, x: Math.abs(o.x - 17.62) < 0.01 ? 16.75 : o.x }))
        .map((o) => ({ ...o, x: long - o.x - o.w }))
  cutWall(k, long, 0, brickTop, list, brick)
  for (const o of list) window(k, o)
  const lintel = (l: number, r: number, y: number) =>
    k.box((l + r) / 2, y + 0.12, 0.004, r - l, 0.24, 0.03, concrete)
  const mirror = (l: number, r: number): Vec2 => (north ? [long - r, long - l] : [l, r])
  for (const top of [4.95, 10.85]) {
    for (const x of [2.65, north ? 16.75 : 17.62, 24.8]) lintel(...mirror(x - 0.27, x + 2.47), top)
    const y = top === 4.95 ? 5 : 10.75
    lintel(...mirror(7.37, 12.82), y)
    lintel(...mirror(29.6, 32.4), y)
  }
  // Ends of the floor beams beside the two movement joints.
  for (const x of [14.93, 22.55]) {
    const [l, r] = mirror(x - 0.12, x + 0.12)
    if (north && x > 19) continue
    for (const y of [1, 2.95, 4.95, 6.9, 8.85, 10.8]) k.box((l + r) / 2, y, 0, r - l, 0.42, 0.03, concrete)
    k.box(north ? l : r, brickTop / 2, 0, 0.018, brickTop, 0.012, 'matte:#5f5043')
  }
  k.box(long / 2, brickTop + 0.06, -0.12, long + 0.08, 0.13, 0.36, rough)
}

/** Three or more lights between white posts in the metal top storey. */
function strip(k: Kit, l: number, r: number, count: number, y = 13.72, h = 0.74) {
  const o = hole(l, y, r - l, h)
  lining(k, o, 0.1, [white, white, white, white])
  pane(k, l, y, -0.1, r - l, h, glass)
  for (let i = 0; i <= count; i++)
    k.box(
      Math.min(r - 0.04, Math.max(l + 0.04, l + ((r - l) * i) / count)),
      y + h / 2,
      -0.06,
      0.08,
      h,
      0.1,
      white
    )
  for (const v of [0.03, h - 0.03]) k.box((l + r) / 2, y + v, -0.06, r - l, 0.06, 0.09, white)
}

/** One length of the pale top storey with its half of the low metal roof. */
function topStorey(k: Kit, l: number, r: number, back: number, lights: number, end: boolean | null) {
  // In wall space from the left end. Z = -back is the face of this length.
  const w = r - l
  // All lengths share one roof plane, so the eaves of a deeper one lie higher.
  const near = 0.3,
    eaves = eavesLine + ((ridge - eavesLine) * (back - near)) / (middle - near),
    sill = back > near ? 14.24 : 13.72
  k.at(l, 0, -back, 0, () => {
    cutWall(k, w, brickTop - 0.1, eaves, [hole(0.55, sill, w - 1.1, 0.74)], cream)
    strip(k, 0.55, w - 0.55, lights, sill)
    k.box(w / 2, eaves + 0.03, 0.04, w + 0.1, 0.12, 0.16, roofing)
    // Roof from the eaves to the ridge, with standing seams.
    const depth = middle - back,
      up = ridge - eaves,
      slopeLong = Math.hypot(depth, up)
    quad(
      k,
      [0, eaves + 0.06, 0.1],
      [w, eaves + 0.06, 0.1],
      [w, ridge + 0.06, -depth],
      [0, ridge + 0.06, -depth],
      roofing,
      [
        [0, 0],
        [w, 0],
        [w, slopeLong],
        [0, slopeLong],
      ]
    )
    const n = Math.round(w / 0.62)
    for (let i = 0; i <= n; i++)
      k.box(
        (w * i) / n,
        (eaves + ridge) / 2 + 0.08,
        -depth / 2 + 0.05,
        0.03,
        0.05,
        slopeLong,
        'metal:#a5aaa9',
        Math.atan2(up, depth)
      )
    // Return over the part beside it, which stands further back. `end` tells on which
    // side: true for the right. The outer ends belong to the gables.
    if (end === null) return
    const x = end ? w : 0,
      foot = brickTop - 0.1
    const [a, b, c, e]: Point[] = [
      [x, foot, 0],
      [x, foot, -depth],
      [x, ridge + 0.06, -depth],
      [x, eaves + 0.06, 0],
    ]
    const uv: Vec2[] = [
      [0, foot],
      [depth, foot],
      [depth, ridge],
      [0, eaves],
    ]
    if (end) quad(k, a, b, c, e, cream, uv)
    else quad(k, b, a, e, c, cream, [uv[1], uv[0], uv[3], uv[2]])
  })
}

/** Low roof behind a pale band, along the middle where the top storey stands back. */
function lowRoof(k: Kit, l: number, r: number) {
  const top = 14.08,
    [front, back] = [-0.45, -2.75]
  pane(k, l, brickTop - 0.1, front, r - l, top - brickTop + 0.1, cream)
  k.box((l + r) / 2, top, front - 0.08, r - l, 0.07, 0.26, roofing)
  quad(k, [l, top, front], [r, top, front], [r, top, back], [l, top, back], 'matte:#8a8c8b')
}

/** Gable of the top storey on the west and east ends, over the brickwork. */
function gable(k: Kit) {
  const [l, r] = [0.3, deep - 0.3],
    z = -0.2,
    lights: Hole[] = [hole(0.75, 13.72, 5.55, 0.74), hole(7.95, 13.72, 5.55, 0.74)]
  k.at(0, 0, z, 0, () => {
    cutWall(k, r, brickTop - 0.1, eavesLine, lights, cream, 0, l)
    k.tri([l, eavesLine, 0], [r, eavesLine, 0], [middle, ridge + 0.06, 0], cream)
    for (const o of lights) strip(k, o.x, o.x + o.w, 3)
    k.box(middle, 14.4, 0.03, 0.34, 2.1, 0.08, concrete)
    const run = Math.hypot(middle - l, ridge - eavesLine)
    for (const s of [-1, 1])
      k.box(
        middle + (s * (middle - l)) / 2,
        (eavesLine + ridge) / 2 + 0.09,
        0,
        run + 0.12,
        0.1,
        0.16,
        roofing,
        0,
        0,
        -s * Math.atan2(ridge - eavesLine, middle - l)
      )
  })
}

/** West or east end: louvres, the balcony with its two doors and the joint in the middle. */
function endFront(k: Kit) {
  const vents = [
      hole(4.5, 3.95, 2.3, 0.65),
      hole(7.45, 3.95, 2.3, 0.65),
      hole(4.5, 9.62, 2.3, 0.82),
      hole(7.45, 9.62, 2.3, 0.82),
    ],
    doors = [hole(4.45, 11.05, 2.3, 2.36), hole(7.5, 11.05, 2.3, 2.36)]
  cutWall(k, deep, 0, brickTop, [...vents, ...doors], brick)
  for (const o of vents) {
    lining(k, o, 0.16, shadow)
    louvre(k, o.x, o.y, -0.12, o.w, o.h, 0.085, tarnish, 'matte:#17130f')
    k.box(o.x + o.w / 2, o.y - 0.03, 0.01, o.w + 0.04, 0.06, 0.08, concrete)
  }
  // One concrete head over both lower louvres.
  k.box(middle, 4.75, 0.004, 5.9, 0.3, 0.03, concrete)
  k.box(middle, 4.27, 0.004, 0.62, 0.66, 0.03, concrete)
  for (const s of [-1, 1]) k.box(middle + s * 2.78, 4.27, 0.004, 0.32, 0.66, 0.026, concrete)
  k.box(middle, 11.5, 0.004, 0.7, 3.9, 0.03, concrete)
  for (const o of doors) {
    lining(k, o, 0.2, [brick, brick, concrete, concrete])
    pane(k, o.x, o.y, -0.2, o.w, o.h, glass)
    for (const u of [0.04, 1.05, 1.21, o.w - 0.04]) k.box(o.x + u, o.y + o.h / 2, -0.16, 0.08, o.h, 0.08, white)
    for (const v of [0.05, 0.7, o.h - 0.04]) k.box(o.x + o.w / 2, o.y + v, -0.16, o.w, 0.08, 0.075, white)
  }
  // Balcony on a ribbed slab.
  const [l, r, out, y] = [middle - 3, middle + 3, 1.3, 10.98]
  k.box(middle, y - 0.09, out / 2, r - l, 0.18, out, concrete)
  k.box(middle, y - 0.26, out - 0.1, r - l, 0.2, 0.2, concrete)
  for (const x of [l + 0.1, middle, r - 0.1]) k.box(x, y - 0.26, out / 2, 0.2, 0.22, out, concrete)
  for (let i = 0; i < 9; i++)
    for (const s of [-1, 1])
      k.box(middle + s * (0.42 + i * 0.29), y - 0.23, out / 2, 0.07, 0.12, out - 0.3, tarnish)
  k.at(0, 0, out - 0.05, 0, () => balusters(k, l + 0.04, y, 0, r - l - 0.08, 1.02, 0.15, black))
  for (const x of [l + 0.04, r - 0.04])
    k.at(x, 0, out - 0.05, Math.PI / 2, () => balusters(k, 0, y, 0, out - 0.1, 1.02, 0.15, black))
  // Black pipe down the joint.
  k.box(middle, 6.9, 0.03, 0.07, 5.3, 0.05, 'matte:#26211d')
  k.box(middle, 2, 0.03, 0.07, 4, 0.05, 'matte:#26211d')
  k.box(middle, brickTop + 0.02, -0.1, deep + 0.05, 0.1, 0.3, rough)
}

/** Concrete frame of the open ground floor: band and columns along one side. */
function frameOf(k: Kit, w: number, base: number, columns: Vec2[], thick = 0.72) {
  k.box(w / 2, soffit / 2, -thick / 2, w, -soffit, thick, concrete)
  k.box(w / 2, -0.03, 0.002, w, 0.06, 0.012, rough)
  for (const [l, r] of columns)
    k.box((l + r) / 2, (soffit + base) / 2, -thick / 2 + 0.01, r - l, soffit - base, thick, concrete)
}
/** Glazing of the foyer over a white apron, with the dark light well and its railing. */
function foyer(k: Kit, l: number, r: number, base: number, posts: number) {
  const w = r - l,
    m = (l + r) / 2,
    [foot, head] = [-2.82, soffit],
    z = -0.78
  pane(k, l, foot, z, w, head - foot, 'glass:#33413f')
  for (let i = 0; i <= posts; i++)
    k.box(
      Math.min(r - 0.055, Math.max(l + 0.055, l + (w * i) / posts)),
      (foot + head) / 2,
      z + 0.05,
      0.1,
      head - foot,
      0.1,
      black
    )
  for (const y of [foot + 0.05, -1.32, head - 0.05]) k.box(m, y, z + 0.05, w, 0.09, 0.1, black)
  k.box(m, -3.07, -0.42, w, 0.5, 0.72, 'enamel:#e8e8e2')
  k.box(m, -2.8, -0.42, w, 0.04, 0.78, 'enamel:#d6d7d1')
  pane(k, l, base, z, w, -3.3 - base, 'matte:#3a3a37')
  pane(k, l + 0.3, Math.max(base, -4.05), z + 0.02, w - 0.6, 0.6, dusk)
  const rail = Math.max(base + 0.05, -4.05)
  balusters(k, l + 0.03, rail, -0.12, w - 0.06, -3.38 - rail, 0.14, black)
}

/** Doors of a staircase between piers of green slate, in wall space of the covered way. */
function stairDoors(k: Kit, l: number, floor: number, rooms: string, mirror: boolean) {
  const put = (from: number, to: number): Vec2 => (mirror ? [l + 5.6 - to, l + 5.6 - from] : [l + from, l + to])
  const top = soffit - 0.02
  const pier = (from: number, to: number, out: number) => {
    const [a, b] = put(from, to)
    // Three slabs of green slate over a low concrete course, no two of one shade.
    const lines = [floor, floor + 0.98, floor + 2.02, top]
    for (let i = 1; i < 4; i++) {
      const [y, z] = [lines[i - 1], lines[i]]
      const tone = ['#6b7772', '#7a857e', '#717c76', '#65716c'][
        Math.abs(Math.round(from * 3 + i + (mirror ? 1 : 0))) % 4
      ]
      k.box((a + b) / 2, (y + z) / 2, out / 2 - 0.3, b - a, z - y, out + 0.6, 'enamel:' + tone)
    }
    k.box((a + b) / 2, floor + 0.07, out / 2 - 0.29, b - a + 0.02, 0.16, out + 0.62, concrete)
    for (const y of [floor + 0.98, floor + 2.02])
      k.box((a + b) / 2, y, out + 0.001, b - a, 0.012, 0.004, 'matte:#565e58')
  }
  const leaf = (from: number, to: number, grip: 'near' | 'far') => {
    const [a, b] = put(from, to),
      [y, h] = [floor + 0.02, 2.02],
      z = -0.12,
      w = b - a,
      m = (a + b) / 2
    k.box(m, y + h / 2, z, w - 0.02, h, 0.02, 'glass:#3d4a4a')
    for (const u of [a + 0.035, b - 0.035]) k.box(u, y + h / 2, z + 0.01, 0.055, h, 0.05, silver)
    for (const [v, high] of [
      [0.07, 0.14],
      [0.86, 0.13],
      [h - 0.03, 0.06],
    ])
      k.box(m, y + v, z + 0.01, w - 0.03, high, 0.05, silver)
    const g = (grip === 'near') !== mirror ? a + 0.13 : b - 0.13
    k.rod(g, y + 0.72, z + 0.09, g, y + 1.2, z + 0.09, 0.016, 'metal:#8c7a63', 8)
    for (const v of [0.72, 1.2]) k.box(g, y + v, z + 0.05, 0.03, 0.03, 0.09, 'metal:#8c7a63')
  }
  const light = (from: number, to: number) => {
    const [a, b] = put(from, to),
      foot = floor + 2.24
    k.box((a + b) / 2, floor + 2.14, -0.1, b - a, 0.2, 0.09, silver)
    k.box((a + b) / 2, (foot + top) / 2, -0.12, b - a, top - foot, 0.02, 'glass:#4a5757')
    k.box((a + b) / 2, top - 0.03, -0.1, b - a, 0.06, 0.06, silver)
  }
  // From the outer corner inwards: a single door, a pier, four doors, a broad pier.
  leaf(0, 0.95, 'far')
  light(0, 0.95)
  pier(0.95, 1.55, 0.42)
  for (let i = 0; i < 4; i++) leaf(1.55 + i * 0.83, 1.55 + (i + 1) * 0.83, i % 2 ? 'near' : 'far')
  light(1.55, 4.87)
  pier(4.87, 5.6, 0.3)
  const [a, b] = put(1.55, 4.87)
  k.sign((a + b) / 2, floor + 2.14, -0.052, 2.1, 0.13, 'LECTURE ROOMS  ' + rooms, 'transparent', '#23282a', 0, {
    font: 'Georgia, "Times New Roman", serif',
    weight: 700,
    height: 0.78,
    border: false,
    tracking: 0.06,
    pixelsPerMetre: 700,
  })
  for (const s of [-1, 1])
    k.box((a + b) / 2 + s * 1.3, floor + 2.14, -0.053, 0.06, 0.06, 0.006, 'enamel:#b3312c')
}

/** The covered way below the west bay, open on three sides. */
function coveredWay(k: Kit, base: number, floorAt: (v: number) => number) {
  for (const [i, [u, v]] of wayColumns.entries()) {
    const foot = Math.min(base, floorAt(v) - 0.2)
    k.box(u, (soffit + foot) / 2, v, 0.72, soffit - foot, 0.85, i === 1 ? rough : concrete)
  }
  // Pale ceiling between the beams.
  const y = soffit + 0.22
  quad(k, [0.7, y, 0.7], [inner, y, 0.7], [inner, y, deep - 0.7], [0.7, y, deep - 0.7], 'matte:#e9ebf0')
  k.box((inner + 0.7) / 2, soffit + 0.1, 7.15, inner - 0.7, 0.2, 0.6, 'matte:#e9ebf0')
  for (const v of [3.4, 10.6]) {
    k.box(3.6, y - 0.05, v, 1.5, 0.08, 0.16, 'enamel:#dcdcd4')
    k.box(3.6, y - 0.1, v, 1.42, 0.03, 0.12, '!#fff6df')
  }
  // Entrances to both staircases, seen from the terrace with the north on the left.
  k.at(inner, 0, 0, -Math.PI / 2, () => {
    // The ceiling comes down to the head of the doors.
    k.box(middle, soffit + 0.12, -0.21, deep - 0.1, 0.32, 0.5, 'matte:#e9ebf0')
    const north = floorAt(4.2),
      south = floorAt(11)
    stairDoors(k, 0.72, north, '1  3  5  7  9  11', false)
    stairDoors(k, deep - 0.72 - 5.6, south, '2  4  6  8  10  12', true)
    const [l, r] = [6.32, deep - 6.32],
      m = (l + r) / 2
    pane(k, l, base, -0.02, r - l, soffit - base, slate)
    k.box(m, south + 1.72, 0, r - l - 0.1, 1.5, 0.06, silver)
    k.box(m, south + 1.72, 0.012, r - l - 0.24, 1.36, 0.06, glass)
    k.box(m, south + 2.05, 0.03, r - l - 0.1, 0.06, 0.07, silver)
    for (const [a, b] of [
      [0, 0.72],
      [deep - 0.72, deep],
    ])
      k.box((a + b) / 2, (soffit + base) / 2, -0.35, b - a, soffit - base, 0.72, concrete)
    pane(k, 0.7, base, -0.14, 5.7, north - base + 0.03, concrete)
    pane(k, deep - 6.4, base, -0.14, 5.7, south - base + 0.03, concrete)
  })
  for (const [u, v] of boards)
    k.at(u, floorAt(v), v, boardTurn, () => {
      for (const s of [-0.7, 0.7]) k.box(s, 0.98, 0, 0.07, 1.96, 0.07, black)
      k.box(0, 1.35, 0, 1.42, 1.12, 0.11, black)
      for (const s of [-1, 1]) {
        k.box(0, 1.35, s * 0.057, 1.26, 0.96, 0.004, 'matte:#3d4442')
        k.box(-0.26, 1.38, s * 0.06, 0.58, 0.78, 0.004, 'matte:#cfd0bf')
      }
    })
}

/** White rendered stair tower with cut corners and one line of slots. */
function stairTower(k: Kit, base: number) {
  const { west: l, east: r, out, chamfer: c } = tower,
    top = 15.35
  const ring: Vec2[] = [
    [l, 0.05],
    [l, c - out],
    [l + c, -out],
    [r - c, -out],
    [r, c - out],
    [r, 0.05],
  ]
  // Walls run from the east side round the north to the west, seen from outside.
  const walls = ring.slice(1).map((b, i): [Vec2, Vec2] => [b, ring[i]])
  for (const [i, [a, b]] of walls.entries()) {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      if (i !== 2) return pane(k, 0, base, 0, w, top - base, render)
      // Recessed strip in the middle of the north side.
      const wide = 0.92,
        slot = hole((w - wide) / 2, Math.max(base, -4.2), wide, top - 1.35 - Math.max(base, -4.2))
      cutWall(k, w, base, top, [slot], render)
      lining(k, slot, 0.3, [render, render, render, render])
      pane(k, slot.x, slot.y, -0.3, wide, slot.h, 'matte:#d3d5d1')
      for (const y of [12.75, 8.35, 2.25, -0.98]) {
        const x = slot.x + 0.06,
          v = wide - 0.12
        k.box(x + v / 2, y - 0.62, -0.28, v, 1.24, 0.05, dusk)
        k.box(x + v / 2, y - 1.85, -0.28, v, 0.78, 0.05, dusk)
        for (const [b, h] of [
          [y + 0.03, 0.1],
          [y - 1.35, 0.22],
          [y - 2.29, 0.1],
        ])
          k.box(x + v / 2, b, -0.2, v + 0.1, h, 0.24, render)
      }
      k.box(slot.x + wide / 2 + 0.05, -0.3, 0.02, wide + 0.62, 0.5, 0.24, render)
      pane(k, slot.x + 0.08, 13.1, -0.285, wide - 0.16, 0.85, 'glass:#a9bcc2')
    })
  }
  for (let i = 2; i < ring.length; i++)
    k.tri(
      [ring[0][0], top, ring[0][1]],
      [ring[i][0], top, ring[i][1]],
      [ring[i - 1][0], top, ring[i - 1][1]],
      render
    )
  // Low metal cap over the stair.
  const [a, b, n, s] = [l + 0.55, r - 0.75, -out + 0.35, 0.05],
    high = top + 0.72,
    e = 0.4
  const cap: [Point, Point, Point, Point][] = [
    [
      [b, top, n],
      [a, top, n],
      [a + e, high, n + e],
      [b - e, high, n + e],
    ],
    [
      [a, top, n],
      [a, top, s],
      [a + e, high, s],
      [a + e, high, n + e],
    ],
    [
      [b, top, s],
      [b, top, n],
      [b - e, high, n + e],
      [b - e, high, s],
    ],
    [
      [a + e, high, s],
      [b - e, high, s],
      [b - e, high, n + e],
      [a + e, high, n + e],
    ],
    [
      [a, top, s],
      [b, top, s],
      [b - e, high, s],
      [a + e, high, s],
    ],
  ]
  for (const [p, q, t, u] of cap) quad(k, p, q, t, u, roofing)
  for (let i = 1; i < 5; i++) {
    const x = a + e + ((b - a - 2 * e) * i) / 5
    k.box(x, high + 0.015, (n + e + s) / 2, 0.03, 0.04, s - n - e, 'metal:#a5aaa9')
  }
}

/** Plant room over the middle, with its railing. */
function plantRoom(k: Kit) {
  const [l, r, n, s] = [15, 22.7, 0.38, deep - 0.38],
    top = 17.15,
    foot = brickTop - 0.1
  const sides: [number, number, number, number, boolean][] = [
    [l, s, 0, r - l, true],
    [r, s, Math.PI / 2, s - n, false],
    [r, n, Math.PI, r - l, true],
    [l, n, -Math.PI / 2, s - n, false],
  ]
  for (const [x, z, yaw, w, lit] of sides)
    k.at(x, 0, z, yaw, () => {
      const band = hole(0.5, 13.85, w - 1.05, 0.68)
      cutWall(k, w, foot, top, lit ? [band] : [], cream)
      if (lit) strip(k, band.x, band.x + band.w, 4, band.y, band.h)
      else {
        const door = hole(w * 0.3, 15.05, 0.8, 1.7)
        pane(k, door.x, door.y, 0.012, door.w, door.h, 'enamel:#8f979a')
      }
      k.box(w / 2, top + 0.04, -0.1, w + 0.06, 0.1, 0.26, 'plaster:#cfccc1')
      const n = Math.round(w / 1.5)
      for (let i = 0; i <= n; i++) k.box(0.06 + ((w - 0.12) * i) / n, top + 0.6, -0.08, 0.04, 1.1, 0.04, silver)
      for (const y of [0.62, 1.12]) k.box(w / 2, top + y, -0.08, w - 0.1, 0.04, 0.04, silver)
    })
  quad(k, [l, top, s], [r, top, s], [r, top, n], [l, top, n], 'matte:#85878a')
  k.box(18.4, top + 0.55, 6.2, 3.4, 1, 2.4, roofing)
  k.box(20.8, top + 0.6, 6.4, 0.9, 1.1, 1.1, 'metal:#a7abab')
}

function paint(k: Kit, site: Feature) {
  const level = foundationLevel(site),
    single = k.scope === 'building'
  const ground = (a: Vec2, b: Vec2) =>
    (single ? 4.18 : level + wallProfile(inHall(...a), inHall(...b), level, -0.12).base) - bandTop
  // Floor of the covered way, over the band like everything else.
  const floorAt = (v: number) => {
    const t = Math.min(1, Math.max(0, (v - slope.foot) / (slope.head - slope.foot)))
    const foot = single ? 4.6 : terrainHeight(...inHall(inner / 2, slope.foot)) + 0.012
    return foot + (terraceLevel - foot) * t - bandTop
  }
  const base = Math.min(ground([0, 0], [long, 0]), ground([0, deep], [long, deep]))

  // South front.
  k.at(0, 0, deep, 0, () => {
    longFront(k, false)
    frameOf(k, long, base, [
      [6.85, 7.92],
      [14.25, 14.95],
      [22.5, 23.2],
      [27.65, 28.33],
      [33.79, long],
    ])
    foyer(k, 7.92, 14.25, base, 2)
    foyer(k, 14.95, 22.5, base, 3)
    foyer(k, 23.2, 27.65, base, 2)
    foyer(k, 28.33, 33.79, base, 3)
    pane(k, inner, base, -0.7, long - inner, soffit - base, 'matte:#2c2d2b')
    topStorey(k, 0.2, 9.72, 0.3, 5, true)
    topStorey(k, 9.72, 27.8, 2.7, 8, null)
    topStorey(k, 27.8, long - 0.2, 0.3, 3, false)
    lowRoof(k, 9.72, 27.8)
  })
  // North front.
  k.at(long, 0, 0, Math.PI, () => {
    longFront(k, true)
    const east = (u: number) => long - u
    frameOf(k, long, base, [
      [0, 0.61],
      [6.07, 6.75],
      [east(14.95), east(14.25)],
      [east(8.9), east(8.35)],
      [east(7.6), east(inner)],
    ])
    pane(k, 0, base, -0.7, long - inner, soffit - base, 'matte:#2c2d2b')
    foyer(k, 0.61, 6.07, base, 3)
    foyer(k, 6.75, east(tower.east), base, 1)
    foyer(k, east(tower.west), east(14.95), base, 2)
    foyer(k, east(14.25), east(8.9), base, 2)
    // Concrete panel with a slot between the foyer and the covered way.
    k.box(east(8), (soffit + base) / 2, -0.42, 0.86, soffit - base, 0.5, concrete)
    k.box(east(8), -2.1, -0.165, 0.34, 2.3, 0.02, dusk)
    k.box(east(7.98), -1.45, 0.05, 0.42, 0.62, 0.22, black)
    topStorey(k, 0.2, 6.6, 0.3, 3, true)
    topStorey(k, 6.6, east(9.72), 2.7, 8, null)
    topStorey(k, east(9.72), long - 0.2, 0.3, 5, false)
    lowRoof(k, 6.6, east(9.72))
  })
  // West end over the covered way, with the name board.
  k.at(0, 0, 0, -Math.PI / 2, () => {
    endFront(k)
    gable(k)
    k.box(middle, soffit / 2, -0.36, deep, -soffit, 0.7, concrete)
    k.box(middle, -0.03, 0.002, deep, 0.06, 0.012, rough)
    k.box(middle, -0.45, 0.03, 3.72, 0.32, 0.05, 'enamel:#17191a')
    k.sign(middle, -0.45, 0.058, 3.6, 0.26, 'SIDGWICK LECTURE BLOCK', 'transparent', '#f2f1ea', 0, {
      font: '"Clarendon", Rockwell, Georgia, serif',
      weight: 800,
      height: 0.74,
      border: false,
      tracking: 0.03,
      pixelsPerMetre: 560,
    })
  })
  // East end to the service road.
  k.at(long, 0, deep, Math.PI / 2, () => {
    endFront(k)
    gable(k)
    const foot = ground([long, deep], [long, 0])
    frameOf(k, deep, foot, [
      [0, 0.72],
      [6.75, 7.5],
      [deep - 0.72, deep],
    ])
    for (const [l, r] of [
      [0.72, 6.75],
      [7.5, deep - 0.72],
    ]) {
      const o = hole(l + 0.4, -1.9, r - l - 0.8, 0.72)
      k.at(0, 0, -0.2, 0, () => {
        cutWall(k, r, foot, soffit, [o], brick, 0, l)
        lining(k, o, 0.12, shadow)
        pane(k, o.x, o.y, -0.12, o.w, o.h, dusk)
        for (let i = 0; i <= 4; i++)
          k.box(o.x + 0.03 + ((o.w - 0.06) * i) / 4, o.y + o.h / 2, -0.08, 0.06, o.h, 0.07, black)
        for (const v of [0.03, o.h - 0.03]) k.box(o.x + o.w / 2, o.y + v, -0.08, o.w, 0.06, 0.07, black)
      })
    }
  })
  coveredWay(k, base, floorAt)
  stairTower(k, base)
  plantRoom(k)
  if (!single) way(k)
}

/** Slabs of the covered way and the slope before it, with an edge where they stand proud. */
function way(k: Kit) {
  const tint = 'flags:#b9b6ab',
    lines = [hall.deep + 0.03, slope.head, slope.foot]
  for (const [i, { corners }] of wayFloors.entries()) {
    const [s, n] = [lines[i], lines[i + 1]],
      [sw, se, ne, nw] = corners.map((p) => p[1] - bandTop)
    quad(k, [0, sw, s], [inner, se, s], [inner, ne, n], [0, nw, n], tint, [
      [0, s],
      [inner, s],
      [inner, n],
      [0, n],
    ])
    const uv: Vec2[] = [
      [0, 0],
      [s - n, 0],
      [s - n, 0.6],
      [0, 0.6],
    ]
    // Half a centimetre before the faces of the piers.
    const [l, r] = [-0.005, inner + 0.005]
    quad(k, [l, nw - 0.6, n], [l, sw - 0.6, s], [l, sw, s], [l, nw, n], rough, uv)
    quad(k, [r, se - 0.6, s], [r, ne - 0.6, n], [r, ne, n], [r, se, s], rough, uv)
  }
}

export default {
  id: 'w132558145',
  name: 'Sidgwick Lecture Block',
  aliases: ['Lecture Block A', 'Lecture Block'],
  view: [-508, 356, -507, 331.8, 9],
  mass(k, site) {
    // Paint with the top of the concrete band at zero, at its height on the map.
    if (k.scope === 'building') k.at(hall.at[0], bandTop - 4.25, hall.at[1], hall.turn, () => paint(k, site))
    else rigid(k, bandTop, () => k.at(hall.at[0], 0, hall.at[1], hall.turn, () => paint(k, site)))
    hallGround(k)
    return true
  },
} satisfies BuildingDetail
