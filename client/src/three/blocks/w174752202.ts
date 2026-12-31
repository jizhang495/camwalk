import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  basket,
  board,
  door,
  flags,
  meet,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  sash,
  sill,
  slope,
  stack,
  swanNeck,
  verge,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { coat, panel, sheet, type Point } from '../regional/homeFinish'
import { pubBar, pubSnug } from '../regional/kiteTaprooms'
import { lantern } from '../regional/mitreParts'
import { cut } from '../regional/tenisonMasonry'
import { length } from '../streetPlan'
import { breweryMirror, cornerRoom, glass, hearth, pendant, roundTable } from './petersfieldBars'
import { spray } from './planting'
import type { BuildingDetail } from './types'

// The Red Bull, 11 Barton Road. John Sutton, 10 August 2024.
// https://www.geograph.org.uk/photo/7846398
// X increases westwards. Keep both halves behind the kerb, as in drawnWalls.
const front = -1.85,
  joint = 9.96,
  navy = '#222836',
  iron = '#202124',
  claret = '#a33d57',
  cream = '#fffbee',
  slate = 'slate:#645c50'
const white = coat('render:' + cream)
const bands: Bands = [
  [0.21, coat('render:#302d2d')],
  [8, white],
]

// The same condensed lettering is painted directly on the white front
// and in reverse colours on the red brick gable.
function lettering(k: Kit, x: number, y: number, width: number, colour: string) {
  board(
    k,
    x,
    y,
    0.013,
    width,
    1.35,
    (c, w, h) => {
      c.fillStyle = colour
      c.font = '700 ' + h * 0.7 + 'px Arial, sans-serif'
      c.fillText('RED BULL', w / 2, h * 0.52, w)
      c.font = 'bold ' + h * 0.21 + 'px Arial, sans-serif'
      c.fillText('T H E', w * 0.095, h * 0.1, w * 0.18)
      c.fillRect(w * 0.22, h * 0.076, w * 0.78, h * 0.029)
      c.fillText('N E W N H A M', w * 0.76, h * 0.919, w * 0.48)
      c.fillRect(0, h * 0.896, w * 0.48, h * 0.029)
    },
    { clear: true, scale: 175 }
  )
  for (const side of [-1, 1]) swanNeck(k, x + side * width * 0.29, y + 0.82, 0.34)
}

// A cut-out bull between two enamelled rails. Leave the daylight visible
// through the sign and mirror the animal on the other side of the ironwork.
function hangingSign(k: Kit) {
  const gold = '#e8c775'
  k.box(0, 4.95, 0.71, 0.055, 0.055, 1.42, iron)
  k.box(0, 3.25, 0.71, 0.07, 0.07, 1.42, iron)
  k.rod(0, 4.5, 0, 0, 4.94, 0.63, 0.02, iron, 5)
  for (const side of [-1, 1]) {
    k.box(0, 4.08, 0.79 + side * 0.5, 0.056, 1.67, 0.052, iron)
    k.box(0, 4.02 + side * 0.6, 0.79, 0.072, 0.239, 1.053, claret)
    k.box(0, 4.02 + side * 0.459, 0.79, 0.077, 0.047, 1.08, iron)
    k.at(0, 4.02, 0.79, (side * Math.PI) / 2, () => {
      const lettering = { border: false, height: 0.87 }
      k.sign(0, 0.6, 0.042, 1.01, 0.19, 'CHARLES WELLS', 'transparent', gold, 0, lettering)
      k.sign(0, -0.6, 0.042, 1.01, 0.19, 'RED BULL', 'transparent', gold, 0, lettering)
      const bull: Vec2[] = [
        [-0.39, -0.06],
        [-0.38, 0.15],
        [-0.31, 0.21],
        [0.09, 0.21],
        [0.18, 0.27],
        [0.25, 0.23],
        [0.33, 0.29],
        [0.31, 0.2],
        [0.41, 0.11],
        [0.39, 0.04],
        [0.27, 0.048],
        [0.18, -0.086],
        [0.21, -0.205],
        [0.28, -0.24],
        [0.14, -0.24],
        [0.08, -0.077],
        [-0.15, -0.072],
        [-0.245, -0.16],
        [-0.21, -0.24],
        [-0.32, -0.24],
        [-0.29, -0.045],
        [-0.335, 0.106],
      ]
      cut(
        k,
        bull.map(([x, y]) => [x * side, y]),
        [],
        '#aa3f3c',
        0.012
      )
    })
  }
  // Stand the silhouette on the narrow rail above the name.
  k.box(0, 3.756, 0.79, 0.056, 0.05, 0.85, claret)
  k.box(0, 3.66, 0.79, 0.05, 0.15, 0.24, claret)
  k.cyl(0, 4.86, 0.79, 0.17, 0.17, 0.074, claret, 12, 0, 0, Math.PI / 2)
  k.cyl(0, 4.86, 0.79, 0.082, 0.082, 0.08, gold, 12, 0, 0, Math.PI / 2)
}

