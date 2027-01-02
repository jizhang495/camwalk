import { terrain, type Kit } from '../../kit'
import { bin, busShelter, guardRail } from '../huntingdonFurniture'
import { dark, path, redLane, stone, white } from '../huntingdonRoad'
import { arrow, bollard, busStop, column, cycle, giveWay, signal } from '../madingleyFurniture'
import { bend, blisters, dropped, kerb, landing, lip, low, patch, strip, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { alongParts, boardFence, pave, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import {
  ahead,
  at,
  binSpot,
  cabinet,
  college,
  corner,
  cover,
  direction,
  fence,
  give,
  lamps,
  left,
  line,
  rails,
  returnFence,
  shelter,
  signals,
  stops,
  yaw,
} from './plans/northwestRoadside'

// Huntingdon Road, the signals and the turn into Girton Road.
// https://www.geograph.org.uk/photo/5151269 N Chadwick, 3 June 2016
// https://www.geograph.org.uk/photo/6963261 David Howard, 12 September 2021
// Both predate the narrower mouth and the slip paths. Use the mapped 2026
// layout for those. The older views guide the signs, cycle lane and fencing.
// https://www.girton-cambs.org.uk/2024/10/17/girton-local-highway-bid-progress-update/
const town = yaw - Math.PI / 2,
  village = yaw + Math.PI / 2
const curve = (corners: number[], closed = false) => bend(corners, closed).map(([u, v]) => at(u, v))
const north = curve([
  -91.17, -4.55, 0, -76, -6.15, 16, -37, -7.21, 18, -25, -8.42, 15, -1, -9.34, 20, 12, -9.36, 12, 22, -9.58, 10,
  25.8, -9.73, 4.3, 24.89, -13, 5, 20.41, -22.4, 14, 14.14, -34, 0,
])
const east = curve([19.33, -36.84, 0, 25.86, -25, 16, 30.79, -14.27, 9, 31.42, -9.67, 3.7, 35.1, -9.53, 0])
const south = line(
  -90.94,
  3.45,
  -79,
  6.61,
  -45,
  7.67,
  -29.65,
  7.94,
  -1.8,
  8.42,
  14,
  8.38,
  45,
  8.55,
  111.38,
  8.47
)

function carriageway(k: Kit) {
  // Tie into w53166350 at the fork. On the town side the north half
  // continues in girtonCycleway. Leave the Bunkers Hill return and the
  // private drive w1278163808 in place beneath the through road.
  pave(
    k,
    [
      ...north,
      ...east,
      ...line(29, -9.8, 28.72, -1.84, 60.95, -0.76, 77.84, 0.42, 111.32, -0.1),
      ...[...south].reverse(),
    ],
    -0.012,
    'asphalt:#bcb7ae'
  )
  // Patch repairs at the stop line and on the right-turn pocket.
  pave(k, line(-6.5, -5.6, 1.8, -5.91, 1.9, -4.28, -6.51, -4.1), -0.007, 'asphalt:#b4b0ac')
  pave(k, line(8.3, -2.36, 17.5, -2.4, 17.61, 1.89, 9.5, 2.32), -0.007, 'asphalt:#aca9a2')
  // Inbound cycle lane and the merge from the shared path w396911690.
  const red = line(9.89, -8.02, 11.4, -8.01, 21.79, -8.58, 29, -8.69)
  strip(k, red, -0.91, 0.91, -0.004, -0.004, redLane)
  strip(
    k,
    line(-29, -7.02, -23.4, -7.42, 1.2, -8.15, 9.9, -8.02),
    -0.91,
    0.91,
    -0.004,
    -0.004,
    'asphalt:#b7aba5'
  )
  strip(k, line(-36.75, -9.04, -31.35, -7.09, -26.92, -6.69), -0.82, 0.82, -0.006, -0.006, path)
  // Outbound lane on the south-west side. The short diagonal leads up
  // onto the shared pavement just past the signals (w1552970677).
  strip(k, line(-7.2, 6.7, -3.46, 9.34), -0.8, 0.8, -0.003, -0.003, path)
  strip(k, line(46.3, 7.58, 111.36, 7.53), -0.71, 0.71, patch, patch, 'asphalt:#b59b8e')
}

function verges(k: Kit) {
  // A grass strip separates the shared path from the road on the approach.
  const edge = low(dropped(north, [at(-33, -7.54), at(-0.42, -9.35), at(20.54, -22.4)]), 0.25)
  kerb(k, edge, -1, false, stone)
  landing(k, north, at(-0.42, -9.35), -0.8)
  pave(k, line(-2.71, -11.42, -2.58, -9.42, 1.73, -9.43, 1.58, -11.81), 0.002, path)
  pave(k, line(-7.1, -13.96, -7.12, -11.33, -3.33, -11.49, -3.46, -13.97), -0.008, path)
  // Slim cycle slips on either side of Girton Road and a flush crossing.
  const westSlip = curve([16.74, -35.41, 0, 18.13, -26, 7, 17.18, -21.15, 0])
  const eastSlip = curve([
    16.74, -35.41, 0, 24.18, -29.71, 4, 29.51, -25.27, 5, 35.03, -18.54, 5, 39.56, -14.58, 8, 43.77, -11.87, 4,
    48.42, -8.25, 0,
  ])
  strip(k, westSlip, -0.96, 0.96, -0.008, -0.008, path)
  strip(k, eastSlip, -1.07, 1.07, -0.008, -0.008, path)
  strip(k, line(17.18, -21.15, 23.16, -23.7, 29.51, -25.27), -1.19, 1.19, -0.006, -0.006, 'asphalt:#a29791')
  const turn = low(dropped(east, [at(25.86, -24.55)]), 0.27)
  kerb(k, turn, -1, false, stone)
  lip(k, turn, -1, 1.63, 0.001, path)
  pave(k, line(30.95, -14.25, 32.03, -10.18, 40.21, -11.25, 34.74, -16.65), -0.004, path)
  // The inbound stop has a paved bay behind the existing kerb.
  pave(k, line(61.56, -11.98, 61.6, -8.61, 69.18, -8.31, 69.09, -11.95), -0.011, path)

  const walks = [
    line(-90.94, 3.45, -79, 6.61, -45, 7.67, -31.9, 7.91),
    line(-27.57, 7.97, -1.8, 8.42, 11.02, 8.39),
    line(16.91, 8.4, 45, 8.55, 111.38, 8.47),
  ]
  for (const [i, walk] of walks.entries()) {
    const cuts = [[at(-67, 7)], [at(-4.81, 8.39), at(0.48, 8.4)], [at(73.1, 8.51), at(96.5, 8.49)]]
    const outer = low(dropped(walk, cuts[i]), 0.24)
    kerb(k, outer, 1, false, stone)
    lip(k, outer, 1, i === 1 ? 2.5 : 1.96, 0.002, path)
  }
  landing(k, walks[1], at(0.48, 8.4), 0.8)
  pave(k, line(-32, 7.9, -31.7, 9.88, -27.1, 10.01, -27.56, 7.96), -0.007, path)
  pave(k, line(11, 8.38, 11, 10.94, 16.95, 10.41, 16.93, 8.41), -0.006, path)
}

// Low rounded noses leave breaks for the drive, Bunkers Hill and Girton Road.
function island(k: Kit, corners: number[], finish: string) {
  const ring = curve(corners, true)
  pave(k, ring, 0.002, finish)
  kerb(k, { line: ring, lift: ring.map(() => 0.34) }, 1, true, stone)
}

function refuges(k: Kit) {
  island(k, [-76.5, -1.38, 1, -34.65, -2.14, 0.98, -34.54, 1.59, 1, -76.49, 0.87, 1], 'asphalt:#afa797')
  island(k, [-25.57, -2.23, 1.1, -1.92, -2.53, 0.3, -1.61, 2.49, 0.3, -25.39, 1.7, 1.05], 'asphalt:#a9a293')
  island(k, [1.57, -2.52, 0.3, 8.91, -2.33, 1.89, 9.1, 2.34, 1.88, 1.91, 2.49, 0.3], 'asphalt:#a9a293')
  // The two rounded refuges flank a single flush cycle and pedestrian path.
  pave(k, line(-2.19, -2.45, -1.93, 2.44, 2.14, 2.44, 1.85, -2.45), 0.003, path)
  for (const s of [-1, 1]) {
    const a = at(-1.41 + s * 0.14, s * 2.38),
      b = at(1.41 + s * 0.14, s * 2.38)
    blisters(k, a, b, -s * 0.8)
  }
  island(k, [17.6, -1.86, 1.35, 25.1, -1.8, 1.04, 25.08, 1.22, 0.93, 17.53, 1.89, 1.41], 'asphalt:#a59c8a')
  // The town-side lane already has its own raised kerb. The islands use
  // that existing paving, continuing it across the unloaded ends.
  island(k, [40.82, -1.19, 0.68, 54.14, -0.74, 0.64, 54.06, 0.64, 0.65, 40.82, 0.26, 0.68], path)
  island(k, [73.76, -0.58, 0.62, 77, -0.4, 0.68, 77, 0.95, 0.67, 73.7, 0.86, 0.68], path)
  for (const [u, v] of left) bollard(k, ...at(u, v), village)
  for (const points of rails) points.slice(1).forEach((b, i) => guardRail(k, points[i], b))
}

// Two rows of square studs, then the stop bars facing approaching traffic.
// Keep the lane edges broken over the slip for riders using Girton Road.
function markings(k: Kit) {
  for (const [v, V] of [
    [-9.09, -2.57],
    [2.59, 8.31],
  ])
    for (const u of [-1.51, 1.51])
      stripe(k, line(u + v * 0.052, v, u + V * 0.052, V), 0, 0.125, white, 0.13, 0.5)
  stripe(k, line(-2.95, -9, -2.58, -2.82), 0, 0.23, white)
  stripe(k, line(2.61, 2.71, 2.91, 8.15), 0, 0.23, white)
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) {
      const teeth = Array.from({ length: 9 }, (_, i) =>
        at(t * (3.28 + i * 1.72), s * (2.89 + (i % 2) * 0.43 - i * 0.035))
      )
      stripe(k, teeth, 0, 0.09, white)
      const outer = Array.from({ length: 7 }, (_, i) =>
        at(t * (3.31 + i * 1.26), s * (s > 0 ? 8.04 : 8.91) - s * (i % 2) * 0.37)
      )
      stripe(k, outer, 0, 0.084, white)
    }
  }
  stripe(k, line(-30, -6.12, -23.4, -6.52, -4, -7.11), 0, 0.11, white)
  stripe(k, line(2.03, -7.12, 11.4, -7.11, 21.79, -7.68), 0, 0.12, white)
  stripe(k, line(11.41, -6.94, 21.84, -7.11), 0, 0.1, white, 1.9, 1.12)
  for (const v of [-7.67, -9.57])
    stripe(k, line(21.8, v, 29, v - 0.1, 37.16, v + 0.18), 0, 0.11, white, 0.86, 0.89)
  stripe(k, line(37.16, -7.49, 60.98, -6.64, 71.75, -5.92), 0, 0.12, white)
  stripe(k, line(71.75, -5.92, 77.8, -5.47, 91.2, -5.68), 0, 0.11, white, 1, 1)
  stripe(k, line(-38.37, 6.16, -30, 6.31, -4.1, 6.71), 0, 0.1, white)
  stripe(k, line(3.31, 6.71, 25, 6.75, 111.35, 6.69), 0, 0.12, white)
  // The two long lanes split into a right turn and a through lane.
  stripe(k, line(31.95, 3.46, 49.81, 3.41, 78.56, 3.57, 111.35, 3.62), 0, 0.12, white, 3.82, 2.12)
  stripe(k, line(33, 1.72, 41.43, 0.61, 55.04, 0.98, 70.91, 1.31, 110.7, 0.41), 0, 0.1, white)
  for (const u of [47.6, 86]) {
    arrow(k, ...at(u, 2.21), village, 1)
    arrow(k, ...at(u, 5.19), village, 0)
  }
  // Worn hatching between the noses.
  stripe(k, line(-88, -0.59, -77.82, -1.87, -35.57, -2.58), 0, 0.1, white)
  stripe(k, line(-88, -0.59, -77.83, 1.44, -35.61, 1.96), 0, 0.1, white)
  stripe(k, line(-25.49, -2.65, -20.32, -2.76), 0, 0.1, white)
  stripe(k, line(-25.49, 2.12, -20.32, 2.33), 0, 0.1, white)
  for (const u of [-85, -82.35, -79.7]) {
    const span = (88 + u) * 0.13
    stripe(k, line(u, -0.36 - span, u - 1, -0.43, u, -0.33 + span), 0, 0.22, white)
  }
  for (const [u, v] of [
    [-19.5, -7.53],
    [16.6, -8.13],
    [30.32, -8.62],
    [51.12, -7.91],
  ])
    cycle(k, ...at(u, v), town)
  for (const u of [-20.7, 20.8, 64.7, 99.34]) cycle(k, ...at(u, u < 0 ? 7.26 : 7.49), village)
}

