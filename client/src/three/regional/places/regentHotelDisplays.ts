import type { Vec2 } from '../../../geo'
import { panel } from '../../blocks/botolphMasonry'
import { bistro, counter, lining } from '../../blocks/displayJoinery'
import type { Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { sheet } from '../placeParts'

const oak = '#bc8452',
  walnut = '#644436',
  white = '#f9f0df',
  iron = '#26232a'
const red = '#ab282e',
  teal = '#276058',
  brass = 'metal:#c09856',
  steel = 'metal:#b2b4ae'
const sides = [-1, 1]

// The outer walls of both large dining rooms taper in towards the Piece.
function diningRoom(k: Kit, w: number, d: number, taper: number, wall: string, floor: string) {
  const plan: Vec2[] = [
    [0.14, -0.025],
    [w - 0.14, -0.025],
    [w - 0.14 - taper, -d],
    [0.14, -d],
  ]
  sheet(
    k,
    plan.map(([x, z]) => [x, 0, z]),
    floor
  )
  sheet(
    k,
    [...plan].reverse().map(([x, z]) => [x, 3.08, z]),
    '#ece5da'
  )
  for (let i = 1; i <= 3; i++) {
    const p = plan[i],
      q = plan[(i + 1) % 4],
      length = Math.hypot(q[0] - p[0], q[1] - p[1])
    k.at(p[0], 0, p[1], yawOf(p, q), () => {
      k.box(length / 2, 1.54, -0.026, length, 3.08, 0.052, wall)
      k.box(length / 2, 0.066, -0.062, length, 0.132, 0.024, walnut)
    })
  }
  for (const x of [1.81, 4.79, 7.65]) k.box(x, 3.055, -d / 2, 0.138, 0.05, d * 0.74, 'light:#fff0cf')
}

function drop(k: Kit, x: number, z: number, y: number, shade: string, ceiling = 3.08) {
  k.box(x, (ceiling + y) / 2, z, 0.012, ceiling - y, 0.012, iron)
  k.cyl(x, y + 0.083, z, 0.044, 0.126, 0.17, shade, 10)
  k.ball(x, y - 0.047, z, 0.077, 0.093, 0.077, 'light:#ffcf79')
}

// Table with bench behind. The top of the table is 76 cm from the floor.
function booth(k: Kit, w: number, seat: string) {
  k.box(0, 0.183, -0.69, w, 0.366, 0.48, walnut)
  k.box(0, 0.417, -0.69, w, 0.102, 0.5, seat)
  k.box(0, 0.746, -0.907, w, 0.556, 0.097, seat)
  k.box(0, 1.03, -0.907, w, 0.026, 0.11, white)
  for (const s of sides) {
    const x = s * w * 0.273
    k.box(x, 0.364, 0, 0.091, 0.728, 0.22, iron)
    k.box(x, 0.029, 0, 0.395, 0.058, 0.579, iron)
  }
  k.box(0, 0.73, 0, w - 0.18, 0.06, 0.742, oak)
}

function meal(k: Kit, x: number, z: number) {
  k.box(x, 0.775, z, 0.379, 0.03, 0.278, red)
  k.box(x, 0.807, z, 0.297, 0.039, 0.197, white)
  for (const i of [-1, 0, 1])
    k.ball(x + 0.083 * i, 0.857, z, 0.053, 0.04, 0.079, i === 1 ? '#b96122' : '#de8d32')
  k.cyl(x + 0.235, 0.847, z, 0.06, 0.047, 0.174, red, 8)
  k.cyl(x + 0.235, 0.94, z, 0.065, 0.065, 0.012, white, 8)
  k.rod(x + 0.235, 0.943, z, x + 0.244, 1.046, z, 0.008, white)
}

// https://cambridgefoodies.me.uk/2025/01/31/slim-chickens-come-to-cambridge/
// Booths follow the taper on the right. The counter and soda dispenser
// occupy the wide bay of the old burger restaurant. Finishes estimated.
export function slimChickens(k: Kit, w: number) {
  k.sign(w * 0.55, 3.1, 0.154, 4.42, 0.492, 'Slim Chickens', 'transparent', white)
  for (const [x, width] of [
    [1.96, 2.9],
    [5.19, 2.86],
    [9.64, 2.75],
  ]) {
    k.box(x, 0.319, 0.018, width, 0.45, 0.054, '#4b4d4e')
    panel(k, x, 0.319, 0.049, width - 0.1, 0.361, '#343537')
  }
  k.at(0, 0.08, 0, 0, () => {
    diningRoom(k, w, 8.08, 1.58, '#d7bf9f', '#948679')
    k.at(0.72, 0, -4.42, Math.PI / 2, () => {
      k.box(0, 0.474, 0, 4.87, 0.948, 0.68, steel)
      k.box(0, 2.165, 0, 4.87, 0.42, 0.722, red)
      k.box(0, 1.925, 0.166, 4.68, 0.037, 0.218, 'light:#fff1cb')
      for (const x of [-1.53, 0, 1.53]) {
        k.box(x, 1.026, 0, 1.279, 0.156, 0.629, iron)
        for (const s of sides) k.box(x + s * 0.256, 1.205, 0.015, 0.459, 0.207, 0.341, steel)
      }
    })
    // Order lane and adjacent pickup ledge
    k.at(2.72, 0, -3.7, Math.PI / 2, () => {
      counter(k, 4.26, '#893135', white)
      for (const x of [-0.95, -0.34, 0.26]) {
        k.box(x, 1.07, 0, 0.338, 0.263, 0.276, '#d6a873')
        k.box(x, 1.219, 0, 0.327, 0.04, 0.087, '#b8885f')
        panel(k, x, 1.081, 0.14, 0.193, 0.106, red)
      }
    })
    k.at(2.51, 0, -2.62, 0, () => {
      for (const s of sides) k.box(0.77 * s, 2.796, 0, 0.013, 0.568, 0.013, iron)
      k.box(0, 2.317, 0, 1.92, 0.391, 0.072, red)
      k.sign(0, 2.317, 0.043, 1.74, 0.252, 'ORDER HERE', 'transparent', white)
    })
    // Lit menu panels above the pass
    for (const [i, text] of ['TENDERS', 'WINGS', 'SHAKES'].entries()) {
      const x = 2 + i * 1.92
      k.box(x, 2.092, -7.934, 1.79, 1.024, 0.096, iron)
      panel(k, x, 2.092, -7.882, 1.695, 0.928, white)
      k.sign(x, 2.36, -7.871, 1.47, 0.217, text, 'transparent', red)
      for (let j = 0; j < 3; j++) {
        const u = x + (j - 1) * 0.493
        k.cyl(
          u,
          1.962,
          -7.863,
          0.179,
          0.179,
          0.019,
          ['#bb6524', '#d79829', '#c14737'][(i + j) % 3],
          10,
          Math.PI / 2
        )
      }
    }
    // Drinks station facing the aisle
    k.box(7.57, 0.436, -7.321, 1.11, 0.872, 0.69, red)
    k.box(7.57, 1.384, -7.526, 1.11, 1.024, 0.264, iron)
    k.box(7.57, 1.753, -7.321, 1.11, 0.519, 0.69, red)
    k.box(7.57, 0.896, -7.307, 1.14, 0.048, 0.748, steel)
    for (let i = 0; i < 4; i++) {
      const x = 7.197 + i * 0.248
      k.cyl(x, 1.755, -6.965, 0.087, 0.087, 0.025, [white, '#e8be38', '#75a95f', '#84b4cb'][i], 8, Math.PI / 2)
      k.cyl(x, 1.427, -7.151, 0.037, 0.037, 0.132, iron, 8)
    }
    for (const d of [1.73, 4.01, 6.32]) {
      const x = w - 1.36 - d * 0.195
      k.at(x, 0, -d, -Math.PI / 2, () => {
        booth(k, 1.984, red)
        meal(k, -0.311, 0.021)
      })
      drop(k, x, -d, 2.101, red)
    }
    for (const [x, z] of [
      [5.21, -1.36],
      [5.43, -4.47],
      [6.1, -6.53],
    ]) {
      k.at(x, 0, z, 0, () => bistro(k, oak, red))
      drop(k, x, z, 2.148, iron)
    }
    for (const x of [8.59, 9.05, 9.53, 10.08]) drop(k, x, -0.598, 2.201 + 0.107 * Math.sin(9 * x), brass)
  })
}

// Coleridge, Wimpole and the sample wall, estimated from the maker's account.
// https://www.nakedkitchens.com/blog/behind-the-build-cambridge-showroom
export function nakedKitchens(k: Kit) {
  k.sign(11.352, 3.15, 0.154, 5.53, 0.413, 'NAKED KITCHENS', 'transparent', white)
  k.at(7.57, 0.08, -0.035, 0, () => {
    lining(k, 14.731, 3.08, 6.17, '#e1d6bd', '#ac8566')
    for (const s of sides) {
      const x = 4.405 * s,
        timber = s < 0 ? oak : walnut,
        trim = s < 0 ? '#d4c6aa' : '#789792'
      k.at(x, 0, -5.69, 0, () => {
        k.box(0, 0.45, 0, 4.84, 0.9, 0.66, timber)
        k.box(0, 0.928, 0, 4.93, 0.056, 0.742, white)
        k.box(0, 2.132, -0.15, 4.84, 0.704, 0.35, trim)
        k.box(0, 1.76, -0.067, 4.73, 0.022, 0.184, 'light:#ffeaba')
        for (let i = -3; i <= 3; i++) {
          const u = i * 0.674
          if (i === 0) {
            k.box(0, 0.471, 0.333, 0.65, 0.782, 0.062, iron)
            k.box(0, 0.412, 0.369, 0.564, 0.45, 0.02, '#505353')
            k.box(0, 0.68, 0.409, 0.543, 0.029, 0.056, brass)
            k.box(0, 1.78, 0, 0.81, 0.147, 0.679, steel)
          } else {
            k.box(u, 0.476, 0.338, 0.639, 0.735, 0.026, timber)
            k.box(u, 0.748, 0.384, 0.159, 0.024, 0.06, brass)
            k.box(u, 2.132, 0.037, 0.636, 0.659, 0.026, trim)
            k.box(u, 1.879, 0.069, 0.042, 0.042, 0.041, brass)
          }
        }
      })
      k.at(x, 0, -2.144, 0, () => {
        for (const a of sides) {
          for (const b of sides) k.box(a * 1.209, 0.444, b * 0.366, 0.109, 0.888, 0.109, timber)
          k.box(a * 0.574, 0.744, 0.415, 0.991, 0.196, 0.061, timber)
          k.box(a * 0.574, 0.758, 0.475, 0.241, 0.032, 0.068, brass)
          drop(k, a * 0.793, 0, 2.102, brass)
        }
        k.box(0, 0.199, 0, 2.459, 0.062, 0.781, timber)
        k.box(0, 0.758, 0, 2.307, 0.26, 0.775, timber)
        k.box(0, 0.919, 0, 2.735, 0.062, 0.963, white)
        k.box(-0.594, 0.955, 0, 0.552, 0.017, 0.406, steel)
        k.box(-0.594, 0.966, 0, 0.476, 0.01, 0.339, '#656a68')
        k.rod(-0.594, 0.95, -0.26, -0.594, 1.263, -0.26, 0.018, brass)
        k.rod(-0.594, 1.263, -0.26, -0.594, 1.263, -0.052, 0.018, brass)
        k.rod(-0.594, 1.263, -0.052, -0.594, 1.192, -0.052, 0.018, brass)
        k.cyl(0.6, 1.029, 0, 0.185, 0.106, 0.158, '#68856f', 10)
        for (const u of [-0.082, 0, 0.082]) k.ball(0.6 + u, 1.11, Math.abs(u), 0.056, 0.056, 0.056, '#e5ad47')
      })
    }
    k.box(0, 1.24, -4.099, 2.266, 2.48, 0.221, '#536d59')
    for (let i = 0; i < 12; i++) k.box((i - 5.5) * 0.18, 1.235, -3.961, 0.051, 2.47, 0.059, walnut)
    for (let i = 0; i < 5; i++)
      k.box(
        2.21 + i * 0.344,
        1.256,
        -0.727,
        0.305,
        0.683,
        0.074,
        [oak, '#8a3843', '#577566', '#8bb3ab', walnut][i]
      )
    k.box(2.895, 0.882, -0.728, 1.813, 0.066, 0.21, oak)
    for (const x of [2.129, 3.64]) k.box(x, 0.426, -0.728, 0.086, 0.852, 0.171, walnut)
  })
}

// The narrow door at 47 and four large bays share one room. Leave the
// separate office entrance beyond the last casement opaque.
// https://www.zizzi.co.uk/italian-restaurants/east-anglia/cambridge/cambridge-regent-street
export function zizzi(k: Kit, split: number) {
  k.sign(split / 2, 3.25, 0.156, 2.13, 0.54, 'Zizzi', 'transparent', '#ebbd88')
  k.at(0, 0.08, -0.033, 0, () => {
    k.at(8.724, 0, 0, 0, () => lining(k, 17.073, 3.29, 6.355, '#dfbfa0', '#a07858'))
    k.at(1.981, 0, -2.41, 0, () => counter(k, 1.962, teal, oak))
    for (const [x, z] of [
      [1.925, -1.016],
      [3.8, -4.71],
      [6.735, -1.316],
      [9.002, -1.328],
      [14.8, -1.347],
    ]) {
      k.at(x, 0, z, 0, () => bistro(k, walnut, '#bc943e'))
      drop(k, x, z, 2.111, brass, 3.29)
    }
    for (const x of [1.764, 6.729, 15.696]) {
      k.at(x, 0, -5.157, 0, () => booth(k, 2.442, teal))
      k.box(x, 1.904, -6.236, 1.371, 1.244, 0.081, walnut)
      panel(k, x, 1.904, -6.186, 1.276, 1.151, '#eddfbb')
      for (const i of [-1, 0, 1])
        k.box(x + 0.326 * i, 1.856, -6.159, 0.254, 0.621, 0.037, i ? teal : '#b69844', 0, 0, i * 0.529)
    }
    // Saffron dome, visible firebox and timber store
    k.at(11.568, 0, -5.336, 0, () => {
      k.box(0, 0.481, 0, 2.372, 0.962, 1.447, teal)
      k.box(0, 1.007, 0, 2.5, 0.09, 1.523, white)
      k.cyl(0, 2.494, -0.119, 0.207, 0.207, 1.59, steel, 10)
      k.ball(0, 1.239, 0, 1.115, 0.756, 0.737, '#edb422')
      k.cyl(0, 1.319, 0.697, 0.341, 0.341, 0.175, iron, 12, Math.PI / 2)
      k.cyl(0, 1.32, 0.789, 0.271, 0.271, 0.015, '#5b271e', 12, Math.PI / 2)
      k.box(0, 1.256, 0.807, 0.437, 0.118, 0.028, 'light:#ff8038')
      k.box(0, 0.488, 0.717, 1.146, 0.746, 0.071, iron)
      for (let i = 0; i < 12; i++)
        k.cyl(
          ((i % 4) - 1.5) * 0.236,
          0.257 + Math.floor(i / 4) * 0.23,
          0.779,
          0.111,
          0.111,
          0.129,
          i % 2 ? oak : walnut,
          8,
          Math.PI / 2
        )
    })
    k.at(10.849, 0, -3.013, 0, () => {
      counter(k, 4.42, teal, white)
      for (const x of [-1.7, -0.738, 0.274]) {
        k.cyl(x, 0.956, 0, 0.224, 0.224, 0.032, oak, 12)
        k.cyl(x, 0.985, 0, 0.184, 0.184, 0.027, '#edbe6e', 12)
        for (let i = 0; i < 5; i++)
          k.cyl(x + Math.cos(i * 1.257) * 0.11, 1.004, Math.sin(i * 1.257) * 0.11, 0.035, 0.035, 0.013, red, 6)
        drop(k, x, 0, 2.237, '#b85938', 3.29)
      }
    })
  })
}

// Two order kiosks and bowls at the collection pass.
// https://cambridgefoodies.me.uk/2026/04/25/jwd-hand-pulled-noodle-bar-comes-to-cambridge/
export function jwd(k: Kit, w: number) {
  k.sign(3.473, 3.205, 0.151, 4.54, 0.41, 'JWD', 'transparent', red)
  k.sign(9.52, 3.205, 0.151, 3.98, 0.334, 'Hand-pulled Noodle Bar', 'transparent', red)
  k.at(0, 0.078, 0, 0, () => {
    diningRoom(k, w, 5.65, 0.535, '#d9bf99', '#82695a')
    for (const x of [2.495, 8.595]) {
      k.at(x, 0, -1.219, 0, () => booth(k, 3.301, '#92312c'))
      for (const s of sides) {
        const u = x + s * 0.676
        k.cyl(u, 0.832, -1.219, 0.146, 0.079, 0.144, white, 10)
        k.cyl(u, 0.906, -1.219, 0.127, 0.127, 0.012, '#ae612b', 10)
        for (const n of [-1, 0, 1])
          k.ball(u + n * 0.052, 0.926, -1.204, 0.027, 0.018, 0.052, n ? '#478050' : '#f4ca74')
        for (const delta of [0, 0.028])
          k.rod(u + 0.009, 0.912, -1.212 + delta, u + 0.155, 1.09, -1.209 + delta, 0.006, iron)
        k.box(u, 2.737, -1.22, 0.016, 0.686, 0.016, iron)
        k.ball(u, 2.251, -1.22, 0.181, 0.234, 0.181, 'light:#e5663f')
        for (const y of [2.033, 2.471]) k.cyl(u, y, -1.22, 0.09, 0.09, 0.056, brass, 8)
      }
    }
    for (const x of [5.025, 5.901]) {
      k.box(x, 0.038, -2.803, 0.683, 0.076, 0.481, iron)
      k.box(x, 0.601, -2.803, 0.346, 1.202, 0.189, iron)
      k.box(x, 1.416, -2.744, 0.648, 0.905, 0.146, white)
      panel(k, x, 1.462, -2.663, 0.575, 0.693, iron)
      panel(k, x, 1.462, -2.657, 0.51, 0.633, 'light:#ffead6')
      for (let i = 0; i < 6; i++)
        k.cyl(
          x + ((i % 2) - 0.5) * 0.226,
          1.682 - 0.211 * Math.floor(i / 2),
          -2.643,
          0.074,
          0.074,
          0.013,
          i % 2 ? red : oak,
          8,
          Math.PI / 2
        )
      k.box(x + 0.12, 1.02, -2.623, 0.166, 0.16, 0.094, iron, -0.318)
    }
    k.at(2.558, 0, -4.369, 0, () => {
      counter(k, 4.122, walnut, white)
      for (const x of [-1.38, -0.73, -0.08]) {
        k.cyl(x, 1.121, 0, 0.217, 0.217, 0.362, steel, 10)
        k.cyl(x, 1.308, 0, 0.237, 0.237, 0.032, iron, 10)
        k.box(x, 1.346, 0, 0.129, 0.063, 0.045, steel)
      }
      k.sign(0, 2.26, -1.201, 2.876, 0.384, 'JWD    •    COLLECTION', red, white)
    })
    k.at(8.755, 0, -4.534, 0, () => booth(k, 3.904, '#92312c'))
  })
}
