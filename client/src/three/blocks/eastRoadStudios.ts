import type { Kit } from '../kit'
import { counter, lining } from './displayJoinery'

const black = '#201f22',
  cream = '#efe2c8',
  chrome = 'metal:#c0c0b9',
  brass = 'metal:#cd9d53',
  wine = '#79212e'

// Tattoo flash in gilded frames. A heart, a blade and the two wings of
// a swallow alternate across the salon wall and in the front window.
function flash(k: Kit, motif: number) {
  k.box(0, 0, 0, 0.43, 0.55, 0.042, brass)
  k.box(0, 0, 0.022, 0.394, 0.514, 0.009, cream)
  const ink = '#282637'
  if (motif === 0) {
    for (const s of [-1, 1]) k.cyl(s * 0.06, 0.049, 0.033, 0.074, 0.074, 0.008, wine, 10, Math.PI / 2)
    k.tri([-0.129, 0.02, 0.038], [0, -0.127, 0.038], [0.129, 0.02, 0.038], wine)
    k.box(0, -0.01, 0.04, 0.338, 0.036, 0.005, ink, 0, 0, 0.27)
  } else if (motif === 1) {
    k.tri([-0.046, 0.066, 0.03], [0, -0.194, 0.03], [0.046, 0.066, 0.03], ink)
    k.box(0, 0.06, 0.03, 0.227, 0.031, 0.006, wine)
    k.box(0, 0.127, 0.03, 0.036, 0.105, 0.006, ink)
  } else {
    k.tri([-0.16, 0.19, 0.03], [0, -0.07, 0.03], [0.023, 0.001, 0.03], ink)
    k.tri([0.166, 0.123, 0.03], [-0.026, 0.002, 0.03], [0.022, -0.06, 0.03], ink)
    k.box(0, -0.049, 0.034, 0.05, 0.201, 0.006, '#345c75', 0, 0, -0.42)
  }
}

// Blood of Angels, 169 East Road. A public reception with jewellery and
// flash. The screened treatment rooms beyond are outside the display.
export function angels(k: Kit) {
  lining(k, 4.21, 2.64, 5.77, '#453439', '#836548')
  k.at(0.61, 0, -4.28, 0, () => counter(k, 2.37, '#672032', '#33292a'))
  k.box(-1.365, 1.13, -5.69, 1.03, 2.26, 0.063, black)
  for (let i = 0; i < 5; i++) {
    k.at(i * 0.54 - 0.53, i % 2 ? 1.63 : 1.85, -5.69, 0, () => flash(k, i % 3))
  }
  // Across the two small door lights the near side wall is the first
  // thing in view. Continue the framed flash along it to the waiting bench.
  for (const [z, motif] of [
    [-0.637, 1],
    [-1.222, 0],
    [-1.807, 2],
  ])
    k.at(-2.037, 1.524, z, Math.PI / 2, () => flash(k, motif))
  k.box(-1.68, 0.254, -2.81, 0.591, 0.508, 1.83, black)
  k.box(-1.917, 0.743, -2.81, 0.117, 0.469, 1.843, wine)
  // Jewellery under glass with individual gold and silver studs on velvet.
  k.at(0.493, 0, -0.63, 0, () => {
    k.box(0, 0.38, 0, 1.846, 0.76, 0.614, black)
    for (const x of [-0.899, 0.899]) k.box(x, 0.95, 0, 0.044, 0.38, 0.614, brass)
    k.box(0, 0.95, 0.301, 1.754, 0.38, 0.011, 'plateGlass:#ddddcd')
    k.box(0, 1.144, 0, 1.846, 0.009, 0.614, 'plateGlass:#ddddcd')
    k.box(0, 1.123, 0.27, 1.754, 0.032, 0.026, 'light:#ffe2a9')
    for (const s of [-1, 1]) {
      const x = s * 0.439
      k.box(x, 0.889, -0.044, 0.673, 0.221, 0.182, wine, -0.25)
      for (let i = -2; i <= 2; i++) {
        k.cyl(x + 0.113 * i, 0.942, 0.043, 0.032, 0.032, 0.02, i % 2 ? chrome : brass, 8, Math.PI / 2)
      }
    }
    k.at(0.541, 1.426, -0.13, -0.23, () => flash(k, 0))
  })
}

