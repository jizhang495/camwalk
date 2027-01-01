import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { masonry } from './ansteyOutbuildings'
import { glazed, pitched, sheet, type P3 } from './placeParts'
import { cottage, lean, porch } from './places/plans/whitlocks'

const lime = 'render:#f4f2ea'
const frame = '#d3ceb9'
const ink = '#312d29'
const cover = 'thatch:#574e44'
const cut = 'thatch:#4c453a'
const ridge = 'thatch:#736650'
const apex = 7.248
const centre = -1.146
const dormers = [-0.078, 5.671]
const eave = (x: number) => 2.267 + 0.01 * x

// The join between thatch and lime follows the arch. A rectangular
// dormer cheek would poke through the reed at both springing points.
function eyebrow(x: number): [number, number][] {
  return Array.from({ length: 13 }, (_, j) => {
    const t = (j * Math.PI) / 12
    return [x - 0.771 * Math.cos(t), 1.073 + 0.409 * Math.sin(t)]
  })
}

function lights(k: Kit, x: number, y: number, w: number, upper = false) {
  const h = upper ? 0.872 : 1.031
  glazed(k, x, y, w, h, {
    frame,
    lights: w > 0.8 ? 2 : 1,
    glass: upper ? 'glass:#525358' : 'glass:#495255',
    sill: frame,
  })
  k.box(x, y + h + 0.022, 0.041, w + 0.126, 0.061, 0.167, '#a69d89')
  if (upper) {
    // Lead diamonds in the attic lights.
    for (const side of [-1, 1])
      for (let j = -5; j <= 5; j++) {
        const d = j * 0.226,
          half = (w - 0.073) * 0.5
        const a = Math.max(-half, (-h * 0.47 - d) / 1.54)
        const b = Math.min(half, (h * 0.47 - d) / 1.54)
        if (b <= a) continue
        const u = y + h / 2 + side * (d + a * 1.54)
        const v = y + h / 2 + side * (d + b * 1.54)
        sheet(
          k,
          [
            [x + a, u, 0.041],
            [x + b, v, 0.041],
            [x + b, v + 0.018, 0.041],
            [x + a, u + 0.018, 0.041],
          ],
          '#817d71'
        )
      }
  } else {
    for (const v of [-0.25, 0, 0.25]) panel(k, x, y + h / 2 + v, 0.045, w, 0.018, frame)
    const count = w > 0.8 ? 4 : 2
    for (let j = 1; j < count; j += 2) panel(k, x + w * (j / count - 0.5), y + h / 2, 0.043, 0.022, h, frame)
  }
}

