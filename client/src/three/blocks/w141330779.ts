import type { Kit } from '../kit'
import { casement, pane } from './downingPlaceParts'
import type { BuildingDetail } from './types'

const buff = 'stock:#cdbca1'
const slate = 'slate:#73808d'
const iron = 'metal:#323b42'
const stone = 'stone:#d1c2a6'
const frame = '#e9e6da'
const glass = 'glass:#394959'
const eave = 6.94

function courtWindow(k: Kit, x: number, base: number, group: number) {
  const width = group * 0.79 + 0.142
  const y = base + 0.857
  k.box(x, y, 0.044, width, 1.715, 0.101, frame)
  for (let i = 0; i < group; i++) {
    const u = x + (i - (group - 1) / 2) * 0.79
    casement(k, u, y - 0.181, 0.103, 0.721, 1.177, 2, 3, frame, glass)
    pane(k, u, y + 0.618, 0.101, 0.706, 0.312, 'glass:#5d6770')
  }
  k.box(x, y + 0.436, 0.108, width, 0.081, 0.067, frame)
  k.box(x, base - 0.064, 0.087, width + 0.239, 0.131, 0.214, stone)
  k.box(x, base + 1.828, 0.042, width + 0.165, 0.209, 0.133, stone)
}

function yard(k: Kit) {
  // n3773272356 is in the old yard. The current public arrival is still
  // the church's Welcome entrance on Downing Place.
  const x = -1.647
  k.box(x, 1.432, 0.036, 4.321, 2.895, 0.123, '#4e606f')
  for (const s of [-1, 1]) {
    const u = x + s * 0.492
    pane(k, u, 1.215, 0.107, 0.901, 2.16, 'glass:#526169')
    pane(k, x + s * 1.515, 1.215, 0.107, 0.929, 2.16, glass)
    k.box(x + s * 1.024, 1.169, 0.113, 0.097, 2.328, 0.062, 'metal:#8a959e')
    k.box(x + s * 0.142, 1.113, 0.17, 0.038, 0.676, 0.047, 'metal:#c6c6c0')
    for (const y of [0.786, 1.431]) k.box(x + s * 0.142, y, 0.13, 0.041, 0.043, 0.104, 'metal:#aeb5b1')
    for (const y of [0.895, 1.527]) pane(k, x + s * 1.01, y, 0.122, 1.931, 0.044, '#b9c1b9')
    pane(k, x + s * 1.016, 2.585, 0.104, 1.933, 0.41, 'glass:#586975')
  }
  for (const y of [0.137, 2.336, 2.876]) k.box(x, y, 0.095, 4.35, 0.086, 0.102, iron)
  k.box(x, 3.118, -0.024, 4.711, 0.129, 0.931, slate, 0.246)
  k.box(x, 3.005, 0.425, 4.75, 0.123, 0.116, iron)
  k.box(x + 2.342, 1.29, 0.143, 0.152, 0.264, 0.087, 'metal:#71746c')
  pane(k, x + 2.342, 1.32, 0.196, 0.081, 0.097, '#232e34')
  courtWindow(k, 2.47, 1.063, 3)
  for (const u of [-2.083, 1.376]) courtWindow(k, u, 4.178, 3)
  k.box(-0.34, 6.441, 0.036, 8.481, 0.135, 0.149, 'stock:#aa9473')
  k.box(-0.34, 6.676, 0.026, 8.581, 0.217, 0.143, buff)
  // The triangular end is skewed relative to the long roof.
  k.tri([-4.676, eave, 0], [3.585, eave, 0], [-0.544, 10.251, 0], buff)
  for (const s of [-1, 1]) k.box(-0.544 + s * 2.057, 8.604, 0.041, 5.347, 0.138, 0.199, iron, 0, 0, -s * 0.677)
  k.box(-0.545, 7.887, 0.027, 0.888, 0.798, 0.099, 'stone:#b7a48c')
  for (let j = 0; j < 6; j++) k.box(-0.545, 7.621 + j * 0.103, 0.111, 0.679, 0.073, 0.083, iron, 0.258)
}

