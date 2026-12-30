import type { Kit } from '../kit'
import { letters } from '../regional/burleighParts'
import { bistro, counter, lining, shelves } from './displayJoinery'

// Burleigh Street, looking in from the pavement. All lengths behind the
// windows and the arrangement of the furniture are estimates.
const dark = '#282729',
  ivory = '#f6f0e3',
  chrome = 'metal:#b7bec0',
  oak = '#bb9267',
  amber = '#b75a32',
  leftWall = Math.PI / 2
const sides = [-1, 1]

function styling(k: Kit, wood: string, cloth: string, checked = false) {
  // Shelf, mirror and a hydraulic chair facing the mirror.
  k.box(0, 1.515, 0.034, 0.961, 1.195, 0.068, wood)
  k.box(0, 1.515, 0.074, 0.85, 1.111, 0.018, 'glass:#adbfc3')
  k.box(0, 0.881, 0.183, 1.13, 0.074, 0.366, wood)
  for (const s of sides) {
    if (!checked) k.box(s * 0.452, 1.521, 0.077, 0.029, 1.137, 0.019, 'light:#fff9e1')
    k.cyl(s * 0.423, 1.009, 0.203, 0.04, 0.04, 0.18, s > 0 ? amber : ivory, 7)
    k.cyl(s * 0.423, 1.121, 0.203, 0.024, 0.024, 0.044, dark, 7)
  }
  k.cyl(0, 0.029, 0.94, 0.216, 0.268, 0.058, chrome, 10)
  k.cyl(0, 0.247, 0.94, 0.057, 0.057, 0.39, chrome, 8)
  k.box(0, 0.5, 0.94, 0.514, 0.116, 0.493, cloth)
  k.box(0, 0.737, 1.158, 0.513, 0.483, 0.099, cloth, 0.097)
  for (const s of sides) {
    k.box(s * 0.267, 0.588, 0.934, 0.027, 0.196, 0.269, chrome)
    k.box(s * 0.267, 0.694, 0.934, 0.074, 0.061, 0.405, cloth)
    k.box(s * 0.156, 0.282, 0.614, 0.023, 0.399, 0.027, chrome, 0.51)
  }
  k.box(0, 0.109, 0.52, 0.43, 0.035, 0.118, dark)
  if (checked) {
    k.box(0, 1.023, 1.179, 0.248, 0.132, 0.103, cloth)
    for (let i = -2; i <= 2; i++)
      for (let j = 0; j < 3; j++)
        if ((i + j) % 2 === 0)
          k.box(i * 0.087, 0.65 + j * 0.087, 1.201 + j * 0.0085, 0.085, 0.085, 0.018, ivory, 0.097)
  }
}

function waiting(k: Kit, cloth: string, width: number) {
  k.box(0, 0.224, 0, width - 0.12, 0.448, 0.399, dark)
  k.box(0, 0.634, -0.204, width, 0.487, 0.127, cloth, -0.11)
  for (const s of sides) k.box(s * width * 0.25, 0.47, 0.041, 0.49 * width, 0.122, 0.441, cloth)
}

// Shallow diagonals wrapped round the pole. The end caps conceal the joins.
function barberPole(k: Kit) {
  for (const y of [1.996, 2.473]) {
    k.box(0, y, -0.133, 0.045, 0.055, 0.22, chrome)
    k.cyl(0, y, 0, 0.121, 0.121, 0.068, chrome, 12)
  }
  k.ball(0, 2.52, 0, 0.107, 0.078, 0.107, chrome)
  const point = (i: number, y: number): [number, number, number] => {
    const a = (i * Math.PI) / 6
    return [0.093 * Math.sin(a), y, 0.093 * Math.cos(a)]
  }
  for (let i = 0; i < 12; i++) {
    for (let j = 0; j < 3; j++) {
      const lo = 2.032 + j * 0.136
      // Lift the coloured stripe on the right and lower it on the left.
      const band = (n: number) => lo + 0.039 * Math.sin((n * Math.PI) / 6)
      const y = (n: number, t: number) =>
        t === 0 ? lo : t === 1 ? band(n) + 0.04 : t === 2 ? band(n) + 0.096 : lo + 0.136
      for (let t = 0; t < 3; t++) {
        const colour = t === 1 ? (j === 1 ? '#3568af' : '#d44943') : ivory
        const a = point(i, y(i, t)),
          b = point(i + 1, y(i + 1, t)),
          c = point(i + 1, y(i + 1, t + 1)),
          d = point(i, y(i, t + 1))
        k.tri(a, b, c, colour)
        k.tri(a, c, d, colour)
      }
    }
  }
}

