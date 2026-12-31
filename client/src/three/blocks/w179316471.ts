import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'
import { mix } from './botolphMasonry'
import { entrance, lights, lime, run, slope, stack, wall } from './grantchesterCottages'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// Wrights Row runs round a bend in the High Street. Local +X heads
// towards Coton Road. The large windows at No. 8 belong to a former shop.
// https://historicengland.org.uk/listing/the-list/list-entry/1162814
// https://www.geograph.org.uk/photo/7125292 22 March 2022, approach from the south
// https://www.geograph.org.uk/photo/7198899 12 June 2022, north gable
const longStraw = 'thatch:#4e473b'
const reed = 'thatch:#575149'
const pan = 'pantile:#d4cec6'
const clay = 'agedClay:#695648'
const iron = 'metal:#373734'
const green = '#404942'

function drain(k: Kit, x: number, y: number) {
  k.cyl(x, y / 2 - 0.08, 0.073, 0.043, 0.043, y + 0.18, iron, 8)
  for (const height of [0.48, y - 0.33]) k.box(x, height, 0.052, 0.16, 0.052, 0.118, iron)
}

// Dress the ridge with a rounded apron below the central stack. The
// thin spars cross on the higher reed roof at Nos. 4 and 6.
function ridge(k: Kit, left: number, right: number, low: Vec2, high: Vec2, stackX: number, spars: boolean) {
  const [y, z] = high
  const angle = Math.atan2(y - low[0], low[1] - z)
  const lip = (u: number, v: number, t = 0.112): P3 => [
    u,
    y - v * Math.sin(angle) + t * Math.cos(angle),
    z + v * Math.cos(angle) + t * Math.sin(angle),
  ]
  const top = 'thatch:#665a4c'
  const [x, h, d] = lip((left + right) / 2, 0.39, 0.037)
  k.box(x, h, d, right - left, 0.14, 0.78, '#463c32', angle)
  sheet(k, [lip(left, 0.78), lip(right, 0.78), lip(right, 0), lip(left, 0)], top)
  const arr = [-1, -0.83, -0.52, 0, 0.52, 0.83, 1]
  for (let i = 1; i < arr.length; i++) {
    const a = arr[i - 1],
      b = arr[i]
    const v = (t: number) => 0.78 + 0.56 * Math.sqrt(1 - t * t)
    const points: Vec2[] = [
      [stackX + a, v(a)],
      [stackX + b, v(b)],
      [stackX, 0.78],
    ]
    k.tri(lip(...points[0]), lip(...points[1]), lip(...points[2]), top, points)
    sheet(
      k,
      [lip(stackX + a, v(a), 0), lip(stackX + b, v(b), 0), lip(stackX + b, v(b)), lip(stackX + a, v(a))],
      '#453c32'
    )
  }
  if (spars) {
    const n = Math.round((right - left) / 0.49)
    for (let i = 0; i < n; i++) {
      const mid = left + ((i + 0.5) * (right - left)) / n
      for (const dir of [-1, 1]) {
        const t = 0.13 + dir * 0.006
        const a = mid - dir * 0.21,
          b = mid + dir * 0.21
        sheet(
          k,
          [lip(a, 0.62, t), lip(a + 0.028, 0.62, t), lip(b + 0.028, 0.105, t), lip(b, 0.105, t)],
          '#ab997d'
        )
      }
    }
  }
}

function mansard(k: Kit, end: number) {
  const profile: Vec2[] = [
    [4.42, 0.15],
    [6.67, -0.82],
    [7.72, -3.17],
    [6.67, -5.66],
    [4.42, -6.87],
  ]
  for (let i = 1; i < profile.length; i++) {
    const point = (j: number, x: number): P3 => [x, ...profile[j]]
    sheet(k, [point(i - 1, -0.102), point(i - 1, end + 0.096), point(i, end + 0.096), point(i, -0.102)], clay)
    for (const x of [0, end]) k.tri([x, 4.38, -3.15], point(i - 1, x), point(i, x), lime)
  }
  k.box(end / 2, 4.389, 0.029, end + 0.32, 0.106, 0.24, iron)
  k.box(end, 3.42, -3.29, 0.106, 1.96, 6.6, lime)
  stack(k, end - 0.372, -3.07, 8.74, 2)
}

