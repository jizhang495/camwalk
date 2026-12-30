import { type Opening, panel, sheet, stroke } from './blocks/botolphMasonry'
import { eagleDoor } from './eaglePlan'
import type { Kit } from './kit'

// The front room, September 2026, looking towards the street entrance.
// https://camra.org.uk/pubs/eagle-cambridge-131472 (photo 4)
// The room on the right has dark green walls over oak, armorial panels at
// the sills and a glazed screen between the settles and the entrance hall.
export const pubGlass = 'plateGlass:#a8b7ba'
const green = '#30433a'
const dark = '#45291e'
const walnut = '#704329'
const oak = '#99613a'
const honey = '#bb824d'
const brass = 'metal:#c8a168'
const lead = '#382f28'
const quarterTurn = Math.PI / 2

// A simplified pair of heraldic shields in the lower part of each sash.
export function shieldLights(k: Kit, x: number, sill: number, z: number) {
  const y = sill + 0.227
  for (const s of [-1, 1]) {
    const u = x + 0.194 * s
    for (const a of [-1, 1]) {
      panel(k, u + a * 0.166, y, z, 0.011, 0.319, lead)
      panel(k, u, y + a * 0.154, z, 0.343, 0.011, lead)
    }
    const colour = s > 0 ? '#414983' : '#647340'
    panel(k, u, y + 0.025, z, 0.187, 0.146, colour)
    k.tri([u - 0.094, y - 0.048, z], [u, y - 0.114, z], [u + 0.094, y - 0.048, z], colour)
    for (const side of [-1, 1]) {
      panel(k, u, y + 0.042, z + side * 0.003, 0.187, 0.028, '#ebd69e')
      panel(k, u, y, z + side * 0.004, 0.038, 0.188, s > 0 ? '#ab503a' : '#edca71')
    }
  }
  k.box(x, y + 0.177, z, 0.828, 0.041, 0.04, dark)
}

// Retain the folded outer leaf. The closed leaf at the back of the recess
// follows the walking ring and admits a view down the entrance hall.
export function pubDoor(k: Kit, depth: number) {
  const timber = '#54221c'
  const z = -depth - 0.035
  k.box(0, 0.563, z, 1.2, 0.84, 0.07, timber)
  k.box(0, 2.528, z, 1.2, 0.207, 0.07, timber)
  panel(k, 0, 1.699, z, 0.935, 1.455, pubGlass)
  for (const s of [-1, 1]) {
    k.box(s * 0.527, 1.7, z, 0.138, 1.455, 0.07, timber)
    k.box(s * 0.687, 1.675, -0.487, 0.275, 3.11, 0.385, walnut)
    k.box(s * 0.246, 0.579, z, 0.414, 0.571, 0.081, '#75362b')
    k.box(0, 2.08, z + s * 0.021, 0.934, 0.037, 0.037, timber)
    k.box(0.402, 1.151, z + s * 0.067, 0.048, 0.331, 0.065, brass)
  }
  k.box(0, 3.233, -0.313, 1.63, 0.088, 0.69, walnut)
  k.box(0, 2.652, -0.396, 1.15, 0.079, 0.547, dark)
  k.box(0, 0.222, z + 0.041, 1.085, 0.104, 0.013, brass)
}

// The long west party wall leans into the first bay by nearly half a
// metre. Keep the floor, cornice and wall lining on the same taper.
function shell(k: Kit, lights: Opening[]) {
  for (const [height, colour] of [
    [0.151, 'weatheredOak:#986c47'],
    [3.222, 'render:#d8cbb1'],
  ] as const) {
    sheet(
      k,
      [0.167, height, -0.04],
      [9.34, height, -0.04],
      [9.34, height, -4.83],
      [0.611, height, -4.83],
      colour
    )
  }
  k.at(0.38, 0, -2.44, quarterTurn - 0.092, () => panelling(k, 4.85))
  k.at(9.32, 0, -2.44, -quarterTurn, () => panelling(k, 4.85))
  k.at(4.957, 0, -4.81, 0, () => panelling(k, 8.746))
  // Interior returns to the five sash boxes, leaving the entrance recess.
  let start = 0.152
  for (const opening of [...lights, eagleDoor].sort((a, b) => a.x - b.x)) {
    const { x, w } = opening
    const stop = x - w / 2
    k.box((stop + start) / 2, 1.68, -0.12, stop - start, 3.125, 0.28, walnut)
    if (opening !== eagleDoor) {
      k.box(x, 0.484, -0.115, w, 0.708, 0.272, dark)
      k.box(x, 0.829, -0.211, w + 0.052, 0.043, 0.25, oak)
      k.box(x, 3.084, -0.113, w, 0.315, 0.268, green)
    }
    start = x + w / 2
  }
  k.box((9.34 + start) / 2, 1.68, -0.12, 9.34 - start, 3.125, 0.28, walnut)
  for (const z of [-1.394, -3.674]) k.box(4.864, 3.14, z, 8.79, 0.172, 0.128, walnut)
  k.box(4.697, 0.157, -1.075, 1.367, 0.012, 0.811, '#46352d')
}

