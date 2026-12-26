import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { bush, cobble, flags, kerbside, pave } from '../castleEndGround'
import { coat } from '../homeFinish'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { hedge, shrub } from '../placeParts'
import { strip } from '../ruralParts'
import { column, stand, stripe } from '../yardParts'
import {
  backWall,
  bays,
  bollard,
  carSign,
  cars,
  forecourtWall,
  frontHigh,
  frontWalls,
  gardenWalls,
  gate,
  island,
  lamps,
  lanePaving,
  lanePier,
  laurels,
  parties,
  range,
  school,
  sideDoor,
  terrace,
  terraceLamps,
  windows,
  wallThick,
  yardWall,
} from './plans/poundHill'

// Pound Hill round the old school and the car park of Westminster College:
//   https://capturingcambridge.org/projects/castle/pound-hill/ (about 2021), garden wall,
//   green gate and its plate, wall of the forecourt, cobbles
//   https://www.geograph.org.uk/photo/875512 (17 June 2008), tall wall beside the pub
//   https://www.geograph.org.uk/photo/4434740 (18 April 2015), mouth of the lane, pier,
//   bollard, front gardens of the terrace
//   https://www.geograph.org.uk/photo/4434751 (18 April 2015), car park
//   https://www.geograph.org.uk/photo/7798210 (15 June 2024), paired doors of the terrace
//   Agents' photographs of 2025, looked at only: garden, lane and car park from the air
// The yard of the school and the backs of the terrace were not seen. The number of cars,
// their paint and the plants of each front garden are illustrative.
const old = coat('gault:#a18a66').tint,
  dark = coat('gault:#8b7a5e').tint,
  coping = coat('gault:#93825f').tint,
  green = '#1f8a5c',
  black = 'metal:#1f2224',
  slab = 'portland:#a49e90',
  tarmac = 'asphalt:#b3a9a6',
  bricks = 'herringbone:#e6cfc2',
  lawn = 'grass:#8a9f58'
const pavers = 'herringbone:#e6ecee'

type P3 = [number, number, number]
/** Brick wall whose top and foot follow the ground, with a course on edge. Heights run from stop to stop. */
function wall(k: Kit, stops: [at: Vec2, high: number][], tint: string, cap = coping, thick = wallThick) {
  stops.slice(1).forEach(([b, high], i) => {
    const [a, from] = stops[i],
      d = length(a, b),
      n = Math.max(1, Math.round(d / 1.5)),
      [x, z] = [((a[1] - b[1]) / d) * (thick / 2), ((b[0] - a[0]) / d) * (thick / 2)]
    terrain(k, () => {
      const at = (t: number, side: number, y: number, more = 0): P3 => {
        const s = side * (1 + more)
        return [a[0] + (b[0] - a[0]) * t + s * x, y, a[1] + (b[1] - a[1]) * t + s * z]
      }
      // Lay the courses along the wall, whichever way it runs
      const uv = ([X, y, Z]: P3): Vec2 => [((X - a[0]) * (b[0] - a[0]) + (Z - a[1]) * (b[1] - a[1])) / d, y]
      const quad = (p: P3, q: P3, r: P3, s: P3, finish: string) => {
        k.tri(p, q, r, finish, [uv(p), uv(q), uv(r)])
        k.tri(p, r, s, finish, [uv(p), uv(r), uv(s)])
      }
      // Bricks on edge lie across the wall, so their courses run along it
      const edge = (p: P3, q: P3, r: P3, s: P3, wide: number) => {
        const [l, m] = [uv(p)[0], uv(q)[0]]
        k.tri(p, q, r, cap, [[0, l], [0, m], [wide, m]])
        k.tri(p, r, s, cap, [[0, l], [wide, m], [wide, l]])
      }
      for (let j = 0; j < n; j++) {
        const [l, r] = [j / n, (j + 1) / n],
          [p, q] = [from + (high - from) * l, from + (high - from) * r].map((h) => h - 0.11)
        for (const s of [1, -1]) {
          const [u, v, m, w] = s > 0 ? [l, r, p, q] : [r, l, q, p]
          quad(at(u, s, -0.35), at(v, s, -0.35), at(v, s, w), at(u, s, m), tint)
          edge(at(u, s, m, 0.14), at(v, s, w, 0.14), at(v, s, w + 0.11, 0.14), at(u, s, m + 0.11, 0.14), 0.11)
          edge(at(u, s, m), at(v, s, w), at(v, s, w, 0.14), at(u, s, m, 0.14), 0.03)
        }
        edge(at(l, 1, p + 0.11, 0.14), at(r, 1, q + 0.11, 0.14), at(r, -1, q + 0.11, 0.14), at(l, -1, p + 0.11, 0.14), thick * 1.14)
      }
      for (const t of [0, 1]) {
        const h = t ? high : from
        const [p, q, r, s] = [at(t, 1, -0.35), at(t, -1, -0.35), at(t, -1, h - 0.01), at(t, 1, h - 0.01)]
        k.tri(p, q, r, tint, [[0, p[1]], [thick, p[1]], [thick, r[1]]])
        k.tri(p, r, s, tint, [[0, p[1]], [thick, r[1]], [0, r[1]]])
      }
    })
  })
}
const level = (line: Vec2[], high: number) => line.map((p): [Vec2, number] => [p, high])