// No. 40A. The two emblems, barber pole, door glazing and hairstyle cards
// follow the May 2026 photograph. The product arrangement is illustrative.
// https://capturingcambridge.org/the-kite/burleigh-street/40-burleigh-street/
export function oscar(k: Kit) {
  k.sign(0, 2.93, 0.345, 1.96, 0.386, 'OSCAR', 'transparent', '#f1f1eb', 0, {
    border: false,
    height: 0.97,
    raised: true,
    weight: 900,
    tracking: 0.038,
  })
  letters(k, 0, 2.654, 0.344, 2.431, 0.131, 'THE ART OF TRADITIONAL TURKISH BARBERS', '#f5766c')
  letters(k, -1.804, 2.61, 0.344, 0.209, 0.092, '40A', '#edece6')
  for (const s of sides) {
    const x = 1.497 * s
    k.cyl(x, 2.853, 0.348, 0.211, 0.211, 0.028, ivory, 18, leftWall)
    k.cyl(x, 2.853, 0.367, 0.183, 0.183, 0.018, dark, 18, leftWall)
    k.box(x, 2.929, 0.382, 0.235, 0.018, 0.009, '#d74242')
    for (const h of sides) {
      k.box(x + h * 0.042, 2.882, 0.381, 0.027, 0.127, 0.009, '#da4b48', 0, 0, h * 0.735)
      k.box(x, 2.792, 0.381, 0.163, 0.013, 0.009, ivory, 0, 0, h * 0.31)
      k.cyl(x + 0.081, 2.792 + h * 0.029, 0.382, 0.021, 0.021, 0.009, ivory, 7, leftWall)
    }
  }
  k.at(1.971, 0, 0.461, 0, () => barberPole(k))
  // The private red door has two smoked panes and a letter slot.
  k.box(-1.47, 1.217, -0.05, 0.84, 2.536, 0.07, 'glass:#403e44')
  k.box(-1.47, 0.854, 0.047, 0.72, 0.159, 0.072, 'enamel:#ce3538')
  k.box(-1.47, 0.854, 0.09, 0.307, 0.078, 0.028, dark)
  k.box(-1.47, 0.862, 0.106, 0.257, 0.018, 0.008, '#110e0b')
  k.box(-1.121, 1.019, 0.096, 0.043, 0.407, 0.067, '#c63c35')
  // A strip of cut cards inside the main window.
  k.box(0.95, 0.415, -0.047, 1.812, 0.609, 0.022, '#a7c0d1')
  for (let i = 0; i < 5; i++) {
    const x = 0.95 + (i - 2) * 0.335
    k.box(x, 0.393, -0.033, 0.302, 0.419, 0.008, ivory)
    k.box(x, 0.239, -0.025, 0.152, 0.088, 0.013, '#676c7a')
    k.cyl(x, 0.381, -0.024, 0.109, 0.109, 0.012, '#c59d82', 10, leftWall)
    k.box(x - 0.077, 0.382, -0.016, 0.057, 0.113, 0.012, i % 2 ? '#6a4933' : dark)
    k.box(x + 0.061, 0.398, -0.015, 0.036, 0.012, 0.009, dark)
    k.box(
      x,
      0.476,
      -0.02,
      0.198,
      0.061 + (i % 3) * 0.025,
      0.012,
      i % 2 ? '#6a4933' : dark,
      0,
      0,
      (i - 2) * 0.072
    )
  }
  k.at(0.422, 0, 0, 0, () => {
    lining(k, 2.99, 2.453, 4.84, '#c6bdaa', '#59534e')
    k.box(0, 1.208, -4.765, 2.89, 2.416, 0.048, '#685044')
    k.box(-0.826, 0.007, -0.314, 1.008, 0.014, 0.578, '#373839')
    for (const z of [-0.82, -2.27, -3.72]) {
      k.at(1.451, 0, z, -leftWall, () => styling(k, '#493933', dark, true))
      k.box(1.228, 0.971, z, 0.028, 0.108, 0.255, chrome)
      k.box(1.376, 0.572, z, 0.155, 0.55, 0.946, '#59443c')
    }
    // The continuous high shelf carries tall bottles above the mirrors.
    k.box(1.319, 2.134, -2.248, 0.269, 0.045, 4.252, oak)
    for (let i = 0; i < 19; i++) {
      const h = 0.123 + ((i * 7) % 5) * 0.023
      const z = -0.306 - i * 0.213
      k.box(1.281, 2.157 + h / 2, z, 0.089, h, 0.093, [dark, '#673521', '#a76949', ivory][i % 4])
      k.box(1.281, 2.173 + h, z, 0.05, 0.034, 0.05, dark)
    }
    k.at(-1.22, 0, -2.72, leftWall, () => shelves(k, 2.05, '#4b3931', [ivory, amber, dark, '#697576'], 3))
    k.at(-0.719, 0, -4.02, 0, () => counter(k, 1.32, '#423632', ivory))
    for (const y of [1.514, 1.871]) {
      k.box(-0.605, y, -4.621, 1.632, 0.032, 0.226, oak)
      for (let i = 0; i < 8; i++)
        k.box(-1.285 + i * 0.194, y + 0.106, -4.607, 0.139, 0.18, 0.112, i % 3 === 0 ? ivory : '#302925')
    }
  })
}

