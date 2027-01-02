import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { busMarking } from '../busMarking'
import { signal } from '../coleridgeRoadParts'
import { front } from '../frontIvy'
import { paintStack } from '../homeRoof'
import { busShelter, busStop } from '../huntingdonFurniture'
import { offsetAt, type Offsets } from '../laidStreet'
import { column, cycle } from '../madingleyFurniture'
import { blisters, dropped, kerb, low, strip, stripe } from '../madingleyRoad'
import { letterBox } from '../millFixtures'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import {
  at,
  end,
  entries,
  fronts,
  gatepost,
  heads,
  lamps,
  pillar,
  shelterDepth,
  shelters,
  shelterWidth,
  start,
  stops,
  westEntries,
  yaw,
} from './plans/miltonBirch'

// Hugh Venables and N Chadwick, 2016. Use the old street views for the
// hedge and lamp lines and the inbound bus lane. The stops have since moved.
// https://www.geograph.org.uk/photo/4831268
// https://www.geograph.org.uk/photo/4831278
// https://www.geograph.org.uk/photo/5134408
// https://www.geograph.org.uk/photo/5134413
// https://www.geograph.org.uk/photo/5213000
// Follow the completed red tracks, black walks and 20 mm demarcation kerb.
// https://www.greatercambridge.org.uk/news/milton-road-update-february-2024
// https://www.greatercambridge.org.uk/news/milton-road-update-march-2024
// https://www.greatercambridge.org.uk/news/milton-road-update-may-2024
// https://www.greatercambridge.org.uk/projects/milton-road
// The GCP Copenhagen example is Milton Road. Use it for the pale block
// table, ramp and repeated cycling symbols. Exact layouts are estimates.
// https://www.greatercambridge.org.uk/sustainable-transport-programme/active-travel-projects/madingley-road
const white = 'marking:#dad9d0',
  yellow = 'marking:#cfb14e'
const tarmac = 'asphalt:#6d7072',
  pavement = 'asphalt:#747570',
  stone = 'stone:#c3bfb5'
const buff = 'tactile:#c5ae82'
type Side = 1 | -1
type Offset = (s: number) => number
const profile =
  (line: Offsets): Offset =>
  (s) =>
    offsetAt(line, s)

// w574888169 v13, October 2026, has one outbound and two inbound lanes.
// Estimate kerb lines between w53162390 and w1286692898, tapering to
// the existing 8 m road at both ends. Follow the bends by the shelters.
const west = profile([
  [start, -4],
  [-57, -3.42],
  [186, -3.38],
  [203, -3.3],
  [390, -3.35],
  [445, -3.28],
  [end, -4],
])
const east = profile([
  [start, 4],
  [-60, 5.84],
  [8, 5.81],
  [20, 5.46],
  [57, 5.53],
  [73, 5.84],
  [175, 5.81],
  [209, 6.24],
  [390, 6.24],
  [445, 6.08],
  [453, 5.86],
  [end, 4],
])
const busLine = profile([
  [-64, 2.95],
  [175, 2.95],
  [205, 3.1],
  [445, 3.1],
  [455, 2.98],
])
// Retain the drives and boundaries at miltonGardenPairs and miltonEastGables.
// Ease the outbound path away from the two garden hedges near 205,
// leaving room to pass the restaurant on the back walk.
const outbound = profile([
  [start, -8.17],
  [-75, -6.68],
  [-66, -5.29],
  [-58, -5.31],
  [-42.8, -7.14],
  [0, -6.83],
  [49.3, -6.41],
  [102, -6.91],
  [117.4, -7.26],
  [130, -6.69],
  [148, -6.91],
  [171, -7.16],
  [211, -6.69],
  [238, -6.71],
  [269.7, -5.94],
  [304, -6.27],
  [351.5, -6.61],
  [410, -6.12],
  [424, -6.78],
  [444, -6.78],
  [end, -5.53],
])
const inbound = profile([
  [start, 7.66],
  [-63.38, 7.98],
  [-44.27, 7.95],
  [-25.15, 8.06],
  [-5, 7.73],
  [8, 7.86],
  [20, 7.22],
  [28, 6.94],
  [43, 6.79],
  [56, 6.89],
  [72, 8.13],
  [135.56, 8.56],
  [176, 7.69],
  [217.8, 10.1],
  [346.32, 10.58],
  [448, 9.72],
  [end, 9.4],
])
const line = (a: number, b: number, offset: Offset) => {
  const count = Math.ceil((b - a) / 4)
  return Array.from({ length: count + 1 }, (_, i) => {
    const s = a + ((b - a) * i) / count
    return at(s, offset(s))
  })
}

