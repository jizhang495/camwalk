import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { busMarking } from '../busMarking'
import { parkBin, shelter, signal } from '../coleridgeRoadParts'
import { edge, offsetAt, type Offsets, type Ruler } from '../laidStreet'
import { dashes, twenty, zebra } from '../laidPavement'
import { busStop, cycle } from '../madingleyFurniture'
import { blisters, dropped, kerb, low, strip, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { lampColumn, pave, shrub } from '../placeParts'
import { aschamBin, city, crossings, lamps, signals, stops, union } from './plans/miltonTracks'

// December 2026 mapped tracks and boarding islands around Highworth.
// Use the completed Copenhagen crossing elsewhere on the same road to
// estimate the paver colours, tactile strips, beds and white arrows.
// https://www.greatercambridge.org.uk/asset-library/Sustainable-Transport/Other-Transport-Schemes/Milton-Road/Milton-Rd-Copenhagen-corssings-completed.xb143a4a9.jpg
// https://content.govdelivery.com/accounts/UKGCP/bulletins/38db6bb
// https://www.greatercambridge.org.uk/news/milton-road-update-september-2024
const white = 'marking:#e1ded4',
  yellow = 'marking:#d4b566',
  stone = 'pavement:#c3bfb5',
  charcoal = 'asphalt:#888782'
type Side = -1 | 1
type Verge = {
  side: Side
  // Offset of the road kerb, then the centre of the segregated track.
  kerbLine: Offsets
  track: Offsets
  gaps: number[]
  beds: Vec2[]
  arrows: number[]
}

const south: Verge[] = [
  {
    side: -1,
    kerbLine: [
      [0, -4.38],
      [12, -3.57],
      [46, -3.45],
      [91, -3.54],
      [118, -3.56],
      [165, -3.94],
      [184, -3.87],
      [201, -3.75],
      [222.44, -4],
    ],
    track: [
      [-1.44, -7.01],
      [65.4, -7.46],
      [95, -7.86],
      [112, -8.51],
      [135, -8.37],
      [178.36, -8.78],
      [201.13, -8.96],
      [214.66, -8.39],
    ],
    gaps: [0, 14.1, 25.9, 33, 43.8, 53.7, 63, 70, 80.7, 97.5, 107.7, 120.6, 134.6, 146.8, 156.5, 201, 222],
    beds: [
      [1.67, 9.4],
      [17.7, 24.1],
      [36.1, 41.9],
      [48.1, 51.3],
      [72.4, 77.2],
      [85.2, 95.4],
      [110.8, 117.4],
      [127.45, 132.26],
      [138.67, 143.2],
      [184.4, 195.2],
    ],
    arrows: [18, 60.6, 93.7, 135.2, 159, 188.8],
  },
  {
    side: 1,
    kerbLine: [
      [0, 4.38],
      [10, 3.67],
      [73, 3.51],
      [95, 3.68],
      [136, 3.62],
      [167, 3.47],
      [201, 3.86],
      [222.44, 4],
    ],
    track: [
      [-1.53, 7.77],
      [23, 8.17],
      [73.7, 8.61],
      [98.89, 8.43],
      [133.4, 8.16],
      [173, 7.74],
      [200.67, 7.33],
      [213.08, 7.4],
    ],
    gaps: [0, 8, 21.3, 33.6, 47.7, 60.1, 74, 84, 98.8, 117.5, 142.1, 163.9, 173.51, 201, 213, 222],
    beds: [
      [11.3, 16.5],
      [24, 30.1],
      [37.1, 43.5],
      [52, 58.3],
      [63.8, 69.3],
      [77.4, 81.1],
      [87.7, 91.1],
      [106.4, 113.2],
      [145.6, 158.2],
      [181.8, 193.7],
    ],
    arrows: [10.2, 45.8, 79.3, 113.5, 122.2, 158.7, 188.4],
  },
]
const north: Verge[] = [
  {
    side: -1,
    kerbLine: [
      [0, -4.76],
      [12, -3.89],
      [37, -3.45],
      [71, -3.39],
      [88, -3.47],
      [130, -3.56],
      [157, -3.67],
      [190, -4.51],
      [205, -4],
    ],
    track: [
      [1, -7.84],
      [8.57, -6.03],
      [31.78, -4.83],
      [59.7, -4.95],
      [70.91, -4.82],
      [82.1, -7.06],
      [92.31, -7.17],
      [96.23, -5.67],
      [111.22, -6.13],
      [134.82, -6.82],
      [138.52, -7.49],
      [198.65, -7.25],
      [203.4, -8.88],
    ],
    gaps: [0, 11.4, 21.4, 28.4, 41.1, 70.1, 122.4, 139.3, 166.6, 197.5, 204.9],
    beds: [
      [143.6, 153.8],
      [169, 182.38],
    ],
    arrows: [17.9, 37.2, 62.2, 97.31, 113.25, 157.1, 191.6],
  },
  {
    side: 1,
    kerbLine: [
      [0, 4.76],
      [13, 3.84],
      [42, 3.66],
      [80, 3.61],
      [127, 3.43],
      [149, 3.71],
      [178, 4.19],
      [197, 4.73],
      [205, 4],
    ],
    track: [
      [2.37, 7.51],
      [48.11, 9.85],
      [58.17, 9.87],
      [69.69, 8.85],
      [92.39, 7.58],
      [110.93, 8.38],
      [197.1, 9.25],
    ],
    gaps: [0, 7.8, 25.5, 33.1, 60.7, 75.3, 87.7, 110.91, 132.8, 148.6, 163.2, 183.9, 197.4, 205],
    beds: [
      [3.1, 6.33],
      [10.98, 22.53],
      [35.43, 40.16],
      [64.2, 71.67],
      [81.3, 85.2],
      [91.43, 101.6],
      [116.53, 122.91],
      [136.33, 144.76],
      [152.3, 160.43],
      [167.7, 180.44],
    ],
    arrows: [11.63, 30, 44.7, 73.67, 98.4, 125.91, 167.7, 190.64],
  },
]

const levels = (k: Kit, line: Vec2[], a: number, b: number, h: number, tint: string) =>
  strip(k, line, Math.min(a, b), Math.max(a, b), h, h, tint)

function* margin(k: Kit, road: Ruler, v: Verge) {
  const { side, track, kerbLine, beds, arrows, gaps } = v
  const start = track[0][0],
    end = track.at(-1)![0]
  const outer = edge(road, kerbLine, 0, road.long),
    line = edge(road, track, start, end)
  // Asphalt takes the plots up to the marked cycleway. Keep the
  // existing flagged forecourt and shop entrances outside its edge.
  const shops = road === union && side < 0
  terrain(k, () => {
    kerb(
      k,
      low(
        dropped(
          outer,
          gaps.map((s) => road.at(s, offsetAt(kerbLine, s)))
        ),
        1 / 3
      ),
      side,
      false,
      stone
    )
    levels(k, line, side * 0.99, side * (shops ? 1.72 : 3.09), -0.008, charcoal)
    if (shops) {
      levels(k, edge(road, track, start, 41.04), -3.09, -1.72, -0.008, charcoal)
      levels(k, edge(road, track, 137.6, 164.77), -3.09, -1.72, -0.008, charcoal)
    }
    levels(k, line, -1, 1, -0.005, side < 0 ? 'asphalt:#a97064' : 'asphalt:#aa766a')
    levels(k, line, side * 0.95, side * 1.1, -0.002, stone)
  })
  pave(k, [...edge(road, kerbLine, 0, end), ...edge(road, track, end, 0, -0.93)], -0.009, 'asphalt:#8a8581')
  yield
  for (const [a, b] of beds) {
    const garden = [...edge(road, kerbLine, a, b, 0.23), ...edge(road, track, b, a, -1.22)]
    pave(k, garden, -0.006, 'aggregate:#80775d')
    const count = Math.ceil((b - a) / 2.35)
    for (let i = 0; i < count; i++) {
      const s = a + ((b - a) * (i + 0.5)) / count
      const r = (offsetAt(kerbLine, s) + offsetAt(track, s) - side) / 2
      shrub(k, ...road.at(s, r + 0.19 * Math.sin(s)), 0.47 + 0.11 * Math.cos(s), i % 2 ? '#778443' : '#87955c')
    }
    yield
  }
  for (const s of arrows) {
    const point = road.at(s, offsetAt(track, s))
    const yaw = road.yaw(s) + (side * Math.PI) / 2
    terrain(k, () => {
      cycle(k, ...point, yaw)
      k.at(point[0], 0, point[1], yaw, () => {
        k.convexGround(
          [
            [-0.06, -1.87],
            [-0.06, -1.14],
            [0.06, -1.14],
            [0.06, -1.87],
          ],
          0.001,
          white
        )
        k.convexGround(
          [
            [0, -2.18],
            [-0.21, -1.78],
            [0.21, -1.78],
          ],
          0.001,
          white
        )
      })
    })
    yield
  }
}

function* carriageway(k: Kit, road: Ruler, verges: Verge[]) {
  const [left, right] = verges
  pave(
    k,
    [...edge(road, left.kerbLine, 0, road.long), ...edge(road, right.kerbLine, road.long, 0)],
    -0.012,
    'asphalt:#6d7072'
  )
  const centre: Offsets = [
    [0, 0],
    [road.long, 0],
  ]
  const stop = road === city ? 200.92 : 197.68
  dashes(k, edge(road, centre, 0.6, stop - 3.25), 2.74, 2.55, 0.105)
  for (const v of verges) {
    yield* margin(k, road, v)
    for (const [a, b] of road === city
      ? [
          [0, 10],
          [84, 92.2],
          [105.4, 114],
          [193, 197.85],
          [205.2, 209.4],
        ]
      : [
          [0, 14],
          [97.22, 104],
          [116.88, 126.23],
          [181.42, 195.12],
        ]) {
      terrain(k, () => {
        for (const inset of [0.26, 0.42])
          stripe(k, edge(road, v.kerbLine, a, b), -v.side * inset, 0.071, yellow)
      })
    }
    yield
  }
}

// The wide paver table carries foot and cycle traffic straight across a
// side road. Leave both strips open and put the tactile blocks beside them.
function table(k: Kit, road: Ruler, s: number, track: number, half: number) {
  const { at } = road
  const radius = half + 3.23
  const apron = [
    at(s - radius, 3.49),
    at(s + radius, 3.49),
    at(s + half + 0.48, 6.19),
    at(s + half + 0.46, track + 3.58),
    at(s - half - 0.46, track + 3.58),
    at(s - half - 0.48, 6.19),
  ]
  pave(k, apron, -0.001, 'pavers:#b2a89c')
  terrain(k, () => {
    for (const side of [-1, 1]) {
      const x = s + side * (half + 0.58)
      blisters(k, at(x, track + 1.07), at(x, track + 2.96), side * 0.79, 'tactile:#ceaf78')
      for (const [offset, lane] of [
        [track + 5.67, -half],
        [3.94, -half],
        [4.78, half],
      ]) {
        const r = offset + side * 0.17
        stripe(k, [at(s, r), at(s + lane, r)], 0, 0.15, white, 0.6, 0.39)
      }
    }
    cycle(k, ...at(s, track), road.yaw(s) + Math.PI / 2)
    const p = at(s, track + 3.88)
    k.at(p[0], 0, p[1], road.yaw(s), () => {
      for (const x of [-1.53, -0.61])
        k.convexGround(
          [
            [x, 0],
            [x - 0.29, 1.57],
            [x + 0.29, 1.57],
          ],
          0.003,
          white
        )
    })
  })
  const patch = (r: number, t: number) => at(s + 0.97 - r, track + 8.1 + t)
  pave(k, [patch(-1.16, -2), patch(1.16, -2), patch(1.16, 2), patch(-1.16, 2)], -0.005, 'asphalt:#af7e72')
  twenty(k, patch)
}

// Clearways follow the bends. The bypasses have a dropped edge across
// the track with buff tactiles on each side, without zebra stripes.
function bay(k: Kit, road: Ruler, s: number, r: number, cross: number) {
  const side = r < 0 ? -1 : 1
  const v = (road === city ? south : north)[side < 0 ? 0 : 1]
  const from = s - 7.84,
    to = s + 8.45
  const land = edge(road, v.kerbLine, from, to, 0.12)
  pave(k, [...land, ...edge(road, v.track, to, from, -1.03)], -0.003, 'pavers:#bcb3a5')
  const track = offsetAt(v.track, cross)
  terrain(k, () => {
    const [l, b] = [cross - 0.92, cross + 0.92]
    for (const t of [-1, 1]) {
      const near = track + t * 1.12
      blisters(k, road.at(l, near), road.at(b, near), t * 0.62, 'tactile:#dbb779')
    }
    stripe(k, land, -side * 0.37, 0.187, yellow)
    stripe(k, land, -side * 2.84, 0.1, yellow, 0.93, 0.96)
    busMarking(
      k,
      (ahead, right) => road.at(s - side * ahead, offsetAt(v.kerbLine, s) - side * (1.49 + right)),
      yellow
    )
    for (const t of [from, to]) {
      const offset = offsetAt(v.kerbLine, t)
      stripe(
        k,
        [road.at(t, offset - side * 0.27), road.at(t, offset - side * 2.7)],
        0,
        0.105,
        yellow,
        0.89,
        0.49
      )
    }
  })
}

function* signalCrossings(k: Kit) {
  for (const [i, { road, s, left, right }] of crossings.entries()) {
    const { at } = road
    for (const [j, r] of [left, right].entries()) {
      const pole = signals[2 * i + j]
      signal(k, pole, [road.yaw(s) + (j ? Math.PI / 2 : -Math.PI / 2)], false)
      terrain(k, () => {
        blisters(k, at(s - 1.93, r), at(s + 1.89, r), r < 0 ? -1.12 : 1.12)
        if (!i || !j)
          stripe(k, [at(s + (j ? 2.94 : -2.94), 0), at(s + (j ? 2.94 : -2.94), r * 0.88)], 0, 0.198, white)
      })
      yield
    }
    terrain(k, () => {
      for (const d of [-1.85, 1.85]) stripe(k, [at(s + d, left), at(s + d, right)], 0, 0.115, white, 0.12, 0.4)
    })
    yield
  }
}

export default {
  *paint(k) {
    yield* carriageway(k, city, south)
    yield* carriageway(k, union, north)
    table(k, city, 98.79, 8.43, 2.5)
    table(k, city, 212.99, 7.39, 3)
    table(k, union, 110.95, 8.38, 2.95)
    yield
    yield* signalCrossings(k)
    // n11166703498 and n2304311744. Two short zebras on the tracks
    // either side of the signal crossing at Arbury Road.
    zebra(k, [1134.7, -1874.15], [1136.28, -1872.93], 1.88)
    zebra(k, [1147.41, -1863.42], [1148.87, -1862.06], 1.88)
    parkBin(k, aschamBin, stops[0].yaw)
    yield
    for (const { road, s, r, cross, at, yaw, flag } of stops) {
      bay(k, road, s, r, cross)
      shelter(k, at, yaw)
      terrain(k, () => busStop(k, ...flag, yaw + Math.PI / 2))
      yield
    }
    bay(k, union, 84.07, -4.86, 82.12)
    yield
    for (const [i, p] of lamps.entries()) {
      const road = i < 3 ? city : union
      const angle = road.yaw(i < 3 ? 67 : 132) + (i === 0 || i === 4 ? Math.PI : 0)
      lampColumn(k, ...p, angle, 9.37)
      yield
    }
  },
} satisfies Place