function menu(k: Kit, x: number, z: number, accent: string) {
  k.box(x, 1.795, z, 0.796, 0.676, 0.058, dark)
  k.box(x, 2.035, z + 0.033, 0.554, 0.07, 0.013, accent)
  for (let i = 0; i < 5; i++) {
    const y = 1.913 - i * 0.086
    k.box(x - 0.092, y, z + 0.033, i % 2 ? 0.409 : 0.465, 0.018, 0.012, ivory)
    k.box(x + 0.264, y, z + 0.033, 0.097, 0.021, 0.012, ivory)
  }
}

// The green joinery and hot case follow the previous takeaway at No. 40.
export function munchbox(k: Kit) {
  letters(k, 0, 2.835, 0.344, 3.02, 0.499, 'MUNCHBOX', '#fff8de')
  letters(k, -1.917, 2.604, 0.344, 0.139, 0.097, '40', '#f3f1e4')
  lining(k, 3.99, 2.45, 4.91, '#e7deca', '#b7b1a3')
  // Warm service lights and a serving hatch behind the menus.
  k.box(0, 1.19, -4.851, 3.872, 2.38, 0.028, '#6b5a4d')
  k.box(-0.426, 1.034, -4.805, 2.736, 0.736, 0.049, '#443b33')
  k.box(-0.426, 0.823, -4.707, 2.745, 0.079, 0.265, chrome)
  k.box(1.882, 0.556, -1.581, 0.144, 1.112, 2.98, '#90734f')
  k.box(1.855, 1.129, -1.581, 0.198, 0.051, 3.01, oak)
  // A narrow chilled drinks cabinet stands beside the collection counter.
  k.box(1.614, 1.023, -4.057, 0.596, 2.046, 0.631, ivory)
  k.box(1.614, 1.016, -3.733, 0.526, 1.676, 0.038, dark)
  k.box(1.614, 1.933, -3.73, 0.518, 0.087, 0.038, 'light:#ffe3ae')
  for (let j = 0; j < 5; j++) {
    const y = 0.274 + j * 0.312
    k.box(1.614, y, -3.606, 0.523, 0.027, 0.221, chrome)
    for (let i = 0; i < 4; i++)
      k.cyl(
        1.43 + i * 0.122,
        y + 0.119,
        -3.615,
        0.048,
        0.048,
        0.212,
        ['#bc4941', '#467885', '#bacb8e', '#da9d34'][j % 4],
        7
      )
  }
  k.at(-0.312, 0, -3.48, 0, () => counter(k, 3.14, '#315447', ivory))
  for (const x of [-1.28, -0.41, 0.46]) menu(k, x, -4.827, '#8ebe78')
  k.at(1.212, 0, -1.268, leftWall, () => bistro(k, oak, '#262c29'))
  k.box(1.312, 0.826, -1.153, 0.102, 0.152, 0.047, ivory)
  k.box(1.212, 2.273, -1.268, 0.014, 0.354, 0.014, dark)
  k.cyl(1.212, 2.033, -1.268, 0.139, 0.213, 0.191, '#345b47', 10)
  k.cyl(1.212, 1.933, -1.268, 0.183, 0.183, 0.018, 'light:#ffe5aa', 10)
  // The case in the front window and the taller sloped hot cabinet behind it.
  k.at(-1.223, 0.941, -3.479, 0, () => {
    k.box(0, 0.329, -0.212, 1.014, 0.658, 0.067, chrome)
    k.box(0, 0.646, -0.02, 1.046, 0.044, 0.449, chrome)
    k.box(0, 0.324, 0.248, 1.025, 0.646, 0.01, 'plateGlass:#cadfda', -0.181)
    for (const x of [-0.504, 0.504]) k.box(x, 0.324, 0.249, 0.044, 0.655, 0.044, chrome, -0.181)
    for (const y of [0.032, 0.325]) {
      k.box(0, y, 0, 1.023, 0.04, 0.392, dark)
      k.box(0, y + 0.249, -0.076, 0.923, 0.023, 0.034, 'light:#ffd583')
      for (let i = 0; i < 4; i++)
        k.cyl(-0.351 + i * 0.234, y + 0.073, 0.11, 0.077, 0.084, 0.096, i % 2 ? '#ad562a' : '#e5a854', 7)
    }
  })
  // Heated trays, glass sneeze guard and an illuminated canopy.
  k.at(-1.443, 0, -1.208, leftWall, () => {
    k.box(0, 0.431, 0, 1.846, 0.862, 0.716, ivory)
    for (const y of [0.161, 0.719]) k.box(0, y, 0, 1.86, 0.039, 0.735, chrome)
    for (const y of [1.106, 1.327]) k.box(-0.788, y, 0, 0.208, 0.022, 0.587, chrome)
    for (const z of [-0.187, 0, 0.187]) k.cyl(-0.79, 1.179, z, 0.073, 0.055, 0.12, ivory, 8)
    k.box(0, 0.893, 0, 1.872, 0.064, 0.761, chrome)
    for (const x of [-0.65, -0.22, 0.21, 0.64]) {
      k.box(x, 0.936, 0, 0.373, 0.025, 0.458, dark)
      for (const s of sides) {
        k.cyl(x + 0.072 * s, 0.998, 0, 0.064, 0.064, 0.334, x < 0 ? '#c1783e' : '#dfa959', 7, Math.PI / 2)
      }
    }
    for (const s of sides) {
      k.box(s * 0.904, 1.153, 0, 0.034, 0.457, 0.687, 'plateGlass:#b9d3d9')
      k.box(s * 0.915, 1.153, 0.342, 0.034, 0.457, 0.034, chrome)
    }
    k.box(0, 1.156, 0.335, 1.809, 0.45, 0.01, 'plateGlass:#b9d3d9')
    k.box(0, 1.415, 0, 1.87, 0.068, 0.731, chrome)
    k.box(0, 1.365, 0.312, 1.789, 0.032, 0.069, 'light:#ffd78a')
  })
  for (let i = 0; i < 4; i++) {
    k.cyl(-0.56 + i * 0.12, 1.054, -3.41, 0.047, 0.047, 0.228, i % 2 ? '#c2432d' : '#dba743', 8)
    k.cyl(-0.56 + i * 0.12, 1.202, -3.41, 0.012, 0.044, 0.068, ivory, 8)
  }
}