// The distance between the wheel tracks and the verge varies by several
// metres. Join the two surveyed edges with short, terrain-following quads.
function band(k: Kit, from: number, to: number, left: Offset, right: Offset, y: number, finish: string) {
  const a = line(from, to, left),
    b = line(from, to, right)
  const point = ([x, z]: Vec2): [number, number, number] => [x, y, z]
  for (let i = 1; i < a.length; i++) {
    k.tri(point(a[i - 1]), point(b[i - 1]), point(b[i]), finish)
    k.tri(point(a[i - 1]), point(b[i]), point(a[i]), finish)
  }
}

const tables = [49.28, 269.77, 388.02]
const drives = [117.45, 163.79, 171.13, 351.29]
const kerbRuns: Vec2[] = [
  [start, 45.8],
  [52.75, 115.3],
  [119.55, 161.76],
  [165.94, 167.95],
  [174.41, 266.42],
  [273.12, 349.1],
  [353.53, 384.78],
  [391.28, end],
]

function* paths(k: Kit, side: Side) {
  const out = side < 0,
    edge = out ? west : east,
    track = out ? outbound : inbound
  const red = out ? 'asphalt:#ad7d71' : 'asphalt:#ac7c70'
  const inside = (s: number) => track(s) - side * 1.05
  const axis = line(start, end, track)
  const entrances = out ? [...westEntries.map(([s]) => s), 0, 89.5, 96.8] : entries.map(([s]) => s)
  terrain(k, () => {
    if (out) band(k, start, end, inside, edge, -0.011, 'grass:#82975b')
    else band(k, start, end, edge, inside, -0.011, 'grass:#899d5d')
    strip(k, axis, -1.05, 1.05, -0.004, -0.004, red)
    strip(k, axis, out ? -2.96 : 1.05, out ? -1.05 : 2.96, -0.005, -0.005, pavement)
  })
  yield
  terrain(k, () => {
    const runs: Vec2[] = out ? kerbRuns : [[start, end]]
    for (const [a, b] of runs) {
      const edgeLine = line(a, b, edge)
      const drops = [304, ...entrances].filter((t) => t > a && t < b)
      kerb(
        k,
        low(
          dropped(
            edgeLine,
            drops.map((t) => at(t, edge(t))),
            2
          ),
          0.32
        ),
        side,
        false,
        stone
      )
    }
    const cuts = out ? [...tables, ...drives, ...entrances] : entrances
    const boarding = stops.filter(({ r }) => Math.sign(r) === side).map(({ crossing }) => crossing)
    const profile = dropped(
      axis,
      [...cuts, ...boarding, 304].map((s) => at(s, track(s))),
      out ? 3.37 : 1.97
    )
    const rise = profile.lift.map((t) => -0.002 + t * 0.02)
    strip(
      k,
      profile.line,
      out ? -1.15 : 0.98,
      out ? -0.98 : 1.15,
      out ? rise : -0.002,
      out ? -0.002 : rise,
      stone
    )
  })
  yield
  if (out) {
    terrain(k, () => {
      for (const s of entrances) band(k, s - 1.64, s + 1.64, inside, edge, -0.006, 'asphalt:#97938e')
    })
    yield
  } else {
    terrain(k, () => {
      for (const [s, w] of entries) band(k, s - w / 2, s + w / 2, edge, inside, -0.006, 'asphalt:#97938e')
    })
    yield
  }
  for (const { flag, r, crossing } of stops) {
    if (side !== Math.sign(r)) continue
    terrain(k, () => {
      const a = flag - 6.54,
        b = Math.min(end, flag + 6.66)
      band(k, a, b, out ? inside : edge, out ? edge : inside, -0.002, 'pavers:#a19e95')
      for (const offset of [-1.12, 1.12]) {
        const v = track(crossing) + offset
        blisters(k, at(crossing - 1.12, v), at(crossing + 1.12, v), Math.sign(offset) * 0.42, buff)
      }
    })
    yield
  }
}