function street(k: Kit, w: number) {
  flags(k, w, 1.2)
  lettering(k, 10, 3.87, 3.46, navy)
  k.at(17.06, 0, 0, 0, () => hangingSign(k))
  lantern(k, 12.96, 2.53, 0.48, 1.16)
  // The menu case and short column of lettering flank the main doorway.
  k.box(11.92, 1.46, 0.043, 0.39, 1.02, 0.086, claret)
  for (const y of [1.23, 1.69]) k.box(11.92, y, 0.092, 0.29, 0.39, 0.014, cream)
  board(
    k,
    14.08,
    1.44,
    0.012,
    0.91,
    1.21,
    (c, width, height) => {
      c.fillStyle = navy
      c.font = 'bold ' + height * 0.137 + 'px Georgia,serif'
      const lines = ['CASK ALES', '&', 'BEER', 'GARDEN']
      lines.forEach((text, i) => c.fillText(text, width / 2, height * (0.12 + 0.235 * i), width))
    },
    { clear: true, scale: 210 }
  )
  const yellow = ['#e7c726', '#fde147', '#d3a22a', '#faf7de', '#b8417b']
  const pink = ['#a12156', '#bd338a', '#f27ba3', '#7a2865', '#f0e3e6']
  for (const [i, x] of [3.91, 7.31, 8.91, 10.37, 11.7, 17.96, 18.69].entries()) {
    const y = x > 17 ? 2.43 : 2.27
    const flowers = i % 2 ? yellow : pink
    basket(k, x, y, 0.47, flowers)
    // The summer planting spills below the bowls, especially over the west sash.
    spray(k, x + 0.04, y - 0.04, 0.65, 0.24)
    for (let j = 0; j < 7; j++) {
      const a = i + 2.4 * j
      k.box(
        x + Math.sin(a) * 0.19,
        y - 0.06 + Math.cos(a) * 0.16,
        0.76,
        0.089,
        0.073,
        0.08,
        flowers[j % flowers.length],
        0.54,
        a
      )
    }
  }
  pipe(k, 5.14, -0.09, 5.01)
  pipe(k, w - 0.27, -0.09, 5.35)
}

function frontage(k: Kit, s: Site, a: Vec2, b: Vec2, eaves: number, west: boolean) {
  const upstairs = (west ? [12.83, 15.3, 18.05] : [3, 7]).map((x) =>
    opening(x - a[0], 0.93, west ? 3.29 : 3.06, west ? 5.09 : 4.79, 0.15)
  )
  const downstairs = (west ? [10.95, 15.3, 18.05] : [3, 6.87, 8.9]).map((x) =>
    opening(x - a[0], 1.015, 0.88, 2.36, 0.135)
  )
  const x = west ? 12.78 : 0.82
  const entrance = opening(x - a[0], 1, Math.max(0.12, s.grade(x, front + 0.18) + 0.07), 2.38, 0.18)
  wall(k, s, a, b, { tops: eaves, bands, phase: a[0], ops: [...upstairs, ...downstairs, entrance] }, () => {
    for (const o of [...upstairs, ...downstairs]) {
      sash(k, o, { frame: navy, lights: 3, rows: 2, glass: o.low < 1 ? glass : undefined })
      sill(k, o, navy)
    }
    door(k, entrance, { paint: navy, frame: cream, kind: west ? 'glazed' : 'panels', over: 0.16, glass })
    if (!west) return
    for (const side of [-1, 1]) k.box(entrance.x + side * 0.54, 1.29, 0.034, 0.083, 2.26, 0.075, '#edece7')
    k.box(entrance.x, 2.44, 0.045, 1.23, 0.12, 0.098, '#edece7')
  })
}