export function vapeology(k: Kit) {
  letters(k, -0.13, 2.905, 0.344, 2.773, 0.451, 'VAPEOLOGY', '#f2efe4')
  letters(k, 0.597, 2.634, 0.344, 1.169, 0.176, 'OPEN 7 DAYS', '#ae4423')
  k.cyl(1.506, 2.852, 0.355, 0.176, 0.176, 0.044, '#303d6a', 14, leftWall)
  letters(k, 1.506, 2.856, 0.381, 0.279, 0.105, 'VAPEOLOGY', '#faf3e7')
  const packets = ['#47a098', '#ba446e', '#3470a9', '#dec247', '#d48541', '#7d578b']
  lining(k, 3.68, 2.45, 4.28, '#d1d2d4', '#918d86')
  k.at(-0.163, 0, -4.034, 0, () => shelves(k, 3.01, dark, packets))
  k.at(-0.163, 0, -2.976, 0, () => counter(k, 2.98, '#383a40', chrome))
  // A stepped bank of little boxes with separate caps in the wider pane.
  k.box(-1.041, 0.302, -0.594, 1.308, 0.604, 0.855, dark)
  for (let j = 0; j < 3; j++) {
    const y = 0.652 + j * 0.217,
      z = -0.337 - j * 0.251
    const height = y - 0.604
    k.box(-1.041, y - height / 2, z, 1.284, height, 0.25, '#494b51')
    k.box(-1.041, y - 0.025, z + 0.126, 1.281, 0.021, 0.01, 'light:#81d8d6')
    for (let i = 0; i < 7; i++) {
      const x = -1.573 + 0.177 * i
      k.box(x, y + 0.075, z, 0.131, 0.15, 0.095, packets[(i + j * 2) % packets.length])
      k.box(x, y + 0.107, z + 0.05, 0.08, 0.023, 0.009, ivory)
      k.box(x, y + 0.17, z, 0.051, 0.04, 0.046, dark)
    }
  }
  // The narrow right pane shows packets and a bottom row of drinks.
  k.at(1.409, 0, -0.322, 0, () => {
    shelves(k, 0.637, ivory, [], 6)
    for (const s of sides) k.box(s * 0.314, 1.092, 0.188, 0.015, 1.986, 0.012, 'light:#f2ffff')
    for (let row = 0; row < 6; row++) {
      const y = 0.144 + row * 0.326
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 0.136,
          colour = packets[(row * 3 + i) % packets.length]
        if (row < 2) k.cyl(x, y + 0.122, 0.061, 0.051, 0.051, 0.244, colour, 7)
        else k.box(x, y + 0.129, 0.062, 0.125, 0.249, 0.076, colour, 0, 0, ((i % 2) - 0.5) * 0.066)
        k.box(x, y + 0.173, 0.112, 0.093, 0.044, 0.012, ivory)
      }
    }
  })
}