function girton(k: Kit) {
  // Tighter radii and the slim protected turn visible on the current map.
  stripe(k, line(16.74, -35.41, 23.16, -23.7, 27.93, -13.5, 28.33, -10), 0, 0.1, white, 2.11, 1.77)
  for (const v of [-10.04, -10.54]) stripe(k, line(28.31, v, 32.51, v + 0.09), 0, 0.17, white, 0.55, 0.32)
  stripe(k, line(29.03, -11.4, 30.77, -11.36, 29.21, -13.96, 29.03, -11.4), 0, 0.15, white)
  // Reinstated joints and recessed service covers.
  for (const [u, v, size] of [
    [25, -9.19, 1.1],
    [14.4, -7.97, 0.45],
    [-4.6, -4.28, 0.85],
    [37.55, 5.42, 0.46],
  ]) {
    const [x, z] = at(u, v)
    k.at(x, 0, z, yaw + 0.04, () => {
      k.box(0, -0.001, 0, size, 0.005, 0.72 * size, dark)
      k.box(0, 0.002, 0, size - 0.07, 0.003, 0.72 * size - 0.07, 'metal:#606367')
      for (let i = -2; i <= 2; i++) k.box(i * size * 0.16, 0.004, 0, 0.015, 0.002, 0.5 * size, 'metal:#4c5051')
    })
  }
  giveWay(k, ...at(give[0], give[1]), yaw + give[2])
  // The blue one-way arrow on the narrow return stands beside the give-way.
  const [x, z] = at(ahead[0], ahead[1])
  k.at(x, 0, z, yaw + ahead[2], () => {
    k.cyl(0, 1.2, 0, 0.033, 0.037, 2.6, 'metal:#414543', 8)
    k.box(0, 2.23, 0.05, 0.35, 0.49, 0.025, 'enamel:#265694')
    k.box(0, 2.21, 0.065, 0.039, 0.28, 0.009, '#ebece4')
    for (const s of [-1, 1]) k.box(0.047 * s, 2.304, 0.065, 0.037, 0.145, 0.008, '#ebece4', 0, 0, s * 0.76)
  })
  // Inbound cycle slip has its own indicated direction.
  cycle(k, ...at(36.1, -17.62), town - 0.74)
  cycle(k, ...at(26.43, -26.97), town - 0.69)
}