// Both views show a thick, continuous eave rising over the windows.
// Turn the outer straw into the opening so the cheeks and underside
// have real depth at pavement height.
function reed(k: Kit) {
  const l = cottage[0] - 0.235,
    r = cottage[1] + 0.311
  for (const side of [1, -1]) {
    const stations: [x: number, lift: number][] = [
      [l, 0],
      [l + 0.48, 0],
    ]
    if (side > 0)
      for (const x of dormers) {
        stations.push(
          [x - 0.969, 0],
          [x - 0.829, 0.026],
          [x - 0.801, 0.435],
          ...eyebrow(x),
          [x + 0.801, 0.435],
          [x + 0.829, 0.026],
          [x + 0.969, 0]
        )
      }
    stations.push([r - 0.501, 0], [r, 0])
    const section = ([x, lift]: [number, number]): P3[] => {
      const y = eave(x)
      const curl = x === l || x === r ? 0.201 : 0
      const edge = 3.301 - 0.318 * lift
      const at = (h: number, z: number): P3 => [x, h, centre + side * z]
      return [
        at(y + lift, 2.608),
        at(y + lift, edge - 0.082),
        at(y + 0.064 + lift, edge),
        at(y + 0.175 + lift, edge - 0.017),
        at(y + 0.517 + lift * 0.839, edge - 0.281),
        at(5.651 + curl * 0.189 + lift * 0.082, 1.118),
        at(apex - 0.244 + curl, 0.205),
        at(apex + curl, 0),
      ]
    }
    for (let j = 1; j < stations.length; j++) {
      const a = section(stations[j - 1]),
        b = section(stations[j])
      for (let i = 1; i < a.length; i++) {
        const strip = [a[i - 1], b[i - 1], b[i], a[i]]
        sheet(k, side > 0 ? strip : strip.reverse(), i < 3 ? cut : cover)
      }
    }

    for (const [x, s] of [
      [l, -1],
      [r, 1],
    ]) {
      const points = section([x, 0])
      for (let j = 1; j < points.length; j++) {
        const low = points[j - 1],
          high = points[j]
        const face: P3[] = [
          low,
          high,
          [x, high[1] - 0.38, high[2] - side * 0.073],
          [x, low[1] - 0.38, low[2] - side * 0.073],
        ]
        if (j > 3) sheet(k, s === side ? face.reverse() : face, cut)
      }
    }

    // Scalloped block ridge, swept up at the two gable ends.
    function cap(x: number, h: number, out = 0): P3 {
      const lift = 0.201 * Math.max(0, 1 - Math.min(x - l, r - x) / 0.48)
      return [x, apex + lift + 0.072 - h, centre + side * (h * 0.75 + out)]
    }
    const pitch = (r - l) / 10
    for (let j = 0; j < 10; j++) {
      const start = l + j * pitch
      const dip = j === 3 ? 0.642 : j % 2 ? 0.299 : 0.187
      const row: [number, number][] = [
        [start, 0.652],
        [start + pitch * 0.286, 0.652],
        [start + pitch * 0.371, 0.654 + dip * 0.643],
        [start + pitch * 0.503, 0.651 + dip],
        [start + pitch * 0.681, 0.656 + dip * 0.523],
        [start + pitch * 0.72, 0.652],
      ]
      const end = start + pitch
      for (let i = 0; i < row.length; i++) {
        const [a, u] = row[i],
          [b, v] = row[i + 1] ?? [end, 0.652]
        const band = [cap(a, u, 0.116), cap(b, v, 0.116), cap(b, 0), cap(a, 0)]
        const lip = [cap(a, u, -0.077), cap(b, v, -0.077), cap(b, v, 0.117), cap(a, u, 0.117)]
        sheet(k, side > 0 ? band : band.reverse(), ridge)
        sheet(k, side > 0 ? lip : lip.reverse(), cut)
      }
    }
    // A rendered end to the ridge roll hides the hollow under the last cut.
    for (const x of [l, r]) {
      const face = [cap(x, 0), cap(x, 0.652, 0.116), cap(x, 0.652, -0.083), cap(x, 0.157, -0.054)]
      sheet(k, (x === l) === side > 0 ? face.reverse() : face, ridge)
    }
    // Reed spars cross just above the cut band.
    if (side > 0)
      for (let i = 0; i < 48; i++) {
        const a = l + ((r - l) * i) / 48,
          b = l + ((r - l) * (i + 1)) / 48
        for (const [y, h] of [
          [0.273, 0.559],
          [0.559, 0.273],
        ])
          sheet(
            k,
            [
              cap(a, y, 0.048 + 0.178 * y),
              cap(b, h, 0.048 + 0.178 * h),
              cap(b, h - 0.018, 0.048 + 0.178 * h),
              cap(a, y - 0.018, 0.048 + 0.178 * y),
            ],
            '#4a4134'
          )
      }
  }
}

// Small running hare to the south of the chimney. The lighter straw
// in the 2016 view had already weathered by November 2019.
function hare(k: Kit) {
  const straw = '#806644'
  k.at(-0.394, apex, centre, 0, () => {
    k.ball(0, 0.204, 0, 0.208, 0.077, 0.068, straw)
    k.ball(-0.218, 0.262, 0, 0.077, 0.061, 0.054, straw)
    k.ball(0.202, 0.243, 0, 0.037, 0.052, 0.044, straw)
    for (const s of [-1, 1]) {
      k.rod(-0.207, 0.299, 0, -0.112 + s * 0.043, 0.451, 0.038 * s, 0.021, straw, 5)
      k.rod(-0.093, 0.19, 0, -0.287 + 0.065 * s, 0.047, 0.041 * s, 0.018, straw, 5)
      k.rod(0.116, 0.209, 0, 0.337 + s * 0.029, 0.038, 0.034 * s, 0.022, straw, 5)
    }
  })
}

