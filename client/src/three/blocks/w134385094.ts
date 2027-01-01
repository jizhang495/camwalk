import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, flat, panel } from '../regional/homeFinish'
import {
  board,
  door,
  eavesBoard,
  lights,
  onFront,
  opening,
  pipe,
  ridge,
  sill,
  slope,
  stack,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { pave } from '../regional/placeParts'
import { lid, soffit } from '../regional/sturtonParts'
import { moonRooms } from './blueMoonRooms'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// Norfolk Street is the short asymmetric gable. The three separate name
// boards run down Staffordshire Street. Retain the banners from the site
// record. Heights, roof depth, service yard and back are estimates.
// https://www.geograph.org.uk/photo/7845086 (N Chadwick, July 2023)
// https://www.geograph.org.uk/photo/7445862 (John Sutton, April 2023)
// https://www.geograph.org.uk/photo/8390123 (Mr Addlepated, August 2026)
const white = '#eeeadd'
const joinery = '#193475'
const iron = 'metal:#242637'
const blue = '#263160'
const brick = coat('gault:#a98451:#b39f78:0.82')
const slate = coat('slate:#55565b')
const bands: Bands = [[99, brick]]
const high = 5.38,
  low = 3.08,
  peak = 7.58,
  apex = 3.815

function chalk(k: Kit, x: number, w: number, decorated = false) {
  k.box(x, 1.636, 0.068, w, 1.06, 0.136, '#654233')
  k.box(x, 1.636, 0.144, w - 0.09, 0.969, 0.02, '#242b2b')
  for (const s of [-1, 1]) {
    const u = x + s * 0.233 * w
    k.box(u, 2.259, 0.155, 0.07, 0.07, 0.31, iron)
    k.box(u, 2.219, 0.3, 0.21, 0.106, 0.11, iron, -0.25)
    if (decorated) continue
    // No act names or prices inferred from the photographs.
    for (const i of [0, 2, 3, 4, 5, 6]) {
      const length = i === 0 ? w * 0.338 : w * (0.19 + ((i + s) % 3) * 0.056)
      k.box(u, 1.99 - 0.113 * i, 0.16, length, i ? 0.018 : 0.046, 0.009, i === 0 ? '#d7ad70' : '#c7c4b1')
    }
  }
  if (!decorated) return
  board(k, x, 1.636, 0.157, w - 0.09, 0.97, (c, width, height) => {
    c.scale(width / 480, height / 240)
    c.fillStyle = '#282932'
    c.fillRect(0, 0, 480, 240)
    c.fillStyle = c.strokeStyle = '#d4d1be'
    c.lineWidth = 2
    c.strokeRect(8, 8, 464, 224)
    c.strokeRect(14, 14, 452, 212)
    c.font = 'bold 18px Georgia, serif'
    c.fillText('THE BLUE MOON', 240, 32)
    for (const side of [-1, 1]) {
      const u = 240 + 166 * side
      for (let i = 0; i < 6; i++) {
        const span = i % 3 === 0 ? 72 : 54
        c.fillRect(u - span / 2, 56 + i * 24, span, i % 3 === 0 ? 5 : 2.5)
        c.fillRect(u - 25, 66 + i * 24, 50, 2)
      }
      c.fillRect(u - 42, 31, 84, 2)
      c.fillRect(u - 42, 207, 84, 2)
    }
    c.beginPath()
    c.arc(239, 132, 54, 0, Math.PI * 2)
    c.stroke()
    c.beginPath()
    c.arc(229, 128, 27, 0.795, Math.PI * 2 - 0.795)
    c.arc(254, 128, 20, 4.418, 1.866, true)
    c.fill()
    for (let j = 0; j < 24; j++) {
      const a = (j * Math.PI) / 12
      c.beginPath()
      c.moveTo(239 + Math.cos(a) * 59, 132 + Math.sin(a) * 59)
      c.lineTo(239 + Math.cos(a) * 75, 132 + Math.sin(a) * 75)
      c.stroke()
    }
    c.fillText('LIVE MUSIC', 239, 214)
  })
}

function lattice(k: Kit, o: Opening, cols: number) {
  lights(k, o, { frame: white, parts: cols, bars: 3, glass: clearPane })
  k.box(o.x, (o.low + o.top) / 2, 0.059 - o.deep, 0.078, o.top - o.low, 0.089, white)
}

// Painted night sky and small lunar disc, with all type confined to boards.
function moon(k: Kit, x: number, y: number, z: number, r: number) {
  k.cyl(x, y, z, r, r, 0.026, '#a7b8df', 18, Math.PI / 2)
  for (const [dx, dy, s] of [
    [-0.44, 0.27, 0.34],
    [0.42, 0.09, 0.41],
    [0.12, -0.51, 0.21],
  ])
    k.cyl(x + r * dx, y + dy * r, z + 0.019, r * s, r * s, 0.014, '#7083ad', 8, Math.PI / 2)
}

// The older vertical sign has gone. Keep its two lights, fixing bars and
// stays over the exposed brick of the projecting upper bay.
function oriel(k: Kit, s: Site) {
  const left = 1.684,
    right = 6.498,
    out = 0.91,
    base = 3.115
  const leftTop = high + ((peak - high) * left) / apex
  const rightTop = peak - ((peak - low) * (right - apex)) / (s.width - apex)
  const line: Vec2[] = [
    [left, leftTop],
    [apex, peak],
    [right, rightTop],
  ]
  wall(k, s, [left, out], [right, out], {
    base,
    bands,
    phase: left,
    tops: line.map(([x, y]) => [x - left, y]),
  })
  const flank = opening(out / 2, 0.668, 3.218, 5.929, 0.105)
  const window = () => lights(k, flank, { parts: 1, transom: 4.91, frame: white })
  wall(k, s, [left, 0], [left, out], { base, bands, tops: leftTop, ops: [flank] }, window)
  wall(k, s, [right, out], [right, 0], { base, bands, tops: rightTop, ops: [flank] }, window)
  k.box((left + right) / 2, 3.018, out / 2, right - left, 0.196, out + 0.035, '#95826a')
  for (const [x, y] of [line[0], line[2]])
    slope(
      k,
      s,
      [
        [x, y, 0.18],
        [apex, peak, 0.18],
        [apex, peak, out + 0.038],
        [x, y, out + 0.038],
      ],
      slate,
      y
    )
  verge(k, line, out + 0.016, iron, 0.049)
  for (const x of [3.344, 4.336]) {
    k.box(x, 6.726, out + 0.245, 0.052, 0.052, 0.492, iron)
    k.box(x, 6.67, out + 0.476, 0.225, 0.145, 0.18, iron, -0.28)
    k.box(x, 6.605, out + 0.491, 0.174, 0.025, 0.11, '#b1ac8e', -0.28)
  }
  for (const y of [3.853, 6.742]) k.box(3.89, y, out + 0.021, y < 4 ? 4.217 : 1.32, 0.021, 0.044, '#544636')
  for (const x of [2.413, 6.145]) {
    k.rod(x, 3.866, out, x - 0.18, 3.623, out + 0.187, 0.016, iron, 5)
    k.rod(x - 0.18, 3.623, out + 0.187, x - 0.18, 3.547, out, 0.016, iron, 5)
  }
  k.rod(2.016, 3.89, out, 2.016, 4.382, out + 0.204, 0.024, iron, 6)
  k.cyl(2.012, 4.438, out + 0.222, 0.245, 0.213, 0.048, 'metal:#bfb8ab', 14, 1.113, -0.245)
  k.rod(2.015, 4.281, out + 0.254, 1.924, 4.423, out + 0.462, 0.021, iron, 5)
}

function hangingSign(k: Kit) {
  // Bracket on the brick at the corner. The sign faces down both streets.
  k.rod(0.423, 4.98, 0.011, -0.662, 4.98, 0.77, 0.027, iron, 6)
  k.rod(0.423, 4.841, 0.011, -0.116, 4.981, 0.389, 0.018, iron, 5)
  k.at(-0.352, 4.318, 0.555, 0.612, () => {
    for (const side of [-1, 1]) k.box(side * 0.233, 0.601, 0, 0.04, 0.149, 0.037, iron)
    k.box(0, 0, 0, 0.776, 1.093, 0.063, blue)
    for (const turn of [0, Math.PI])
      k.at(0, 0, 0, turn, () => {
        moon(k, 0, -0.034, 0.052, 0.201)
        k.sign(0, 0.323, 0.036, 0.717, 0.145, 'THE BLUE MOON', blue, white)
        k.sign(0, -0.458, 0.036, 0.768, 0.17, 'FREE HOUSE', white, blue)
      })
  })
}

function norfolk(k: Kit, s: Site) {
  const [a, b] = s.ring
  const floor = s.grade(1.208, 0.24) + 0.065
  const entry = opening(1.208, 0.935, floor, 2.79, 0.35)
  const snug = opening(4.21, 3.89, 1.267, 2.89, 0.18)
  const corner = opening(10.76, 3.08, 1.015, 2.435, 0.064)
  const recess = opening(1.203, 0.902, 2.795, 5.54, 0.584, '#554d42')
  const tops: Vec2[] = [
    [0, high],
    [apex, peak],
    [s.width, low],
  ]
  wall(k, s, a, b, { tops, bands, ops: [entry, snug, corner, recess] }, () => {
    door(k, entry, { frame: joinery, paint: joinery, over: 0.6, kind: 'glazed', glass: clearPane })
    k.box(recess.x, 4.171, -0.592, recess.w, 2.749, 0.04, '#282636')
    k.box(recess.x, 3.089, -0.057, recess.w, 0.121, 0.381, '#71645b')
    k.box(recess.x, 3.539, -0.062, recess.w, 0.807, 0.098, blue)
    k.box(recess.x, 3.96, -0.061, recess.w, 0.055, 0.129, iron)
    lattice(k, snug, 10)
    k.box(4.21, 2.446, -0.064, 3.9, 0.129, 0.174, white)
    sill(k, snug, '#594338', 0.18, 0.146, 0.068)
    for (const x of [3.208, 5.206]) {
      k.box(x, 2.221, -0.079, 0.021, 0.332, 0.021, white)
      k.box(x, 2.249, -0.061, 0.147, 0.023, 0.033, white)
    }
    lattice(k, corner, 8)
    sill(k, corner, white, 0.086, 0.092, 0.02)
    const lining = coat('board:#e1ded4')
    panel(k, 9.22, 12.3, 0.129, 0.949, 0.012, lining)
    for (const x of [9.252, 10.142, 12.27]) k.box(x, 0.536, 0.034, 0.073, 0.853, 0.063, white)
    k.box(10.76, 0.142, 0.034, 3.13, 0.1, 0.085, white)
    const roofAt = (x: number) => peak - ((peak - low) * (x - apex)) / (s.width - apex)
    for (let x = 9.27; x < 12.3; x += 0.101) {
      const top = roofAt(x)
      k.box(x, (2.435 + top) / 2, 0.018, 0.099, top - 2.435, 0.05, white)
    }
    chalk(k, 7.89, 1.98, true)
    k.box(7.89, 2.483, 0.061, 0.319, 0.286, 0.124, iron)
    for (let i = 0; i < 4; i++) k.box(7.89, 2.405 + 0.052 * i, 0.128, 0.256, 0.019, 0.022, '#483f3b')
    k.box(7.949, 2.328, 0.067, 2.521, 0.026, 0.042, iron)
    pipe(k, 6.7, 0.015, 3.17, 0.068)
    verge(k, tops, 0.094, white, 0.16, 0.189)
    oriel(k, s)
    hangingSign(k)
  })
}

function staffordshire(k: Kit, s: Site) {
  const [a, , , , e] = s.ring
  const w = Math.hypot(a[0] - e[0], a[1] - e[1])
  const bay = w / 3
  const entrances = [opening(4.16, 1.025, 0.064, 2.277), opening(11.965, 1.742, 0.064, 2.277)]
  const upper = [0, 1, 2].map((i) => opening((i + 0.5) * bay, bay - 1.015, 3.234, 5.076, 0.224))
  wall(k, s, e, a, { tops: high, bands, ops: [...entrances, ...upper] }, () => {
    for (const [i, o] of entrances.entries()) {
      const leaves = i + 1
      const w = o.w / leaves
      for (let j = 0; j < leaves; j++) {
        const paint = j === leaves - 1 ? joinery : white
        door(
          k,
          { ...o, x: o.x + w * (j + 0.5 - leaves / 2), w },
          {
            paint,
            frame: paint,
            kind: 'glazed',
            glass: clearPane,
            step: false,
          }
        )
      }
      k.box(o.x, 0.006, 0.031, o.w + 0.1, 0.12, 0.27, '#aca598')
    }
    for (const [i, o] of upper.entries()) {
      const x = o.x
      lights(k, o, { frame: white, parts: 3, transom: 4.673 })
      k.box(x, 2.552, 0.121, bay - 0.578, 0.481, 0.26, joinery)
      k.box(x, 3.012, 0.125, bay - 0.545, 0.304, 0.266, white)
      k.box(x, 3.596, 0.196, bay - 0.566, 0.82, 0.146, joinery)
      k.box(x, 3.596, 0.271, bay - 0.854, 0.579, 0.048, blue)
      k.sign(x + (1 - i) * 1.24, 3.596, 0.301, 1.89, 0.458, ['THE', 'BLUE', 'MOON'][i], blue, white, 0, {
        border: false,
        weight: 800,
      })
      if (i !== 1) moon(k, x + (i - 1) * 1.966, 3.596, 0.312, 0.207)
    }
    for (const x of [0.234, bay, 2 * bay, w - 0.234]) {
      k.box(x, high / 2, 0.113, 0.468, high, 0.226, brick.tint)
      panel(k, x - 0.234, x + 0.234, 0.001, high, 0.236, brick)
    }
    for (const x of [0.53, bay * 2 - 0.32, w - 0.53]) pipe(k, x, 0, high, 0.114)
    chalk(k, 1.973, 2.243)
    chalk(k, 14.396, 2.115)
    k.box(w / 2, 0.724, 0.051, bay - 0.531, 0.225, 0.106, joinery)
    // Carmen's Pizzas took the kitchen in September 2026. No current
    // photograph of this panel, so keep the offer without an operator logo.
    // https://cambridge.pub/blue-moon/
    k.sign(w / 2, 1.53, 0.064, 1.052, 0.721, 'PIZZA', '#2868a9', white, 0, { weight: 800 })
    // Pride banners draped over the middle balcony rail.
    k.box(w / 2, 3.153, 0.332, 3.256, 0.085, 0.623, iron)
    const banner = (x: number, colours: string[]) => {
      const h = 0.873 / colours.length
      colours.forEach((colour, i) => k.box(x, 3.134 - h * (i + 0.5), 0.627, 1.437, h, 0.018, colour))
    }
    banner(w / 2 - 0.76, ['#cc413b', '#e68d3b', '#f3d85d', '#48925a', '#3556a2', '#653884'])
    banner(w / 2 + 0.76, ['#70c9e7', '#eba6bd', '#fffaf3', '#eba6bd', '#70c9e7'])
  })
  eavesBoard(k, e, a, high, { trim: white, gutter: iron, drop: 0.085 })
}

function back(k: Kit, s: Site) {
  const [, b, c, d, e] = s.ring
  const end: Vec2 = [b[0] + ((c[0] - b[0]) * e[1]) / c[1], e[1]]
  const light = opening(5.92, 1.24, 2.194, 2.728)
  const yard = opening(9.085, 1.064, 0.079, 2.23)
  const store = opening(18.62, 2.68, 0.027, 2.56)
  wall(k, s, b, c, { tops: low, bands, ops: [light, yard, store] }, () => {
    lights(k, light, { parts: 2, glass: clearPane })
    door(k, yard, { frame: white, paint: white, kind: 'glazed', glass: clearPane })
    door(k, store, { frame: joinery, paint: joinery, kind: 'boards' })
    for (const x of [0.17, 8.087, 15.228]) pipe(k, x, 0, low, 0.071)
  })
  eavesBoard(k, b, c, low, { trim: white, gutter: iron, drop: 0.086 })
  wall(k, s, c, d, { tops: low, bands })
  const wing = [1.222, 3.688, 6.155].map((x) => opening(x, 1.934, 0.622, 2.796, 0.107))
  wall(k, s, d, e, { tops: low, bands, ops: wing }, () => {
    for (const o of wing) {
      lattice(k, o, 5)
      sill(k, o, white)
    }
  })
  lid(k, [c, d, e, end], low)
  const crest = apex + e[0]
  wall(k, s, end, e, {
    base: low,
    tops: [
      [0, low],
      [end[0] - crest, peak],
      [end[0] - e[0], high],
    ],
    bands,
  })
  const z = e[1] - 0.17
  slope(
    k,
    s,
    [
      [-0.23, high - 0.119, 0.18],
      [apex, peak, 0.18],
      [crest, peak, z],
      [e[0] - 0.23, high - 0.119, z],
    ],
    slate,
    high
  )
  // The two eaves converge. Split the long, slightly twisted pitch
  // along its diagonal to keep the slate courses on their planes.
  const right = end[0] + 0.23
  slope(
    k,
    s,
    [
      [apex, peak, 0.18],
      [s.width + 0.23, low - 0.095, 0.18],
      [right, low - 0.095, z],
    ],
    slate,
    low
  )
  slope(
    k,
    s,
    [
      [apex, peak, 0.18],
      [right, low - 0.095, z],
      [crest, peak, z],
    ],
    slate,
    low
  )
  ridge(k, [apex, peak, 0.18], [crest, peak, z])
  stack(k, { x: 10.919, z: -10.226, wide: 0.93, long: 1.664, low: 3.61, top: 6.765, pots: 0, brick })
}

// Continue the existing footways across the bare ground left between
// their back edges and the walls. Stop at the service lane to the east.
function forecourt(k: Kit, s: Site) {
  if (k.scope !== 'district') return
  const [corner, end, , , rear] = s.ring
  const turn = s.local([1295.02, -82.34])
  const uv = ([x, z]: Vec2): Vec2 => [x * 0.75, z * 0.75]
  pave(
    k,
    [rear, s.local([1297.02, -99.61]), s.local([1296.08, -90.431]), turn, corner],
    0.008,
    'flags:#b8a78d',
    uv
  )
  pave(
    k,
    [corner, turn, s.local([1306.98, -79.52]), s.local([1314.02, -78.21]), end],
    0.008,
    'flags:#b8a78d',
    uv
  )
}

export default {
  id: 'w134385094',
  name: 'The Blue Moon',
  view: [1305.1, -75.65, 1308.9, -85.02, 2.9],
  mass(k, building) {
    onFront(k, building, 0, (s) => {
      forecourt(k, s)
      norfolk(k, s)
      staffordshire(k, s)
      back(k, s)
      // Take the changing width of both rooms from the surveyed walls.
      lid(k, s.ring, 0.064, flat('#81634d'))
      soffit(k, s.ring, 3.064, flat('#c9b397'))
      k.at(s.width / 2, 0.064, 0, 0, () => moonRooms(k))
    })
    return true
  },
} satisfies BuildingDetail