function southernRange(k: Kit, w: number, grade: (x: number) => number) {
  const tall = 3.48,
    link = 14.61
  wall(k, 0, tall, 4.46, grade(tall / 2) + 0.284)
  wall(k, tall, link, 3.18, grade(8.9) + 0.287)
  wall(k, link, w, 2.768, grade(16) + 0.285)
  mansard(k, tall)
  for (const head of [2.29, 4.18]) lights(k, 1.76, head, 1.17, 1.216)
  lights(k, 4.41, 2.147, 1.087, 0.968)
  entrance(k, 5.91, grade(5.91) + 0.073, green)
  lights(k, 7.23, 2.113, 0.711, 0.826, 2)
  lights(k, 8.88, 2.338, 1.712, 1.286, 6)
  entrance(k, 10.918, grade(10.918) + 0.073, '#303733')
  lights(k, 11.742, 2.136, 0.455, 0.899, 2)
  for (const x of [13.002, 14.002]) lights(k, x, 2.006, 0.9, 0.767)
  for (const x of [15.483, 17.096]) lights(k, x, 2.094, 1.069, 0.902)
  for (const x of [14.82, w - 0.136]) drain(k, x, 2.72)

  const low: Vec2 = [2.99, 0.654],
    high: Vec2 = [6.754, -3.04]
  slope(k, tall, link, low, high, longStraw, [
    { x: 4.69, width: 1.368, face: 0.016, head: 4.047, peak: 0.72 },
    { x: 7.72, width: 1.195, face: 0.011, head: 3.891, peak: 0.145 },
    { x: 13.94, width: 1.184, face: 0.013, head: 3.948, peak: 0.167 },
  ])
  ridge(k, tall, link, low, high, 11.39, false)
  stack(k, 11.39, -2.82, 8.221, 3, 'brick:#b88b7d')
  sheet(
    k,
    [
      [link, 2.55, -7.26],
      [tall, 2.55, -7.26],
      [tall, ...high],
      [link, ...high],
    ],
    pan
  )
  sheet(
    k,
    [
      [link, 2.676, 0.02],
      [link, 2.676, -7.14],
      [link, ...high],
      [link, 3.664, 0.02],
    ],
    lime
  )
  slope(k, link, w + 0.033, [2.677, 0.168], [6.031, -3.305], 'pantile:#dfdacc', [
    { x: 16.196, width: 1.51, face: 0.096, head: 4.068 },
  ])
  sheet(
    k,
    [
      [w + 1.637, 2.55, -7.32],
      [link, 2.55, -7.32],
      [link, 6.031, -3.305],
      [w + 0.87, 6.031, -3.305],
    ],
    pan
  )
}

function middleRoof(k: Kit, w: number) {
  const low: Vec2 = [3.177, 0.807],
    high: Vec2 = [7.764, -3.274]
  slope(k, -0.131, w + 0.127, low, high, reed, [
    { x: 2.124, width: 1.363, face: 0.171, head: 4.263, peak: 0.067 },
    { x: 7.026, width: 1.385, face: 0.206, head: 4.284, peak: 0.06 },
    { x: w - 2.518, width: 1.376, face: 0.098, head: 4.307, peak: 0.066 },
  ])
  ridge(k, -0.131, w + 0.127, low, high, 5.946, true)
  sheet(
    k,
    [
      [w + 0.106, 2.537, -6.908],
      [-0.128, 2.537, -6.908],
      [-0.128, ...high],
      [w + 0.106, ...high],
    ],
    reed
  )
  for (const x of [0, w]) {
    const end: P3[] = [
      [x, 2.5, 0],
      [x, 2.5, -6.79],
      [x, ...high],
      [x, 4.08, 0],
    ]
    sheet(k, x === 0 ? end.reverse() : end, lime)
    k.box(x, 2.033, -3.264, 0.162, 1.182, 6.51, lime)
    const u = x === 0 ? -0.131 : w + 0.127
    const verge: P3[] = [
      [u, low[0] - 0.308, low[1]],
      [u, high[0] - 0.261, high[1]],
      [u, ...high],
      [u, ...low],
    ]
    sheet(k, x === 0 ? verge.reverse() : verge, 'thatch:#4a443b')
  }
  stack(k, 0.148, -3.003, 8.681, 1)
  stack(k, 5.946, -3.293, 8.424, 2)
  stack(k, w - 0.183, -3.293, 8.532, 2)
  k.box(0.148, 5.69, -3.003, 0.617, 1.28, 0.664, 'stock:#b5b2aa')
  k.box(w - 0.183, 5.513, -3.293, 0.89, 1.364, 0.664, 'stock:#b5b2aa')
}