function pier(k: Kit, at: Vec2, yaw: number, high: number, cap = coping, wide = 0.46) {
  stand(k, at, yaw, () => {
    k.box(0, high / 2 - 0.2, 0, wide, high + 0.4, wide, old)
    k.box(0, high - 0.13, 0, wide + 0.08, 0.08, wide + 0.08, old)
    k.box(0, high + 0.04, 0, wide + 0.12, 0.12, wide + 0.12, cap)
  })
}

function schoolWalls(k: Kit) {
  wall(k, forecourtWall, dark)
  // Boarded side door beside the house
  const [a, b] = sideDoor
  stand(k, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], yawOf(a, b), () => {
    const w = length(a, b)
    k.box(0, 0.98, 0, w - 0.1, 1.9, 0.05, '#2b2f31')
    for (let i = 1; i < 7; i++) k.box(-w / 2 + 0.05 + (i * (w - 0.1)) / 7, 0.98, 0.027, 0.012, 1.86, 0.006, '#17191a')
    for (const s of [-1, 1]) k.box((s * (w - 0.06)) / 2, 1, 0, 0.08, 2.05, 0.1, '#232628')
    k.box(0, 2, 0, w, 0.08, 0.1, '#232628')
  })
  for (const [line, high] of gardenWalls) wall(k, level(line, high), old)
  // Green gate between two piers, with the plate on the left one
  const yaw = yawOf(gate[1], gate[0])
  for (const at of gate) pier(k, at, yaw, 1.82)
  const mid: Vec2 = [(gate[0][0] + gate[1][0]) / 2, (gate[0][1] + gate[1][1]) / 2]
  stand(k, mid, yaw, () => {
    const w = length(gate[0], gate[1]) - 0.46
    k.box(0, -0.06, 0, w, 0.16, 0.34, slab)
    k.box(0, 0.79, 0, w, 1.58, 0.035, green)
    for (let i = 0; i <= 6; i++) k.box(-w / 2 + (i * w) / 6, 0.83, 0.024, 0.022, 1.5, 0.018, '#1a7850')
    k.box(w / 2 - 0.03, 0.85, 0.02, 0.07, 1.6, 0.07, green)
  })
  stand(k, gate[1], yaw, () => {
    k.box(0, 1.32, 0.238, 0.43, 0.15, 0.014, '#17181a')
    k.sign(0, 1.32, 0.2465, 0.41, 0.12, 'SCHOOL HOUSE', 'transparent', '#eceae2', 0, { font: 'Georgia', weight: 700, height: 0.5, border: false, pixelsPerMetre: 900 })
  })
  pier(k, lanePier, Math.atan2(-0.6008, 0.7994), 2.12, slab, 0.5)
  // Plate of the lane on its face to Pound Hill
  const plate = school(-26.21, -11.1)
  stand(k, plate, Math.atan2(-0.7994, -0.6008), () => {
    k.box(0, 1.72, 0, 0.46, 0.13, 0.02, '#1f2022')
    k.sign(0, 1.72, 0.0115, 0.45, 0.12, 'HONEY HILL', '#eceae2', '#1f2022', 0, { font: 'Georgia', height: 0.6, border: false, pixelsPerMetre: 700 })
  })
  wall(k, level(yardWall, 2), dark)
}