function panelling(k: Kit, width: number) {
  k.box(0, 1.679, 0, width, 3.12, 0.098, green)
  k.box(0, 1.062, 0.057, width, 1.853, 0.042, walnut)
  for (const y of [0.253, 0.809, 1.406, 1.996, 3.102, 3.186]) {
    k.box(0, y, 0.091, width, 0.065, y > 1.9 ? 0.129 : 0.043, y > 2 ? oak : dark)
  }
  const count = Math.round(width / 0.494)
  for (let i = 0; i <= count; i++) k.box(width * (i / count - 0.5), 1.089, 0.094, 0.052, 1.821, 0.038, oak)
}

// Individual lead cames and the cusped heads are legible from the street.
// Two missing lights form the passage between the high-backed settles.
function screen(k: Kit) {
  k.at(5.565, 0, -0.245, quarterTurn, () => {
    const pitch = 0.49
    k.box(2.25, 2.989, 0, 4.5, 0.486, 0.134, green)
    k.box(2.25, 2.76, 0, 4.5, 0.086, 0.232, oak)
    k.box(2.25, 2.237, 0, 4.5, 0.085, 0.111, walnut)
    for (let i = 0; i < 9; i++) {
      const x = pitch * (i + 0.5)
      const open = i === 4 || i === 5
      if (i !== 5) k.box(pitch * i, 1.439, 0, 0.067, 2.597, 0.106, oak)
      if (!open) {
        k.box(x, 0.506, 0, pitch, 0.731, 0.084, walnut)
        k.box(x, 0.887, 0, pitch, 0.047, 0.113, oak)
      }
      const bottom = open ? 2.255 : 0.886
      panel(k, x, (2.74 + bottom) / 2, 0, pitch, 2.74 - bottom, 'plateGlass:#c9b99a')
      for (let y = bottom + 0.16; y < 2.72; y += 0.159) panel(k, x, y, 0.006, pitch, 0.009, lead)
      panel(k, x, (2.74 + bottom) / 2, 0.007, 0.015, 2.74 - bottom, lead)
      for (const s of [-1, 1]) {
        if (!open) {
          const u = x + s * 0.116
          panel(k, u, 1.521, 0.007, 0.009, 1.278, lead)
          stroke(k, x, 2.177, u, 2.059, 0.024, 0.037, walnut)
          stroke(k, u, 2.059, x + s * 0.22, 2.039, 0.024, 0.034, walnut)
        }
        for (const d of [-1, 1])
          stroke(k, x + s * 0.108, 2.706, x + s * 0.108 + d * 0.103, 2.599, 0.029, 0.029, oak)
      }
    }
    k.box(4.458, 1.439, 0, 0.098, 2.597, 0.131, walnut)
    // Books between the earthenware pots on the high shelf.
    k.box(2.249, 2.759, 0.141, 4.479, 0.046, 0.213, honey)
    for (let i = 0; i < 12; i++) {
      k.box(
        2.036 + i * 0.052,
        2.89,
        0.159,
        0.047,
        0.189 + 0.019 * (i % 4),
        0.139,
        ['#a15539', '#504138', '#426351', '#c59b61', '#862e21'][i % 5],
        0,
        0,
        -0.171
      )
    }
    for (const x of [1.801, 2.831]) k.cyl(x, 2.895, 0.166, 0.056, 0.073, 0.221, '#ccae80', 8)
  })
}

function lamps(k: Kit, x: number, z: number) {
  k.rod(x, 3.154, z, x, 2.487, z, 0.018, brass, 6)
  k.cyl(x, 2.511, z, 0.056, 0.092, 0.146, brass, 8)
  for (const side of [-1, 1]) {
    const u = x + side * 0.293
    k.rod(x, 2.487, z, u, 2.552, z, 0.013, brass, 6)
    k.cyl(u, 2.518, z, 0.089, 0.029, 0.077, brass, 8)
    k.cyl(u, 2.391, z, 0.092, 0.098, 0.189, 'light:#ffdc98', 8)
    k.cyl(u, 2.286, z, 0.098, 0.073, 0.03, '#ca853d', 8)
  }
}

