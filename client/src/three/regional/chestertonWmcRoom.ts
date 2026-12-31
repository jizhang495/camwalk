import { panel, stroke } from '../blocks/botolphMasonry'
import { prints } from '../blocks/norfolkJoinery'
import { brassPendant } from '../blocks/stAndrewBar'
import { terrain, type Kit } from '../kit'
import { clubBar } from './chestertonWmcBar'
import { counter, door, footballAt, hall, poolAt, snugAt } from './chestertonWmcPlan'
import { pubSnug } from './kiteTaprooms'

// CAMRA identifies these three front-room games. Positions are estimated
// to allow a clear central route from the gable door to the counter.

const table = 'board:#533021'
const baize = '#286442'
const frame = 'metal:#302f2c'

function legs(k: Kit, w: number, d: number) {
  for (const x of [-w, w]) for (const z of [-d, d]) k.box(x, 0.331, z, 0.101, 0.674, 0.102, table)
}

function pool(k: Kit) {
  legs(k, 0.488, 0.891)
  k.box(0, 0.593, 0, 1.181, 0.271, 2.088, table)
  k.box(0, 0.74, 0, 1.077, 0.04, 1.98, baize)
  for (const s of [-1, 1]) {
    k.box(0.567 * s, 0.749, 0, 0.095, 0.083, 2.06, table)
    k.box(0, 0.749, s, 1.1, 0.083, 0.094, table)
    for (const z of [-0.949, 0, 0.949]) k.cyl(0.514 * s, 0.788, z, 0.05, 0.05, 0.017, frame, 8)
  }
  for (let i = 0; i < 7; i++) {
    const tint = !i ? '#e3dfd0' : i === 1 ? '#231e1c' : i % 2 ? '#b12d27' : '#c99f30'
    k.ball(0.373 * Math.sin(i * 4.3), 0.786, 0.784 * Math.cos(i * 5.1), 0.027, 0.027, 0.027, tint)
  }
  k.rod(-0.1, 0.791, -0.84, 0.55, 0.796, -0.25, 0.008, '#be9760', 6)
  k.rod(0, 2.078, 0, 0, 2.71, 0, 0.014, frame, 6)
  k.rod(0, 2.078, -0.69, 0, 2.078, 0.69, 0.026, 'metal:#977132', 7)
  for (const z of [-0.59, 0, 0.59]) {
    k.cyl(0, 1.976, z, 0.053, 0.179, 0.192, 'metal:#24523c', 10)
    k.cyl(0, 1.882, z, 0.16, 0.16, 0.01, '#f8e6bc', 10)
  }
}

function football(k: Kit) {
  legs(k, 0.27, 0.52)
  k.box(0, 0.698, 0, 0.733, 0.167, 1.301, table)
  k.box(0, 0.788, 0, 0.689, 0.036, 1.29, baize)
  for (const s of [-1, 1]) {
    k.box(0.345 * s, 0.843, 0, 0.041, 0.152, 1.36, table)
    k.box(0, 0.846, 0.653 * s, 0.698, 0.164, 0.052, table)
  }
  for (let i = 0; i < 8; i++) {
    const z = (i - 3.5) * 0.15,
      a = i % 2 ? 1 : -1
    k.rod(-0.481, 0.869, z, 0.481, 0.869, z, 0.009, 'metal:#a4a3a0', 6)
    k.rod(0.393 * a, 0.869, z, 0.507 * a, 0.869, z, 0.017, frame, 6)
    const n = i === 0 || i === 7 ? 1 : 3
    for (let j = 0; j < n; j++)
      k.box((j - (n - 1) / 2) * 0.2, 0.882, z, 0.038, 0.133, 0.035, i % 2 ? '#d2c4a3' : '#a82f26')
  }
}

function darts(k: Kit) {
  k.box(0, 0, 0.031, 0.827, 0.718, 0.057, table)
  for (const [r, z, t] of [
    [0.292, 0.068, '#21382f'],
    [0.23, 0.084, '#201e20'],
    [0.18, 0.097, '#c9b690'],
    [0.113, 0.111, '#873531'],
    [0.094, 0.125, '#211e1f'],
    [0.018, 0.139, '#a5342b'],
  ] as const)
    k.cyl(0, 0, z, r, r, 0.014, t, 20, Math.PI / 2)
  for (let i = 0; i < 20; i++) {
    const a = (i * Math.PI) / 10
    stroke(
      k,
      0.018 * Math.cos(a),
      0.018 * Math.sin(a),
      0.19 * Math.cos(a),
      0.19 * Math.sin(a),
      0.146,
      0.006,
      '#908979'
    )
  }
  k.box(-0.636, 0.015, 0.021, 0.342, 0.602, 0.047, '#263332')
  for (let i = 0; i < 6; i++) panel(k, -0.636, 0.193 - 0.072 * i, 0.047, 0.264, 0.004, '#c4c6b5')
}

function room(k: Kit) {
  const cream = 'render:#e5d6bb'
  terrain(k, () =>
    k.convexGround(
      [
        [0.14, 0],
        [7.86, 0],
        [7.86, hall],
        [0.14, hall],
      ],
      0.032,
      'weatheredOak:#7e5236'
    )
  )
  k.box(4, 2.819, -4.956, 7.68, 0.228, 9.667, '#e1daca')
  k.box(4, 1.336, hall - 0.085, 7.68, 3.051, 0.17, cream)
  // Closed door to the rear function room.
  k.box(6.865, 1.063, hall + 0.024, 1.064, 2.206, 0.067, table)
  k.box(6.865, 1.11, hall + 0.065, 0.942, 2.089, 0.046, 'board:#82533b')
  k.box(6.5, 1.011, hall + 0.118, 0.147, 0.037, 0.061, 'metal:#bf9a52')
  k.sign(6.865, 1.609, hall + 0.099, 0.725, 0.123, 'FUNCTION ROOM', '#452b23', '#ecc675')
  for (const s of [-1, 1]) {
    const x = 4 + s * 3.812
    k.box(x, 1.31, -4.916, 0.043, 2.951, 9.746, cream)
    k.box(x - s * 0.028, 0.473, -4.904, 0.026, 1.068, 9.715, table)
    k.box(x - s * 0.038, 1.012, -4.904, 0.069, 0.06, 9.73, 'board:#a46645')
  }
  for (const [a, b] of [
    [0.18, door - 0.68],
    [door + 0.68, 7.82],
  ])
    k.box((a + b) / 2, 1.358, -0.153, b - a, 3.023, 0.055, cream)
  k.box(door, 2.57, -0.151, 1.36, 0.386, 0.052, cream)
  k.at(0.226, 1.655, -5.884, Math.PI / 2, () => prints(k, 3))
  k.at(7.774, 1.695, -5.436, -Math.PI / 2, () => prints(k, 2))
  k.at(7.771, 1.728, -2.158, -Math.PI / 2, () => darts(k))
  for (const [x, z] of [
    [3.117, -2.719],
    [5.681, -4.314],
    [2.159, -6.076],
    [6.794, -7.624],
  ])
    k.at(x, 0, z, 0, () => brassPendant(k, 2.719, 'light:#ffe4aa'))
}

export function clubRoom(k: Kit, grade: (x: number, z: number) => number) {
  room(k)
  for (const [point, game] of [
    [poolAt, pool],
    [footballAt, football],
  ] as const)
    k.at(point[0], grade(...point), point[1], 0, () => game(k))
  k.at(snugAt[0], grade(...snugAt), snugAt[1], Math.PI / 2, () => pubSnug(k, '#714337'))
  k.at(0, grade(4.19, counter), counter, 0, () => clubBar(k))
}
