import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, factoryLight, iron, limestone, stoneLights, strip } from './freeSchoolCourts'
import type { BuildingDetail } from './types'

const gault = 'stock:#d6c6af'
const brick = 'brick:#be896f'
const cope = 'stone:#cbbda3'
const white = '#e5dfd2'
const blue = 'enamel:#4974a0'
const roof = 'slate:#947e74'
const steel = 'metal:#41403f'
const deck = 14.21

// The 1899 tablet sits between the two larger three-light groups. Suggest
// the smaller lines of the inscription in bronze, above the paired volutes.
function memorial(k: Kit) {
  k.box(0, 5.966, 0.057, 2.621, 1.144, 0.149, limestone)
  k.box(0, 5.966, 0.139, 2.298, 0.867, 0.039, 'stone:#d6c8af')
  for (let j = 0; j < 8; j++) {
    const y = 6.303 - j * 0.096
    if (j === 2)
      k.sign(0, y, 0.169, 1.728, 0.102, 'JOHN HOPKINSON  M A  D SC  F R S', '#d6c8af', '#414337', 0, {
        border: false,
      })
    else strip(k, 0, y, 0.168, j === 1 || j === 5 ? 1.359 : 2.007, 0.021, '#8e8b76')
  }
  for (const y of [5.351, 6.574]) k.box(0, y, 0.104, 2.822, 0.077, 0.248, cope)
  k.box(0, 5.249, 0.125, 0.599, 0.236, 0.193, limestone)
  k.sign(0, 5.249, 0.229, 0.401, 0.159, '1899', '#e5d5b9', '#8e7960', 0, { border: false })
  for (const s of [-1, 1]) {
    k.box(0.842 * s, 4.995, 0.071, 1.07, 0.189, 0.156, limestone, 0, 0, s * 0.398)
    for (const [x, y, r] of [
      [0.271, 4.915, 0.225],
      [1.266, 5.167, 0.146],
    ]) {
      k.cyl(s * x, y, 0.106, r, r, 0.167, limestone, 10, Math.PI / 2)
      k.cyl(s * x, y, 0.202, r * 0.54, r * 0.54, 0.048, cope, 10, Math.PI / 2)
    }
  }
}

function hopkinson(k: Kit, w: number, h: number) {
  k.box(0, h / 2, -0.059, w, h, 0.154, brick)
  k.box(0, 0.418, 0.031, w, 0.864, 0.148, 'brick:#906f60')
  k.box(0, 0.875, 0.07, w, 0.09, 0.188, cope)
  for (let j = -6; j <= 6; j++) {
    const x = (j * w) / 13,
      head = 14.552 - Math.abs(j) * 0.697
    k.box(x, (head + h) / 2, -0.162, w / 13, head - h, 0.373, brick)
    k.box(x, head, -0.132, w / 13 + 0.145, 0.111, 0.629, limestone)
    k.box(x, head - 0.091, -0.131, w / 13 + 0.083, 0.078, 0.495, cope)
  }
  for (const i of [-1, 0, 1]) {
    const u = 3.22 * i,
      width = i === 0 ? 2.484 : 1.712
    const n = i === 0 ? 3 : 2,
      base = i === 0 ? 6.697 : 7.406,
      ht = i === 0 ? 4.175 : 2.805
    stoneLights(k, u, 1.045, width, 3.411, n, [0.554], 4)
    stoneLights(k, u, base, width, ht, n, i === 0 ? [1 / 3, 2 / 3] : [0.5], n * 2)
    for (const s of [-1, 1]) {
      for (const y of [1.665, 2.744, 3.819, base + 0.445, base + ht - 0.445])
        k.box(u + s * (width / 2 + 0.163), y, 0.043, 0.104, 0.373, 0.072, limestone)
    }
  }
  for (const s of [-1, 1]) k.box(s * 0.182, 12.822, 0.081, 0.276, 0.667, 0.07, 'perforated:#453c32')
  k.box(0, 13.222, 0.101, 0.999, 0.137, 0.154, limestone)
  for (const u of [-0.389, 0, 0.389]) k.box(u, 12.821, 0.106, 0.083, 0.667, 0.113, limestone)
  memorial(k)
  downpipe(k, -w / 2 + 0.092, h)
}

