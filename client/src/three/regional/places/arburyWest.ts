import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { roadStencil } from '../../roadStencil'
import { dashes, zebra, zigzag } from '../laidPavement'
import { letterBox } from '../millFixtures'
import { meshFence } from '../newStreetWorksParts'
import { beacon, column, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { strip } from '../ruralParts'
import { paintYard } from '../yardParts'
import {
  at,
  beacons,
  box,
  frame,
  grounds,
  lamps,
  mesh,
  nameplate,
  notice,
  school,
  warning,
  yaw,
} from './plans/arburyWest'

// Arbury Road, from the St Laurence school drive to Mere Way. Keep
// both mapped walks, both cycleways and the three crossing paths.
// Geograph 5238338 (2016) gives the parallel crossing and play area.
// Geograph 5950354 (2018) shows the crossing after red tracks arrived.
// GCP records completion in 2021. Use the same section as arburyTracks.
// https://www.greatercambridge.org.uk/projects/arbury-road
// https://www.geograph.org.uk/photo/5238338
// https://www.geograph.org.uk/photo/5950354
const white = 'marking:#e8e6dc'
const yellow = 'marking:#dec474'
const red = 'asphalt:#a76f68'
const kerb = 'stone:#c4bbb0'
const print = { font: 'Arial,sans-serif', border: false, weight: 700 }
const blue = '#324c88'
const cream = '#eeeae0'
const steel = 'metal:#777f82'
const charcoal = '#252a30'

/** Leave the mouths at St Albans Road, Albemarle Way and Mere Way
 * flush. The red tracks cross the side turns. Estimate positions of
 * the cycle symbols, dropped kerbs, yellow lines and white zigzags. */
const ribbon: NonNullable<Place['ribbon']> = (k, f, i, section) => {
  const { point, d } = section
  const [a, b] = [f.points[i], f.points[i + 1]]
  const turn = Math.atan2(a[1] - b[1], b[0] - a[0])
  const start = f.points
    .slice(1, i + 1)
    .reduce((s, p, j) => s + Math.hypot(p[0] - f.points[j][0], p[1] - f.points[j][1]), 0)
  const end = start + d
  const draw = (l: number, r: number, finish: string, y: number, from: number, to: number) => {
    const t = Math.max(0, (from - start) / d)
    const u = Math.min(1, (to - start) / d)
    if (u > t) strip(k, section, l, r, finish, y, t, u)
  }
  strip(k, section, -2.66, 2.66, 'asphalt:#878482', -0.008)
  for (const side of [-1, 1]) {
    const inner = side * 2.6,
      outer = side * 4.5
    strip(k, section, inner, outer, red, -0.006)
    const open =
      side < 0
        ? [
            [2.65, 75.86],
            [82.62, 126.57],
            [129.58, 296.27],
            [307.35, 348.6],
            [351.8, 392.7],
          ]
        : [
            [0, 75.86],
            [82.62, 93.74],
            [104.4, 126.57],
            [129.58, 348.6],
            [351.8, 386.7],
          ]
    // Pavement next to the two south garden runs, the school fence and
    // the later north verge. Elsewhere there is a separate mapped walk.
    for (const [from, to] of side < 0
      ? [
          [2.7, 156.9],
          [307.4, 392.62],
        ]
      : [
          [0, 93.7],
          [105.6, 386.7],
        ])
      draw(outer, side * 6.46, 'asphalt:#939090', -0.018, from, to)
    for (const [from, to] of open) {
      draw(inner, inner + side * 0.11, kerb, -0.002, from, to)
      draw(outer, outer + side * 0.131, kerb, -0.001, from, to)
      if (from < 126) draw(inner, inner - side * 0.07, white, 0.002, from, to)
      else
        for (const s of [0.17, 0.31])
          draw(inner - side * s, inner - side * (s + 0.056), yellow, 0.002, from, to)
    }
    for (const s of side < 0
      ? [8.8, 56.4, 90.61, 146.3, 218.1, 291.3, 328.1, 378.6]
      : [25.1, 71.21, 111.92, 177.1, 249.9, 311.4, 355.1, 388.4]) {
      if (s < start || s >= end) continue
      const [x, , z] = point((s - start) / d, side * 3.55, 0)
      k.at(x, 0, z, turn + (side * Math.PI) / 2, () => roadStencil(k, true, 0.003))
    }
  }
}

function crossing(k: Kit) {
  // Centre the crossing on w4072494. The slightly narrower red strip
  // beside it carries cycles from the park to the signed cycle path.
  pave(k, [at(76.1, -4.65), at(79.37, -4.65), at(79.37, 4.65), at(76.1, 4.65)], -0.0034, 'asphalt:#5f5b59')
  pave(k, [at(79.37, -4.65), at(81.94, -4.65), at(81.94, 4.65), at(79.37, 4.65)], -0.003, 'asphalt:#945a55')
  pave(k, [at(76.16, 4.59), at(82.74, 4.59), at(83.21, 9.59), at(76.46, 9.8)], -0.013, 'asphalt:#656061')
  zebra(k, at(77.69, -4.42), at(77.69, 4.42), 2.99)
  for (const s of [79.59, 81.73]) dashes(k, [at(s, -4.44), at(s, 4.44)], 0.34, 0.32, 0.31)
  for (const o of [-1, 1]) {
    const s = o < 0 ? 75.53 : 82.54
    dashes(k, [at(s, 0), at(s, o * 4.48)], 0.48, 0.31, 0.169)
    for (const r of [0, 2.27, -2.27]) zigzag(k, [at(s, r), at(s + o * 9.8, r)])
    const [x, z] = at(80.69, o * 3.69)
    terrain(k, () => k.at(x, 0, z, yaw + (o > 0 ? 0 : Math.PI), () => roadStencil(k, true, 0.004)))
    pave(
      k,
      [at(76.39, 4.72 * o), at(79.2, 4.72 * o), at(79.2, 5.73 * o), at(76.39, 5.73 * o)],
      -0.005,
      'pavement:#bb7b6a'
    )
  }
  for (const p of beacons) beacon(k, p, yaw)
}

// Yellow school warning in the May 2018 view looking north-west.
// The short straight strokes use the same draped road paint as the zigzags.
const strokes: Record<string, number[][]> = {
  S: [[1, 0, 0, 0, 0, 0.5, 1, 0.5, 1, 1, 0, 1]],
  C: [[1, 0, 0, 0, 0, 1, 1, 1]],
  H: [
    [0, 0, 0, 1],
    [0, 0.5, 1, 0.5],
    [1, 0, 1, 1],
  ],
  O: [[0, 0, 1, 0, 1, 1, 0, 1, 0, 0]],
  L: [[0, 0, 0, 1, 1, 1]],
  K: [
    [0, 0, 0, 1],
    [1, 0, 0, 0.53, 1, 1],
  ],
  E: [
    [1, 0, 0, 0, 0, 1, 1, 1],
    [0, 0.48, 0.89, 0.48],
  ],
  P: [[0, 1, 0, 0, 1, 0, 1, 0.5, 0, 0.5]],
  A: [
    [0, 1, 0.42, 0, 0.58, 0, 1, 1],
    [0.18, 0.6, 0.82, 0.6],
  ],
  R: [
    [0, 1, 0, 0, 1, 0, 1, 0.5, 0, 0.5],
    [0.37, 0.51, 1, 1],
  ],
}
function clear(k: Kit) {
  const [x, z] = at(110.06, -2.23)
  terrain(k, () =>
    k.at(x, 0, z, -0.73, () => {
      function line(a: number, b: number, c: number, d: number, w = 0.063) {
        k.box(
          (a + c) / 2,
          0.004,
          (b + d) / 2,
          Math.hypot(c - a, d - b) + w * 0.64,
          0.004,
          w,
          yellow,
          0,
          Math.atan2(b - d, c - a)
        )
      }
      for (const [j, ch] of [...'SCHOOL KEEP CLEAR'].entries()) {
        const start = j * 0.493 - 4.08
        for (const path of strokes[ch] ?? [])
          for (let i = 2; i < path.length; i += 2)
            line(start + path[i - 2] * 0.31, path[i - 1] * 0.69, start + path[i] * 0.31, path[i + 1] * 0.69)
      }
      for (const side of [-1, 1]) {
        line(side * 4.43, 0, side * 4.79, 0, 0.096)
        line(side * 4.79, 0, side * 4.79, 0.76, 0.096)
        for (let i = 0; i < 7; i++)
          line(side * (4.79 + i * 1.29), i % 2 ? 0 : 0.76, side * (6.08 + i * 1.29), i % 2 ? 0.76 : 0, 0.093)
      }
    })
  )
}

// School approach in the 16 October 2022 Commons view. The sign faces
// drivers coming from King's Hedges Road. Its lower plate identifies
// the side-by-side walking and cycling crossings.
function notices(k: Kit) {
  stand(k, warning, yaw - 1.02, () => {
    k.cyl(0, 1.61, 0, 0.042, 0.047, 3.36, steel, 9)
    for (const y of [2.67, 3.36]) {
      k.tri([0.375, y - 0.216, 0.032], [-0.375, y - 0.216, 0.032], [0, y + 0.432, 0.032], steel)
      for (const [r, z, tint] of [
        [0.432, 0.04, 'enamel:#9d2622'],
        [0.317, 0.049, cream],
      ] as const)
        k.tri([-0.866 * r, y - r / 2, z], [0.866 * r, y - r / 2, z], [0, y + r, z], tint)
    }
    k.cyl(-0.023, 2.786, 0.068, 0.029, 0.029, 0.019, charcoal, 8, Math.PI / 2)
    const stroke = (x: number, y: number, X: number, Y: number) =>
      k.rod(x, y, 0.069, X, Y, 0.069, 0.013, charcoal, 5)
    stroke(-0.025, 2.75, 0, 2.641)
    for (const s of [-1, 1]) {
      stroke(0, 2.64, s * 0.1, 2.562)
      stroke(-0.025, 2.73, s * 0.086, 2.662)
      k.cyl(0.12 * s, 3.281, 0.069, 0.057, 0.057, 0.011, charcoal, 10, Math.PI / 2)
      k.cyl(0.12 * s, 3.281, 0.082, 0.043, 0.043, 0.011, cream, 10, Math.PI / 2)
      stroke(0, 3.28, 0.061 * s, 3.38)
      stroke(s * 0.12, 3.28, 0.06 * s, 3.401)
    }
    stroke(-0.066, 3.38, 0.066, 3.38)
    k.box(0, 2.245, 0.054, 1.1, 0.34, 0.037, charcoal)
    k.box(0, 2.245, 0.076, 1.06, 0.3, 0.012, cream)
    k.sign(0, 2.309, 0.084, 1.01, 0.109, 'PEDESTRIAN AND', 'transparent', charcoal, 0, print)
    k.sign(0, 2.171, 0.084, 0.97, 0.109, 'CYCLE CROSSING', 'transparent', charcoal, 0, print)
  })
  stand(k, notice, yaw - 0.12, () => {
    for (const x of [-0.54, 0.54]) k.box(x, 0.89, 0, 0.072, 1.86, 0.072, cream)
    k.box(0, 1.624, 0.052, 1.47, 0.75, 0.067, cream)
    k.box(0, 1.953, 0.065, 1.47, 0.183, 0.068, blue)
    k.cyl(0, 2.012, 0.049, 0.173, 0.173, 0.066, blue, 18, Math.PI / 2)
    k.box(0, 2.108, 0.104, 0.018, 0.092, 0.008, cream)
    k.box(0, 2.126, 0.105, 0.089, 0.018, 0.008, cream)
    k.sign(0, 1.952, 0.104, 1.409, 0.097, 'St Laurence Catholic Primary School', 'transparent', cream, 0, print)
    k.sign(0.238, 1.735, 0.089, 0.923, 0.097, 'Welcome to our School', 'transparent', blue, 0, print)
    k.rod(-0.52, 1.28, 0.104, -0.48, 1.576, 0.104, 0.017, '#795942', 5)
    for (const [i, c] of ['#92bc79', '#edb95d', '#d98572', '#6bacc1', '#e3a751'].entries()) {
      const x = -0.469 + Math.cos(i * 1.253) * 0.143,
        y = 1.61 + Math.sin(i * 1.253) * 0.113
      k.cyl(x, y, 0.116, 0.071, 0.071, 0.019, c, 10, Math.PI / 2)
    }
  })
}

function groundsAndGate(k: Kit) {
  meshFence(k, mesh, 1.42, 'metal:#666d6c', '#808782')
  stand(k, at(31.985, -7.14), yaw, () => {
    for (const x of [-1.43, 0, 1.43]) k.box(x, 0.73, 0, 0.075, 1.49, 0.079, steel)
    for (const y of [0.065, 1.4]) k.box(0, y, 0, 2.86, 0.062, 0.067, steel)
    k.box(0, 1.207, 0.085, 0.265, 0.112, 0.039, charcoal)
  })
  pave(k, [at(30.93, -7), at(33.29, -7), school(4.32, 0.96), school(2.12, 0.96)], -0.014, 'asphalt:#aaa397')
  pave(
    k,
    [school(2.12, 1.02), school(4.32, 1.02), school(4.37, -10.81), school(2.06, -10.81)],
    -0.013,
    'pavement:#bab3a5'
  )
  pave(
    k,
    [school(-19.83, 1.58), school(26.56, 1.58), school(27.61, 2.73), school(-19.78, 2.73)],
    -0.016,
    'asphalt:#a9a496'
  )
  pave(
    k,
    [school(26.83, 1.66), at(79.5, -20.67), at(81.2, -39.8), school(25.85, -21.83)],
    -0.015,
    'asphalt:#858480'
  )
  // Low pickets outside the infant classrooms.
  stand(k, school(16.9, 2.06), -0.885, () => {
    const paint = ['#d1914d', '#469390', '#a35563', '#729dcd', '#dbbf53']
    for (let i = 0; i < 27; i++) k.box((i - 13) * 0.085, 0.5, 0, 0.067, 0.94, 0.041, paint[i % 5])
    for (const y of [0.21, 0.79]) k.box(0, y, -0.041, 2.38, 0.062, 0.051, '#826a49')
  })
  // Hoop and ropes on the grass in front of the play hardstanding.
  stand(k, frame, yaw, () => {
    const red = 'metal:#a4482f'
    for (const x of [-2.19, 0, 2.19]) {
      for (const z of [-1.11, 1.11]) k.cyl(x, 0.8, z, 0.044, 0.044, 1.68, red, 7)
      k.rod(x, 1.597, -1.11, x, 1.597, 1.11, 0.046, '#405d83', 7)
    }
    for (const z of [-1.11, 1.11]) k.rod(-2.19, 1.597, z, 2.19, 1.597, z, 0.044, '#c59743', 7)
    for (const x of [0.39, 1.11, 1.84]) {
      k.rod(x, 0.938, 1.11, x, 1.597, 1.11, 0.017, charcoal, 5)
      for (let j = 0; j < 12; j++) {
        const point = (i: number): Vec2 => [
          x + 0.238 * Math.sin((i * Math.PI) / 6),
          0.688 + 0.238 * Math.cos((i * Math.PI) / 6),
        ]
        k.rod(...point(j), 1.11, ...point(j + 1), 1.11, 0.057, charcoal, 5)
      }
    }
    for (const height of [0.53, 1.08, 1.34]) {
      k.rod(-2.19, height, 1.11, -1.12, height - 0.23, 1.11, 0.026, '#456692', 5)
      k.rod(-1.12, height - 0.23, 1.11, 0, height, 1.11, 0.026, '#456692', 5)
    }
  })
}

export default {
  ribbon,
  *paint(k) {
    crossing(k)
    clear(k)
    yield
    for (const { point, turn } of lamps) column(k, point, turn, 6.68)
    yield
    groundsAndGate(k)
    notices(k)
    yield
    // Albemarle Way. Keep the small grass triangle and the red box
    // shown in April 2016, without the superseded mini-roundabout.
    // https://www.geograph.org.uk/photo/5108078
    stand(k, box, -1.14, () => letterBox(k, false))
    stand(k, nameplate, -1.42, () => {
      for (const x of [-0.61, 0.61]) k.box(x, 0.413, 0, 0.049, 0.865, 0.049, charcoal)
      k.box(0, 0.818, 0.031, 1.46, 0.525, 0.045, cream)
      k.sign(0, 0.835, 0.057, 1.383, 0.189, 'ALBEMARLE WAY', 'transparent', charcoal, 0, print)
    })
    yield* paintYard(k, grounds)
  },
} satisfies Place
