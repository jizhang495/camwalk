import type { Kit } from '../kit'
import { glazed, sheet, stack, type P3 } from './placeParts'
import { plainSash, sashWindow } from '../blocks/sashWindow'
import { panel } from '../wallPanel'

// 10–14 Grantchester Road. The two roof levels and the four dormers
// show in Jo Edkins's April 2019 view and Bidwells' CAM240284 photo 26.
const stock = 'mixedStock:#ffefcc:#b7a88c:0.68'
const returnWall = 'stock:#ead8b4:#a99780:0.73'
const ochre = 'render:#d8b683'
const iron = 'metal:#393a37'
const green = 'enamel:#266360'
const white = '#e9e6d9'
const depth = 6.917
const split = 8.247

function dormer(k: Kit, x: number, sill: number) {
  const lead = 'metal:#83888a'
  k.at(x, sill, -0.311, 0, () => {
    k.box(0, 0.57, -0.61, 1.148, 1.226, 1.223, lead)
    k.box(0, 1.179, -0.572, 1.253, 0.084, 1.305, 'metal:#abb1b2')
    glazed(k, 0, 0, 1.032, 1.129, { frame: white, lights: 2, transom: 0.517, sill: lead })
    for (const s of [-1, 1]) {
      k.box(s * 0.256, 0.566, 0.044, 0.018, 1.029, 0.019, white)
      k.box(s * 0.526, 0.554, 0.04, 0.061, 1.153, 0.06, white)
    }
    for (const y of [0.296, 0.862]) k.box(0, y, 0.042, 1.007, 0.019, 0.022, white)
  })
}

function pitch(k: Kit, left: number, right: number, high: boolean) {
  const eaves = high ? 5.426 : 4.962,
    knee = high ? 7.639 : 6.887,
    ridge = high ? 8.795 : 7.917
  const lower = high ? 'slate:#919698' : 'plainClay:#906d5a'
  const upper = high ? 'slate:#7d8389' : 'agedClay:#77604e'
  const profile = [
    [0.066, eaves],
    [-1.109, knee],
    [-depth / 2, ridge],
    [1.109 - depth, knee],
    [-depth - 0.066, eaves],
  ]
  const line = (x: number, i: number): P3 => [x, profile[i][1], profile[i][0]]
  for (const j of [0, 1, 2, 3]) {
    const i = j < 2 ? j : j + 1,
      end = j < 2 ? j + 1 : j
    sheet(
      k,
      [line(left, i), line(right, i), line(right, end), line(left, end)],
      j === 0 || j === 3 ? lower : upper
    )
  }
  for (const x of [left, right]) {
    sheet(k, [line(x, 0), line(x, 4), line(x, 3), line(x, 2), line(x, 1)], x === 0 ? ochre : returnWall)
    for (let i = 0; i < 4; i++) k.rod(...line(x, i), ...line(x, i + 1), 0.057, 'metal:#676560', 6)
  }
  k.rod(...line(left, 2), ...line(right, 2), 0.086, upper, 7)
  for (const i of [1, 3]) k.rod(...line(left, i), ...line(right, i), 0.038, 'metal:#a79e95', 6)
  for (const z of [0.076, -depth - 0.066])
    k.rod(left, eaves - 0.033, z, right, eaves - 0.033, z, 0.065, iron, 7)
  k.box((left + right) / 2, eaves - 0.133, 0.018, right - left, 0.168, 0.096, stock)
}

// A shallow segmental opening faced with a course of tapering headers.
// The gates are closed in both views. Keep the jambs in front of them.
function carriage(k: Kit, x: number, w: number) {
  const jamb = 2.293,
    rise = 0.178
  const point = (t: number, top: number, z: number): P3 => [
    x + (w / 2 + top * 0.13) * t,
    jamb + rise * (1 - t * t) + top,
    z,
  ]
  k.box(x, 1.23, -0.143, w, 2.485, 0.088, green)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.026, 1.24, -0.085, 0.044, 2.42, 0.042, 'enamel:#224e49')
    for (const y of [0.209, 1.014, 2.177]) k.box(x + s * 0.46, y, -0.082, 0.843, 0.081, 0.037, green)
    k.box(x + s * 0.094, 1.162, -0.043, 0.061, 0.085, 0.034, iron)
  }
  for (let i = 0; i < 21; i++) {
    const a = (2 * i) / 21 - 1,
      b = (2 * (i + 1)) / 21 - 1
    sheet(
      k,
      [
        point(a, 0, 0),
        point(b, 0, 0),
        [x + (b * w) / 2, jamb + rise + 0.009, 0],
        [x + (a * w) / 2, jamb + rise + 0.009, 0],
      ],
      stock
    )
    sheet(k, [point(a, 0, -0.138), point(b, 0, -0.138), point(b, 0, 0), point(a, 0, 0)], returnWall)
    sheet(
      k,
      [point(a, 0, 0.012), point(b - 0.007, 0, 0.012), point(b - 0.007, 0.18, 0.012), point(a, 0.18, 0.012)],
      i % 3 ? '#b09b79' : '#c8ad85'
    )
  }
}