function garden(k: Kit) {
  pave(k, [school(-7.4, -11.1), school(-7.4, 2), school(-10.6, 0.8), school(-14.5, 0), school(-20, -2.4), school(-24, -6), school(-25.9, -9.6), school(-25.9, -11.1)], -0.02, lawn)
  // Path from the gate to the door
  pave(k, [school(-10.35, 1.17), school(-9.55, 1.35), school(-7.9, -1.9), school(-7.4, -1.9), school(-7.4, -3), school(-8.5, -3)], -0.008, flags)
}
function* shrubs(k: Kit) {
  const gold = ['#e5dc6d', '#d3cf62', '#f0e88a', '#b9c257'],
    grey = ['#a9b38b', '#c3c9a4', '#8f9c72', '#b5bd95']
  for (const [u, v, size, tint] of [
    [-12.4, -0.9, 1.5, '#8fa94c'],
    [-14.8, -1.4, 1.7, '#5f7f45'],
    [-17.2, -2.5, 1.7, '#6c8a48'],
    [-19.9, -4, 2, '#4d6c3a'],
    [-22.3, -6.6, 1.9, '#567640'],
    [-8.4, -5.3, 0.8, '#7f9560'],
    [-8.5, -6.5, 0.9, '#72904f'],
    [-8.4, 0.7, 1.4, '#5a7a43'],
    [-13.6, -10.2, 1.1, '#8c9a55'],
    [-16.4, -10, 1.3, '#a0a862'],
    // Clipped evergreens and tall shrubs along the lane, in views from the garden and the air
    [-11, -9.9, 2, '#48663a'],
    [-18.6, -9.4, 2.1, '#4b6b3c'],
    [-21.6, -8.6, 1.6, '#7f9a50'],
  ] as [number, number, number, string][])
    shrub(k, ...school(u, v), size, tint)
  yield
  bush(k, ...school(-11.4, -2.4), 0.75, 1.1, 61, gold)
  bush(k, ...school(-12, -8.9), 0.6, 0.75, 62, grey)
  bush(k, ...school(-19.4, -7.7), 0.7, 1, 63, gold)
  // Orange flowers by the wall of the lane
  bush(k, ...school(-15, -9.5), 0.65, 0.95, 64, ['#d98a2f', '#6f8f45', '#e0a23c', '#7f9f52'])
}

function lane(k: Kit) {
  // Stones of the flint scan at the size of cobbles, as in the lower part
  const lay = k.tri
  k.tri = (a, b, c, tint) => lay.call(k, a, b, c, tint, [a, b, c].map(([x, , z]): Vec2 => [x * 1.75, -z * 1.75]))
  pave(k, lanePaving.cobbles, -0.034, cobble.replace('#a89777', '#a8957c'))
  k.tri = lay
  pave(k, lanePaving.flags, -0.012, flags)
  stand(k, bollard, 0, () => {
    k.cyl(0, 0.42, 0, 0.065, 0.085, 0.95, black, 10)
    k.cyl(0, 0.2, 0, 0.1, 0.11, 0.42, black, 10)
    k.cyl(0, 0.88, 0, 0.09, 0.075, 0.05, 'metal:#b5b9ba', 10)
    k.cyl(0, 0.95, 0, 0.05, 0.09, 0.09, 'metal:#b5b9ba', 10)
  })
  for (const [at, yaw] of lamps) stand(k, at, yaw, () => column(k, 5.2, 'metal:#8d9598'))
}

function carPark(k: Kit) {
  // Tarmac before the range, brick pavers before the offices and the terrace
  const split = (out: number) => range(16.4 + out * 0.04, out)
  pave(k, [range(-1.6, -0.1), range(-1.2, 9.5), range(6, 15.5), split(20), split(-0.1)], -0.03, tarmac)
  // Joint between the car park, the bays of Westminster College and the road
  pave(k, [[-353.6, -772.2], [-351.6, -771.6], [-350.8, -769.4], [-352.6, -769]], -0.045, tarmac)
  pave(k, [split(-0.1), split(20), [-357.6, -791.9], [-360.6, -795.4], [-363.5, -797.8], [-368.7, -791.6], [-370, -792.4], [-372.7, -789.3], [-375.4, -791.5], [-378.7, -788.2], [-371.2, -781.9], [-373.7, -778.4]], -0.031, bricks)
  for (const u of bays) stripe(k, [range(u, 0.4), range(u, 5)], [0, 4.6], 0)
  stand(k, carSign, Math.atan2(0.6178, -0.7863), () => {
    k.cyl(0, 1.05, 0, 0.028, 0.028, 2.3, 'metal:#a4a9aa', 8)
    k.box(0, 2.02, 0.035, 0.4, 0.3, 0.02, '#e6e7e3')
  })
  pave(k, [[-363.5, -797.8], [-360.6, -795.4], [-357.6, -791.9], [-356, -789.5], [-354.5, -797.5], [-361.5, -801.5]], -0.034, 'asphalt:#b9b4ad')
  const [n, f] = island,
    long = length(n, f),
    turn = yawOf(n, f)
  stand(k, [(n[0] + f[0]) / 2, (n[1] + f[1]) / 2], turn, () => {
    for (const t of [-1, 1]) {
      k.box(0, 0.02, t * 1.42, long + 0.7, 0.16, 0.13, 'stone:#b3ada2')
      k.box(t * (long / 2 + 0.35), 0.02, 0, 0.13, 0.16, 2.84, 'stone:#b3ada2')
    }
    k.box(0, 0, 0, long + 0.6, 0.14, 2.75, 'matte:#6b5c48')
  })
  hedge(k, island, 1.35, 2.2, '#6d8644')
  wall(k, level(backWall, 1.9), old, coping, 0.24)
}
function* parkedCars(k: Kit) {
  for (const { at, yaw, paint, scale } of cars) {
    parkedCar(k, { centre: at, yaw, paint, scale, height: paint % 2 ? 1.05 : 0.982 })
    yield
  }
}