// Lit mirror edges, a low waiting seat and a striped window.
// https://capturingcambridge.org/the-kite/burleigh-street/42-burleigh-street/
export function urbanHair(k: Kit) {
  k.sign(-0.03, 2.91, 0.345, 2.219, 0.407, 'URBAN', 'transparent', '#f1f3f3', 0, {
    border: false,
    height: 0.95,
    weight: 400,
    tracking: 0.051,
  })
  letters(k, -0.683, 2.619, 0.344, 0.733, 0.139, 'H A I R', '#f3f4f8')
  letters(k, 1.815, 2.619, 0.344, 0.207, 0.153, '42', '#f3f4f8')
  lining(k, 4.167, 2.45, 5.368, '#eeede7', '#795541')
  k.at(0.921, 0, -0.514, Math.PI, () => waiting(k, '#39383b', 1.719))
  for (const z of [-1.659, -3.044, -4.429]) k.at(2.04, 0, z, -leftWall, () => styling(k, ivory, dark))
  k.at(-1.166, 0, -4.133, 0, () => counter(k, 1.403, ivory, dark))
  k.at(-1.813, 0, -1.911, leftWall, () => shelves(k, 1.856, ivory, ['#4a5557', '#ab7963', ivory], 3))
  for (const [x, w] of [
    [0.865, 2.234],
    [-1.69, 0.581],
  ]) {
    for (const h of [0.191, 0.562, 0.969]) k.box(x, h, -0.017, w, h > 0.9 ? 0.274 : 0.203, 0.008, '#b1c2cb')
  }
  letters(k, 0.978, 0.964, 0.013, 1.23, 0.119, 'www.urbanhair.co', '#383e43')
  k.box(-1.689, 1.71, -0.063, 0.437, 0.829, 0.032, '#495357')
  letters(k, -1.689, 1.766, -0.042, 0.395, 0.248, 'CHAIR FOR RENT', '#e9e7e2')
  for (let i = 0; i < 4; i++) k.box(-1.689, 1.562 - i * 0.05, -0.041, 0.283, 0.013, 0.008, ivory)
  // Timber handrail of the stair beyond reception.
  k.rod(-1.679, 1.166, -5.014, -0.082, 2.362, -5.014, 0.032, dark, 7)
  for (let i = 0; i < 6; i++) {
    const x = -1.613 + i * 0.258,
      y = 0.245 + i * 0.194
    k.box(x, y / 2, -5.145, 0.258, y, 0.344, '#9d836a')
    k.box(x, y + 0.482, -5.014, 0.023, 0.961, 0.024, chrome)
  }
  k.box(0.664, 1.702, -5.286, 0.978, 0.547, 0.066, dark)
  k.box(0.664, 1.702, -5.249, 0.926, 0.487, 0.017, '#465866')
}

