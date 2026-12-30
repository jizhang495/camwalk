import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, flat, sheet, type Point } from '../regional/homeFinish'
import {
  along,
  archRing,
  basket,
  board,
  door,
  eavesBoard,
  lights,
  lintel,
  meet,
  onEdge,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  sash,
  sill,
  slope,
  stack,
  verge,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { bistro } from './displayJoinery'
import { pendant, pumps, taproom } from './millRoadTaprooms'
import type { BuildingDetail } from './types'

// The Alexandra Arms, 22 to 24 Gwydir Street, on the corner of Milford Street.
// Two houses of about 1870 under one coat of dark grey paint. The corner house
// stands half a metre taller and has a hipped roof, a white shopfront and its
// door across the corner. A low wing runs back along Milford Street.
// Seen on: https://www.geograph.org.uk/photo/8292949 (9 April 2026),
// https://www.geograph.org.uk/photo/6381650 (2 February 2020, Milford Street),
// https://www.geograph.org.uk/photo/5369259 (2017) and /639864 (2007).
// Opening sizes are scaled from the first two. Eaves, ridges and the wing
// follow the 2019 survey. The yard side is not on a photograph.
const grey = coat('painted:#737579'),
  black = coat('painted:#2b2d30'),
  brick = coat('gault:#a3946f'),
  slates = coat('slate:#67645d')
const white = '#ecebe5',
  dark = '#1b1c1e',
  gutter = '#26282b'
const front: Bands = [
  [0.42, black],
  [99, grey],
]
const yard: Bands = [[99, brick]]
/** Party wall between the two houses, and the eaves of each. */
const party = 5.4,
  tall = 6.2,
  low = 5.75
const hip = 2.7,
  top = 7.6
const over = 0.18

// The sign is a green stamp with the head of Queen Alexandra.
function stamp(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = '#15181a'
  c.fillRect(0, 0, w, h)
  const [l, t, r, b] = [w * 0.09, h * 0.06, w * 0.91, h * 0.87]
  c.fillStyle = '#c3d3c6'
  c.fillRect(l, t, r - l, b - t)
  c.fillStyle = '#15181a'
  const n = 13,
    m = 17
  for (let i = 0; i <= n; i++)
    for (const y of [t, b]) {
      c.beginPath()
      c.arc(l + ((r - l) * i) / n, y, w * 0.018, 0, 7)
      c.fill()
    }
  for (let i = 0; i <= m; i++)
    for (const x of [l, r]) {
      c.beginPath()
      c.arc(x, t + ((b - t) * i) / m, w * 0.018, 0, 7)
      c.fill()
    }
  c.fillStyle = '#4f7c69'
  c.fillRect(l + w * 0.05, t + w * 0.05, r - l - w * 0.1, b - t - w * 0.1)
  const [x, y] = [w / 2, h * 0.46]
  const oval = (rx: number, ry: number, tint: string, dx = 0, dy = 0) => {
    c.fillStyle = tint
    c.beginPath()
    c.ellipse(x + dx * w, y + dy * h, rx * w, ry * h, 0, 0, 7)
    c.fill()
  }
  oval(0.31, 0.32, '#a9c4b2')
  oval(0.285, 0.3, '#3d6655')
  // Shoulders, neck, face, and the hair piled up over it.
  oval(0.2, 0.09, '#8fb09e', 0, 0.2)
  c.fillStyle = '#9cbaa8'
  c.fillRect(x - w * 0.05, y + h * 0.02, w * 0.1, h * 0.14)
  oval(0.105, 0.105, '#1f3f33', 0, -0.085)
  oval(0.085, 0.09, '#a9c4b2', 0, -0.015)
  oval(0.1, 0.045, '#1f3f33', 0, -0.09)
  c.fillStyle = '#2c5243'
  for (const s of [-1, 1]) c.fillRect(x + s * w * 0.035 - w * 0.017, y - h * 0.025, w * 0.034, h * 0.009)
  c.fillRect(x - w * 0.02, y + h * 0.034, w * 0.04, h * 0.008)
  c.fillStyle = '#c3d3c6'
  c.font = `600 ${h * 0.045}px Georgia,serif`
  c.fillText('THE ALEXANDRA ARMS', x, h * 0.935, w * 0.86)
}
function name(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = '#131415'
  c.fillRect(0, 0, w, h)
  c.strokeStyle = '#3a3b3d'
  c.lineWidth = h * 0.03
  c.strokeRect(h * 0.02, h * 0.02, w - h * 0.04, h - h * 0.04)
  c.fillStyle = '#e4e2dc'
  c.font = `600 ${h * 0.21}px "Gill Sans","Gill Sans MT",Optima,Candara,sans-serif`
  ;['THE', 'ALEXANDRA', 'ARMS'].forEach((line, i) => c.fillText(line, w / 2, h * (0.235 + i * 0.275), w * 0.9))
}
function chalk(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = '#1d1e20'
  c.fillRect(0, 0, w, h)
  c.fillStyle = '#e6e4de'
  const hand = '"Bradley Hand","Segoe Print","Comic Sans MS",cursive'
  c.font = `italic 600 ${h * 0.16}px ${hand}`
  c.fillText('Beer House', w / 2, h * 0.19, w * 0.88)
  c.font = `italic 500 ${h * 0.1}px ${hand}`
  ;['A fine selection of', 'Cask Ales &', 'Locally Sourced', 'Food'].forEach((line, i) =>
    c.fillText(line, w / 2, h * (0.4 + i * 0.15), w * 0.86)
  )
}

/** Shop window between white posts, the same on both streets. */
function shopWindow(k: Kit, x: number, w: number, parts: number, heads: number) {
  const o = opening(x, w, 1.33, 2.86, 0.1, white)
  const z = -o.deep
  lights(k, o, { frame: white, parts: 1, transom: 2.42, glass: 'plateGlass:#b8c4c5' })
  for (let i = 1; i < parts; i++) k.box(x - w / 2 + (i * w) / parts, 1.89, z + 0.034, 0.06, 1.02, 0.07, white)
  for (let i = 1; i < heads; i++) k.box(x - w / 2 + (i * w) / heads, 2.63, z + 0.034, 0.05, 0.4, 0.06, white)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.09), 2.08, 0.03, 0.18, 1.76, 0.07, white)
    k.box(x + s * (w / 2 + 0.09), 2.9, 0.05, 0.22, 0.11, 0.12, white)
  }
  k.box(x, 1.25, 0.05, w + 0.44, 0.13, 0.2, white)
  k.box(x, 1.16, 0.03, w + 0.36, 0.07, 0.09, white)
  return o
}
const shop = (x: number, w: number) => opening(x, w, 1.33, 2.86, 0.1, white)