// The chair can swivel on its hydraulic base. Its open footrest faces
// the mirror and ledge at z = 0.
function station(k: Kit, leather: string, wood: string, yaw: number) {
  k.box(0, 1.524, 0.043, 1.097, 1.263, 0.086, wood)
  k.box(0, 1.524, 0.094, 0.969, 1.151, 0.026, 'glass:#93a4a4')
  for (const s of [-1, 1]) k.box(s * 0.503, 1.535, 0.111, 0.022, 1.143, 0.028, 'light:#ffefcc')
  k.box(0, 0.902, 0.192, 1.315, 0.074, 0.384, wood)
  for (const s of [-1, 1]) {
    k.box(s * 0.529, 0.435, 0.142, 0.247, 0.87, 0.284, wood)
    for (let j = 0; j < 3; j++) {
      const x = s * (0.285 + j * 0.13)
      const h = 0.134 + 0.041 * j
      k.cyl(x, 0.939 + h / 2, 0.229, 0.044, 0.048, h, [cream, '#916343', '#225863'][j], 7)
      k.cyl(x, 0.965 + h, 0.229, 0.021, 0.023, 0.052, black, 6)
    }
  }
  k.at(0, 0, 1.054, yaw, () => {
    k.cyl(0, 0.04, 0, 0.214, 0.319, 0.08, chrome, 12)
    k.cyl(0, 0.272, 0, 0.072, 0.103, 0.4, chrome, 8)
    k.box(0, 0.535, 0, 0.585, 0.144, 0.598, leather)
    k.box(0, 0.837, 0.268, 0.58, 0.52, 0.149, leather, 0.134)
    k.box(0, 1.12, 0.325, 0.099, 0.164, 0.041, chrome)
    k.box(0, 1.198, 0.309, 0.323, 0.161, 0.154, leather)
    for (const s of [-1, 1]) {
      k.box(s * 0.314, 0.621, 0, 0.051, 0.255, 0.34, chrome)
      k.box(s * 0.314, 0.773, 0, 0.11, 0.086, 0.494, leather)
      k.rod(s * 0.19, 0.5, -0.236, s * 0.19, 0.188, -0.532, 0.022, chrome, 6)
    }
    k.box(0, 0.182, -0.536, 0.474, 0.05, 0.185, black)
  })
}

// Two winds around a white cylinder. The red ribbon has its own
// sloping edges so the stripe reads through the narrow window.
function barberPole(k: Kit) {
  k.cyl(0, 0, 0, 0.069, 0.069, 0.586, cream, 12)
  const point = (i: number, offset: number): [number, number, number] => {
    const a = (i * Math.PI) / 6
    return [0.071 * Math.sin(a), (i - 12) * 0.019 + offset, 0.071 * Math.cos(a)]
  }
  for (let i = 0; i < 24; i++) {
    k.tri(point(i, -0.047), point(i + 1, -0.047), point(i + 1, 0.047), '#bc2937')
    k.tri(point(i, -0.047), point(i + 1, 0.047), point(i, 0.047), '#bc2937')
  }
  for (const s of [-1, 1]) {
    k.cyl(0, s * 0.308, 0, 0.087, 0.087, 0.05, chrome, 12)
    k.box(-0.096, s * 0.308, 0, 0.149, 0.024, 0.03, black)
  }
}