function roof(k: Kit) {
  // Frame along the boundary with the bar. The yard cuts the near gable
  // at an angle, so the west corner of each slope starts a little farther in.
  const a: [number, number, number] = [-0.071, eave, -0.058],
    b: [number, number, number] = [22.465, eave, -0.058],
    c: [number, number, number] = [22.465, 10.3, 4.012],
    d: [number, number, number] = [0.536, 10.3, 4.012],
    e: [number, number, number] = [1.208, eave, 8.081],
    f: [number, number, number] = [22.465, eave, 8.081]
  const slope = Math.hypot(4.07, 3.36)
  k.tri(a, c, b, slate, [
    [a[0], 0],
    [c[0], slope],
    [b[0], 0],
  ])
  k.tri(a, d, c, slate, [
    [a[0], 0],
    [d[0], slope],
    [c[0], slope],
  ])
  k.tri(e, f, c, slate, [
    [e[0], 0],
    [f[0], 0],
    [c[0], slope],
  ])
  k.tri(e, c, d, slate, [
    [e[0], 0],
    [c[0], slope],
    [d[0], slope],
  ])
  k.tri(b, c, f, buff, [
    [0, eave],
    [4.07, 10.3],
    [8.14, eave],
  ])
  k.box(11.526, 10.296, 4.012, 22.099, 0.148, 0.197, slate)
  for (const s of [-1, 1]) {
    const z = 4.012 + 2.236 * s
    for (const x of [3.014, 6.795, 10.57, 14.35, 18.12]) {
      k.box(x, 8.495, z, 1.371, 0.151, 1.288, iron, s * 0.69)
      k.box(x, 8.571, z + 0.068 * s, 1.183, 0.076, 1.119, glass, s * 0.69)
    }
  }
  // A row of low rooflights beside the main pitch and the narrower
  // cross range on the garden side. Cover the last jog with a short gable.
  for (const x of [8.98, 10.978, 12.978, 14.978]) {
    k.box(x, 7.056, 9.082, 1.478, 0.209, 1.579, iron)
    k.box(x, 7.19, 9.082, 1.338, 0.107, 1.462, 'glass:#72808c', 0.096)
  }
  k.at(21.695, 0, 24.064, 0, () => {
    for (const s of [-1, 1]) {
      k.box(s * 1.11, 7.788, -8.334, 2.891, 0.147, 16.51, slate, 0, 0, -s * 0.689)
      for (const z of [-2.4, -5.75, -9.05, -12.35]) {
        k.box(1.129 * s, 7.929, z, 1.138, 0.139, 1.165, iron, 0, 0, -s * 0.689)
        k.box(1.185 * s, 8.01, z, 0.978, 0.066, 1.025, glass, 0, 0, -s * 0.689)
      }
    }
    k.box(0, 8.716, -8.334, 0.174, 0.105, 16.51, slate)
    k.tri([-2.172, eave, -0.088], [2.172, eave, -0.088], [0, 8.707, -0.088], buff)
    k.tri([2.172, eave, -16.574], [-2.172, eave, -16.574], [0, 8.707, -16.574], buff)
  })
  k.box(16.668, 7.118, 12.623, 4.2, 0.363, 5.395, buff)
  for (const z of [11.402, 13.927]) {
    for (const s of [-1, 1]) {
      k.box(16.668, 7.568, z + 0.584 * s, 4.202, 0.097, 1.306, s === 1 ? slate : 'glass:#96a3a4', s * 0.483)
      const x = 16.668 + s * 2.093
      k.tri([x, 7.282, z - s * 1.15], [x, 7.865, z], [x, 7.282, z + s * 1.15], iron, [
        [0, 0],
        [1.15, 0.583],
        [2.3, 0],
      ])
    }
  }
}

export default {
  id: 'w141330779',
  name: 'St Columba’s Halls yard',
  wall: buff,
  roof: slate,
  eaves: eave,
  roofRise: 0,
  view: [368.275, 104.297, 372.29, 101.13, 2.674],
  extra(k) {
    k.at(370.51, 0, 98.69, Math.atan2(10.23, 19.99), () => roof(k))
  },
  facade(k, { x, z, w, h }) {
    if (z > 101 && x > 376 && x < 391) return true
    k.box(0, h - 0.077, 0.052, w + 0.04, 0.151, 0.165, iron)
    if (x >= 374) k.box(0, 0.247, 0.043, w, 0.565, 0.119, 'stock:#9a886e')
    else {
      k.box(-4.216, 0.247, 0.043, 0.892, 0.565, 0.119, 'stock:#9a886e')
      k.box(2.587, 0.247, 0.043, 4.156, 0.565, 0.119, 'stock:#9a886e')
    }
    if (x < 374) yard(k)
    else if (w > 20) {
      // High strip lights to the narrow alley behind Downing Street.
      for (const u of [-8.187, -4.638, -1.089, 2.46, 6.009, 9.558]) {
        k.box(u, 5.486, 0.044, 2.712, 1.051, 0.103, frame)
        casement(k, u, 5.486, 0.107, 2.575, 0.941, 4, 1, frame, glass)
        k.box(u, 4.895, 0.063, 2.943, 0.118, 0.171, stone)
      }
      for (const u of [-7.39, 7.122]) {
        k.box(u, 1.906, 0.048, 1.345, 0.968, 0.112, iron)
        casement(k, u, 1.906, 0.116, 1.213, 0.855, 3, 1, frame, glass)
        k.box(u, 1.389, 0.077, 1.448, 0.079, 0.198, stone)
      }
    } else if (w > 3) {
      const n = w > 7 ? 3 : w > 5 ? 2 : 1
      for (let i = 0; i < n; i++) {
        const u = ((i + 0.5) / n - 0.5) * w
        courtWindow(k, u, 4.389, 2)
        if (z > 96) courtWindow(k, u, 1.191, 2)
      }
    }
    if (w > 6) {
      k.cyl(-w / 2 + 0.267, h / 2, 0.14, 0.062, 0.062, h, iron, 8)
      for (const y of [0.904, 3.611, 5.995]) k.box(-w / 2 + 0.267, y, 0.116, 0.184, 0.074, 0.183, iron)
    }
    return true
  },
} satisfies BuildingDetail
