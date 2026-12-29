import type { Kit } from '../kit'
import { panel } from '../wallPanel'

// 260 and 262 Mill Road. Coordinates start on each threshold at its east jamb
// and run west along the shopfront. Z is negative towards the yard.
const chrome = 'metal:#b9c4ca',
  black = '#27282a',
  ivory = '#faf2df',
  cocoa = '#644333',
  oak = '#bd8f60',
  sides = [-1, 1],
  swatches = ['#276863', '#c45939', '#dda743', '#64415b', '#849a6e', '#3f5871', ivory]

/** Floor to ceiling, full width behind every pane and both door jambs.
 * Each side of the party wall has its own skim, meeting on the bay line. */
function shell(k: Kit, w: number, h: number, depth: number, wall: string, floor: string) {
  const z = -depth / 2
  k.box(w / 2, -0.05, z, w, 0.094, depth, '#66534a')
  k.box(w / 2, h + 0.06, z, w, 0.12, depth, '#ebe7dd')
  for (const s of sides) {
    const x = w / 2 + s * (w / 2 - 0.035)
    k.box(x, h / 2, z - 0.02, 0.07, h, depth - 0.04, wall)
    k.box(x - s * 0.037, 0.07, z - 0.05, 0.019, 0.14, depth - 0.1, floor)
  }
  // Carry the oak grain along the floorboards. Leave a narrow joint over the bed.
  const boards = Math.round(w / 0.24)
  for (let i = 0; i < boards; i++) {
    const a = (i * w) / boards,
      b = ((i + 1) * w) / boards - 0.004
    k.tri([a, 0, 0], [b, 0, 0], [a, 0, -depth], 'weatheredOak:' + floor)
    k.tri([b, 0, 0], [b, 0, -depth], [a, 0, -depth], 'weatheredOak:' + floor)
  }
}

function register(k: Kit, x: number, z: number) {
  k.box(x, 1.033, z, 0.256, 0.08, 0.209, black)
  k.box(x, 1.152, z, 0.337, 0.208, 0.04, black, 0.26)
  k.box(x, 1.152, z - 0.021, 0.299, 0.176, 0.008, '#899599', 0.26)
}

// Charles Matthews, 18 November 2019. A short blackboard at the narrow
// window, a screened lower pane, oak ledge and a notice on the wide one.
// https://commons.wikimedia.org/wiki/File:Relevant_Record_Mill_Road_Cambridge.jpg
export function cafeLedge(k: Kit, w: number) {
  if (w < 1) {
    k.box(0, 0.38, -0.155, 0.058, 0.76, 0.062, cocoa)
    k.box(0, 1.057, -0.14, 0.443, 0.6, 0.038, black)
    for (let i = 0; i < 6; i++)
      panel(k, -0.032, 1.26 - i * 0.077, -0.119, i % 3 ? 0.257 : 0.16, i % 3 ? 0.014 : 0.032, ivory)
    return
  }
  panel(k, 0, 0.361, -0.04, w - 0.072, 0.604, '#9baba9')
  k.box(0, 0.689, -0.196, w - 0.164, 0.091, 0.281, oak)
  k.box(-0.453, 0.89, -0.162, 0.233, 0.312, 0.024, '#c35c44')
  panel(k, -0.453, 0.889, -0.148, 0.212, 0.283, ivory)
  for (const y of [0.862, 0.906, 0.979]) panel(k, -0.453, y, -0.146, 0.153, 0.012, '#42322a')
  for (const s of sides) {
    k.box(s * 0.64, 0.539, -0.135, 0.045, 0.23, 0.16, black)
    cup(k, s * 0.165, 0.735, -0.179)
  }
}

function cup(k: Kit, x: number, y: number, z: number) {
  k.cyl(x, y + 0.047, z, 0.045, 0.04, 0.094, ivory, 8)
  k.cyl(x, y + 0.095, z, 0.037, 0.037, 0.005, cocoa, 8)
  k.box(x + 0.048, y + 0.054, z, 0.032, 0.046, 0.013, ivory)
}

function table(k: Kit, u: number, d: number, row: number) {
  const pair = row % 2 === 0,
    size = pair ? 1.44 : 0.82
  k.box(u, 0.735, -d, 0.8, 0.05, size, row % 3 ? oak : '#956648')
  for (const s of sides) {
    for (const t of sides) k.box(u + s * 0.344, 0.355, t * (size / 2 - 0.055) - d, 0.055, 0.71, 0.055, cocoa)
    for (const offset of pair ? [-0.35, 0.35] : [0]) {
      const paint = s < 0 ? cocoa : swatches[(row + (offset > 0 ? 2 : 0)) % 5]
      k.at(u + s * 0.687, 0, offset - d, -s * 1.51 + offset * 0.36, () => {
        k.box(0, 0.423, 0, 0.456, 0.054, 0.465, paint)
        for (const t of sides) {
          k.box(t * 0.184, 0.198, 0.188, 0.041, 0.396, 0.041, paint)
          k.box(t * 0.184, 0.415, -0.188, 0.041, 0.83, 0.041, paint)
        }
        k.box(0, 0.778, -0.186, 0.448, 0.139, 0.037, paint)
        if (pair) k.box(0, 0.578, -0.187, 0.086, 0.268, 0.031, paint)
      })
    }
    if (pair || s > 0) cup(k, u + s * 0.196, 0.76, 0.204 * s - d)
  }
}