function fascia(k: Kit, from: number, to: number) {
  const [x, w] = [(from + to) / 2, to - from]
  k.box(x, 3.17, 0.05, w, 0.44, 0.12, white)
  k.box(x, 3.42, 0.09, w + 0.02, 0.07, 0.22, white)
  k.box(x, 3.475, 0.08, w + 0.02, 0.04, 0.24, '#5b5e63')
  k.box(x, 2.965, 0.065, w, 0.05, 0.15, white)
}

function streetFront(k: Kit, s: Site) {
  const { grade } = s
  const cut = 1.05
  const sashes = [opening(3.95, 0.84, 1.03, 2.83, 0.12, white), opening(6.95, 0.98, 0.72, 2.55, 0.13, white)]
  const step = grade(9.2, 0.3)
  const entry = { ...opening(9.2, 0.92, step + 0.05, 2.66, 0.2, '#4b4e53'), round: true }
  wall(k, s, [cut, 0], [10, 0], {
    tops: 2.95,
    bands: front,
    phase: cut,
    ops: [shop(1.98 - cut, 1.5), ...[...sashes, entry].map((o) => ({ ...o, x: o.x - cut }))],
  })
  const uppers = [opening(1.6, 0.8, 4.2, 5.78, 0.12, white), opening(3.9, 0.8, 4.2, 5.78, 0.12, white)]
  const south = [opening(6.85, 0.88, 3.68, 5.3, 0.12, white), opening(9.18, 0.88, 3.68, 5.3, 0.12, white)]
  wall(k, s, [0, 0], [10, 0], {
    base: 2.95,
    tops: [
      [0, tall],
      [party, tall],
      [party + 0.001, low],
      [10, low],
    ],
    bands: front,
    ops: [...uppers, ...south],
  })
  shopWindow(k, 1.98, 1.5, 2, 3)
  fascia(k, 0, 3.02)
  for (const o of [...sashes, ...uppers, ...south]) {
    sash(k, o, { frame: white, lights: o.low > 3 ? 2 : 1, glass: o.low < 3 ? 'plateGlass:#b8c4c5' : undefined })
    lintel(k, o, white, 0.25, 0.07, 0.12)
    sill(k, o, white, 0.08, 0.1, 0.12)
  }
  archRing(k, entry, white, 0.25, 0.22)
  door(k, entry, { paint: dark, frame: white, over: 0.42, kind: 'glazed', glass: 'plateGlass:#b7c6c8', step: '#8f8b84' })
  // Signs, a menu case and lamps, as in April 2026.
  board(k, 8, 4.62, 0.05, 1.14, 1.2, chalk)
  k.box(8, 4.62, 0.022, 1.22, 1.28, 0.05, '#141516')
  k.box(8, 5.4, 0.12, 0.24, 0.09, 0.2, '#3b3d40')
  k.box(5.98, 1.72, 0.05, 0.5, 0.58, 0.1, '#5c4a38')
  sheet(k, 5.8, 6.16, 1.5, 1.94, 0.104, 'glass:#8f9288')
  sheet(k, 5.89, 6.07, 1.56, 1.88, 0.106, '#e4e1d6')
  k.cyl(3.02, 2.2, 0.02, 0.17, 0.17, 0.05, '#b69a4e', 14, Math.PI / 2)
  k.box(4.72, 5.62, 0.06, 0.2, 0.26, 0.1, '#e8eaec')
  k.box(8.42, 1.62, 0.05, 0.1, 0.6, 0.1, '#8c8f92')
  basket(k, 5.12, 2.78, 0.42, ['#c5793a', '#d9b04c', '#a3552f'])
  // Hanging sign.
  const [x, y] = [2.72, 5.22]
  for (const d of [0.06, 1.16]) k.box(x, y + 0.1, d, 0.05, 0.1, 0.05, gutter)
  k.box(x, y + 0.14, 0.62, 0.05, 0.05, 1.24, gutter)
  k.box(x, y + 0.02, 0.05, 0.08, 0.5, 0.06, gutter)
  k.box(x, y - 0.6, 0.68, 0.06, 1.28, 0.94, '#111314')
  board(k, x, y - 0.6, 0.68, 0.94, 1.28, stamp, { yaw: Math.PI / 2, sides: 2 })
  pipe(k, party, 0.1, low - 0.14, 0.07, '#3b3d41')
  pipe(k, 9.92, s.foot([9.5, 0], [10, 0]) + 0.12, low - 0.14, 0.07, '#26282b')
  k.box(party, low + 0.1, 0.09, 0.16, 0.24, 0.14, '#3b3d41')
}