function pointer(k: Kit) {
  const [x, z] = at(...direction)
  k.at(x, 0.27, z, village, () => {
    const pale = '#e9e8df',
      ink = '#252729'
    for (const s of [-1, 1]) k.cyl(s * 0.43, 0.5, -0.06, 0.033, 0.033, 1.74, 'metal:#9c9c93', 8)
    k.box(0, 1.04, 0, 1.04, 0.68, 0.04, 'metal:#8c8b83')
    k.box(0, 1.04, 0.025, 1.01, 0.66, 0.018, pale)
    // Pointed end of the flag, with a dark chevron.
    for (const s of [-1, 1]) {
      k.box(0.52, 1.04 + 0.15 * s, 0.012, 0.19, 0.34, 0.042, pale, 0, 0, s * 0.44)
      k.box(0.5, 1.04 + 0.15 * s, 0.039, 0.068, 0.348, 0.012, ink, 0, 0, s * 0.44)
    }
    const style = { font: 'Arial,sans-serif', height: 0.85, border: false }
    k.sign(-0.124, 1.262, 0.038, 0.69, 0.16, 'Girton', pale, ink, 0, style)
    k.sign(-0.058, 1.086, 0.038, 0.82, 0.16, 'Oakington', pale, ink, 0, style)
    k.sign(-0.37, 0.87, 0.038, 0.19, 0.2, 'P', '#245096', pale, 0, style)
    k.sign(0.054, 0.934, 0.038, 0.47, 0.112, 'Girton', pale, ink, 0, style)
    k.sign(0.054, 0.812, 0.038, 0.5, 0.112, 'College', pale, ink, 0, style)
  })
}