function chair(k: Kit, leather: string) {
  k.box(0, 0.591, 0, 0.407, 0.058, 0.399, leather)
  for (const s of [-1, 1]) {
    k.box(0.167 * s, 0.371, 0.167, 0.035, 0.451, 0.035, walnut)
    k.box(0.167 * s, 0.594, -0.177, 0.035, 0.883, 0.035, walnut)
    k.box(0.061 * s, 0.837, -0.177, 0.028, 0.443, 0.027, oak)
  }
  k.box(0, 1.034, -0.177, 0.404, 0.084, 0.041, oak)
}

function settle(k: Kit, x: number, z: number) {
  k.box(x, 0.774, z, 0.083, 1.247, 1.57, dark)
  k.box(x + 0.187, 0.387, z, 0.396, 0.469, 1.548, walnut)
  k.box(x + 0.234, 0.614, z, 0.425, 0.067, 1.573, '#813d2b')
  for (let i = -1; i <= 1; i++) {
    k.box(x + 0.043, 0.992, z + i * 0.505, 0.029, 0.656, 0.446, walnut)
    k.box(x + 0.059, 0.994, z + i * 0.505, 0.018, 0.594, 0.393, '#805035')
  }
  k.box(x, 1.404, z, 0.146, 0.05, 1.616, oak)
  const table = x + 0.846
  for (const s of [-1, 1]) {
    const v = z + s * 0.397
    k.box(table, 0.905, v, 0.81, 0.069, 0.786, s > 0 ? honey : oak)
    k.cyl(table, 0.515, v, 0.056, 0.091, 0.733, dark, 8)
    k.box(table, 0.19, v, 0.562, 0.088, 0.425, walnut)
    k.at(table + 0.683, 0, v, -quarterTurn + 0.111 * s, () => chair(k, s > 0 ? '#73332a' : '#293b36'))
  }
  k.box(table, 1.059, z, 0.217, 0.244, 0.038, green)
  k.box(table, 1.072, z + 0.022, 0.134, 0.017, 0.009, brass)
  for (const u of [0.194, 0.266])
    k.cyl(table + u, 1.006, z, 0.029, 0.035, 0.132, u > 0.21 ? walnut : '#d4b990', 8)
}

function hearth(k: Kit) {
  k.at(9.201, 0, -2.572, -quarterTurn, () => {
    k.box(0, 1.666, 0.124, 1.523, 3.061, 0.271, walnut)
    k.box(0, 0.203, 0.346, 1.868, 0.114, 0.762, 'honedStone:#77716a')
    k.box(0, 0.733, 0.268, 1.242, 0.944, 0.031, '#211c19')
    for (const s of [-1, 1]) {
      k.box(s * 0.707, 0.843, 0.338, 0.207, 1.171, 0.309, dark)
      k.box(s * 0.707, 0.833, 0.487, 0.097, 1.111, 0.074, oak)
      k.box(s * 0.707, 1.237, 0.494, 0.18, 0.108, 0.137, honey)
      k.box(s * 0.622, 1.944, 0.294, 0.076, 0.926, 0.104, oak)
    }
    k.box(0, 1.313, 0.338, 1.589, 0.196, 0.263, oak)
    k.box(0, 1.448, 0.337, 1.862, 0.079, 0.548, dark)
    k.box(0, 1.997, 0.288, 1.044, 0.853, 0.089, brass)
    panel(k, 0, 1.997, 0.336, 0.958, 0.767, 'glass:#746651')
    for (let i = -3; i <= 3; i++) k.box(i * 0.118, 0.386, 0.496, 0.032, 0.253, 0.029, lead)
    k.box(0, 0.476, 0.489, 0.946, 0.021, 0.065, lead)
    for (const u of [-0.411, 0.411]) {
      k.cyl(u, 1.552, 0.415, 0.03, 0.067, 0.139, brass, 8)
      k.cyl(u, 1.719, 0.415, 0.027, 0.027, 0.215, '#ebd7af', 8)
    }
  })
}

