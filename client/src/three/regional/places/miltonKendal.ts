import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { busMarking } from '../busMarking'
import { signal } from '../coleridgeRoadParts'
import { zebra } from '../graftonFittingsParts'
import { busShelter, busStop } from '../huntingdonFurniture'
import { conifer } from '../jesusGarden'
import { offsetAt, type Offsets } from '../laidStreet'
import { cycle } from '../madingleyFurniture'
import { blisters, dropped, kerb, low, strip as band, stripe } from '../madingleyRoad'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { along, boardFence, hedge, lampColumn, pave, shrub } from '../placeParts'
import { strip } from '../ruralParts'
import { stand, yellow } from '../yardParts'
import {
  at,
  cars,
  end,
  frontage,
  heads,
  lamps,
  pines,
  screen,
  shelterWidth,
  start,
  stations,
  stops,
  topiary,
  yaw,
} from './plans/miltonKendal'

const asphalt = 'asphalt:#737270',
  walk = 'asphalt:#83817e',
  red = 'asphalt:#ad7d71'
const pale = 'concrete:#c6beb1',
  buff = 'tactile:#c7ab7b',
  white = 'marking:#e4e1d6'

// October 2026, w53019935. Two northbound lanes, one for buses,
// and a single inbound lane. Taper into the neighbouring roads and
// fit the kerbs inside the existing trees and the two new platforms.
const left: Offsets = [
  [start, -4],
  [-144, -3.731],
  [-3, -3.65],
  [22, -3.208],
  [49, -3.208],
  [66, -3.577],
  [188, -3.753],
  [end, -4],
]
const right: Offsets = [
  [start, 4],
  [-146, 5.426],
  [-9, 5.427],
  [24, 5.216],
  [50, 5.216],
  [84, 5.106],
  [188, 5.106],
  [end, 4],
]
const west = (s: number) => offsetAt(left, s)
const east = (s: number) => offsetAt(right, s)
const lane = (s: number) => west(s) + (east(s) - west(s)) / 3

const ribbon: Place['ribbon'] = (k, f, i, section) => {
  if (f.id === 'w53019935') {
    const a = stations[i],
      b = stations[i + 1]
    const cuts = [
      a,
      ...[...left, ...right]
        .map(([s]) => s)
        .filter((s) => s > a && s < b)
        .sort((u, v) => u - v),
      b,
    ]
    for (let j = 1; j < cuts.length; j++) {
      const l = cuts[j - 1],
        r = cuts[j]
      if (l === r) continue
      // Keep clear of the ordinary side-street ribbons at -9 mm.
      strip(
        k,
        section,
        [west(l), west(r)],
        [east(l), east(r)],
        asphalt,
        -0.005,
        (l - a) / (b - a),
        (r - a) / (b - a)
      )
    }
    return
  }
  if (f.id === 'w1327354580') {
    strip(k, section, -1.627, 1.627, asphalt, -0.008)
    return
  }
  // Both directions have a 1.5 m strip on the road side of
  // a separate asphalt footway. Narrow the walk only at Woodhead.
  const woodhead = f.id === 'w1030470686' && i >= 2 && i <= 6
  strip(k, section, woodhead ? -1.649 : -2.102, -0.294, walk, -0.004)
  strip(k, section, -0.294, -0.184, pale, -0.002)
  strip(k, section, -0.184, 1.316, red, -0.003)
  strip(k, section, 1.316, 1.413, pale, -0.004)
}

function line(a: number, b: number, off: (s: number) => number) {
  const n = Math.max(1, Math.ceil((b - a) / 4))
  return Array.from({ length: n + 1 }, (_, i) => {
    const s = a + ((b - a) * i) / n
    return at(s, off(s))
  })
}
function pad(k: Kit, a: number, b: number, r: number, t: number, y: number, finish: string) {
  pave(k, [at(a, r), at(a, t), at(b, t), at(b, r)], y, finish)
}