function milfordStreet(k: Kit, s: Site, east: Vec2, corner: Vec2, wing: Vec2) {
  const w = Math.hypot(east[0] - corner[0], east[1] - corner[1])
  // Distances along this side are measured from the corner of the streets.
  const at = (u: number) => w - u
  const cut = 1.05,
    chamfer = along(corner, east, cut)
  const light = opening(at(5.8), 0.88, 0.78, 2.7, 0.12, white)
  const step = s.grade(-0.4, -3.95)
  const side = opening(at(3.95), 0.86, step + 0.05, 2.8, 0.2, '#4b4e53')
  wall(k, s, east, chamfer, { tops: 2.95, bands: front, ops: [light, side, shop(at(2.2), 1.36)] })
  const upper = opening(at(4), 0.92, 4.1, 5.82, 0.12, white)
  wall(k, s, east, corner, { base: 2.95, tops: tall, bands: front, ops: [upper] }, () => {
    shopWindow(k, at(2.2), 1.36, 1, 2)
    fascia(k, at(3.08), w)
    for (const o of [light, upper]) {
      sash(k, o, { frame: white, lights: o === upper ? 2 : 1, glass: o === light ? 'plateGlass:#b8c4c5' : undefined })
      lintel(k, o, white, 0.24, 0.09, 0.02)
      sill(k, o, white, 0.08, 0.1, 0.12)
    }
    door(k, side, { paint: dark, frame: white, over: 0.5, kind: 'glazed', glass: 'plateGlass:#b7c6c8', step: '#8f8b84' })
    board(k, at(2.33), 4.74, 0.075, 2.3, 1.14, name)
    k.box(at(2.33), 4.74, 0.035, 2.36, 1.2, 0.07, '#111213')
    k.box(at(2.3), 5.5, 0.14, 0.3, 0.1, 0.22, '#3b3d40')
    k.sign(at(1.95), 3.98, 0.02, 1.7, 0.17, 'MILFORD STREET', 'transparent', '#e6e4dc', 0, {
      font: '"Times New Roman",serif',
      height: 0.92,
      tracking: 0.05,
      border: false,
    })
    board(k, at(7.85), 1.78, 0.045, 0.82, 1.24, chalk)
    k.box(at(7.85), 1.78, 0.02, 0.9, 1.32, 0.04, '#141516')
    k.box(at(9.2), 5.78, 0.05, 0.24, 0.28, 0.09, '#e8eaec')
    // The cable across the front.
    k.box((at(3.3) + at(9.5)) / 2, 3.03, 0.02, 6.2, 0.035, 0.035, '#3e4044')
  })
  // Door across the corner under the overhanging upper floor.
  const post = [cut, 0] as Vec2
  const c = Math.hypot(post[0] - chamfer[0], post[1] - chamfer[1])
  const sillAt = s.grade(0.2, -0.2) + 0.12
  const main = opening(c / 2, 0.98, sillAt, 2.9, 0.12, white)
  wall(k, s, chamfer, post, { tops: 2.95, bands: [[99, flat(white, 0.96)]], ops: [main] }, () => {
    door(k, main, { paint: dark, frame: white, over: 0.55, kind: 'glazed', glass: 'plateGlass:#b7c6c8', step: '#2a2b2d' })
    for (const x of [0.13, c - 0.13]) {
      k.box(x, 1.45, 0.045, 0.24, 2.9, 0.09, white)
      k.box(x, 0.16, 0.06, 0.28, 0.32, 0.13, white)
      k.box(x, 2.8, 0.06, 0.28, 0.12, 0.13, white)
    }
    k.box(c / 2 - 0.62, 1.5, 0.1, 0.05, 0.5, 0.04, '#b9bcbd')
  })
  const [a, b, d] = [chamfer, corner, post].map(([x, z]): Point => [x, 2.95, z])
  k.tri(a, d, b, white)

  // Low wing with three small windows, then a yard wall and the store behind it.
  const far = along(corner, wing, 15.5)
  const small = [13.1, 11.95, 10.8].map((u) => opening(15.5 - u, 0.66, 1.36, 2.24, 0.09, white))
  wall(k, s, far, east, { tops: 2.5, bands: front, ops: small }, () => {
    for (const o of small) {
      lights(k, o, { frame: white, parts: 2, transom: 1.95, glass: 'glass:#9aa39d' })
      sill(k, o, white, 0.05, 0.07, 0.04)
    }
  })
  wall(k, s, wing, far, { tops: 2.36, bands: front }, (l) => pipe(k, l - 0.05, 0.05, 2.4, 0.06, gutter))
}