function bar(k: Kit) {
  // Stagger the hand pulls along the front rail and leave a working
  // aisle between the counter and the bottle shelves.
  k.box(2.355, 0.661, -3.104, 3.211, 1.019, 0.596, walnut)
  for (let i = 0; i < 6; i++) {
    const x = 1.034 + 0.527 * i
    k.box(x, 0.669, -2.799, 0.456, 0.773, 0.043, dark)
    k.box(x, 0.669, -2.777, 0.397, 0.711, 0.031, oak)
  }
  k.box(2.35, 1.196, -3.08, 3.29, 0.093, 0.742, honey)
  k.rod(0.79, 0.353, -2.637, 3.901, 0.353, -2.637, 0.034, brass, 8)
  for (const x of [0.855, 2.353, 3.843]) k.rod(x, 0.353, -2.637, x, 0.353, -2.837, 0.027, brass, 6)
  for (let i = 0; i < 7; i++) {
    const x = 1.326 + i * 0.319
    k.cyl(x, 1.339, -2.879, 0.047, 0.071, 0.191, brass, 6)
    k.rod(x, 1.405, -2.879, x, 1.713, -2.991, 0.029, i % 2 ? '#302620' : '#e3cfa2', 6)
    k.cyl(x, 1.504, -2.858, 0.098, 0.098, 0.038, brass, 10, quarterTurn)
    k.cyl(
      x,
      1.504,
      -2.831,
      0.08,
      0.08,
      0.028,
      ['#893331', '#30534a', '#ecbf60', '#394858'][i % 4],
      10,
      quarterTurn
    )
  }
  k.sign(2.283, 1.506, -2.811, 0.123, 0.081, 'DNA', 'transparent', '#fff2c1', 0, { border: false })
  k.box(2.352, 1.717, -4.648, 3.121, 1.881, 0.164, dark)
  panel(k, 2.352, 1.817, -4.558, 2.884, 1.468, 'glass:#786b52')
  for (const y of [1.193, 1.632, 2.061]) {
    k.box(2.352, y, -4.462, 2.899, 0.043, 0.245, oak)
    for (let i = 0; i < 16; i++) {
      if (i === 4 || i === 11) continue
      const x = 1.056 + i * 0.171
      const tint = ['#3f492a', '#85502a', '#73401d', '#344c3f', '#ab6830'][i % 5]
      const h = 0.168 + (i % 3) * 0.024
      k.cyl(x, y + 0.022 + h / 2, -4.461, 0.053, 0.051, h, tint, 6)
      k.cyl(x, y + 0.076 + h, -4.461, 0.017, 0.028, 0.111, tint, 6)
      panel(k, x, y + 0.107, -4.407, 0.071, 0.081, i % 4 ? '#d9c49c' : '#a44736')
    }
  }
  k.box(2.354, 2.616, -4.439, 3.181, 0.161, 0.303, oak)
  k.sign(2.354, 2.612, -4.278, 1.918, 0.144, 'THE EAGLE', 'transparent', '#f5da97', 0, {
    tracking: 0.17,
    border: false,
  })
}

export function eagleRooms(k: Kit, lights: Opening[]) {
  shell(k, lights)
  screen(k)
  for (const z of [-1.272, -3.846]) {
    settle(k, 5.766, z)
    lamps(k, 6.721, z)
  }
  hearth(k)
  bar(k)
  lamps(k, 2.241, -1.394)
  lamps(k, 3.177, -3.674)
  // Window seating, with the end free beside the street entrance.
  k.box(1.882, 0.405, -0.482, 2.749, 0.514, 0.458, walnut)
  k.box(1.882, 0.641, -0.482, 2.795, 0.083, 0.471, '#80433a')
  for (const x of [1.097, 2.646]) {
    k.cyl(x, 0.901, -1.09, 0.447, 0.435, 0.061, oak, 14)
    k.cyl(x, 0.507, -1.09, 0.063, 0.078, 0.735, dark, 8)
    k.cyl(x, 0.204, -1.09, 0.152, 0.276, 0.112, walnut, 10)
    k.at(x - 0.089, 0, -1.774, 0.161, () => chair(k, '#483128'))
    k.cyl(x, 1.004, -1.09, 0.056, 0.037, 0.147, '#c08336', 8)
    k.cyl(x, 1.084, -1.09, 0.056, 0.055, 0.027, '#f6e6c9', 8)
  }
  // A solid door at the turn into the unmodelled yard range.
  k.box(4.619, 1.338, -4.628, 1.168, 2.396, 0.128, dark)
  for (const y of [0.738, 1.868]) k.box(4.619, y, -4.552, 0.962, 0.974, 0.036, walnut)
  k.box(4.975, 1.142, -4.489, 0.053, 0.231, 0.101, brass)
  k.sign(4.619, 1.875, -4.527, 0.791, 0.183, 'RAF BAR', '#35241d', '#e8c083', 0, { border: true })
}