// Tito occupies the narrow grey shop. Keep the view through the door
// to the one cutting station. The product ledges fit inside the sill.
export function tito(k: Kit) {
  lining(k, 1.833, 2.665, 5.711, '#aa9a85', '#5f534c')
  k.at(-0.873, 0, -2.381, Math.PI / 2, () => station(k, black, '#503626', -0.25))
  k.at(-0.15, 0, -4.566, 0, () => counter(k, 1.244, '#593b2e', black))
  // Keep the fascia dark. Position the pole on the inside of the jamb.
  k.at(-0.711, 1.596, -0.168, 0, () => barberPole(k))
  // The mirror is edge-on from the pavement. Hang the cutting list on
  // the opposite wall where it can be seen through the door light.
  k.at(0.848, 1.501, -1.296, -Math.PI / 2, () => {
    k.box(0, 0, 0, 0.796, 1.012, 0.05, '#603d29')
    k.box(0, 0, 0.029, 0.724, 0.943, 0.014, black)
    for (const [i, cut] of ['CUTS', 'FADE', 'SHAVE', 'BEARD'].entries()) {
      const y = 0.313 - i * 0.199
      k.sign(0, y, 0.041, 0.563, 0.152, cut, 'transparent', i ? cream : '#efce93', 0, { border: false })
      k.box(0, y - 0.097, 0.04, 0.5, 0.009, 0.006, brass)
    }
  })
  for (const y of [1.324, 1.706]) {
    k.box(-0.122, y, -5.529, 1.267, 0.036, 0.235, '#503626')
    for (let i = 0; i < 6; i++) {
      const x = i * 0.176 - 0.554
      const h = (i % 3) * 0.046 + 0.145
      k.box(x, y + 0.018 + h / 2, -5.462, 0.104, h, 0.082, i % 2 ? '#23545f' : black)
      k.box(x, y + 0.039 + h, -5.462, 0.048, 0.047, 0.045, cream)
    }
  }
  for (const y of [0.591, 0.883]) {
    k.box(-0.413, y, -0.23, 0.81, 0.035, 0.28, '#624734')
    for (let i = 0; i < 5; i++) {
      const x = -0.707 + 0.143 * i
      const h = y > 0.8 ? 0.076 : 0.158
      k.cyl(x, y + 0.018 + h / 2, -0.198, 0.057, 0.056, h, i % 2 ? black : '#23545f', 8)
      k.cyl(x, y + 0.033 + h, -0.198, 0.058, 0.058, 0.031, i % 2 ? brass : chrome, 8)
      k.box(x, y + 0.018 + h / 2, -0.141, 0.067, 0.031, 0.006, cream)
    }
  }
  for (const x of [-0.785, -0.043]) k.box(x, 0.639, -0.279, 0.026, 0.51, 0.038, brass)
}

// Peppy's, Batim House. Two chairs down the left wall with the waiting
// bench under the front window. Wash basin positions are estimated.
export function peppy(k: Kit) {
  lining(k, 4.73, 2.87, 7.84, '#d4c9b8', '#827d74')
  for (const [z, turn] of [
    [-2.578, 0.42],
    [-4.623, -0.153],
  ])
    k.at(-2.323, 0, z, Math.PI / 2, () => station(k, wine, '#51352d', turn))
  k.box(-0.768, 0.237, -0.509, 2.42, 0.474, 0.532, black)
  k.box(-0.768, 0.704, -0.286, 2.427, 0.49, 0.101, '#432126')
  for (let j = -1; j <= 1; j++) k.box(-0.768 + j * 0.805, 0.711, -0.351, 0.791, 0.445, 0.07, wine)
  k.at(1.843, 0, -3.268, -Math.PI / 2, () => counter(k, 1.638, '#57262e', cream))
  // Product shelves over the wash stations, with a towel cupboard beside them.
  k.box(1.598, 1.11, -7.478, 1.06, 2.22, 0.551, '#583c30')
  for (const s of [-1, 1]) {
    k.box(1.598 + s * 0.258, 1.16, -7.19, 0.489, 2.034, 0.042, 'wood:#875a43')
    k.box(1.598 + s * 0.076, 1.098, -7.149, 0.028, 0.246, 0.045, brass)
  }
  for (const y of [1.47, 1.952]) {
    k.box(-0.52, y, -7.623, 2.895, 0.043, 0.277, black)
    for (let i = 0; i < 12; i++) {
      const x = -1.816 + 0.224 * i
      const h = 0.187 + (i % 3) * 0.039
      k.box(x, y + 0.022 + h / 2, -7.61, 0.133, h, 0.113, [cream, wine, black][Math.floor(i / 4)])
      k.box(x, y + 0.037 + h, -7.61, 0.059, 0.033, 0.075, brass)
    }
  }
  for (const x of [-1.28, 0.318]) {
    k.cyl(x, 0.454, -7.14, 0.216, 0.179, 0.908, black, 8)
    k.cyl(x, 0.99, -7.14, 0.354, 0.191, 0.216, cream, 10)
    k.cyl(x, 1.101, -7.14, 0.295, 0.287, 0.011, '#859399', 10)
    k.rod(x, 1.086, -7.456, x, 1.255, -7.307, 0.028, chrome)
  }
}
