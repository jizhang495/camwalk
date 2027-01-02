import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { streetPlate } from '../avalonWay'
import { signal } from '../coleridgeRoadParts'
import { bin, busShelter, busStop } from '../huntingdonFurniture'
import { cycle } from '../madingleyFurniture'
import { strip, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { lampColumn, pave } from '../placeParts'
import { milestone } from '../warMemorial'
import { paintYard, stand } from '../yardParts'
import {
  arrows,
  binSite,
  cabinets,
  flags,
  gardens,
  lamps,
  lights,
  markers,
  plates,
  road,
  shelter,
  stonePost,
  west,
  yaw,
} from './plans/hillsHolbrook'

// Hugh Venables, 29 November 2015, https://www.geograph.org.uk/photo/4759607.
// John Sutton's 5 January and 6 May 2025 views show the cycle route
// still in place, through the junctions and behind the bus stop.
// https://www.geograph.org.uk/photo/7953768 and https://www.geograph.org.uk/photo/8039353
const white = 'marking:#e3dfd0'
const yellow = 'marking:#d4b04a'
const red = 'asphalt:#d3937f'
const walk = 'asphalt:#aaa295'
const stone = 'stone:#c8c1af'
const line = (points: Vec2[]) => points.map(([s, e]) => road(s, e))

// Pavements behind the grass margins. The two northern ends continue
// the walks at Alliance Court. Widening at the stops follows the bends
// in the mapped cycleways. Keep both school paths and the drive open.
function paths(k: Kit) {
  const path = (a: Vec2[]) => strip(k, line(a), -0.91, 0.91, -0.012, -0.012, walk)
  path([
    [142.28, -8.79],
    [145.33, -9.07],
    [153.21, -9.08],
    [155.94, -8.68],
    [157.08, -8.55],
    [161.73, -8.07],
    [166.98, -7.64],
    [171.21, -7.39],
    [193.07, -7.62],
    [214.34, -8.05],
    [221.36, -8.16],
    [232.67, -7.64],
    [281.47, -7.79],
    [379.77, -8.22],
    [445.75, -6.82],
    [470.79, -5.66],
  ])
  path([
    [164.33, 7.33],
    [170.44, 7.41],
    [216.37, 6.68],
    [225.71, 7.29],
    [239.28, 7.28],
    [249.13, 8.98],
    [273.68, 8.83],
    [284.96, 7.08],
    [379.79, 6.44],
    [445.83, 7.83],
    [471.07, 9.02],
  ])
  // The road at Glebe branches only to the east. Close the break
  // in the inbound red surface where the mapped side road overruns.
  const cross = (a: Vec2, b: Vec2) => {
    strip(k, [a, b], -0.86, 0.86, 0.003, 0.003, red)
    for (const d of [-0.88, 0.88]) strip(k, [a, b], d - 0.04, d + 0.04, 0.009, 0.009, stone)
  }
  cross(road(163.21, -5.03), road(175.25, -5.12))
  cross(road(373.45, -5.87), road(386.25, -5.81))
  // A short return of grass between the red track and the patched
  // pavement where the centreline of Glebe Road reaches the far kerb.
  pave(
    k,
    line([
      [165.54, -5.96],
      [175.73, -6.04],
      [175.73, -6.61],
      [165.54, -6.57],
    ]),
    0.011,
    'grass:#91a667'
  )
  strip(k, [road(165.54, -6.61), road(175.73, -6.69)], -0.096, 0.095, 0.013, 0.013, 'asphalt:#655f58')
  // The north verge ends by the crossing. The signal stands on a
  // continuous asphalt apron next to the through pavement.
  pave(
    k,
    line([
      [213.23, -9.08],
      [222.51, -9.13],
      [224.1, -6.17],
      [216.4, -6.64],
      [213.23, -6.61],
    ]),
    -0.005,
    walk
  )
  // Worn white lines across the shared part of the footway.
  for (const [a, b] of [
    [road(122.7, -7.58), road(134.54, -7.91)],
    [road(155.33, -8.62), road(170.24, -7.75)],
  ])
    stripe(k, [a, b], 0, 0.086, white)
}

// The bypass runs down the back of the raised red strip to the level
// of the separate pedestrian route. Tactile pads face one another
// across the track at the two short mapped crossing ways.
function island(k: Kit, side: -1 | 1) {
  const inbound = side === -1
  const crossing = inbound ? 143.86 : 248.94
  const at = (s: number, e: number) => road(s, side * e - (inbound ? 0 : 0.17))
  const band = (s: number, t: number, l: number, r: number, y: number, tint: string) => {
    pave(k, [at(s, l), at(t, l), at(t, r), at(s, r)], y, tint)
  }
  // Positions of the outer edge at each bend, in metres from the road.
  const edge = inbound
    ? [
        [122.73, 5.87],
        [132.58, 7.18],
        [138.66, 8.17],
        [155.16, 8.23],
        [165.95, 6.12],
        [167.05, 5.88],
      ]
    : [
        [238.91, 5.87],
        [246.26, 7.93],
        [248.14, 8.17],
        [275.56, 8.18],
        [285.95, 5.88],
      ]
  for (const [i, [s, e]] of edge.slice(1).entries()) {
    const [u, v] = edge[i]
    const rise = (r: number) => (r < 6.35 ? 0.071 : 0.005)
    const a = [at(u, 5.82), at(s, 5.82)]
    const b = [at(u, v), at(s, e)]
    const p = (point: Vec2, h: number): [number, number, number] => [point[0], h, point[1]]
    const [l, r] = side === 1 ? [b, a] : [a, b]
    const h = side === -1 ? [0.073, 0.073, rise(v), rise(e)] : [rise(v), rise(e), 0.073, 0.073]
    k.tri(p(l[0], h[0]), p(r[0], h[2]), p(r[1], h[3]), red)
    k.tri(p(l[0], h[0]), p(r[1], h[3]), p(l[1], h[1]), red)
    strip(k, b, -0.045, 0.045, [rise(v) + 0.006, rise(e) + 0.006], [rise(v) + 0.006, rise(e) + 0.006], stone)
  }
  const front = inbound ? 138.91 : 246.74
  const back = inbound ? 156.26 : 268.27
  const taper = inbound ? 165.86 : 241.47
  const shoulder = inbound ? back : front
  const outline = [
    at(front, 4.03),
    at(back, 4.03),
    at(back, 5.84),
    at(back - 0.32, 6.17),
    at(front + 0.34, 6.17),
    at(front, 5.85),
  ]
  pave(k, [at(shoulder, 4.07), at(taper, 4.07), at(taper, 4.56), at(shoulder, 6.14)], 0.077, 'flags:#b9af9d')
  const end = inbound ? front : back
  const narrow = inbound ? 126.91 : 282.03
  pave(k, [at(end, 4.07), at(narrow, 4.07), at(narrow, 4.41), at(end, 6.14)], 0.077, 'flags:#b9af9d')
  pave(k, outline, 0.084, 'asphalt:#8b837b')
  if (side < 0) outline.reverse()
  strip(k, outline, -0.066, 0.064, 0.091, 0.091, stone, true)
  for (let i = 0; i < outline.length; i++) {
    const [x, z] = outline[i],
      [X, Z] = outline[(i + 1) % outline.length]
    k.groundWall([x, 0.09, z], [x, -0.022, z], [X, -0.022, Z], [X, 0.09, Z], stone)
  }
  band(crossing - 1.18, crossing + 1.18, 5.23, 6.06, 0.097, 'tactile:#d8c79b')
  band(crossing - 1.18, crossing + 1.18, 8.27, 9.12, 0.01, 'tactile:#dcc899')
  // Give-way triangles point back at the approaching rider.
  const sign = inbound ? 1 : -1
  for (const r of [6.73, 7.58])
    pave(
      k,
      [
        at(crossing + sign * 1.67, r - 0.32),
        at(crossing + sign * 1.67, r + 0.32),
        at(crossing + sign * 2.24, r),
      ],
      0.074,
      white
    )
  for (const s of [crossing - 1.34, crossing + 1.34])
    for (const r of [6.27, 7.55]) band(s - 0.071, s + 0.071, r, r + 0.39, 0.071, white)
  const kerb = [at(front - 1.3, 3.87), at(back + 1.3, 3.87)]
  stripe(k, kerb, 0, 0.15, yellow)
  stripe(k, kerb, side * 2.57, 0.094, yellow, 1.1, 0.9)
  for (const s of [front - 1.3, back + 1.3]) stripe(k, [at(s, 1.3), at(s, 3.95)], 0, 0.09, yellow)
  k.at(0, 0.057, 0, 0, () => cycle(k, ...at(crossing + sign * 3.64, 7.16), west + (inbound ? Math.PI : 0)))
}

// Yellow marker on the taper, with the passing arrow pointing away
// from the cycle lane. The black rubber foot is visible at both ends.
function keepRight(k: Kit) {
  k.cyl(0, 0.108, 0, 0.094, 0.117, 0.09, 'matte:#383634', 10)
  const metal = 'metal:#292a27'
  const amber = 'enamel:#edb524'
  k.box(0, 0.685, 0, 0.31, 0.61, 0.1, metal)
  k.box(0, 0.678, 0.051, 0.282, 0.6, 0.014, amber)
  k.box(0, 0.25, 0, 0.045, 0.29, 0.072, metal)
  for (const sign of [-1, 1]) {
    const w = sign * 0.155,
      z = sign * 0.05
    k.tri([-w, 0.38, z], [0, 0.119, z], [w, 0.38, z], metal)
  }
  k.tri([-0.138, 0.38, 0.059], [0, 0.148, 0.059], [0.138, 0.38, 0.059], amber)
  k.cyl(0, 0.797, 0.066, 0.117, 0.117, 0.022, 'enamel:#2964af', 16, Math.PI / 2)
  k.box(0, 0.797, 0.084, 0.033, 0.166, 0.01, '#e9e6d8', 0, 0, 0.78)
  k.box(0.057, 0.77, 0.084, 0.032, 0.088, 0.01, '#e9e6d8')
  k.box(0.029, 0.743, 0.084, 0.092, 0.032, 0.01, '#e9e6d8')
}

function stop(k: Kit) {
  const raised = (p: Vec2, turn: number, draw: () => void) => k.at(p[0], 0.083, p[1], turn, draw)
  raised(shelter, west, () => busShelter(k, 3.85, 1.08))
  raised(binSite, west, () => bin(k, 'metal:#272928'))
  for (const [i, p] of flags.entries())
    raised(p, yaw + (i ? Math.PI : 0), () => {
      if (!i) k.cyl(0, 0.2, 0, 0.04, 0.04, 0.55, 'metal:#777b7b', 8)
      k.at(0, i ? 0 : 0.41, 0, 0, () => busStop(k))
    })
  for (const [i, p] of arrows.entries()) k.at(p[0], 0, p[1], yaw + (i === 2 ? Math.PI : 0), () => keepRight(k))
  for (const [i, p] of markers.entries())
    k.at(p[0], 0, p[1], yaw + (i > 2 ? Math.PI : 0), () => {
      k.box(0, 0.46, 0, 0.14, 1.06, 0.14, 'matte:#b39863')
      k.box(0, 0.91, 0, 0.149, 0.079, 0.149, 'enamel:#b13126')
      k.box(0, 0.769, 0.074, 0.146, 0.176, 0.017, '#f4ecdb')
    })
}

function roadside(k: Kit) {
  // Keith Evans, 18 August 2013, https://www.geograph.org.uk/photo/3609516
  // and the Milestone Society's 2018 register. Retain the weathered
  // stone without an inscription as in https://www.geograph.org.uk/photo/5622590.
  milestone(k, stonePost, west + Math.PI)
  for (const [at, turn, text] of plates) streetPlate(k, at, turn, text)
  for (const [i, [at, w, d, h]] of cabinets.entries())
    stand(k, at, west, () => {
      const paint = i ? 'enamel:#313e2b' : 'enamel:#3b594c'
      k.box(0, h / 2 - 0.03, 0, w, h + 0.06, d, paint)
      k.box(0, h, 0, w + 0.021, 0.032, d + 0.023, paint)
      if (!i)
        for (let j = 1; j < 9; j++)
          k.box(0, j * 0.077 + 0.075, d / 2, w - 0.084, 0.039, 0.058, 'enamel:#577168', -0.38)
      else k.box(w * 0.36, h * 0.69, d / 2, 0.032, 0.045, 0.015, 'metal:#8b8b81')
    })
  for (const [s, e] of lamps) lampColumn(k, ...road(s, e), e > 0 ? west : west + Math.PI, 8.78, 'metal:#a2a6a3')
}

// Keep a grass strip between the raised cycle asphalt and the walk.
// The low painted stones and the turf stop at each driveway.
function margins(k: Kit) {
  for (const [a, b, c, d, half, openings] of [
    [86.5, 158.62, 6.16, 6.16, 0.27, [111.95, 125.8, 140, 152.24]],
    [179.83, 208.51, 6.05, 5.65, 0.26, [208.75]],
    [180.16, 208.21, -6.33, -6.78, 0.32, [185, 200.52]],
    [236.18, 376.12, -6.32, -7.05, 0.36, [245.58, 262.12, 276.42, 292.01, 336, 352.6, 369]],
    [289.73, 375.19, 5.83, 5.32, 0.25, [298.67, 322.5, 337, 358]],
    [390.25, 443.93, 5.53, 6.62, 0.26, [406, 431, 440]],
    [390.48, 444.05, -6.84, -5.71, 0.35, [409, 423]],
  ] as const) {
    const at = (s: number) => road(s, c + ((d - c) * (s - a)) / (b - a))
    let from: number = a
    for (const gap of [...openings, b + 2]) {
      const to = Math.min(b, gap - 2)
      if (to > from) strip(k, [at(from), at(to)], -half, half, -0.006, -0.006, 'grass:#819465')
      if (to < b) strip(k, [at(to), at(Math.min(gap + 2, b))], -half, half, -0.006, -0.006, walk)
      from = gap + 2
    }
    const n = Math.round((b - a) / 4.56)
    for (let j = 0; j <= n; j++) {
      const s = a + (j / n) * (b - a)
      if (openings.some((gap) => Math.abs(gap - s) < 2.14)) continue
      const [x, z] = at(s)
      k.at(x, 0, z, yaw, () => {
        k.box(0, 0.146, 0, 0.088, 0.38, 0.098, '#d7d6c9')
        k.cyl(0, 0.338, 0, 0.047, 0.047, 0.09, '#d7d6c9', 8, Math.PI / 2)
      })
    }
  }
}

function* paint(k: Kit) {
  terrain(k, () => paths(k))
  yield
  terrain(k, () => margins(k))
  yield
  terrain(k, () => {
    island(k, -1)
    stop(k)
  })
  yield
  terrain(k, () => island(k, 1))
  yield
  terrain(k, () => {
    for (const [s, e, lift] of [
      [168.67, -5.07, 0.014],
      [171.73, 4.91, 0.007],
      [192.51, -5.38, 0.071],
      [264.33, -5.26, 0.071],
      [311.72, 4.51, 0.071],
      [352.29, -5.76, 0.071],
      [395.3, 4.56, 0.071],
    ]) {
      k.at(0, lift, 0, 0, () => cycle(k, ...road(s, e), west + (e < 0 ? Math.PI : 0)))
    }
    // Tactile pads meet the dropped kerbs at n7592091614.
    for (const [e, r] of [
      [-6.62, -5.84],
      [4.55, 5.34],
    ])
      pave(
        k,
        line([
          [214.94, e],
          [217.86, e],
          [217.86, r],
          [214.94, r],
        ]),
        0.01,
        'tactile:#c77e6b'
      )
    for (const [s, e] of [
      [211.81, -0.57],
      [222.14, -0.31],
    ])
      stripe(k, [road(s, e), road(s, e + (s < 216 ? 3.91 : -3.92))], 0, 0.21, white)
    for (const e of [-8.92, -7.49]) stripe(k, [road(223.82, e), road(232.58, e)], 0, 0.135, white, 0.76, 0.64)
    for (const s of [214.63, 218.12]) stripe(k, [road(s, -4.59), road(s, 3.31)], 0, 0.071, white, 0.14, 1.02)
  })
  for (const [i, p] of lights.entries()) signal(k, p, [i ? yaw + Math.PI : yaw], false)
  yield
  roadside(k)
  yield
  yield* paintYard(k, gardens)
}

export default { paint } satisfies Place