// One bar across the back of the corner room. Preserve sightlines from both
// streets and keep the lower kitchen wing separate. Furniture layout estimated.
function publicBar(k: Kit, wing: Vec2) {
  const height = 2.97
  const end = along([0, 0], wing, 7.1)
  const rear: Vec2[] = [[9.94, -0.01], [9.94, -5.11], end]
  taproom(k, [[1.05, 0], ...rear, along([0, 0], wing, 1.05)], rear, height, '#a28865', '#725441')
  k.at(4.9, 0, -4.03, -0.17, () => pumps(k, 4, '#3c3935', 6))
  for (const [x, z, yaw] of [
    [2.12, -1.51, 0.11],
    [1.38, -4.21, 1.4],
    [6.8, -1.29, -0.18],
    [8.52, -3.42, 1.3],
  ]) {
    k.at(x, 0, z, yaw, () => bistro(k, '#513427', '#763f33'))
    pendant(k, x, z, height, '#39504b')
  }
  // Framed street plan behind the chairs at the Gwydir end.
  k.at(9.81, 1.83, -2.49, -Math.PI / 2, () => {
    k.box(0, 0, 0, 3.06, 1.65, 0.084, dark)
    k.box(0, 0, 0.051, 2.87, 1.48, 0.027, '#e4d1ab')
    for (let i = -4; i <= 4; i++) {
      k.box(i * 0.28, 0, 0.076, 0.023, 1.38, 0.01, '#936451', 0, 0, i * 0.074)
      k.box(0, i * 0.132, 0.085, 2.72, 0.018, 0.008, '#6c5d4d', 0, 0, -0.1)
    }
    k.box(0, 0.12, 0.098, 2.66, 0.082, 0.011, '#62868c', 0, 0, 0.34)
  })
}