// The east end steps in behind the low teaching-room door and iron stair.
// Keep their fronts on the mapped line and the full height spiral inside it.
const well: Vec2[] = [
  [137.235, 101.659],
  [135.325, 102.532],
  [137.83, 108.013],
]
const ridgeEnd: Vec2 = [125.39, 113.797]
function roofs(k: Kit, b: Feature, h: number) {
  const corners: Vec2[] = [b.points[2], b.points[5], ...well, ridgeEnd]
  const peak = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const [a, c] = peak(b.points[1], b.points[9]),
    [u, v] = peak(b.points[2], ridgeEnd)
  for (const [front, rear] of [
    [b.points[1], b.points[2]],
    [ridgeEnd, b.points[9]],
  ]) {
    const left = front === b.points[1]
    const [x, z] = front,
      [X, Z] = rear
    const [s, t] = left ? [a, c] : [u, v],
      [S, T] = left ? [u, v] : [a, c]
    k.tri([x, h, z], [s, 14.168, t], [X, h, Z], roof)
    k.tri([X, h, Z], [s, 14.168, t], [S, 14.168, T], roof)
  }
  // The long laboratory behind the gable has a flat top and two floors of
  // later brickwork. Divide the deck at the corner of the stair recess.
  k.convexGround([corners[0], corners[3], corners[2], corners[1]], deck, steel)
  k.convexGround([corners[0], corners[5], corners[4], corners[3]], deck, steel)
  const loop = corners.reverse()
  for (let i = 0; i < loop.length; i++) {
    const [x, z] = loop[i],
      [X, Z] = loop[(i + 1) % loop.length]
    k.at((x + X) / 2, 0, (z + Z) / 2, Math.atan2(z - Z, X - x), () => {
      const w = Math.hypot(X - x, Z - z)
      k.box(0, (deck + h) / 2, -0.115, w + 0.029, deck - h, 0.23, brick)
      k.box(0, deck - 0.02, -0.032, w + 0.082, 0.125, 0.366, steel)
    })
  }
}

function court(k: Kit, w: number) {
  k.box(0, 9.112, 0.007, w, 2.136, 0.044, brick)
  for (let j = 0; j < 5; j++) {
    const x = (j - 2) * 3.177
    for (const y of [9.042, 11.913]) factoryLight(k, x, y, 2.263, 1.276, 4, 1, white, 'glass:#778395')
    if (j < 4) factoryLight(k, x, 0.582, 1.989, 2.858, 4, 4, white)
    factoryLight(k, x, 4.387, 1.989, 3.046, 4, 6, white)
    k.box(x, 5.91, 0.133, 1.989, 0.105, 0.089, white)
  }
  downpipe(k, -4.767, deck - 0.158)
  downpipe(k, 1.591, deck - 0.158)
  // The paired blue lights in the return beside Social Anthropology.
  k.at(5.182, 0, 0, 0, () => {
    k.box(0, 1.534, 0.043, 1.881, 3.108, 0.109, white)
    for (const x of [-0.398, 0.398]) {
      k.box(x, 1.142, 0.108, 0.783, 2.269, 0.064, blue)
      for (const [y, ht, n] of [
        [1.674, 0.975, 3],
        [0.605, 0.641, 2],
      ]) {
        strip(k, x, y, 0.157, 0.591, ht, 'glass:#504f4a')
        strip(k, x, y, 0.164, 0.044, ht, blue)
        for (let i = 1; i < n; i++) strip(k, x, y + ht * (i / n - 0.5), 0.166, 0.607, 0.044, blue)
      }
    }
    k.box(0, 2.639, 0.111, 1.537, 0.537, 0.056, 'glass:#535651')
    k.box(0, 3.17, 0.233, 2.108, 0.143, 0.518, cope)
    k.box(-0.107, 1.095, 0.18, 0.039, 0.389, 0.068, steel)
    k.box(-1.113, 0.941, 0.089, 0.099, 0.151, 0.096, iron)
  })
}