// View along the long walls, with gig posters, timber tables and fairy
// lights described in https://cambsedition.co.uk/community/15-reasons-to-love-mill-road/
function posters(k: Kit, count: number, offset: number) {
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * 0.69,
      y = 1.54 + (i % 3) * 0.05
    const base = swatches[(i + offset) % 6],
      ink = i % 2 ? ivory : black
    k.box(x, y, 0, 0.566, 0.795, 0.03, cocoa)
    panel(k, x, y, 0.017, 0.53, 0.76, base)
    k.cyl(x, y - 0.019, 0.022, 0.18, 0.18, 0.007, ink, 12, Math.PI / 2)
    k.cyl(x, y - 0.019, 0.028, 0.055, 0.055, 0.009, swatches[(i + offset + 3) % 6], 8, Math.PI / 2)
    for (const [dy, width, h] of [
      [0.266, 0.41, 0.105],
      [-0.256, 0.32, 0.029],
      [-0.31, 0.24, 0.021],
    ])
      panel(k, x, y + dy, 0.021, width, h, ink)
  }
}

export function cafe(k: Kit, w: number, h: number) {
  // The café occupies the street level. Record bins are downstairs.
  // https://www.relevantrecordcafe.co.uk/pages/about-us
  shell(k, w, h, 16.45, '#d2b38e', '#ad835d')
  k.box(w / 2, h / 2, -16.41, w, h, 0.08, '#47645e')
  k.box(1.05, 0.008, -0.61, 1.63, 0.014, 0.8, '#665045')
  // A row of stickers just above the white rails on the two door leaves.
  // Keep the rail and opal film visible through the same glass from inside.
  for (const [i, x] of [0.62, 1.46].entries()) {
    k.box(x, 0.754, -0.116, 0.73, 0.138, 0.073, ivory)
    panel(k, x, 0.487, -0.125, 0.683, 0.403, '#799093')
    for (let j = 0; j < 5; j++) {
      const u = x + (j - 2) * 0.125
      const height = i === 0 && j === 3 ? 0.294 : j % 2 ? 0.102 : 0.146
      k.box(u, 0.839 + height / 2, -0.124, 0.11, height, 0.004, swatches[(i * 3 + j) % 6])
      panel(k, u, 0.841 + height * 0.76, -0.121, 0.089, 0.018, ivory)
    }
  }
  k.box(1.43, 0.754, -0.073, 0.294, 0.049, 0.024, chrome)
  // Centre each row on its wall. The side walls face opposite directions.
  k.at(w - 0.095, 0, -3.72, -Math.PI / 2, () => posters(k, 9, 0))
  k.at(0.095, 0, -5.19, Math.PI / 2, () => posters(k, 7, 4))
  k.at(w / 2, 0, -16.344, 0, () => posters(k, 5, 1))
  // A short cable drops between the hooks on each side wall.
  for (const d of [1.28, 4.12, 7.84, 11.28, 14.36]) {
    const sag = (t: number) => h - 0.051 - 0.218 * 4 * t * (1 - t)
    const x = (t: number) => 0.067 + t * (w - 0.134)
    for (let i = 0; i < 10; i++) {
      const a = i / 10,
        b = (i + 1) / 10
      k.rod(x(a), sag(a), -d, x(b), sag(b), -d, 0.008, cocoa, 4)
      if (i) k.cyl(x(a), sag(a) - 0.026, -d, 0.016, 0.033, 0.073, 'light:#ffdc92', 6)
    }
  }
  for (const [i, d] of [1.84, 3.84, 5.74, 8.84].entries()) table(k, w - 1.33, d, i)
  table(k, 1.29, 12.84, 4)
  table(k, w - 1.29, 14.46, 5)
  // Service counter with a glass cake case, an espresso machine and a menu.
  k.box(1.64, 0.46, -9.85, 0.68, 0.92, 3.56, '#456966')
  k.box(1.64, 0.955, -9.85, 0.748, 0.07, 3.61, oak)
  register(k, 1.64, -8.32)
  k.box(1.64, 1.235, -9.16, 0.556, 0.491, 0.846, 'metal:#8e9997')
  for (let i = 0; i < 4; i++) cup(k, 1.67, 1.48, -9.43 + i * 0.174)
  k.box(1.665, 1.208, -10.53, 0.54, 0.431, 1.536, 'plateGlass:#bbc8c6')
  k.box(1.665, 1.426, -10.53, 0.57, 0.034, 1.572, cocoa)
  for (const s of sides) {
    k.box(1.91, 1.2, -10.53 + s * 0.752, 0.027, 0.42, 0.027, chrome)
    k.cyl(1.665, 1.076, -10.53 + s * 0.35, 0.193, 0.193, 0.172, s > 0 ? cocoa : '#d5a24e', 12)
  }
  k.at(0.12, 1.664, -9.77, Math.PI / 2, () => {
    k.box(0, 0, 0, 2.62, 0.964, 0.063, black)
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 6; j++)
        panel(k, (i - 1.5) * 0.617, 0.334 - j * 0.138, 0.033, j % 2 ? 0.45 : 0.331, j ? 0.016 : 0.047, ivory)
  })
}