function entrance(k: Kit, x: number, w: number, head: number) {
  const glass = 'glass:#46544b',
    brass = 'metal:#cab58a'
  k.box(x, head / 2, -0.164, w, head, 0.109, 'weatheredOak:#433d36')
  k.box(x, 1.053, -0.094, w - 0.09, 2.016, 0.066, green)
  if (head > 2.2) panel(k, x, head - 0.143, -0.089, w - 0.112, 0.213, glass)
  panel(k, x, 1.536, -0.048, w - 0.34, 0.719, x < 2 ? 'glass:#a5aaa0' : glass)
  for (const side of [-1, 1]) k.box(x + (side * (w - 0.085)) / 2, head / 2, -0.072, 0.075, head, 0.073, green)
  for (const y of [0.236, 0.847]) k.box(x, y, -0.042, w - 0.236, 0.046, 0.042, 'enamel:#2e6760')
  k.box(x, 1.006, -0.044, 0.292, 0.063, 0.049, brass)
  k.box(x - 0.312, 1.132, -0.019, 0.057, 0.114, 0.084, brass)
  k.box(x, -0.026, 0.035, w + 0.082, 0.207, 0.363, 'stone:#95928b')
}

function range(k: Kit, left: number, right: number, high: boolean) {
  const h = high ? 5.426 : 4.962
  const pier = (l: number, r: number, bottom: number, top: number) =>
    k.box((l + r) / 2, (top + bottom) / 2, -0.111, r - l, top - bottom, 0.222, stock)
  k.box(
    (left + right) / 2,
    (h - 0.324) / 2,
    -(depth + 0.222) / 2,
    right - left,
    h + 0.324,
    depth - 0.222,
    stock
  )
  const lower = high
    ? [
        [9.496, 1.904, 0, 2.475],
        [11.348, 0.946, 0.063, 2.38],
        [13.991, 1.026, 0.708, 2.081],
      ]
    : [
        [1.293, 0.919, 0.063, 2.162],
        [2.559, 0.865, 0.753, 2.071],
        [4.677, 0.914, 0.063, 2.204],
        [7.041, 0.917, 0.732, 2.083],
      ]
  const upper = (high ? [10.112, 12.304, 14.516] : [1.634, 3.956, 7.117]).map((x) => [
    x,
    0.957,
    high ? 3.133 : 2.866,
    high ? 4.624 : 4.337,
  ])
  for (const row of [lower, upper]) {
    const a = row === upper ? 2.663 : -0.324,
      b = row === upper ? h : 2.663
    let cursor = left
    for (const [x, w, sill, head] of row) {
      const l = x - w / 2,
        r = x + w / 2
      pier(cursor, l, a, b)
      pier(l, r, a, sill)
      pier(l, r, head, b)
      cursor = r
      if (w > 1.8) carriage(k, x, w)
      else {
        k.box(x, head + 0.088, 0.008, w + 0.22, 0.176, 0.043, returnWall)
        if (sill < 0.2) entrance(k, x, w, head)
        else {
          sashWindow(k, x, (sill + head) / 2, -0.163, w, head - sill, 3, white)
          k.box(x, sill - 0.056, -0.025, w + 0.13, 0.104, 0.265, green)
        }
      }
    }
    pier(cursor, right, a, b)
  }
  k.at((left + right) / 2, 0, -depth, Math.PI, () => {
    for (const u of [-2.308, 0.08, 2.318]) {
      plainSash(k, u, 1.456, 0.007, 0.992, 1.251)
      plainSash(k, u, h - 1.26, 0.007, 0.954, 1.312)
    }
  })
  pitch(k, left, right, high)
}

export function mansards(k: Kit) {
  range(k, 0, split, false)
  range(k, split, 16.1, true)
  // The restored western gable is rendered, the eastern flank is blank stock.
  k.box(-0.009, 2.324, -depth / 2, 0.034, 5.282, depth, ochre)
  k.box(16.103, 2.549, -depth / 2, 0.021, 5.752, depth, returnWall)
  for (const x of [1.816, 6.142]) dormer(k, x, 5.485)
  for (const x of [9.87, 14.107]) dormer(k, x, 6.163)
  for (const [x, z, top, n] of [
    [0.255, -3.368, 8.761, 4],
    [split + 0.132, -2.285, 9.727, 2],
    [15.826, -1.937, 9.467, 3],
  ]) {
    k.at(x, 0, z, Math.PI / 2, () => stack(k, 0, 0, 6.566, top, returnWall, n))
  }
  for (const [x, h] of [
    [0.187, 4.956],
    [8.202, 5.411],
    [16.012, 5.411],
  ]) {
    k.cyl(x, h / 2 - 0.04, 0.085, 0.047, 0.047, h + 0.09, x > 1 ? 'metal:#827868' : iron, 7)
    for (const y of [0.491, 2.489, 4.348]) k.box(x, y, 0.047, 0.132, 0.042, 0.137, iron)
  }
}