// Crossover tables at Birch Close, Downham’s Lane and Middleton Close.
// n21449659, n21449661 and n3381602979 all have flush kerbs, pictograms
// and tactile paving. Keep the signal crossing separate, 34 m further on.
function* junctions(k: Kit) {
  for (const s of [...tables, ...drives]) {
    const table = tables.includes(s)
    const wide = table || s === 171.13 ? 3.37 : 2.17
    const r = outbound(s)
    terrain(k, () => {
      const end = table ? -12 : r - 3.01
      band(k, s - wide, s + wide, () => end, west, -0.001, table ? 'pavers:#b2aca1' : pavement)
      const centre = line(s - wide, s + wide, outbound)
      strip(k, centre, -1.03, 1.03, 0, 0, table ? 'pavers:#b99077' : 'asphalt:#ad7d71')
      // At John Clarke Court (n1209874327) the track crosses a
      // narrower driveway without the tactile pads at the tables.
      if (s === 171.13) for (const offset of [-1.14, 1.14]) stripe(k, centre, offset, 0.11, white, 0.42, 0.34)
      if (!table) return
      // Give way on both sides of the table. Short white ramp teeth face
      // the side road. The two sandstone tactile mats follow the walk.
      for (const d of [-1, 1]) {
        const v = d < 0 ? -11.56 : west(s) + 0.28
        stripe(k, [at(s - 2.78, v), at(s + 2.78, v)], 0, 0.13, white, 0.47, 0.31)
        const a = s + d * (wide + 0.11)
        blisters(k, at(a, r - 2.89), at(a, r - 1.21), -0.6 * d, buff)
        if (d < 0)
          for (const t of [-1.36, 1.36])
            k.convexGround(
              [at(s + t - 0.55, -11.54), at(s + t, -10.47), at(s + t + 0.55, -11.54)],
              0.002,
              white
            )
      }
      for (const p of [s - 5.1, s, s + 5.1]) cycle(k, ...at(p, outbound(p)), yaw(p) - Math.PI / 2)
    })
    yield
  }
}

function crossing(k: Kit) {
  // n12279656193 is a zebra on the outbound path. The inbound bypass
  // has a tactile cut without zebra stripes, n12279656194.
  const s = 304
  terrain(k, () => {
    for (const [r, side] of [
      [west(s), -1],
      [east(s), 1],
    ]) {
      const v = side < 0 ? outbound(s) : inbound(s)
      band(
        k,
        s - 1.95,
        s + 1.95,
        () => (side < 0 ? v + 1.05 : r),
        () => (side < 0 ? r : v - 1.05),
        -0.002,
        pavement
      )
      blisters(k, at(s - 1.78, r + side * 0.14), at(s + 1.78, r + side * 0.14), side * 0.93)
      blisters(k, at(s - 1.68, v + side * 1.12), at(s + 1.68, v + side * 1.12), side * 0.48, buff)
      const bar = s + side * 4.75
      stripe(k, [at(bar, r - side * 0.14), at(bar, 0)], 0, 0.25, white)
      for (const z of [r - side * 0.45, 0]) {
        const points = Array.from({ length: 9 }, (_, i) =>
          at(bar + side * (0.42 + i * 2.1), z + (i % 2 ? 0.15 : -0.15))
        )
        stripe(k, points, 0, 0.097, white)
      }
    }
    for (const a of [302.23, 305.77])
      stripe(k, [at(a, west(a) + 0.15), at(a, east(a) - 0.15)], 0, 0.11, white, 0.13, 0.41)
    for (let i = -2; i <= 2; i++) {
      const a = s + i * 0.7
      stripe(k, [at(a, outbound(a) - 0.95), at(a, outbound(a) + 0.95)], 0, 0.34, white)
    }
  })
  for (const [a, r] of heads) signal(k, at(a, r), [yaw(a) + (Math.sign(r) * Math.PI) / 2], true)
}