function roofs(k: Kit, s: Site, [ne, se]: Vec2[], wing: Vec2, inner: Vec2) {
  const D = -ne[1],
    skew = ne[0] / D
  const tan = (top - tall) / hip
  const out = tall - over * tan
  // Hipped roof of the corner house. A short ridge carries it on to the stack.
  const NW: Point = [-over, out, over],
    NE: Point = [ne[0] - over, out, -D - over],
    SE: Point = [party, tall, -D - over],
    A: Point = [hip + skew * hip, top, -hip],
    B: Point = [hip + skew * (D - hip), top, -D + hip]
  slope(k, s, [NW, NE, B, A], slates, tall)
  slope(k, s, [NW, A, [party, top, -hip], [party, out, over]], slates, tall)
  const valley: Point = [party, tall, -2 * hip]
  slope(k, s, [NE, [party, out, -D - over], B], slates, tall)
  slope(k, s, [A, B, SE, valley], slates, tall)
  slope(k, s, [A, valley, [party, top, -hip]], slates, tall)
  for (const [p, q] of [
    [NW, A],
    [NE, B],
    [A, B],
    [A, [party, top, -hip] as Point],
  ])
    ridge(k, p, q)
  eavesBoard(k, ne, [0, 0], tall, { trim: '#303236', gutter, out: over, drop: over * tan, ends: [0, over] })
  eavesBoard(k, [0, 0], [party, 0], tall, {
    trim: '#303236',
    gutter,
    out: over,
    drop: over * tan,
    ends: [over, 0],
  })
  // The taller house shows as a painted gable over the roof of the other.
  wall(k, s, [party, 0], [party, -2 * hip], {
    base: low - 0.3,
    tops: [
      [0, tall],
      [hip, top],
      [2 * hip, tall],
    ],
    bands: [[99, grey]],
  })
  wall(k, s, [party, -2 * hip], [party, -D], { base: 2.8, tops: tall, bands: yard })
  const [run, crest, depth] = [3, 7.45, 6.2]
  pitch(k, s, [party, 0], [10, 0], {
    eaves: low,
    run,
    rise: crest - low,
    out: over,
    paint: slates,
    trim: '#303236',
    gutter,
  })
  pitch(k, s, [10, -depth], [party, -depth], {
    eaves: 5.6,
    run: depth - run,
    rise: crest - 5.6,
    out: 0.12,
    paint: slates,
    trim: '#d9d6cc',
    gutter,
  })
  ridge(k, [party, crest, -run], [10, crest, -run])
  stack(k, {
    x: party + 0.05,
    z: -hip - 0.15,
    wide: 0.62,
    long: 1.75,
    low: 6.9,
    top: 8.95,
    pots: 1,
    brick: grey,
    clay: '#8d8a83',
    tall: 0.95,
  })
  k.rod(party, 8.5, -hip + 0.7, party, 10.5, -hip + 0.7, 0.018, '#8f9294', 5)
  for (const d of [0, 0.18, 0.36, 0.54])
    k.box(party, 10.35, -hip + 0.55 + d, 0.42 - d * 0.3, 0.015, 0.015, '#8f9294')
  // Flue of the stove over Milford Street.
  const flue: Vec2 = [0.95, -6.7]
  k.cyl(flue[0], 7.5, flue[1], 0.085, 0.085, 2, '#1d1e20', 10)
  k.cyl(flue[0], 8.55, flue[1], 0.14, 0.14, 0.05, '#1d1e20', 10)

  // Rooms behind the lower house and the yard beside them.
  const mid = 7.4
  wall(
    k,
    s,
    [10, -depth],
    [party, -depth],
    { tops: 5.6, bands: yard, ops: [opening(3.6, 0.85, 3.7, 5.1)] },
    () => sash(k, opening(3.6, 0.85, 3.7, 5.1), { frame: white })
  )
  wall(k, s, [mid, -D], [mid, -depth], { base: 2.8, tops: 4.75, bands: yard })
  const rear = opening(1.35, 0.9, 3.3, 4.55)
  wall(
    k,
    s,
    se,
    [mid, -D],
    {
      tops: [
        [0, 5.7],
        [se[0] - mid, 4.75],
      ],
      bands: yard,
      ops: [rear],
    },
    () => {
      sash(k, rear, { frame: white })
      sill(k, rear, white)
    }
  )
  slope(
    k,
    s,
    [
      [mid - 0.12, 4.71, -D - 0.1],
      [se[0], 5.72, -D - 0.1],
      [10, 5.72, -depth + 0.4],
      [mid - 0.12, 4.71, -depth + 0.4],
    ],
    slates,
    4.75
  )
  wall(k, s, [10, 0], se, {
    base: 2,
    tops: [
      [0, low],
      [run, crest],
      [depth, 5.6],
      [D, 5.7],
    ],
    bands: yard,
  })
  const kitchen = opening(0.62, 0.84, 0.02, 2.05),
    scullery = opening(1.52, 0.64, 1, 2.05)
  // The wall runs on under the corner house as far as the wing.
  const corner = s.ring[2]
  const under: Vec2[] = [
    [0, 3],
    [mid - party, 3],
    [mid - party + 0.01, 2.31],
    [mid - corner[0], 2.31],
  ]
  wall(k, s, [mid, -D], corner, { tops: under, bands: yard, ops: [scullery, kitchen] }, () => {
    door(k, kitchen, { paint: '#4d5558', frame: white, kind: 'plain' })
    lights(k, scullery, { frame: white, parts: 2 })
  })
  slope(
    k,
    s,
    [
      [party, 3.02, -depth],
      [mid, 3.02, -depth],
      [mid, 3.02, -D],
      [party, 3.02, -D],
    ],
    coat('felt:#55575a'),
    3
  )
  // End wall of the corner house over the wing.
  wall(k, s, [party, -D], ne, { base: 2.3, tops: tall, bands: [[99, brick]] })
  eavesBoard(k, [party, -D], ne, tall, { trim: '#303236', gutter, out: over, drop: over * tan })
  wingRoofs(k, s, ne, wing, inner)
}