function furniture(k: Kit) {
  for (const [u, v, face] of signals) signal(k, ...at(u, v), yaw + face)
  for (const [u, v, face] of lamps) column(k, ...at(u, v), yaw + face)
  for (const [u, v, face] of stops) busStop(k, ...at(u, v), yaw + face)
  const [x, z] = at(...shelter)
  k.at(x, 0, z, yaw, () => busShelter(k, 3.24, 1.26))
  const [X, Z] = at(...binSpot)
  k.at(X, 0, Z, yaw, () => bin(k, 'matte:#353f35'))
  const [a, b] = at(...cabinet)
  k.at(a, 0, b, yaw, () => {
    k.box(0, 0.53, 0, 1.12, 1.26, 0.49, 'metal:#898e86')
    k.box(0, 1.19, 0, 1.16, 0.07, 0.53, 'metal:#81867d')
    for (const s of [-1, 1]) {
      k.box(s * 0.269, 0.64, 0.25, 0.529, 0.99, 0.03, 'metal:#9da198')
      k.box(s * 0.053, 0.62, 0.276, 0.03, 0.095, 0.03, 'metal:#4c504d')
    }
  })
}

export default {
  *paint(k) {
    for (const part of [carriageway, verges, refuges, markings, girton, pointer, furniture]) {
      terrain(k, () => part(k))
      yield
    }
    // Raised lengths of weathered featheredge alternate along the boards.
    for (const run of [fence, returnFence]) {
      const h = run === fence ? 1.87 : 1.81
      boardFence(k, run, h, '#82796a')
      yield* alongParts(k, run, 1.83, (length, i) => {
        for (let j = 0; j < 6; j++)
          k.box(
            (j / 6 - 5 / 12) * length,
            h / 2 + 0.04,
            -0.021,
            0.139,
            h - 0.11,
            0.024,
            (i + j) % 3 ? 'matte:#756e62' : 'matte:#8d8270'
          )
      })
    }
    boardFence(k, corner, 1.96, '#594a3b')
    yield
    // Fine estate rail along the college side, behind the shared use path.
    yield* alongParts(k, college, 1.94, (length, _i, last) => {
      const steel = 'metal:#363b37'
      for (const x of last ? [-length / 2, length / 2] : [-length / 2])
        k.box(x, 0.49, 0, 0.05, 1.19, 0.052, steel)
      for (const y of [0.25, 0.51, 0.77, 1.03]) k.box(0, y, 0, length, 0.028, 0.023, steel)
    })
    for (const [, points, depth, height] of cover) {
      thicket(k, points, depth, height, { core: ['#4e6b38', '#385338', '#4a6336'], sprays: 6, rough: 0.23 })
      yield
    }
    for (const [u, v, h] of [
      [1.1, -16.2, 1.5],
      [4.15, -16.57, 2.16],
      [5.51, -16.7, 1.93],
      [39.18, -20.6, 2.72],
      [42.21, -18.39, 2.38],
      [45.3, -17.94, 2.11],
      [48.8, -14.4, 2.35],
      [-19.03, 13.54, 2.6],
      [-11.12, 13.07, 2.69],
      [6.04, 13.1, 2.78],
      [21.5, 13.47, 2.36],
      [47.18, 13.26, 2.34],
    ]) {
      shrub(k, ...at(u, v), h, h > 2.1 ? '#496736' : '#6a8647')
      yield
    }
  },
} satisfies Place