function* fronts(k: Kit) {
  const last = parties.length - 1
  pave(k, [terrace(0, 0.02), terrace(0, 1.3), terrace(parties[last], 1.3), terrace(parties[last], 0.02)], -0.028, 'matte:#6b5c48')
  for (const line of frontWalls) wall(k, level(line, frontHigh), old, slab, 0.24)
  yield
  const tints = ['#5f7f45', '#72904f', '#4f7038', '#8a9a55', '#7d9d6a', '#66803f']
  // One path before each pair of doors, and one before the single door of No. 5
  for (const [i, [l, r]] of [[4.25, 6.25], [14.05, 16.05], [24.1, 25.34]].entries())
    pave(k, [terrace(l, 0.02), terrace(l, 1.55), terrace(r, 1.55), terrace(r, 0.02)], -0.012, i % 2 ? 'flags:#b9b1a1' : 'pavers:#b98f7c')
  for (const [i, u] of windows.entries()) {
    if (!i) continue
    for (const [j, t] of [-1.05, -0.1, 0.85].entries())
      shrub(k, ...terrace(u + t, 0.68 + (j % 2) * 0.12), 0.6 + ((i * 3 + j * 5) % 4) * 0.13, tints[(i * 2 + j) % 6])
    yield
  }
  // Loose shrubs fill the garden of the first house, in the view of 18 April 2015
  const fresh = ['#a9c25a', '#93b34d', '#b9cc6b', '#86a648']
  for (const [i, [[x, z], [u, v]]] of laurels.entries())
    for (const [j, t] of [0.22, 0.78].entries()) bush(k, x + (u - x) * t, z + (v - z) * t, 0.6, 1.2, 71 + i * 2 + j, fresh)
  for (const at of terraceLamps) stand(k, at, 2.437, () => column(k, 5.2, 'metal:#c9cdcc'))
}

function* paint(k: Kit) {
  // Pavement from the pub along the wall, past School House and round its garden
  kerbside(
    k,
    [lanePier, school(-26.15, -9.6), school(-24.25, -5.8), school(-20.2, -2.15), school(-14.53, 0.27), school(-10.73, 1.09), school(-9.27, 1.42), school(-7.57, 2.2), school(-7.3, 2.76), school(0.1, 2.76), ...forecourtWall.map(([p]) => p), [-308.9, -739.7]],
    ['w3994561'],
    pavers,
    7
  )
  yield
  schoolWalls(k)
  yield
  garden(k)
  yield* shrubs(k)
  yield
  // Lawn of the forecourt with a flagged strip along the school, gravel in the back yard
  pave(k, [school(0, 0.05), school(19.6, 0.05), school(19.6, 5.4), school(27.5, 5.4), school(36, 6.55), school(30.4, 6.3), school(21.4, 5.9), school(11, 4.3), school(1.4, 2.7), school(0, 2.6)], -0.02, lawn)
  pave(k, [school(0.05, 0.05), school(19.6, 0.05), school(19.6, 1.05), school(1.3, 1.05), school(1.3, 2.7), school(0.05, 2.6)], -0.01, flags)
  pave(k, [school(20.6, -11.1), school(20.6, -5), school(27.6, -5), school(27.6, 5.4), school(36, 6.55), school(38.1, -10)], -0.028, 'aggregate:#b7a88b')
  yield
  lane(k)
  yield
  carPark(k)
  yield* parkedCars(k)
  yield
  kerbside(k, [terrace(parties[5], 1.45), terrace(0, 1.45), terrace(-0.25, 1), [-362, -796.6]], ['w3994562', 'w3994561'], 'asphalt:#b9b4ad', 6)
  yield* fronts(k)
}

// The cobbles and the flags cover the whole lane. The short way across its mouth is the road.
const ribbon: Place['ribbon'] = (k, f, _, section) => {
  if (f.id === 'w1113776311') strip(k, section, -section.half, section.half, 'asphalt:#c6c1b7', -0.009)
}
export default { paint, ribbon } satisfies Place
