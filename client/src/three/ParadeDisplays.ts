import type { Kit } from './kit'
import { panel, sheet, stroke, type Point } from './blocks/botolphMasonry'
import { ellipse } from './regional/millPanels'
import { nomadsRoom } from './ParadeRooms'

// The lower glazing for these bays belongs to ParadeShops.
const ivory = '#f4ecdd'
const brass = 'metal:#d39a58'

// No. 4, Whn64, September 2023. The planter projects into the wider
// window. The cups and tea canisters sit above the serving counter.
export function cafeFittings(k: Kit, w: number) {
  k.at(0, -0.45, -0.921, 0, () => {
    const pot = w * 0.508
    k.cyl(pot, 0.817, 0.108, 0.151, 0.102, 0.454, '#cfccba', 8)
    k.cyl(pot, 1.042, 0.108, 0.165, 0.165, 0.036, '#d3cbb5', 8)
    for (let j = -3; j <= 3; j++) {
      const x = pot + 0.089 * j,
        y = 1.637 - 0.021 * j * j + Math.sin(j * 3.75) * 0.074
      stroke(k, pot, 1.038, x, y, 0.109, 0.012, '#4c552e')
      for (const s of [-1, 1]) {
        const l = (pot + 2 * x) / 3,
          v = (1.038 + 2 * y) / 3
        const tint = s < 0 ? '#879457' : '#536633'
        k.tri([l, v, 0.12], [l + s * 0.111, v + 0.117, 0.147], [l, v + 0.059, 0.105], tint)
      }
      ellipse(k, x, y, 0.123, 0.041, 0.035, j % 2 ? '#bf6a66' : '#e9b7a6', 6)
    }
  })
  k.at(0, 0, -5.62, 0, () => {
    // Open shelves with stacks of pale saucers between the tea canisters.
    for (const y of [1.348, 1.893]) {
      k.box(w * 0.204, y, 0.106, 1.462, 0.038, 0.113, '#a48059')
      for (let j = -2; j <= 2; j++) {
        const x = w * 0.204 + j * 0.262,
          h = 0.137 + 0.057 * Math.cos(j * 2 + y)
        if ((j + Math.round(y)) % 3 === 0) {
          for (let i = 0; i < 5; i++)
            k.box(x, y + 0.031 + i * 0.024, 0.12, 0.186 + (i % 2) * 0.009, 0.02, 0.094, ivory)
        } else {
          k.cyl(x, y + h / 2 + 0.019, 0.119, 0.051, 0.063, h, ['#c7975b', '#afbeb2', '#94572c'][Math.abs(j)], 7)
          k.cyl(x, y + h + 0.028, 0.119, 0.056, 0.056, 0.019, brass, 7)
          panel(k, x, y + h * 0.53 + 0.019, 0.179, 0.057, 0.043, '#f7dfb0')
        }
      }
    }
  })
}

export function cafeDisplay(k: Kit, w: number) {
  // A pair of printed menu cards on the inside of the far jamb.
  panel(k, w * 0.914, 1.049, 0.173, 0.435, 0.474, '#212527')
  for (let i = 0; i < 3; i++) {
    const y = 0.999 + 0.135 * i
    panel(k, w * 0.951, y, 0.176, 0.154, 0.105, i ? '#8dba48' : '#619698')
    panel(k, w * 0.951, y + 0.013, 0.179, 0.112, 0.022, '#303027')
  }
  for (const [y, width, height] of [
    [1.468, 0.216, 0.31],
    [1.026, 0.364, 0.299],
  ]) {
    const x = w * 0.914
    panel(k, x, y, 0.177, width, height, '#d1cbc0')
    panel(k, x, y + 0.106, 0.18, width * 0.6, 0.019, '#66584e')
    for (let j = 0; j < 5; j++)
      panel(k, x, y + 0.051 - j * 0.032, 0.18, width * (j % 2 ? 0.6 : 0.82), 0.009, '#8d8074')
  }

  // Two smaller fanlights and four unequal transoms. Keep the horizontal
  // and vertical marginal lights on the outer face of the frame.
  k.box(w * 0.203, 2.443, 0.112, w * 0.309, 0.416, 0.008, 'plateGlass:#8a8c81')
  k.box(w * 0.198, 2.428, 0.151, 0.036, 0.402, 0.057, '#382e2a')
  k.box(w * 0.203, 2.345, 0.153, w * 0.309, 0.034, 0.092, ivory)
  panel(k, w * 0.203, 2.521, 0.132, w * 0.309, 0.018, '#493a2b')
  for (let j = 0; j < 12; j++) {
    const x = (0.066 + j * 0.0245) * w
    ellipse(k, x, 2.564, 0.137, 0.058, 0.041, j % 3 ? '#a89367' : '#836446', 4)
  }
  const edges = [0.426, 0.553, 0.698, 0.839, 0.969]
  for (let i = 1; i < edges.length; i++) {
    const l = edges[i - 1] * w,
      r = edges[i] * w
    const mid = (l + r) / 2
    k.box(mid, 2.665, 0.112, r - l, 0.674, 0.008, 'plateGlass:#b4aca2')
    for (const x of [l + 0.153, r - 0.153]) panel(k, x, 2.663, 0.148, 0.022, 0.625, ivory)
  }
  for (const y of [2.478, 2.882]) panel(k, 0.697 * w, y, 0.147, 0.539 * w, 0.023, ivory)
  k.box(0.697 * w, 2.995, 0.143, 0.551 * w, 0.078, 0.177, ivory)
}