function legend(k: Kit, s: number, r: number, lane = false) {
  const side = Math.sign(r)
  busMarking(k, (forward, right) => at(s - side * forward, r - side * right), lane ? white : yellow, lane)
}

function* markings(k: Kit) {
  terrain(k, () => {
    for (const [a, b] of [
      [start, 281.6],
      [326.4, end],
    ]) {
      stripe(
        k,
        line(a, b, () => 0),
        0,
        0.105,
        white,
        2,
        4
      )
      stripe(k, line(Math.max(a, -61), Math.min(b, 438), busLine), 0, 0.179, white)
      const [lo, hi] = a === start ? [a, -61] : [438, 449]
      stripe(k, line(lo, hi, busLine), 0, 0.15, white, 1.5, 1.4)
    }
    stripe(k, line(281.6, 299.1, busLine), 0, 0.125, white, 1.38, 1.39)
    stripe(k, line(309, 326.4, busLine), 0, 0.125, white, 1.38, 1.39)
    for (const s of [-26, 93, 196, 338, 424]) legend(k, s, 4.56, true)
  })
  yield
  for (const { flag, r } of stops) {
    const d = Math.sign(r),
      edge = d < 0 ? west : east
    const a = d < 0 ? flag - 11.65 : flag - 5.7,
      b = d < 0 ? flag + 5.7 : Math.min(end - 2.3, flag + 8.19)
    terrain(k, () => {
      stripe(k, line(a, b, edge), -d * 0.24, 0.21, yellow)
      stripe(k, line(a, b, edge), -d * 2.79, 0.11, yellow, 0.96, 0.93)
      for (const s of [a, b])
        stripe(k, [at(s, edge(s) - d * 0.24), at(s, edge(s) - d * 2.79)], 0, 0.11, yellow, 0.59, 0.36)
      legend(k, flag, edge(flag) - d * 1.5)
    })
    yield
  }
  terrain(k, () => {
    for (const [a, b] of [
      [start, 45.7],
      [52.86, 115.16],
      [119.8, 161.4],
      [174.5, 210.3],
      [230.6, 266.2],
      [273.36, 281.41],
      [326.6, 348.8],
      [353.81, 384.6],
      [391.54, 420.6],
      [440.2, end],
    ])
      for (const inset of [0.18, 0.33]) stripe(k, line(a, b, west), inset, 0.058, yellow)
    for (const [a, b] of [
      [start, 231.4],
      [247.8, 281.41],
      [326.6, 448.78],
    ])
      for (const inset of [0.18, 0.33]) stripe(k, line(a, b, east), -inset, 0.058, yellow)
  })
  yield
}