function spiral(k: Kit) {
  k.cyl(-0.408, 5.759, -1.082, 0.064, 0.064, 11.553, steel, 8)
  const point = (i: number) => {
    const angle = Math.PI + (i * Math.PI) / 9
    return {
      x: Math.cos(angle),
      z: -Math.sin(angle),
      y: i < 36 ? (i * 4.08) / 18 : 8.16 + ((i - 36) * 3.28) / 18,
      angle,
    }
  }
  for (let i = 0; i < 54; i++) {
    const p = point(i),
      q = point(i + 1)
    k.box(-0.408 + 0.433 * p.x, p.y + 0.104, -1.082 + 0.433 * p.z, 0.865, 0.067, 0.239, iron, 0, p.angle)
    const x = -0.408 + 0.838 * p.x,
      z = -1.082 + 0.838 * p.z
    if (i % 2 === 0) k.box(x, p.y + 0.616, z, 0.031, 1.023, 0.031, steel)
    k.rod(x, p.y + 1.124, z, -0.408 + 0.838 * q.x, q.y + 1.124, -1.082 + 0.838 * q.z, 0.023, steel, 6)
  }
  for (const y of [4.08, 8.16, 11.44]) {
    k.box(-2.238, y - 0.062, -1.531, 2.211, 0.142, 1.207, iron)
    k.box(-2.238, y + 1.032, -0.935, 2.211, 0.041, 0.045, iron)
    for (let i = 0; i < 7; i++) k.box(-3.311 + i * 0.359, y + 0.517, -0.935, 0.038, 1.051, 0.038, iron)
    k.box(-2.419, y + 1.042, -2.054, 0.951, 2.103, 0.095, blue)
    k.box(-2.419, y + 1.661, -1.998, 0.694, 0.535, 0.045, 'glass:#647275')
    k.box(-2.419, y + 2.189, -1.991, 1.246, 0.173, 0.256, limestone)
  }
  for (let j = 0; j < 11; j++) k.box(-1.31 + j * 0.188, 0.846, 0.031, 0.033, 1.73, 0.038, iron)
  k.box(-0.366, 1.683, 0.032, 1.923, 0.042, 0.054, iron)
  k.box(-0.366, 1.222, 0.068, 0.275, 0.36, 0.031, blue)
}

function teachingRooms(k: Kit) {
  k.box(-3.344, 1.282, -1.047, 3.972, 3.844, 2.11, gault)
  k.box(-0.35, -0.288, -1.037, 2.111, 0.654, 2.121, cope)
  k.box(-4.487, 3.889, -1.052, 1.684, 1.438, 2.112, gault)
  k.box(-4.481, 3.842, 0.044, 1.378, 0.47, 0.108, 'perforated:#4a4946')
  factoryLight(k, -4.397, 1.44, 1.256, 0.757, 2, 1)
  k.box(-2.48, 2.817, 0.021, 2.263, 0.839, 0.574, 'stone:#beb49d')
  k.box(-2.485, -0.297, 0.084, 1.724, 0.628, 0.301, cope)
  k.box(-2.485, 1.206, 0.05, 1.684, 2.421, 0.14, white)
  k.box(-2.763, 1.203, 0.137, 0.919, 2.308, 0.09, blue)
  k.box(-1.992, 1.203, 0.137, 0.602, 2.308, 0.09, blue)
  k.box(-2.577, 1.218, 0.19, 0.139, 1.746, 0.033, 'glass:#323a43')
  k.box(-2.385, 1.245, 0.214, 0.029, 0.451, 0.059, steel)
  k.box(-2.461, 0.136, 0.192, 1.538, 0.192, 0.052, 'metal:#aca89e')
  k.sign(-2.467, 2.621, 0.319, 1.786, 0.295, 'Phoenix Teaching Rooms', '#254b8a', '#fcfbf4', 0, {
    border: false,
  })
  spiral(k)
  factoryLight(k, 3.124, 0.716, 1.892, 2.957, 3, 4)
  downpipe(k, 4.982, deck - 0.097)
}

export default {
  id: 'w131662313',
  name: 'Phoenix Building Hopkinson gable',
  view: [101.738, 113.45, 111.31, 114.38, 5.84],
  wall: gault,
  eaves: 10.17,
  roofRise: 0,
  roof: steel,
  shell(b) {
    return { ...b, points: [...b.points.slice(0, 6), ...well, b.points[9]] }
  },
  extra(k, b, h) {
    roofs(k, b, h)
    k.at(137.53, 0, 102.305, 1.999525, () => teachingRooms(k))
  },
  facade(k, { w, h, x, z }) {
    if (x < 113) hopkinson(k, w, h)
    else if (x > 125 && x < 131 && z < 103) court(k, w)
    return true
  },
} satisfies BuildingDetail