function roadEdges(k: Kit) {
  terrain(k, () => {
    // At the north end retain the surveyed red track at Ramsden
    // Square and pick out the adjacent footway within its corridor.
    const course = [
      [1773.4, -2487],
      [1806.8, -2516.6],
      [1856, -2564.7],
    ] as Vec2[]
    band(k, course, -2.006, -0.161, -0.006, -0.006, walk)
    band(k, course, -0.161, -0.05, -0.003, -0.003, pale)
    for (const [side, spans] of [
      [
        -1,
        [
          [start, -79.727],
          [-68.311, 69.82],
          [75.806, end],
        ],
      ],
      [
        1,
        [
          [start, -18.086],
          [-11.849, 138.905],
          [144.919, end],
        ],
      ],
    ] as const) {
      const edge = side < 0 ? west : east
      for (const [from, to] of spans) {
        const edgeLine = line(from, to, edge)
        const drops = [0, side < 0 ? 36.1 : 42.76]
          .filter((s) => s >= from && s <= to)
          .map((s) => at(s, edge(s)))
        kerb(k, low(dropped(edgeLine, drops), 0.531), side)
      }
    }
    for (const [from, to] of [
      [start + 3, -4.2],
      [5.29, end - 2],
    ])
      stripe(
        k,
        line(from, to, (s) => (east(s) * 2 + west(s)) / 3),
        0,
        0.103,
        white,
        1.813,
        4.217
      )
    for (const [from, to, open] of [
      [start + 9, -82, 0],
      [-82, -65, 1],
      [-65, -5, 0],
      [5, 63, 0],
      [63, 82, 1],
      [82, 187, 0],
    ])
      stripe(k, line(from, to, lane), 0, 0.172, white, open * 1.744, open * 1.229)
    for (const [from, to] of [
      [start, -80.2],
      [-68.1, -1.95],
      [1.95, 26.99],
      [45.12, 69.81],
      [75.86, end],
    ])
      for (const inset of [0.209, 0.351]) stripe(k, line(from, to, west), inset, 0.055, yellow)
  })
}

// The raised side-street tables are listed as complete in the May
// 2024 GCP update. Pictograms, flush kerbs and tactile blisters are
// mapped on all three. Leave the footway continuous past each mouth.
function table(k: Kit, s: number, r: number) {
  const side = Math.sign(r)
  const a = side < 0 ? west(s) : east(s),
    b = r + side * 2.286
  pad(k, s - 3.173, s + 3.173, a, b, -0.007, 'herringbone:#b4ada0')
  terrain(k, () => {
    stripe(k, [at(s - 2.886, a + side * 0.339), at(s + 2.886, a + side * 0.339)], 0, 0.118, white, 0.412, 0.359)
    stripe(k, [at(s - 2.886, b + side * 0.135), at(s + 2.886, b + side * 0.135)], 0, 0.119, white, 0.436, 0.321)
    for (const dir of [-1, 1]) {
      const x = s + dir * 3.286
      blisters(k, at(x, r + side * 0.312), at(x, r + side * 2.016), -side * dir * 0.571, buff)
    }
    for (const u of [-5.202, 0, 5.202]) cycle(k, ...at(s + u, r - side * 0.562), yaw(s) - (side * Math.PI) / 2)
  })
}

function crossing(k: Kit) {
  // Traffic lights on Milton Road, zebra markings over the two
  // cycle tracks. The tactile cuts by the bus stops have no stripes.
  for (const side of [-1, 1]) {
    const r = side < 0 ? -7.931 : 8.496,
      edge = side < 0 ? west(0) : east(0)
    pad(k, -2.236, 2.236, edge, r - side * 1.281, -0.006, 'flags:#b8afa1')
    zebra(k, at(0.07, r - side * 1.525), at(0.07, r + side * 0.342), 2.388, 0.014)
    terrain(k, () => {
      blisters(k, at(-1.358, edge + side * 0.171), at(1.456, edge + side * 0.171), side * 0.879)
      blisters(k, at(-1.172, r + side * 0.428), at(1.343, r + side * 0.428), side * 0.626, buff)
      blisters(k, at(-1.172, r - side * 1.557), at(1.343, r - side * 1.557), -side * 0.531, buff)
      stripe(k, [at(side * 1.492, west(0)), at(side * 1.492, east(0))], 0, 0.117, white, 0.118, 0.466)
    })
  }
  terrain(k, () => {
    stripe(k, [at(-3.091, west(-3)), at(-3.091, 2.329)], 0, 0.218, white)
    stripe(k, [at(3.188, 2.383), at(3.188, east(3.188))], 0, 0.218, white)
  })
  for (const [s, r] of heads) signal(k, at(s, r), [yaw(s) + (Math.sign(r) * Math.PI) / 2], true)
}