function* fixtures(k: Kit) {
  // On the pair nearest the old pub the dark king posts and braces are
  // prominent above the white bays. Follow each surveyed wing, which
  // sits at a slightly different angle to the wall behind it.
  for (const id of ['w176796640', 'w176796650'])
    front(k, id, 0, ({ wings }) => {
      const { p, q } = wings.find((w) => w.place === 'front')!.edges.find((e) => e.face === 'front')!
      const wide = Math.hypot(q[0] - p[0], q[1] - p[1])
      k.at((p[0] + q[0]) / 2, 5.33, -(p[1] + q[1]) / 2, Math.atan2(q[1] - p[1], q[0] - p[0]), () => {
        const timber = 'wood:#473830'
        k.box(0, 0, 0.04, wide - 0.08, 0.14, 0.1, timber)
        k.box(0, 0.92, 0.04, 0.13, 1.84, 0.1, timber)
        for (const sign of [-1, 1]) k.rod(0, 0.04, 0.04, sign * wide * 0.24, 0.98, 0.04, 0.07, timber, 4)
      })
    })
  yield
  // The recessed tablet and two inset bricks sit high in the roughcast
  // gable. The inscription is indistinct in Geograph 5134785.
  front(k, 'w171882992', 0, (plan) => {
    const { wide, bay, depth } = plan
    const x = wide * 0.5,
      brick = 'brick:#8e4935'
    paintStack(k, plan, x, 1.23, 9.04, 3)
    paintStack(k, plan, x, depth - 1.32, 8.92, 2)
    k.box(x, 7.16, 0.016, 0.95, 0.42, 0.058, brick)
    k.box(x, 7.16, 0.048, 0.81, 0.27, 0.023, 'stone:#c3b29d')
    for (const side of [-1, 1]) k.box(x + side * 1.28, 6.53, 0.014, 0.2, 0.21, 0.043, brick)
    k.box(x, 2.97, 0.018, wide, 0.057, 0.077, '#594738')
    const { centre, out } = bay!
    for (const side of [-1, 1]) k.box(centre + side * 0.8625, 1.55, out - 0.041, 0.054, 1.72, 0.065, '#f1eee7')
    k.box(centre, 2.56, out + 0.038, 3.53, 0.169, 0.18, 'stone:#c8b08b')
    k.box(centre, 2.87, out + 0.017, 3.47, 0.13, 0.12, brick)
    k.box(centre, 2.965, out / 2, 3.62, 0.062, out + 0.18, '#63503c')
    k.box(wide + 0.42, 2.4, -depth * 0.58, 1, 0.13, 1.85, '#51443a')
    k.box(wide + 0.42, 2.31, -depth * 0.58, 0.94, 0.06, 1.76, '#ede9db')
  })
  stand(k, gatepost, yaw(201.61), () => {
    k.box(0, 0.53, 0, 0.41, 1.2, 0.41, 'brick:#974b3d')
    k.box(0, 1.17, 0, 0.48, 0.09, 0.48, 'stone:#b6ae99')
  })
  yield
  for (const [i, { flag, r }] of stops.entries()) {
    const { centre, face } = shelters[i]
    stand(k, centre, face, () => {
      busShelter(k, shelterWidth, shelterDepth)
      const name = i < 2 ? 'Downham’s Lane' : 'Fraser Road'
      k.box(0, 2.34, 0.68, shelterWidth + 0.15, 0.17, 0.045, 'metal:#2c5144')
      k.sign(0, 2.34, 0.706, 1.95, 0.148, name, '#2c5144', '#f5f4eb', 0, { weight: 580, border: false })
    })
    stand(k, at(flag, r), yaw(flag) + (Math.sign(r) * Math.PI) / 2, () => busStop(k))
    yield
  }
  for (const [s, r] of lamps) {
    terrain(k, () => column(k, ...at(s, r), yaw(s) + (r > 0 ? Math.PI : 0)))
    yield
  }
  stand(k, pillar, yaw(225.44), () => letterBox(k))
}

export default {
  *paint(k) {
    terrain(k, () => band(k, start, end, west, east, -0.007, tarmac))
    yield
    yield* paintYard(k, fronts)
    yield* paths(k, -1)
    yield* paths(k, 1)
    yield* junctions(k)
    crossing(k)
    yield
    yield* markings(k)
    yield* fixtures(k)
  },
} satisfies Place