// The case contains small metal vessels and hanging ornaments. The two
// loose garments are hung in the entrance reveal, clear of the pavement.
function jumper(k: Kit, x: number, y: number, colour: string, shade: string) {
  k.box(x, y, 0.09, 0.388, 0.51, 0.071, colour)
  for (const s of [-1, 1]) {
    stroke(k, x, y + 0.336, x + s * 0.206, y + 0.223, 0.077, 0.026, '#b59b70')
    k.box(x + s * 0.24, y + 0.033, 0.096, 0.128, 0.448, 0.051, colour, 0, 0, s * 0.381)
    panel(k, x + s * 0.132, y - 0.034, 0.129, 0.013, 0.393, shade)
  }
  ellipse(k, x, y + 0.251, 0.127, 0.084, 0.038, shade)
  panel(k, x, y - 0.239, 0.128, 0.389, 0.029, shade)
  panel(k, x, y - 0.006, 0.129, 0.012, 0.437, shade)
  for (let i = 0; i < 4; i++) ellipse(k, x, y + 0.161 - 0.117 * i, 0.133, 0.009, 0.009, '#d9b98a', 5)
  panel(k, x + 0.122, y + 0.151, 0.134, 0.079, 0.044, ivory)
}

// Folded paper lights have a bright centre and alternate light and dark
// facets. Leave room between each point and the neighbouring lantern.
function star(k: Kit, x: number, y: number, r: number, tint: string, turn: number) {
  panel(k, x, (y + 2.27) / 2, 0.062, 0.009, 2.27 - y, brass)
  const point = (j: number, scale: number): Point => {
    const a = turn + (j * Math.PI) / 7
    return [x + Math.sin(a) * scale * r, y + Math.cos(a) * scale * r, 0.086]
  }
  const centre: Point = [x, y, 0.155]
  for (let j = 0; j < 14; j += 2) {
    const tip = point(j, 1)
    k.tri(centre, tip, point(j - 1, 0.4), '#f1d499')
    k.tri(centre, point(j + 1, 0.4), tip, tint)
    ellipse(k, (x + tip[0]) / 2, (y + tip[1]) / 2, 0.126, 0.011, 0.012, '!#ffc96e', 4)
  }
  ellipse(k, x, y, 0.158, r * 0.146, r * 0.146, '!#ffdda2', 7)
}

// The right side of the window in Whn64's detail has a pale top with
// a dark leaf print. The pattern is an approximation in the face batch.
function leafPrint(k: Kit, x: number) {
  const cloth = '#ede2c9'
  k.box(x, 0.89, 0.084, 0.325, 0.728, 0.094, cloth)
  for (const side of [-1, 1]) {
    k.box(x + side * 0.184, 1.113, 0.088, 0.106, 0.243, 0.069, cloth, 0, 0, side * 0.33)
    for (let i = 0; i < 3; i++) {
      const y = 0.574 + i * 0.193 + side * 0.043
      stroke(k, x + side * 0.049, y, x + side * 0.102, y + 0.136, 0.138, 0.012, '#35473d')
      for (const s of [-1, 1]) {
        const u = x + side * 0.078
        k.tri([u, y + 0.04, 0.139], [u + 0.076 * s, y + 0.131, 0.139], [u, y + 0.099, 0.139], '#43614e')
      }
    }
  }
  ellipse(k, x, 1.246, 0.134, 0.069, 0.043, '#3e3933', 8)
}