// GCP lists both stops as open in May 2024. The crossed paths have
// buff blister paving, unlike the marked zebras at the road crossing.
function platform(k: Kit, s: (typeof stops)[number]) {
  const side = Math.sign(s.off),
    edge = s.off < 0 ? west : east,
    front = s.cycle - side * 1.297
  const a = s.off < 0 ? 32.79 : 32.51,
    b = s.off < 0 ? 45.29 : 46.01
  pad(k, a, b, edge(s.flag), front, -0.006, 'flags:#b2afa4')
  terrain(k, () => {
    for (const [x, d] of [
      [front - side * 0.097, -side * 0.603],
      [s.cycle + side * 0.389, side * 0.601],
    ])
      blisters(k, at(s.crossing - 1.005, x), at(s.crossing + 1.006, x), d, buff)
    const from = s.off < 0 ? 27.688 : 33.377,
      to = s.off < 0 ? 44.776 : 49.88
    const course = line(from, to, edge)
    stripe(k, course, -side * 0.21, 0.194, yellow)
    stripe(k, course, -side * 2.765, 0.11, yellow, 0.962, 0.939)
    for (const u of [from, to])
      stripe(k, [at(u, edge(u) - side * 0.199), at(u, edge(u) - side * 2.765)], 0, 0.111, yellow, 0.493, 0.327)
    busMarking(k, (x, y) => at(s.flag - side * x, edge(s.flag) - side * (1.482 + y)), yellow)
  })
  stand(k, s.location, s.angle, () => {
    busShelter(k, shelterWidth, s.d)
    const lip = s.d / 2 + 0.168
    k.box(0, 2.337, lip, shelterWidth + 0.158, 0.167, 0.047, 'metal:#2c5144')
    k.sign(0, 2.337, lip + 0.025, 1.579, 0.149, 'Kendal Way', '#2c5144', '#f5f4eb', 0, {
      weight: 580,
      border: false,
    })
  })
  stand(k, s.point, yaw(s.flag) + (side * Math.PI) / 2, () => busStop(k))
}

function gardens(k: Kit) {
  pad(k, 25.699, 34.79, -18.805, -10.894, -0.014, 'herringbone:#aa8171')
  pad(k, 34.79, 45.307, -18.685, -10.882, -0.016, 'aggregate:#a28870')
  pad(k, 120.124, 129.546, -20.738, -10.358, -0.027, 'asphalt:#928a7b')
  pad(k, 135.951, 139.519, -19.224, -10.228, -0.019, 'herringbone:#ae9377')
  // Drives are flush across the kerbside verge. Leave both cycle
  // and pedestrian surfaces uninterrupted. Allow the mapped access
  // ways to pass through the frontages on the Cook Close approach.
  for (const [s, w] of [
    [17.21, 2.888],
    [30.18, 5.654],
    [42.859, 3.191],
    [47.62, 2.457],
    [64.104, 2.752],
    [81.455, 3.261],
    [93.543, 2.967],
    [100.819, 2.597],
    [138.069, 2.893],
  ])
    pad(k, s - w / 2, s + w / 2, west(s), -11.08, -0.021, 'asphalt:#908b82')
  for (const [i, l] of frontage.entries())
    along(k, l, 5.61, (w) => {
      const h = i ? 0.792 : 0.71
      k.box(0, h * 0.5 - 0.051, 0, w, h + 0.076, 0.235, 'gault:#b09474')
      k.box(0, h - 0.146, 0, w + 0.016, 0.086, 0.251, 'brick:#655343')
      k.box(0, h + 0.011, 0, w + 0.027, 0.052, 0.271, 'stone:#8a7664')
      for (const x of [-w / 2, w / 2]) {
        k.box(x, h / 2, 0, 0.324, h + 0.087, 0.313, 'gault:#b49876')
        k.box(x, h + 0.091, 0, 0.368, 0.101, 0.367, 'brick:#604b3b')
      }
    })
  hedge(k, topiary, 2.357, 1.093, '#456231')
  boardFence(k, screen, 1.796, '#7c6251')
  for (const [i, p] of pines.entries())
    conifer(k, ...p, i ? 3.416 : 2.971, i ? 1.106 : 1.742, 5972193 + i, false, '#354d35')
  for (const [u, v, h] of [
    [38.494, -12.456, 1.429],
    [44.676, -13.394, 1.732],
    [46.723, -13.661, 2.271],
    [51.358, -12.784, 1.825],
    [95.282, -13.574, 1.65],
    [131.648, -15.816, 1.487],
    [134.696, -14.431, 1.336],
  ])
    shrub(k, ...at(u, v), h, '#4c673f')
  for (const car of cars) parkedCar(k, car)
}

export default {
  ribbon,
  *paint(k) {
    roadEdges(k)
    yield
    crossing(k)
    terrain(k, () => {
      for (const s of [-133.284, -44.871, 12.006, 56.616, 91.481, 157.711])
        busMarking(k, (u, v) => at(s + u, (lane(s) + west(s)) / 2 + v), white, true)
    })
    yield
    for (const [s, r] of [
      [-14.973, 8.77],
      [72.923, -7.654],
      [141.817, 9.369],
    ]) {
      table(k, s, r)
      yield
    }
    for (const stop of stops) {
      platform(k, stop)
      yield
    }
    for (const [s, r] of lamps) lampColumn(k, ...at(s, r), yaw(s) + (r > 0 ? Math.PI : 0), 7.8)
    yield
    gardens(k)
  },
} satisfies Place