function wingRoofs(k: Kit, s: Site, ne: Vec2, wing: Vec2, inner: Vec2) {
  const back = s.ring[2]
  const far = along([0, 0], wing, 15.5)
  const w = 4.35
  const [p, q] = [far, ne]
  const deep = (a: Vec2): Vec2 => [a[0] + w, a[1]]
  pitch(k, s, p, q, { eaves: 2.5, run: 2.1, rise: 1.1, out: 0.14, paint: slates, trim: '#303236', gutter })
  const south: [Vec2, Vec2] = [back, meet(back, inner, deep(p), [deep(p)[0] - 1, deep(p)[1]])]
  pitch(k, s, south[0], south[1], {
    eaves: 2.5,
    run: w - 2.1,
    rise: 1.1,
    out: 0.12,
    paint: slates,
    trim: '#d9d6cc',
    gutter,
  })
  ridge(k, [p[0] + 2.1, 3.6, p[1]], [q[0] + 2.1, 3.6, q[1]])
  const service = opening(1.4, 0.9, 0.02, 2.05)
  wall(k, s, south[0], south[1], { tops: 2.5, bands: yard, ops: [opening(3.6, 1.2, 1, 2.05), service] }, () => {
    door(k, service, { paint: '#4d5558', frame: white, kind: 'plain' })
    lights(k, opening(3.6, 1.2, 1, 2.05), { frame: white, parts: 2 })
  })
  wall(k, s, south[1], p, {
    tops: [
      [0, 2.5],
      [w - 2.1, 3.6],
      [w, 2.5],
    ],
    bands: yard,
  })
  // The store has its own gable towards the pub, with white boards.
  const [c, d] = [far, wing]
  const mid = 2.45,
    peak = 3.85
  const west: [Vec2, Vec2] = [
    [c[0], c[1] - 0.05],
    [c[0] + w, c[1] - 0.05],
  ]
  wall(k, s, west[0], west[1], {
    base: 2,
    tops: [
      [0, 2.36],
      [mid, peak],
      [w, 2.36],
    ],
    bands: [[99, coat('board:#cdbb92')]],
  })
  pitch(k, s, d, c, {
    eaves: 2.36,
    run: mid,
    rise: peak - 2.36,
    out: 0.1,
    ends: [0, 0.18],
    paint: slates,
    trim: '#303236',
    gutter,
  })
  pitch(k, s, [c[0] + w, c[1]], inner, {
    eaves: 2.36,
    run: w - mid,
    rise: peak - 2.36,
    out: 0.1,
    ends: [0.18, 0],
    paint: slates,
    trim: '#d9d6cc',
    gutter,
  })
  ridge(k, [c[0] + mid, peak, c[1] + 0.15], [d[0] + mid, peak, d[1]])
  onEdge(k, west[0], west[1], () =>
    verge(
      k,
      [
        [-0.1, 2.3],
        [mid, peak],
        [w + 0.1, 2.3],
      ],
      0.17,
      white,
      0.17
    )
  )
  wall(k, s, inner, wing, {
    tops: [
      [0, 2.36],
      [w - mid, peak],
      [w, 2.36],
    ],
    bands: yard,
  })
  wall(k, s, [c[0] + w, c[1]], inner, { tops: 2.36, bands: yard })
}

const model: BuildingDetail = {
  id: 'w50928339',
  name: 'The Alexandra Arms',
  aliases: ['The Alex'],
  view: [1478.4, 8.4, 1485.2, 12.6, 3.1],
  mass(k, building) {
    onFront(k, building, 5, (s) => {
      const [, se, inner, back, wing] = s.ring
      const ne = meet([0, 0], wing, se, inner)
      streetFront(k, s)
      milfordStreet(k, s, ne, [0, 0], wing)
      k.at(0, 0.08, 0, 0, () => publicBar(k, wing))
      roofs(k, s, [ne, se], wing, back)
    })
    return true
  },
}
export default model