// Two adjoining ranges with independent ridges. The east one has the
// lower eaves, the steeper pitch and the higher ridge. Run the back slate
// down to the splayed rear walls, preserving the low return into the yard.
function range(k: Kit, s: Site, west: boolean) {
  const a: Vec2 = [west ? joint : 0, front]
  const b: Vec2 = [west ? s.width : joint, front]
  const split = (p: Vec2, q: Vec2) => meet([joint, 0], [joint, -1], p, q)
  const left = west ? split(s.ring[0], s.ring[7]) : s.ring[4]
  const right = west ? s.ring[7] : split(s.ring[3], s.ring[4])
  const eaves = west ? 5.43 : 5.08,
    high = west ? 6.95 : 7.31,
    run = west ? 2.61 : 3.11,
    paint = coat(west ? slate : 'slate:#60594f')
  const depth = front - run
  const back = ([x, z]: Vec2): Point => [x, high + (z - depth) * (west ? 0.79 : 1.54), z]
  const peak = ([x]: Vec2, [u, v]: Vec2): Point => [x + ((u - x) * run) / (front - v), high, depth]
  const l = peak(a, left),
    r = peak(b, right)
  frontage(k, s, a, b, eaves, west)
  pitch(k, s, a, b, {
    eaves,
    run,
    rise: high - eaves,
    paint,
    trim: iron,
    out: 0.16,
    ends: west ? [0, 0.18] : [0.065, 0],
  })
  slope(k, s, [l, r, back(right), back(left)], paint, eaves)
  ridge(k, l, r, '#585455', 0.076)
  // Party gables follow the two pitches above the service wing.
  const end = (p: Vec2, q: Vec2, outer: boolean, reverse: boolean) => {
    const d = length(p, q)
    const line: Vec2[] = [
      [0, eaves],
      [(run * d) / (front - q[1]), high],
      [d, back(q)[1]],
    ]
    if (reverse) {
      line.reverse()
      for (const point of line) point[0] = d - point[0]
    }
    const finish: Bands = outer && west ? [bands[0], [8, coat('painted:' + claret)]] : bands
    wall(
      k,
      s,
      reverse ? q : p,
      reverse ? p : q,
      {
        tops: line,
        bands: finish,
        base: outer ? undefined : 2.75,
      },
      () => {
        if (!outer) return
        verge(k, line, 0.016, iron, 0.088)
        if (west) lettering(k, 1.93, 4.42, 2.94, cream)
      }
    )
  }
  end(a, left, !west, true)
  end(b, right, west, false)
  const span = length(right, left)
  const lights = [1.8, 4.86, 7.77].map((x) => opening(x, 0.89, 2.94, 3.88))
  wall(
    k,
    s,
    right,
    left,
    {
      tops: [
        [0, back(right)[1]],
        [span, back(left)[1]],
      ],
      bands,
      ops: lights,
    },
    () => {
      for (const o of lights) {
        sash(k, o, { frame: navy })
        sill(k, o, navy)
      }
      pipe(k, 0.18, -0.08, back(right)[1])
    }
  )
}

function serviceWing(k: Kit, s: Site) {
  const [a, b, c, d] = s.ring
  const top = 2.79
  const leaf = opening(1.42, 0.95, 0.13, 2.26)
  wall(k, s, a, b, { tops: top, bands })
  wall(k, s, b, c, { tops: top, bands, ops: [leaf] }, () => door(k, leaf, { paint: navy, kind: 'boards' }))
  wall(k, s, c, d, { tops: top, bands })
  const roof = [a, b, c, d].map(([x, z]): Point => [x, top, z])
  roof.push([a[0], top, d[1]])
  slope(k, s, roof, coat('zinc:#656469'), top)
}

function chimneys(k: Kit) {
  const brick = coat('gault:#94816a:#a79c8b:0.75')
  stack(k, { x: 4.26, z: front - 2.74, wide: 0.69, long: 1.15, low: 6.15, top: 9.27, pots: 1, brick })
  stack(k, {
    x: 13.68,
    z: front - 4.2,
    long: 0.89,
    low: 4.99,
    top: 8.32,
    pots: 1,
    brick,
    clay: '#a7a399',
    tall: 0.11,
  })
  stack(k, { x: 19.5, z: front - 4.17, long: 1.05, low: 4.99, top: 8.29, pots: 0, brick })
  const grey = '#c7c2b7'
  k.cyl(19.5, 8.68, front - 4.17, 0.15, 0.15, 0.71, grey, 8)
  for (const h of [8.82, 8.91, 9]) k.cyl(19.5, h, front - 4.17, 0.18, 0.18, 0.041, iron, 8)
  k.cyl(19.5, 9.07, front - 4.17, 0.14, 0.2, 0.085, grey, 8)
  // Aerial on the high east stack.
  const z = front - 3.34
  k.rod(4.6, 8.54, z, 4.6, 11.68, z, 0.022, iron, 5)
  k.rod(4.6, 11.68, z, 5.49, 11.72, z - 0.37, 0.018, iron, 4)
  for (let i = 0; i < 5; i++) {
    const x = 4.64 + i * 0.18,
      at = z - 0.074 * i
    k.rod(x - 0.06, 11.55, at - 0.11, x + 0.06, 11.87, at + 0.11, 0.011, iron, 4)
  }
}