// Noodle bar and neighbouring salon. The two menu boxes and the deeper
// entrance to Marc Jason remain outside. https://www.tokoko.co.uk/
export function tokoko(k: Kit) {
  const red = '#dd6a35'
  lining(k, 3.02, 2.664, 4.629, '#e4d9c7', '#b59c80')
  k.at(0, 0, -3.323, 0, () => counter(k, 2.764, '#553d30', oak))
  for (const x of [-0.836, 0, 0.836]) menu(k, x, -4.547, red)
  // A narrow back bar with stacked bowls and a timber dado down each side.
  for (const side of sides) {
    k.box(side * 1.429, 0.536, -2.29, 0.074, 1.072, 4.531, '#674734')
    k.box(side * 1.417, 1.095, -2.29, 0.102, 0.056, 4.531, oak)
  }
  k.box(0, 1.212, -4.432, 2.73, 0.056, 0.293, '#49362a')
  for (const x of [-0.937, -0.601, 0.553, 0.856]) {
    for (let i = 0; i < 3; i++) k.cyl(x, 1.281 + i * 0.041, -4.433, 0.123, 0.077, 0.081, ivory, 8)
  }
  k.box(-0.463, 0.963, -0.547, 1.488, 0.065, 0.416, oak)
  for (const x of [-1.053, 0.126]) k.box(x, 0.465, -0.537, 0.053, 0.93, 0.34, dark)
  for (const x of [-0.818, -0.116]) {
    k.cyl(x, 0.039, -1.043, 0.195, 0.22, 0.078, dark, 8)
    k.cyl(x, 0.338, -1.043, 0.042, 0.042, 0.553, chrome, 8)
    k.cyl(x, 0.646, -1.043, 0.183, 0.183, 0.063, red, 10)
    k.cyl(x, 1.068, -0.536, 0.127, 0.074, 0.145, dark, 10)
    k.cyl(x, 1.138, -0.536, 0.103, 0.1, 0.012, '#e7b267', 10)
    for (const s of sides)
      k.rod(x + s * 0.014, 1.12, -0.542, x + 0.111 + s * 0.025, 1.348, -0.542, 0.007, oak, 5)
    k.box(x, 2.31, -0.526, 0.014, 0.712, 0.014, dark)
    k.cyl(x, 1.921, -0.526, 0.126, 0.157, 0.376, red, 12)
    for (const y of [1.741, 2.102]) k.cyl(x, y, -0.526, 0.102, 0.102, 0.03, dark, 10)
  }
}

export function marcJason(k: Kit) {
  lining(k, 3.616, 2.664, 4.809, '#e9e5dc', '#b0a593')
  k.at(-0.607, 0, -0.445, 0, () => waiting(k, '#554a4e', 1.563))
  for (const z of [-1.549, -3.177]) k.at(-1.766, 0, z, leftWall, () => styling(k, '#484b50', '#332f32'))
  k.at(1.201, 0, -2.518, -leftWall, () => counter(k, 1.337, '#47494e', ivory))
  // Backwash with a reclining seat and a deep ceramic bowl.
  k.box(0.481, 0.245, -3.756, 0.63, 0.49, 0.673, dark)
  k.box(0.481, 0.672, -4.067, 0.652, 0.628, 0.143, '#423b3c', -0.378)
  k.box(0.481, 0.408, -4.453, 0.371, 0.816, 0.349, chrome)
  k.cyl(0.481, 0.865, -4.453, 0.251, 0.167, 0.187, ivory, 10)
  k.cyl(0.481, 0.959, -4.453, 0.21, 0.207, 0.022, 'glass:#96acb3', 10)
  k.box(0.481, 1.024, -4.674, 0.038, 0.149, 0.14, chrome)
  k.at(-0.439, 0, -4.515, 0, () => shelves(k, 0.872, '#47494e', [ivory, dark, amber], 4))
}