export function nomadsDisplay(k: Kit, w: number) {
  const door = 0.227 * w,
    width = 0.278 * w
  nomadsRoom(k, w)
  // The neighbouring photograph of No. 6 shows the closed wooden leaf
  // behind the jumpers, with four rows of lights and a divided fanlight.
  const wood = '#734936'
  k.box(door, 1.659, 0.024, width, 2.472, 0.009, 'plateGlass:#99a8ad')
  k.box(door, 2.239, 0.086, width, 0.095, 0.131, ivory)
  for (const s of [-1, 1]) {
    k.box(door + s * (width / 2 - 0.04), 1.639, 0.058, 0.082, 2.452, 0.069, wood)
    k.box(door + s * width * 0.151, 2.585, 0.038, 0.037, 0.605, 0.05, wood)
    k.box(door + s * width * 0.144, 1.407, 0.036, 0.026, 1.571, 0.047, wood)
  }
  for (const y of [1.009, 1.403, 1.797]) k.box(door, y, 0.041, width - 0.142, 0.025, 0.044, wood)
  k.box(door, 0.532, 0.054, width, 0.19, 0.093, wood)
  k.box(door, 0.499, 0.106, 0.352, 0.074, 0.036, brass)
  k.box(door, 0.503, 0.126, 0.306, 0.028, 0.01, '#302123')
  k.sign(door, 2.579, 0.059, 0.232, 0.312, '5', 'transparent', '#ffdc9f', 0, { border: false })
  k.at(door - 0.166, 0, 0.089, 0, () => {
    k.box(0, 1.633, 0.066, 0.018, 1.171, 0.018, '#6e4c34')
    jumper(k, 0.032, 1.781, '#e89a1b', '#b1671f')
    jumper(k, 0, 1.148, '#9b2243', '#671533')
  })

  const x = w * 0.678,
    span = w * 0.519
  for (const s of [-1, 1]) k.box(x + s * (span / 2 - 0.066), 1.704, 0.08, 0.111, 2.407, 0.117, '#685647')
  // A patterned cloth over the cabinet, edged with a row of pennants.
  const cloth = ['#b47756', '#e6c687', '#884758', '#526b68', '#ba905a']
  panel(k, x, 2.706, 0.122, span - 0.085, 0.494, '#cf9b79', 0.76, 1)
  for (const y of [2.491, 2.891]) panel(k, x, y, 0.133, span - 0.083, 0.036, '#e0cba9')
  for (let i = 0; i < 13; i++) {
    const u = x + (i - 6) * 0.146,
      tint = cloth[(i * 3) % cloth.length]
    for (const y of [2.567, 2.826]) {
      ellipse(k, u, y, 0.14, 0.055, 0.039, tint, 4)
      ellipse(k, u, y, 0.145, 0.019, 0.024, ivory, 4)
    }
    sheet(
      k,
      [u - 0.065, 2.217, 0.125],
      [u + 0.065, 2.217, 0.125],
      [u + 0.065, 2.472, 0.149],
      [u - 0.065, 2.472, 0.149],
      tint
    )
    for (const side of [-1, 1])
      stroke(k, u + side * 0.057, 2.464, u + side * 0.057, 2.218, 0.151, 0.016, '#fae3ba')
    k.tri(
      [u - 0.064, 2.218, 0.125],
      [u, 2.11 - Math.sin(i * 4) * 0.035, 0.135],
      [u + 0.064, 2.218, 0.125],
      ivory
    )
  }
  k.sign(x, 2.695, 0.16, 0.858, 0.155, 'NOMADS', 'transparent', '#912623', 0, { border: false, weight: 700 })

  star(k, x - 0.568, 1.921, 0.201, '#9e5142', 0)
  star(k, x - 0.084, 1.735, 0.245, '#68a091', 0.25)
  star(k, x + 0.449, 1.917, 0.244, '#4b8089', 0.52)
  star(k, x + 0.727, 1.601, 0.141, '#c66c3a', 0.1)
  for (const offset of [-0.813, -0.316, 0.284]) {
    panel(k, x + offset, 1.831, 0.166, 0.009, 0.826, brass)
    for (let j = 0; j < 8; j++) ellipse(k, x + offset, 1.436 + j * 0.089, 0.169, 0.022, 0.033, cloth[j % 5], 4)
  }
  leafPrint(k, x + 0.648)
  for (const y of [0.523, 0.909, 1.301]) {
    const cut = y === 0.909 ? 0.557 : 0
    k.box(x - cut * 0.5, y, -0.011, span - 0.151 - cut, 0.036, 0.378, '#bba78a')
    for (let j = -4; j <= 4; j++) {
      const u = x + 0.192 * j,
        h = 0.14 + 0.089 * Math.sin(y * 26 + j * 2)
      if ((j >= 2 && y < 1) || (j === 0 && y > 1)) continue
      if ((j === -3 && y < 1) || (j === 2 && y > 1)) {
        for (let i = 0; i < 4; i++) {
          const level = y + 0.043 + 0.047 * i
          k.box(u + 0.092 + 0.01 * (i % 2), level, 0.104, 0.293, 0.045, 0.139, cloth[(i + 5 + j) % 5])
          panel(k, u + 0.147, level, 0.176, 0.024, 0.039, ivory)
        }
        j++
        continue
      }
      const tint = (j + Math.round(4 * y)) % 3 ? cloth[(j + 5) % 5] : brass
      if ((j + Math.round(y)) % 2) {
        k.cyl(u, y + 0.019 + h / 2, 0.098, 0.041, 0.072, h, tint, 7)
        k.cyl(u, y + 0.029 + h, 0.098, 0.047, 0.047, 0.019, brass, 7)
      } else {
        k.cyl(u, y + 0.063, 0.098, 0.071, 0.071, 0.088, brass, 7)
        k.cyl(u, y + 0.134, 0.098, 0.047, 0.047, 0.054, tint, 7)
        panel(k, u, y + 0.091, 0.171, 0.087, 0.013, ivory)
      }
    }
  }
}