function northernRoof(k: Kit, w: number) {
  const plain = w - 1.558
  k.box(w - 0.753, 2.284, 0.126, 1.609, 0.077, 0.518, '#38352e')
  slope(k, -0.047, plain, [2.326, 0.387], [5.295, -2.667], pan, [
    { x: 2.27, width: 1.515, face: 0.228, head: 3.896 },
    { x: w - 2.531, width: 1.551, face: 0.068, head: 3.978 },
  ])
  sheet(
    k,
    [
      [plain, 2.326, 0.387],
      [w + 0.055, 2.326, 0.387],
      [w + 0.738, 5.295, -2.667],
      [plain, 5.295, -2.667],
    ],
    clay
  )
  sheet(
    k,
    [
      [w + 1.52, 2.321, -5.374],
      [-0.79, 2.321, -6.708],
      [-0.423, 5.295, -2.667],
      [w + 0.738, 5.295, -2.667],
    ],
    pan
  )
  k.box(w / 2 + 0.097, 5.307, -2.669, w + 1.086, 0.135, 0.178, '#685447')
  stack(k, w - 0.152, -2.724, 6.745, 0)
  k.cyl(w - 2.56, 2.686, 0.188, 0.113, 0.113, 0.075, '#d1ac59', 12, Math.PI / 2)
}

export default {
  id: 'w179316471',
  name: 'Wrights Row',
  view: [-1644.1, 2576.7, -1654.2, 2582.5, 3.52],
  wall: lime,
  roof: reed,
  eaves: 3.18,
  roofRise: 4.58,
  mass(k, b) {
    const p = b.points
    const no2 = mix(p[8], p[9], 0.81)
    // Each doorstep meets its own section of the sloping High Street.
    const grade = (x: number) => (k.scope === 'district' ? k.ground(x, 0.226) - foundationLevel(b) : 0)
    run(k, p[6], p[7], (w) => southernRange(k, w, grade))
    run(k, p[7], p[8], (w) => {
      wall(k, 0, w, 3.43, grade(w / 2) + 0.275)
      lights(k, 0.907, 2.033, 0.932, 0.807)
      lights(k, 2.724, 2.166, 1.104, 1.066)
    })
    run(k, p[8], no2, (w) => {
      wall(k, 0, w, 3.43, grade(w / 2) + 0.275)
      entrance(k, 0.614, grade(0.614) + 0.073, green)
      lights(k, 2.72, 2.193, 1.176, 1.126)
      lights(k, 4.187, 2.009, 0.968, 0.857)
      lights(k, w - 4.059, 1.98, 0.401, 0.923, 2)
      entrance(k, w - 3.31, grade(w - 3.31) + 0.073, green)
      lights(k, w - 1.458, 2.234, 1.174, 1.055)
      drain(k, w - 0.121, 2.682)
    })
    run(k, p[7], no2, (w) => middleRoof(k, w))
    run(k, no2, p[9], (w) => {
      wall(k, 0, w, 2.385, grade(w / 2) + 0.27)
      lights(k, 1.684, 2.037, 1.198, 0.873)
    })
    run(k, p[9], p[10], (w) => {
      wall(k, 0, w, 2.385, grade(w / 2) + 0.27)
      lights(k, 1.162, 2.038, 1.139, 0.883)
      drain(k, 2.2, 2.299)
      entrance(k, 3.613, grade(3.613) + 0.073, '#334038')
      lights(k, w - 1.842, 2.033, 1.207, 0.916)
    })
    run(k, no2, p[10], (w) => northernRoof(k, w))
    run(k, p[10], p[11], (w) => {
      wall(k, 0, w, 2.688, grade(w / 2) + 0.27)
      k.tri([0, 2.683, 0], [w, 2.534, 0], [w * 0.52, 5.29, 0], lime)
      lights(k, w * 0.59, 3.927, 0.913, 0.818)
    })
    run(k, p[5], p[6], (w) => wall(k, 0, w, 4.464, 0.442))
    for (const i of [11, 0, 1, 2, 3, 4])
      run(k, p[i], p[(i + 1) % p.length], (w) => {
        wall(k, 0, i === 4 ? w - 3.511 : w, i === 2 ? 5.04 : 2.835)
        if (i === 4) wall(k, w - 3.511, w, 4.52)
        const n = Math.floor(w / 3.51)
        for (let j = 0; j < n; j++) plainSash(k, (w * (j + 0.5)) / n, 1.532, 0, 0.962, 0.87)
      })
    return true
  },
} satisfies BuildingDetail