// White brick screen from the red gable to the first hedge of St Mark's.
// The double gate across the private service drive is closed in both views.
function yard(k: Kit) {
  for (const [a, b] of [
    [0, 1.05],
    [4.15, 6],
  ]) {
    k.box((a + b) / 2, 0.85, -0.098, b - a, 2, 0.184, '#d5d0c4')
    panel(k, a, b, -0.15, 1.85, 0, coat('painted:#efece4'))
    k.box((a + b) / 2, 1.848, -0.095, b - a, 0.048, 0.212, '#d3d0c6')
  }
  const gate = '#3e4751'
  for (const x of [1.05, 2.6, 4.15]) k.box(x, 0.89, -0.09, 0.072, 1.99, 0.148, '#30343a')
  for (const x of [1.825, 3.375]) {
    k.box(x, 0.933, -0.09, 1.5, 1.88, 0.1, gate)
    for (let i = -5; i <= 5; i++) {
      const u = x + i * 0.125
      sheet(k, u - 0.006, u + 0.006, 0, 1.87, -0.035, '#2c323c')
    }
    for (const y of [0.33, 1.57]) k.box(x, y, -0.156, 1.47, 0.107, 0.037, gate)
  }
}

// CAMRA describes the narrow timber-floored bar with four handpumps
// and seating at both ends. Positions and fittings behind the glass are estimates.
function taproom(k: Kit, w: number) {
  const h = 2.57,
    seat = '#783739'
  cornerRoom(
    k,
    [
      [0.16, -0.02],
      [w - 0.16, -0.02],
      [w - 0.16, -4.5],
      [0.16, -4.5],
    ],
    1,
    h,
    '#d0b489',
    'weatheredOak:#815e40'
  )
  k.at(9.04, 0, -2.91, 0, () => pubBar(k, 5.42, '#5a3829', 4))
  for (const [x, z, ale] of [
    [7.92, -2.72, '#a75522'],
    [8.12, -2.65, '#d59134'],
  ] as const) {
    k.cyl(x, 1.065, z, 0.071, 0.071, 0.009, '#d5c8af', 8)
    k.cyl(x, 1.15, z, 0.047, 0.034, 0.162, ale, 8)
    k.cyl(x, 1.239, z, 0.047, 0.047, 0.019, '#fff1d2', 8)
  }
  k.at(4.36, 0, -2.78, -Math.PI / 2, () => hearth(k, h, '#94634b'))
  for (const x of [2.1, 16.68]) k.at(x, 0, -3.59, 0, () => pubSnug(k, seat))
  k.at(16.68, 1.78, -4.44, 0, () => breweryMirror(k, 1.68, 'RED BULL'))
  for (const x of [3, 15.3, 18.05]) {
    k.at(x, 0, -1.36, 0.24, () => roundTable(k, seat))
    pendant(k, x, -1.36, h, '#9c6541')
  }
  for (const x of [6.92, 9.09, 11.14]) pendant(k, x, -2.48, h, '#314944')
}

export default {
  id: 'w174752202',
  name: 'The Red Bull',
  aliases: ['Red Bull Newnham', '11 Barton Road'],
  view: [-605.2, 813.72, -604.94, 826.76, 2.74],
  eaves: 5.43,
  roofRise: 1.88,
  wall: 'render:' + cream,
  roof: slate,
  mass(k, building) {
    if (building.points.length !== 8) return false
    onFront(k, building, 5, (s) => {
      range(k, s, false)
      range(k, s, true)
      serviceWing(k, s)
      chimneys(k)
      k.at(0, 0, front, 0, () => street(k, s.width))
      k.at(s.width, 0, front, 0, () => yard(k))
      k.at(0, 0.15, front, 0, () => taproom(k, s.width))
    })
    return true
  },
} satisfies BuildingDetail
