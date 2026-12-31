import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, flat, panel, shaded, type Point } from '../regional/homeFinish'
import {
  along,
  door,
  eavesBoard,
  lintel,
  onFront,
  opening,
  pipe,
  ridge,
  sash,
  sill,
  slope,
  stack,
  verge,
  wall,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { black, grimy, lead, slates, sooty, strip } from '../regional/norfolkWestParts'
import { windowBox } from '../regional/mitreParts'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// 35–45 Norfolk Street. The 2024 view supersedes the matching buff
// render at Nos 35 and 37 and shows the two stacks in the west gable.
// https://www.geograph.org.uk/photo/7783909 (John Sutton, 28 May 2024)
// Close sash, lintel and pipe detail from 11 September 2020:
// https://capturingcambridge.org/petersfield/norfolk-street/39-norfolk-street-royal-engineers/
const white = '#edeae2',
  stone = '#c2baaa'
const whitewash = coat('painted:#d8d6c9'),
  yellow = coat('gault:#b8a17b:#a9a08d:0.82')
const plinth = flat('#3d3836')
const brickHeight = 5.707,
  high = 5.931,
  painted = 5.321
const shortEnd = 9.176,
  drain = 11.932,
  blueStart = 16.088

// Private front windows have real reveals, a short lining, drawn fabric
// at the sides and a closed backing. Nothing opens into a private house.
function domestic(k: Kit, o: Opening, frame: string, blind = 0, lights = 1) {
  const { x, w, low, top, deep } = o
  const height = top - low,
    y = (low + top) / 2,
    z = -deep - 0.188
  k.box(x, y, z, w, height, 0.021, '#39434b')
  for (const side of [-1, 1]) {
    k.box(x + (side * (w - 0.019)) / 2, y, z + 0.096, 0.019, height, 0.196, stone)
    k.box(x, y + (side * (height - 0.021)) / 2, z + 0.096, w - 0.038, 0.021, 0.196, stone)
    for (let i = 0; i < 3; i++) {
      k.box(
        x + side * (w / 2 - 0.035 - i * 0.047),
        y,
        z + 0.052 + (i % 2) * 0.032,
        0.052,
        height - 0.043,
        0.033,
        i % 2 ? '#a99c89' : '#d5c8b0'
      )
    }
  }
  if (blind) {
    const h = height * blind
    k.box(x, top - h / 2, z + 0.136, w - 0.046, h, 0.016, '#bdb6a9')
    for (let i = 0; i < h / 0.1; i++)
      k.box(x, top - 0.049 - 0.1 * i, z + 0.151, w - 0.044, 0.017, 0.014, '#e6e0d4')
  }
  sash(k, o, { frame, lights, glass: clearPane })
  sill(k, o, dim(frame, 0.91), 0.074, 0.086, 0.119)
}
function leaf(k: Kit, o: Opening, paint: string, frame: string = white, glazed = false) {
  door(k, o, { frame, paint, kind: glazed ? 'glazed' : 'panels', step: stone })
  if (glazed) k.box(o.x, o.low + 0.824, 0.054 - o.deep, 0.243, 0.056, 0.019, 'metal:#ae9061')
}
function downpipe(k: Kit, x: number, eaves: number) {
  pipe(k, x, 0.006, eaves - 0.114, 0.059, black, 0.039)
  k.rod(x, eaves - 0.165, 0.054, x, eaves - 0.112, 0.202, 0.04, black, 7)
  for (const y of [0.223, 2.467, 4.657]) k.box(x, y, 0.054, 0.136, 0.047, 0.096, '#323537')
}
function alarm(k: Kit, x: number, y: number, frame: string) {
  k.box(x, y, 0.064, 0.19, 0.306, 0.128, frame)
  k.box(x, y - 0.078, 0.129, 0.123, 0.038, 0.014, stone)
}

// Blue and cream pair, slate doors in white linings. A single white
// pipe climbs across the lower part of the cream upper storey.
function pair(k: Kit, s: Site) {
  const [, , , origin, end] = s.ring
  const fronts = [
    [drain, blueStart, 2.007, 3.51, 'render:#e9d3b4'],
    [blueStart, s.width, 2.391, 0.836, 'render:#c6dff1'],
  ] as const
  for (const [i, [a, b, window, entry, finish]] of fronts.entries()) {
    const down = opening(window, 1.122, 0.717, 2.318, 0.153)
    const up = opening(window + 0.024, 1.062, 3.138, 4.779, 0.158)
    const front = opening(entry, 0.919, s.grade(a + entry, 0.2) + 0.077, 2.219, 0.131)
    const surface = coat(finish)
    strip(
      k,
      s,
      origin,
      end,
      [a, b],
      {
        tops: painted,
        bands: [
          [0.183, plinth],
          [99, surface],
        ],
        ops: [down, up, front],
      },
      () => {
        domestic(k, down, white, i ? 0.484 : 0.138)
        domestic(k, up, white, i ? 0.176 : 0.282)
        for (const o of [down, up, front])
          panel(
            k,
            o.x - o.w / 2 - 0.082,
            o.x + o.w / 2 + 0.082,
            o.top,
            o.top + 0.113,
            0.011,
            shaded(surface, 0.92)
          )
        leaf(k, front, i ? '#233343' : '#183461', white, !!i)
        if (i) {
          for (const side of [-1, 1]) {
            const x = entry + side * 0.501
            k.rod(x, 0.877, 0.027, x, 1.244, 0.027, 0.017, white, 6)
          }
          alarm(k, b - a - 0.173, 3.302, '#829eac')
          k.rod(b - a - 0.173, 3.211, 0.026, b - a - 0.093, 2.79, 0.026, 0.014, '#8b908e', 5)
        } else {
          k.rod(0.048, 2.358, 0.051, 3.47, 2.629, 0.051, 0.033, white, 7)
          for (const u of [0.54, 2.789]) k.box(u, 2.355 + 0.08 * u, 0.046, 0.046, 0.112, 0.113, '#b5b3a7')
        }
      }
    )
  }
  for (const x of [15.752, 16.518]) {
    k.rod(x, 4.987, 0.035, x, 4.951, 0.139, 0.03, black, 6)
    k.cyl(x, 4.927, 0.168, 0.054, 0.075, 0.124, black, 8, -0.798)
  }
  k.box(16.041, 4.788, 0.028, 0.182, 0.162, 0.056, '#494749')
  downpipe(k, drain, high)
  k.rod(drain + 0.137, 4.96, 0.09, drain + 0.137, 7.039, 0.09, 0.018, lead, 6)
  k.rod(drain + 0.137, 6.963, 0.09, drain + 1.081, 6.963, -0.473, 0.014, lead, 4)
  for (let i = 0; i < 6; i++) {
    const x = drain + 0.155 + 0.181 * i,
      z = 0.082 - i * 0.109
    k.rod(x - 0.061, 6.963, z - 0.103, x + 0.061, 6.963, z + 0.103, 0.008, lead, 4)
  }
}

// A narrower, taller house between the painted pair and exposed brick.
// The old public house has no surviving pub board in either photograph.
function tallHouse(k: Kit, s: Site) {
  const low = opening(0.893, 1.047, 0.756, 2.381, 0.119)
  const up = opening(1.33, 0.868, 3.773, 5.368, 0.116)
  const entry = opening(2.054, 0.917, s.grade(shortEnd + 2.054, 0.24) + 0.111, 2.337, 0.094)
  strip(
    k,
    s,
    s.ring[3],
    s.ring[4],
    [shortEnd, drain],
    {
      tops: high,
      bands: [
        [0.149, plinth],
        [99, coat('render:#f0e9df')],
      ],
      ops: [low, up, entry],
    },
    () => {
      domestic(k, low, white, 0.687)
      domestic(k, up, white, 0.357)
      lintel(k, up, '#d9d2c7', 0.107, 0.02, 0.036)
      leaf(k, entry, '#46474a', '#d3cdc2')
      k.cyl(entry.x, 1.419, -0.021, 0.042, 0.049, 0.044, 'metal:#bfbfb1', 8, Math.PI / 2)
      k.box(entry.x, 1.384, -0.004, 0.038, 0.099, 0.017, 'metal:#aaa9a2')
      alarm(k, 0.317, 5.433, white)
      k.box(2.27, 5.12, 0.089, 0.072, 0.222, 0.179, black)
      k.cyl(2.27, 5.192, 0.203, 0.048, 0.099, 0.161, black, 8, -1.02)
    }
  )
}

// Paired sash boxes and dark fan-shaped lintels on the sooty brick bay.
// The narrow passages shown between doors stay closed at the frontage.
function stockHouses(k: Kit, s: Site) {
  const [, , , origin, end] = s.ring
  const pale = opening(1.355, 0.986, 0.852, 2.448, 0.139)
  const paleUp = opening(1.389, 0.984, 3.273, 5.134, 0.147)
  const blue = opening(3.308, 0.936, s.grade(3.308, 0.18) + 0.14, 2.376, 0.158)
  const divide = 4.058
  strip(
    k,
    s,
    origin,
    end,
    [0, divide],
    { tops: brickHeight, bands: [[99, sooty]], ops: [pale, paleUp, blue] },
    () => {
      domestic(k, pale, white, 0.196)
      domestic(k, paleUp, white)
      leaf(k, blue, '#294260', white)
      for (const o of [pale, paleUp, blue]) lintel(k, o, white, 0.245, 0.037, 0.135)
      panel(k, 0.26, 0.754, 0.31, 2.467, 0.004, yellow)
      panel(k, 1.976, 2.743, 0.27, 1.511, 0.004, yellow)
    }
  )
  const left = opening(0.682, 0.864, s.grade(divide + 0.682, 0.19) + 0.037, 2.368, 0.258)
  const right = opening(1.847, 0.866, s.grade(divide + 1.847, 0.19) + 0.121, 2.469, 0.174)
  const low = opening(3.895, 1.045, 0.719, 2.531, 0.143)
  const upper = [opening(1.802, 0.929, 3.247, 5.122, 0.141), opening(3.847, 0.97, 3.247, 5.122, 0.141)]
  strip(
    k,
    s,
    origin,
    end,
    [divide, shortEnd],
    {
      tops: brickHeight,
      bands: [
        [0.252, grimy],
        [99, coat('gault:#827156:#726959:0.87')],
      ],
      ops: [left, right, low, ...upper],
    },
    () => {
      leaf(k, left, '#302d2a', black)
      leaf(k, right, '#202329', black, true)
      domestic(k, low, black)
      for (const o of [left, right, low, ...upper]) lintel(k, o, black, 0.322, 0.027, 0.103)
      for (const [i, o] of upper.entries()) {
        domestic(k, o, black, 0.05 + i * 0.158)
        windowBox(k, o.x, o.low - 0.012, o.w + 0.064, black, i)
      }
      k.box(1.297, 1.383, 0.034, 0.094, 0.211, 0.067, 'metal:#807264')
      for (const y of [1.34, 1.401]) k.cyl(1.297, y, 0.074, 0.019, 0.019, 0.021, black, 6, Math.PI / 2)
      alarm(k, 4.782, 5.072, '#b8a37e')
      downpipe(k, 0.098, brickHeight)
    }
  )
}

// The frontage turns away before the wide pair of timber doors.
// Window sizes and the width of the double entrance are estimated.
function bend(k: Kit, s: Site) {
  const [, , a, b] = s.ring
  const low = opening(6.726, 1.355, 0.697, 2.408, 0.142)
  const upper = [opening(2.103, 0.931, 3.154, 5.021), opening(6.755, 0.99, 3.154, 5.021)]
  const entry = opening(4.516, 0.936, s.grade(...along(a, b, 4.516)) + 0.106, 2.344, 0.113)
  const gates = opening(1.612, 2.681, s.grade(...along(a, b, 1.612)) + 0.033, 2.452, 0.114)
  wall(k, s, a, b, { tops: brickHeight, bands: [[99, yellow]], ops: [low, entry, gates, ...upper] }, () => {
    leaf(k, entry, '#503d34', '#453229')
    domestic(k, low, white, 0.295, 2)
    for (const o of upper) domestic(k, o, white, 0.179)
    for (const o of [entry, ...upper]) lintel(k, o, white, 0.267, 0.041, 0.119)
    for (let j = 0; j < 12; j++)
      k.box(
        low.x + (j - 5.5) * 0.124,
        2.521,
        0.011,
        0.117,
        0.222,
        0.024,
        j % 2 ? '#bfab80' : '#c1af86',
        0,
        0,
        (5.5 - j) * 0.021
      )
    const wood = '#553932'
    const h = gates.top - gates.low
    k.box(gates.x, gates.low + h / 2, -0.104, gates.w, h, 0.042, wood)
    for (let j = 0; j < 22; j++) {
      const x = gates.x + ((j - 10.5) * gates.w) / 22
      k.box(x, gates.low + h / 2, -0.066, gates.w / 22 - 0.006, h, 0.038, j % 3 ? wood : '#60413a')
    }
    k.box(gates.x, 2.571, 0.017, gates.w + 0.184, 0.241, 0.039, '#533b31')
    k.box(gates.x, gates.low + h / 2, -0.031, 0.063, h, 0.033, '#3c2b26')
    for (const side of [-1, 1]) k.box(gates.x + side * 0.148, 1.129, -0.022, 0.037, 0.221, 0.053, black)
    downpipe(k, 0.064, brickHeight)
  })
}

// Four runs of slate follow the two street bearings and rise at No. 39.
// The rear windows are inferred. Join sections at the surveyed corners.
function roofs(k: Kit, s: Site) {
  const [a, b, c, d, e, f] = s.ring
  const rear = (x: number): Vec2 => [x, a[1] + ((f[1] - a[1]) * (x - a[0])) / (f[0] - a[0])]
  const profile = (p: Vec2, q: Vec2, eaves: number, peak: number): Vec2[] => {
    const depth = Math.hypot(q[0] - p[0], q[1] - p[1])
    return [
      [0, eaves],
      [depth / 2, peak],
      [depth, eaves],
    ]
  }
  const run = (p: Vec2, q: Vec2, r: Vec2, t: Vec2, eaves: number, peak: number, count: number) => {
    const lift = ([x, z]: Vec2, y: number): Point => [x, y, z]
    const mid = (p: Vec2, q: Vec2) => lift([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], peak)
    const m = mid(p, t),
      n = mid(q, r)
    const plane = (p: Vec2, q: Vec2, l: Point, r: Point) => {
      const u = lift(p, eaves),
        v = lift(q, eaves)
      // Triangulate the skew roof where the rear boundary is not
      // parallel to the road, so the ridge stays exactly on both ends.
      slope(k, s, [u, v, r], slates, eaves)
      slope(k, s, [u, r, l], slates, eaves)
      eavesBoard(k, p, q, eaves, { trim: '#453e37', gutter: black, out: 0.121, drop: 0.017 })
    }
    plane(p, q, m, n)
    plane(r, t, n, m)
    ridge(k, m, n, '#5d5753', 0.069)
    const wide = Math.hypot(r[0] - t[0], r[1] - t[1])
    const ops = Array.from({ length: count }, (_, i) =>
      opening(((i + 0.5) * wide) / count, 0.901, 3.177, 4.786)
    )
    const back = opening(wide - 0.899, 0.89, s.grade(...along(r, t, wide - 0.899)) + 0.071, 2.222)
    const lower = ops.slice(0, -1).map((o) => opening(o.x, 1.132, 0.958, 2.312))
    wall(k, s, r, t, { tops: eaves, bands: [[99, sooty]], ops: [back, ...ops, ...lower] }, () => {
      for (const o of [...ops, ...lower]) {
        sash(k, o, { frame: '#dcd7cd', lights: 1 })
        sill(k, o, stone)
      }
      leaf(k, back, '#4f5c5e', '#dcd7cd')
    })
  }
  const west = 7.573,
    centre = 7.91,
    east = 7.553
  const v: Vec2 = [shortEnd, 0],
    u: Vec2 = [drain, 0]
  const g = rear(shortEnd),
    h = rear(drain)
  run(c, d, a, b, brickHeight, east, 2)
  run(d, v, g, a, brickHeight, east, 3)
  run(v, u, h, g, high, centre, 1)
  run(u, e, f, h, painted, west, 2)
  wall(k, s, b, c, { tops: profile(b, c, brickHeight, east), bands: [[99, sooty]] })
  wall(k, s, g, v, { base: brickHeight - 0.035, tops: profile(g, v, high, centre), bands: [[99, sooty]] })
  wall(k, s, u, h, { base: painted - 0.025, tops: profile(u, h, high, centre), bands: [[99, grimy]] })
  const end = profile(e, f, painted, west)
  wall(
    k,
    s,
    e,
    f,
    {
      tops: end,
      bands: [
        [0.322, sooty],
        [1.986, shaded(whitewash, 0.872)],
        [99, whitewash],
      ],
    },
    () => {
      verge(k, end, -0.022, '#4a4441', 0.066, 0.063)
      // The chimney shafts are almost flush with the white end. Their
      // weathered courses stand proud and the two pots remain unpainted.
      for (const [x, length, top, first, tall] of [
        [2.592, 1.832, 7.949, 2.201, 0.628],
        [5.816, 1.097, 8.161, 5.542, 0.471],
      ]) {
        stack(k, {
          x,
          z: -0.236,
          wide: 0.498,
          long: length,
          low: 5.998,
          top,
          pots: 0,
          across: true,
          brick: grimy,
        })
        panel(k, x - length / 2, x + length / 2, 4.747, top - 0.3, 0.024, whitewash, 0, 1, 0.737)
        // Faint streaks following the brick courses beneath each capping.
        for (let i = 0; i < 5; i++) {
          const u = x - length / 2 + (length * i) / 5
          panel(
            k,
            u,
            u + length / 5,
            4.361 + (i % 3) * 0.877,
            top - 0.318,
            0.031,
            whitewash,
            0,
            0.984,
            i % 2 ? 0.798 : 0.621
          )
        }
        // The first pair sit together near the street end of a long shaft.
        for (const u of [first, first + 0.536]) {
          k.cyl(u, top + tall / 2, -0.236, 0.136, 0.148, tall, '#884935', 10)
          k.cyl(u, top + tall, -0.236, 0.157, 0.157, 0.066, '#713a2a', 10)
        }
      }
      k.rod(5.382, 8.126, -0.257, 5.382, 9.375, -0.257, 0.018, lead, 5)
      k.rod(5.382, 9.287, -0.257, 6.833, 9.684, -0.127, 0.014, lead, 4)
      for (let i = 0; i < 8; i++) {
        const u = 5.554 + i * 0.18,
          y = 9.334 + i * 0.049,
          z = -0.242 + i * 0.016
        k.rod(u, y, z - 0.145, u, y, z + 0.145, 0.009, lead, 4)
      }
      panel(k, 2.704, 2.867, 5.613, 6.142, 0.038, coat('painted:#99876a'), 0, 1.259, 0.736)
    }
  )
  for (const [x, z, l, top, pots] of [
    [-0.445, -3.824, 1.81, 8.071, 5],
    [9.312, -2.241, 0.825, 7.981, 2],
    [9.748, -3.321, 1.028, 8.316, 2],
    [12.049, -2.468, 1.622, 8.467, 3],
    [12.049, -6.463, 1.149, 7.823, 2],
  ])
    stack(k, { x, z, long: l, low: 6.044, top, pots, brick: grimy, tall: 0.398 })
}

export default {
  id: 'w134383284',
  name: '35–45 Norfolk Street',
  aliases: ['Former Royal Engineers, 39 Norfolk Street'],
  view: [1228.43, -95.91, 1225.66, -86.31, 3.23],
  mass(k, building) {
    onFront(k, building, 3, (s) => {
      pair(k, s)
      tallHouse(k, s)
      stockHouses(k, s)
      bend(k, s)
      roofs(k, s)
    })
    return true
  },
} satisfies BuildingDetail
