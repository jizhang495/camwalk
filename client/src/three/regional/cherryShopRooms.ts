import { hairStation } from '../blocks/luisBarbershop'
import { displayCase, framedPrint, glazedEntrance, mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { sheet, type Point } from './homeFinish'

// The glazed shop windows stay closed. Fit only the visible first few
// metres. Stock, rear screens and chair positions are estimates.
const ivory = '#f2efe6'
const purple = '#50306c'
const black = '#232327'

function room(k: Kit, width: number, top: number, depth: number, wall: string) {
  k.box(width / 2, top / 2, -depth, width, top, 0.08, wall)
  for (const x of [0.08, width - 0.08]) k.box(x, top / 2, -depth / 2, 0.08, top, depth, wall)
  k.box(width / 2, 0, -depth / 2, width, 0.08, depth + 0.12, 'wood:#9c8168')
  k.box(width / 2, top, -depth / 2, width, 0.09, depth, ivory)
  const n = Math.floor(width / 2.2)
  for (let i = 0; i < n; i++)
    k.box((width * (i + 0.5)) / n, top - 0.058, -depth * 0.43, 1.21, 0.037, 0.18, 'light:#fff1d1')
}

// The long orange hospice name and the smaller purple panel are
// separate boards in both street views. The 2025 board has less padding.
export function charity(k: Kit, width: number) {
  const head = 2.24
  room(k, width, 2.72, 3.58, '#cec3b5')
  const left = 0.92,
    right = width - 0.73,
    end = width * 0.637,
    door = 1.76
  for (const [a, b] of [
    [left, end],
    [end + door, right],
  ]) {
    k.at((a + b) / 2, 0, -0.176, 0, () => displayCase(k, b - a, head, ivory, 'clear', 0))
    k.box((a + b) / 2, 0.359, -0.62, b - a, 0.129, 1.17, '#c3bba7')
  }
  // Mannequins, hanging clothes and the window shelves.
  k.at((left + end) / 2, 0, -0.92, 0, () => {
    mannequin(k, -0.84, '#41405c', true, 0.43)
    mannequin(k, 0.69, '#a44542', true, 0.43)
  })
  for (const [x, w] of [
    [left + 0.83, 1.43],
    [right - 1.21, 2.08],
  ]) {
    for (let j = 0; j < 3; j++) {
      const y = 0.56 + j * 0.443
      k.box(x, y, -0.475, w, 0.042, 0.396, ivory)
      for (let i = 0; i < 4; i++) {
        const h = 0.153 + ((2 * i + j) % 4) * 0.049
        k.box(
          x + w * (i - 1.5) * 0.236,
          y + 0.021 + h / 2,
          -0.48,
          w * 0.177,
          h,
          0.234,
          ['#374d57', '#bc8f62', '#e4c9b2', '#745468'][(i + j) % 4]
        )
      }
    }
  }
  for (const x of [2.17, 5.3, width - 2.68]) {
    k.box(x, 1.759, -2.66, 2.6, 0.046, 0.057, 'metal:#9d9d97')
    for (let j = 0; j < 11; j++) {
      const h = 0.876 + (j % 4) * 0.113
      k.box(
        x + (j - 5) * 0.211,
        1.694 - h / 2,
        -2.66,
        0.18,
        h,
        0.465,
        ['#90785d', '#2c3643', '#755964', '#d8c699', '#667e7a'][j % 5]
      )
    }
  }
  k.at(end + door / 2, 0, -0.154, 0, () => glazedEntrance(k, door, head, purple, true, true))
  for (const x of [end + 0.452, end + door - 0.452]) {
    k.box(x, 1.449, -0.055, 0.422, 0.54, 0.019, ivory)
    sheet(k, x - 0.18, x + 0.18, 1.479, 1.682, -0.041, purple)
  }
  for (const x of [left - 0.28, right + 0.28]) {
    k.box(x, 1.549, 0.093, 0.586, 3.1, 0.385, 'render:#e8e2dd')
    k.box(x, 0.134, 0.11, 0.638, 0.267, 0.444, 'stone:#c9c3b4')
    k.cyl(x, 3.028, 0.193, 0.289, 0.289, 0.145, ivory, 16, Math.PI / 2)
  }
  const split = end + door - 0.11
  k.box(width / 2, 2.678, 0.085, width - 0.872, 0.914, 0.272, ivory)
  k.box(width / 2, 3.155, 0.104, width - 0.736, 0.12, 0.414, 'zinc:#554f4c')
  k.sign(
    (split + left) / 2,
    2.655,
    0.227,
    split - left,
    0.81,
    "East Anglia's Children's Hospices",
    '#cf5a25',
    '#fff8ed',
    0,
    { font: 'Arial', height: 0.53, weight: 500 }
  )
  k.sign((split + right) / 2, 2.655, 0.228, right - split, 0.81, 'each', purple, '#ffffff', 0, {
    font: 'Arial',
    height: 0.77,
    weight: 600,
  })
}

// A red helix around the white tube. The mitred end caps and bracket
// sit clear of the sign, just below the left corner of the fascia.
function pole(k: Kit) {
  const point = (i: number, y: number): Point => {
    const a = (i * Math.PI) / 6
    return [0.091 * Math.cos(a), 1.688 + y, 0.091 * Math.sin(a)]
  }
  k.cyl(0, 2.027, 0, 0.086, 0.086, 0.704, ivory, 12)
  for (let i = 0; i < 32; i++) {
    const z = i * 0.018
    const a = point(i, z),
      b = point(i + 1, z + 0.018)
    const c = point(i + 1, z + 0.117),
      d = point(i, z + 0.099)
    k.tri(a, d, c, '#ba2c30')
    k.tri(c, b, a, '#ba2c30')
  }
  for (const y of [1.661, 2.383]) {
    k.cyl(0, y, 0, 0.116, 0.116, 0.078, black, 12)
    k.box(0, y, -0.13, 0.072, 0.064, 0.267, black)
  }
}

export function eddie(k: Kit, w: number) {
  room(k, w, 2.976, 3.96, '#504b44')
  const end = w - 1.33
  k.at(end / 2 + 0.098, 0, -0.194, 0, () => displayCase(k, end - 0.196, 2.515, black, 'clear', 0))
  k.at(end + 0.519, 0, -0.154, 0, () => glazedEntrance(k, 1.038, 2.515, black, false, true))
  for (const x of [0.142, end, w - 0.193]) {
    k.box(x, 1.26, 0.055, 0.176, 2.594, 0.216, black)
    k.box(x, 0.091, 0.059, 0.215, 0.24, 0.285, '#3d3733')
  }
  // The junction approach sees the return wall through the front pane.
  k.at(0.168, 0.047, -1.286, Math.PI / 2, () => hairStation(k, -0.17))
  k.at(2.716, 0.047, -3.842, 0, () => hairStation(k, -0.24))
  k.at(0.17, 0, -2.873, Math.PI / 2, () => {
    for (const side of [-1, 1]) framedPrint(k, side * 0.39, 1.65, 0.051, 0.59, 0.85, 5 + side)
  })
  for (const [x, z] of [
    [1.21, -1.39],
    [2.716, -2.52],
  ]) {
    k.cyl(x, 2.654, z, 0.013, 0.013, 0.551, black, 5)
    k.cyl(x, 2.337, z, 0.119, 0.2, 0.132, 'metal:#af754c', 10)
    k.cyl(x, 2.261, z, 0.18, 0.18, 0.028, 'light:#ffe5b3', 10)
  }
  k.box(w - 0.652, 0.331, -2.31, 0.829, 0.524, 1.972, '#2c2927')
  k.box(w - 0.361, 0.676, -2.31, 0.121, 0.616, 1.972, '#3c3631')
  k.at(w - 0.17, 0, -2.22, -Math.PI / 2, () => {
    for (const side of [-1, 1]) framedPrint(k, side * 0.46, 1.692, 0.061, 0.618, 0.886, 3 + side)
  })
  k.box(end / 2, 2.285, 0.147, end, 0.057, 0.075, black)
  k.box(w / 2, 2.849, 0.105, w + 0.132, 0.751, 0.421, black)
  k.box(w / 2, 3.225, 0.125, w + 0.232, 0.092, 0.526, '#3b3330')
  k.box(w / 2, 2.47, 0.138, w + 0.201, 0.081, 0.424, black)
  k.sign(w / 2, 2.85, 0.325, w - 0.436, 0.597, "EDDIE'S BARBER SHOP", black, '#f3dfbc', 0, {
    height: 0.62,
    weight: 600,
  })
  k.at(0.17, 0, 0.375, 0, () => pole(k))
}