function chair(k: Kit) {
  k.box(0, 0.033, 0, 0.518, 0.066, 0.514, chrome)
  k.cyl(0, 0.226, 0, 0.069, 0.069, 0.327, chrome, 8)
  k.box(0, 0.448, 0, 0.545, 0.156, 0.462, black)
  k.box(0, 0.695, -0.25, 0.668, 0.485, 0.114, black, -0.122)
  for (const s of sides) {
    k.box(s * 0.289, 0.572, 0, 0.097, 0.284, 0.432, black)
    k.box(s * 0.289, 0.715, 0, 0.097, 0.018, 0.411, chrome)
  }
}

export function salon(k: Kit, w: number, h: number) {
  // Tall mirrors, glass shelves, chrome, dark chairs and a wash station.
  // https://www.salon262.co.uk/about
  shell(k, w, h, 10.12, '#eeeae3', '#99867b')
  // Leave the existing boarded door to the service yard in the back wall.
  const jamb = 19.8 - 3 - 15.125
  for (const [l, r] of [
    [0, jamb - 0.48],
    [jamb + 0.48, w],
  ])
    k.box((l + r) / 2, h / 2, -9.97, r - l, h, 0.12, '#dddcd7')
  k.box(jamb, h - 0.328, -9.97, 0.96, 0.656, 0.12, '#dddcd7')
  for (const x of [1.35, 3.82])
    for (const d of [1.56, 3.85, 6.14, 8.43]) {
      k.box(x, h - 0.019, -d, 0.216, 0.038, 0.654, '#969899')
      k.box(x, h - 0.042, -d, 0.19, 0.012, 0.613, 'light:#fff8e1')
    }
  k.box(0.75, 0.008, -0.57, 0.861, 0.013, 0.72, '#544e4b')
  k.box(2.49, 0.473, -1.23, 1.31, 0.946, 0.607, '#585654')
  k.box(2.49, 0.968, -1.23, 1.394, 0.044, 0.67, ivory)
  register(k, 2.27, -1.26)
  k.box(4.04, 0.231, -0.72, 1.26, 0.462, 0.6, black)
  k.box(4.04, 0.613, -0.493, 1.26, 0.381, 0.149, black)
  for (const d of [2.72, 4.55, 6.38]) {
    k.at(w - 0.112, 0, -d, -Math.PI / 2, () => {
      k.box(0, 1.37, 0, 0.917, 1.422, 0.058, black)
      panel(k, 0, 1.37, 0.031, 0.855, 1.356, 'glass:#9ba6a7')
      k.box(0, 0.888, 0.17, 1.07, 0.031, 0.29, 'plateGlass:#d6e7e9')
      for (const s of sides) k.box(s * 0.36, 0.846, 0.146, 0.033, 0.043, 0.245, chrome)
    })
    k.at(w - 1.183, 0, -d, Math.PI / 2, () => {
      chair(k)
      k.box(0, 0.26, 0.221, 0.03, 0.28, 0.036, chrome)
      k.box(0, 0.119, 0.284, 0.395, 0.032, 0.133, chrome)
    })
  }
  k.at(0.182, 0, -4.39, Math.PI / 2, () => {
    k.box(0, 1.09, -0.074, 2.44, 1.864, 0.045, '#bbbcba')
    for (let j = 0; j < 4; j++) {
      const y = 0.511 + 0.404 * j
      k.box(0, y, 0.068, 2.44, 0.033, 0.234, chrome)
      for (let i = 0; i < 13; i++) {
        const x = (i - 6) * 0.174,
          height = 0.156 + (j % 2) * 0.048
        k.box(x, y + 0.017 + height / 2, 0.087, 0.107, height, 0.086, swatches[(j + Math.floor(i / 4)) % 7])
        k.box(x, y + height + 0.032, 0.087, 0.06, 0.03, 0.057, j % 2 ? ivory : black)
        panel(k, x, y + 0.052, 0.131, 0.072, 0.027, black)
      }
    }
  })
  for (const x of [2.996, 4.214]) {
    k.at(x, 0, -8.526, 0, () => chair(k))
    k.box(x, 0.424, -9.006, 0.343, 0.848, 0.29, black)
    k.cyl(x, 0.907, -9.006, 0.249, 0.147, 0.161, ivory, 12)
    k.cyl(x, 0.989, -9.006, 0.214, 0.217, 0.012, '#969b9b', 12)
    k.box(x + 0.142, 1.061, -9.146, 0.026, 0.178, 0.031, chrome)
    k.box(x + 0.091, 1.143, -9.146, 0.129, 0.024, 0.031, chrome)
  }
}