function porchRoof(k: Kit) {
  const [l, r, b, f] = porch,
    x = (b + f) / 2
  k.at(r, 0, x, -Math.PI / 2, () => {
    k.box(0, 0.954, 0.039, 0.872, 1.979, 0.078, frame)
    k.box(0, 0.992, 0.091, 0.739, 1.842, 0.042, '#aba392')
    for (const u of [-0.169, 0.169])
      for (const y of [0.525, 1.381]) k.box(u, y, 0.118, 0.296, 0.747, 0.019, '#c3bba6')
    k.box(0.265, 1.136, 0.147, 0.032, 0.106, 0.039, 'metal:#75654f')
    k.box(0, 0.031, 0.204, 0.946, 0.127, 0.414, 'stone:#ada18c')
    for (const s of [-1, 1]) {
      k.box(s * 0.592, 0.154, (r - l) / 2, 0.192, 0.751, r - l, 'stock:#d0bda1')
      k.box(s * 0.592, 1.218, r - l - 0.091, 0.113, 1.639, 0.11, frame)
      k.box(s * 0.592, 1.989, (r - l) / 2, 0.117, 0.132, r - l, frame)
    }
  })
  k.at((l + r) / 2, 0, x, 0, () =>
    pitched(k, {
      w: (r - l) / 2,
      d: 0.654,
      eaves: 2.052,
      ridge: 2.662,
      finish: 'agedClay:#786351',
      wall: lime,
      over: 0.089,
      verge: 0.09,
      trim: frame,
    })
  )
}

export function thatchedHouse(k: Kit) {
  const [l, r, b, f] = cottage
  masonry(k, cottage, 2.483, lime)
  masonry(k, lean, 1.494, lime)
  const [start, end, back] = lean
  for (const [x, side] of [
    [start, -1],
    [end, 1],
  ]) {
    const g: P3[] = [
      [x, 1.489, back],
      [x, 1.489, b],
      [x, 3.041, b],
    ]
    sheet(k, side > 0 ? g.reverse() : g, lime)
  }
  sheet(
    k,
    [
      [end + 0.064, 1.387, back - 0.227],
      [start - 0.064, 1.387, back - 0.227],
      [start - 0.064, 3.295, b + 0.536],
      [end + 0.064, 3.295, b + 0.536],
    ],
    cover
  )
  k.box((start + end) / 2, 1.382, back - 0.141, end - start + 0.14, 0.166, 0.242, cut)
  for (const [x, s] of [
    [l, -1],
    [r, 1],
  ]) {
    const p: P3[] = [
      [x, 2.476, b],
      [x, 2.476, f],
      [x, apex - 0.185, centre],
    ]
    sheet(k, s > 0 ? p.reverse() : p, lime)
    k.box(x + s * 0.027, 3.901, centre, 0.092, 0.061, 3.284, frame)
    for (const t of [-1, 1]) {
      k.rod(x + s * 0.037, 2.48, centre + t * 2.75, x + s * 0.037, apex - 0.16, centre, 0.057, frame, 4)
      k.box(x + s * 0.027, 3.73, centre + t * 0.918, 0.059, 0.316, 0.057, frame)
    }
  }
  k.at(0, 0, f, 0, () => {
    k.box((l + r) / 2, 0.025, 0.021, r - l, 0.334, 0.084, ink)
    for (const [x, w] of [
      [-0.097, 1.328],
      [5.697, 1.307],
      [8.961, 1.201],
    ])
      lights(k, x, 0.497, w)
    for (const x of dormers) {
      const arch = eyebrow(x)
        .reverse()
        .map(([u, v]): P3 => [u, eave(u) + v + 0.017, 0])
      sheet(k, [[x - 0.771, 2.483, 0], [x + 0.771, 2.483, 0], ...arch], lime)
      lights(k, x, 2.692, 1.079, true)
    }
  })
  k.at(l, 0, 0, -Math.PI / 2, () => lights(k, -5.093, 0.349, 0.678))
  k.at(0, 0, b, Math.PI, () => lights(k, -7.493, 0.69, 1.126))
  porchRoof(k)
  reed(k)
  const brick = 'brick:#a79179:#948471:1'
  k.box(1.701, 7.431, -0.813, 0.947, 1.939, 0.863, brick)
  for (const y of [6.691, 8.317]) k.box(1.701, y, -0.813, 1.067, 0.125, 0.967, 'brick:#975e46')
  k.box(1.701, 8.416, -0.813, 1.123, 0.084, 1.006, 'brick:#82523e')
  k.rod(1.667, 8.443, -0.813, 1.667, 8.582, -0.813, 0.078, '#bbae91', 6)
  k.box(1.701, 6.734, -0.565, 1.226, 0.123, 1.317, '#b9a069', 0.724)
  hare(k)
}
