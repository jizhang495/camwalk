import type { Feature, Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import { leafCard } from '../../plants'
import { climber, creeper } from '../defrevilleParts'
import { coat, sheet as bead, type Point } from '../homeFinish'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import type { Place } from '../placePainters'
import { gravelUV, pave, sheet } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  base,
  depth,
  drive,
  front,
  garden,
  left,
  nose,
  origin,
  pairAt,
  pairYaw,
  patio,
  postAt,
  terrace,
  upper,
  width,
  yard,
  yaw,
} from './plans/meadowCottage'

const white = '#e5e5dd',
  iron = 'enamel:#302f30',
  slate = 'slate:#7f7b73'
const cream = coat('painted:#eee9da'),
  red = coat('brick:#c5764f:#ba8c64:0.49')
const tile = coat('gault:#968365:#77563e:0.32')
const eaves = 5.109,
  ridge = 7.361

function windowAt(x: number, w: number, low: number, top: number): Hole {
  return { kind: 'window', x, w, low, top, deep: 0.119, lights: 1 }
}

function pane(k: Kit, h: Hole, rows: number, cols: number) {
  const { x, w, low, top, deep } = h
  const z = -deep
  casement(k, x, low, w, top - low, z, 1, 'plain', white, Math.round(x * 27))
  for (let i = 1; i < cols; i++) {
    const u = x + w * (i / cols - 0.5)
    bead(k, u - 0.011, u + 0.011, low + 0.024, top - 0.024, z + 0.031, white)
  }
  for (let i = 1; i < rows; i++) {
    const y = low + ((top - low) * i) / rows
    bead(k, x - w / 2 + 0.027, x + w / 2 - 0.027, y - 0.012, y + 0.012, z + 0.032, white)
  }
  k.box(x, low - 0.024, -0.007, w + 0.062, 0.051, 0.169, white)
}

// Painted brick, small panes and the high stair light in the inner
// corner. A narrow side light sits just below the porch canopy.
function painted(k: Kit, w: number, tops: Vec2[], holes: Hole[]) {
  paintWall(k, { w, base: -0.561, tops, holes, paint: () => cream, sills: 'street' })
  for (const h of holes) {
    if (h.kind === 'door') continue
    const tall = h.top - h.low > 1.27
    pane(k, h, tall ? 5 : h.w > 1.1 ? 3 : 2, h.w > 1.1 ? 4 : 3)
  }
}

function balcony(k: Kit) {
  const metal = 'metal:#37302e'
  k.at(width / 2, 0, 0, 0, () => {
    k.box(0, 2.889, 0.136, 1.606, 0.054, 0.337, metal)
    k.box(0, 3.965, 0.295, 1.591, 0.018, 0.019, metal)
    k.box(0, 2.956, 0.295, 1.591, 0.018, 0.019, metal)
    for (let j = 0; j <= 16; j++) {
      k.box((j - 8) * 0.098, 3.445, 0.294, 0.012, 1.051, 0.013, metal)
    }
    for (const sign of [-1, 1]) {
      const u = sign * 0.792
      k.box(u, 3.959, 0.144, 0.02, 0.021, 0.317, metal)
      k.box(u, 3.438, 0.148, 0.013, 1.064, 0.014, metal)
      k.box(u, 3.961, 0.019, 0.063, 0.087, 0.066, iron)
      k.box(sign * 0.266, 2.997, 0.169, 0.498, 0.184, 0.213, '#464843')
      for (let i = 0; i < 7; i++) {
        const x = sign * 0.266 + (i - 3) * 0.061
        leafCard(
          k,
          (a, b) => [x + 0.132 * a, 3.078 + 0.145 * b, 0.242 + 0.041 * a],
          i % 2 ? '#54702b' : '#6d8c36'
        )
        if (i % 2)
          k.box(x, 3.179 + 0.037 * Math.sin(i), 0.296, 0.046, 0.042, 0.047, i === 3 ? '#f1dec4' : '#c35c68')
      }
    }
  })
}

function street(k: Kit) {
  painted(
    k,
    width,
    [
      [0, eaves],
      [width, eaves],
    ],
    [windowAt(1.88, 1.196, 0.828, 2.536), windowAt(1.88, 1.182, 3.087, 4.793)]
  )
  // The blind on the lower window has been pulled part way down.
  bead(k, 1.317, 2.444, 1.438, 2.493, -0.105, '#c7c6b4')
  k.box(1.88, 1.439, -0.103, 1.13, 0.036, 0.03, '#c8c1ae')
  bead(k, 2.267, 2.423, 3.153, 4.738, -0.107, '#bdbca9')
  balcony(k)
  k.cyl(3.597, 2.404, 0.102, 0.044, 0.044, 5.213, iron, 7)
  k.sign(0.31, 1.801, 0.028, 0.156, 0.112, '45', '#464748', '#f0efe6', 0, { border: false, weight: 600 })
  k.sign(0.31, 1.643, 0.029, 0.443, 0.092, 'MEADOW COTTAGE', '#464748', '#f0efe6', 0, {
    border: false,
    weight: 600,
  })
  climber(
    k,
    [
      [3.315, 0.122],
      [3.464, 1.462],
      [3.267, 2.019],
      [3.374, 2.483],
    ],
    0.253,
    34,
    ['#71953e', '#879e47', '#628a41'],
    0.29
  )
}

function entrance(k: Kit) {
  k.at(-left, 0, -front, 0, () =>
    painted(
      k,
      left - 1.51,
      [
        [0, 2.656],
        [left - 1.51, 2.656],
      ],
      [windowAt(1.226, 1.205, 1.061, 2.276)]
    )
  )
  k.at(-left, 0, -upper, 0, () =>
    painted(
      k,
      left,
      [
        [0, eaves],
        [left, ridge],
      ],
      [windowAt(1.334, 0.973, 3.889, 4.838), windowAt(3.086, 0.899, 3.213, 4.818)]
    )
  )
  k.at(0, 0, -upper, -Math.PI / 2, () =>
    painted(
      k,
      upper,
      [
        [0, ridge],
        [upper - nose, ridge],
        [upper, eaves],
      ],
      [windowAt(0.698, 0.954, 3.933, 4.846), windowAt(4.106, 1.235, 1.087, 2.304)]
    )
  )
  k.at(-1.51, 0, -front, Math.PI / 2, () =>
    painted(
      k,
      3.156 - front,
      [
        [0, 2.63],
        [3.156 - front, 2.63],
      ],
      []
    )
  )
  k.at(-1.51, 0, -3.156, 0, () => {
    const x = 0.571,
      door = 'wood:#68795e',
      trim = 'wood:#73856d'
    painted(
      k,
      1.51,
      [
        [0, 2.665],
        [1.51, 2.665],
      ],
      [{ kind: 'door', x, w: 0.996, low: 0.201, top: 2.291, lights: 0, deep: 0.105 }]
    )
    k.box(x, 1.241, -0.079, 1.003, 2.113, 0.091, white)
    k.box(x, 1.23, -0.036, 0.889, 2.048, 0.073, door)
    for (let s of [-1, 1]) {
      for (const [y, h] of [
        [0.721, 0.773],
        [1.641, 0.431],
        [2.038, 0.225],
      ]) {
        k.box(x + s * 0.209, y, 0.012, 0.328, h, 0.031, trim)
      }
    }
    k.box(x, 0.379, 0.046, 0.223, 0.063, 0.051, 'metal:#a78546')
    k.box(x + 0.381, 1.196, 0.052, 0.054, 0.16, 0.061, 'metal:#ad8a41')
    k.box(x, 0.067, 0.19, 1.242, 0.287, 0.543, 'stone:#877768')
  })
  // Sill box below the boot room casement, next to the climbing rose.
  k.box(-2.337, 0.864, -front + 0.111, 1.19, 0.183, 0.26, 'wood:#76604a')
  k.box(-2.337, 0.958, -front + 0.111, 1.208, 0.035, 0.28, 'wood:#534532')
  for (let i = 0; i < 9; i++) {
    const x = -2.86 + i * 0.127
    leafCard(
      k,
      (u, v) => [x + 0.108 * u, 1.012 + 0.12 * v, -front + 0.198 + 0.059 * u],
      i % 2 ? '#61743d' : '#627b37'
    )
    if (i % 3 === 2) k.box(x, 1.109, -front + 0.223, 0.044, 0.043, 0.045, '#c1abdd')
  }
  k.box(-1.441, 1.097, -2.56, 0.108, 2.69, 0.109, 'wood:#a08155')
  k.box(-0.718, 2.422, -2.56, 1.476, 0.122, 0.113, 'wood:#ba955f')
  k.box(-1.563, 2.122, -2.806, 0.103, 0.136, 0.14, iron)
  k.box(-1.563, 2.108, -2.73, 0.071, 0.073, 0.027, 'glass:#edd4a4')
  const rose = ['#698a42', '#7f8d41', '#68813e']
  creeper(
    k,
    [
      [-1.601, 0.22],
      [-1.509, 1.328],
      [-1.294, 1.847],
      [-1.556, 2.217],
    ],
    0.205,
    62,
    rose,
    0.238,
    -2.475
  )
  for (let i = 0; i < 7; i++) {
    const x = -1.492 + 0.213 * Math.sin(i * 2.717),
      y = 1.423 + i * 0.127
    k.cyl(x, y, -2.278, 0.037, 0.042, 0.058, i % 3 ? '#d59e28' : '#f5ce49', 6, 0.731)
  }
}

function roof(k: Kit) {
  // On the right one unbroken slope is cut by the hip over the
  // balcony. The other pitch stops at the stair window.
  const tip: Point = [0, ridge, -nose],
    back: Point = [0, ridge, -depth - 0.075]
  const l: Point = [0, eaves - 0.059, 0.088],
    r: Point = [width + 0.095, eaves - 0.059, 0.088]
  const q: Point = [width + 0.095, eaves - 0.059, -depth - 0.075]
  const a: Point = [-left - 0.106, eaves - 0.065, -depth - 0.075],
    b: Point = [-left - 0.106, eaves - 0.065, -upper + 0.069]
  const peak: Point = [0, ridge, -upper + 0.069]
  sheet(k, [l, r, tip], slate)
  sheet(k, [r, q, back, tip], slate)
  sheet(k, [a, b, peak, back], slate)
  k.rod(...b, ...peak, 0.03, '#655e57', 5)
  k.rod(...tip, ...back, 0.067, '#817870', 5)
  k.rod(...tip, ...r, 0.065, '#817870', 6)
  k.box(width / 2, eaves - 0.097, 0.122, width + 0.217, 0.092, 0.109, iron)
  k.box(width + 0.115, eaves - 0.097, -depth / 2, 0.091, 0.097, depth + 0.394, iron)
  k.box(-left - 0.119, eaves - 0.104, -(depth + upper) / 2, 0.092, 0.095, depth - upper + 0.26, iron)
  k.cyl(-left - 0.129, 2.367, -upper, 0.041, 0.041, 5.294, iron, 6)
  k.box(0.089, 7.304, -4.614, 0.406, 0.889, 0.886, red.tint)
  k.box(0.089, 7.746, -4.614, 0.469, 0.082, 0.945, 'brick:#80503a')
  k.cyl(0.089, 7.821, -4.357, 0.099, 0.105, 0.137, '#a36440', 8)
  k.rod(-0.113, 6.983, -4.277, -0.113, 8.137, -4.277, 0.013, iron, 4)
  k.rod(-0.121, 8.014, -4.294, -0.519, 7.912, -3.99, 0.014, iron, 4)
  for (let i = 0; i < 5; i++)
    k.rod(
      -0.076 - 0.077 * i,
      8.014 - i * 0.017,
      -4.17 + i * 0.061,
      -0.253 - 0.077 * i,
      8.014 - i * 0.017,
      -4.406 + i * 0.061,
      0.011,
      iron,
      4
    )

  // The narrow roof over the entrance runs up into the little
  // hipped section on the left, beneath the stair light.
  const corner: Point = [-left - 0.092, 2.68, -front + 0.116],
    joint: Point = [-1.471, 2.62, -front + 0.116]
  const end: Point = [-1.107, 3.582, -upper],
    outer: Point = [-left - 0.092, 2.655, -upper]
  sheet(k, [corner, joint, end], slate)
  sheet(k, [corner, end, outer], slate)
  sheet(k, [joint, [0, 2.479, -2.487], [0, 3.266, -upper], end], slate)
  k.rod(...corner, ...end, 0.057, '#877362', 6)
  k.rod(...corner, ...joint, 0.048, iron, 5)
  k.box(-left - 0.11, 2.59, -(front + upper) / 2, 0.089, 0.091, upper - front + 0.186, iron)
}

function glassRoom(k: Kit) {
  const { l, r, d, high, low } = garden
  const metal = 'metal:#354042'
  const leftDoor = 1.415,
    rightDoor = 3.72
  // Sheltered interior behind the glass. The outer walls and the
  // central door share the collision of the private house.
  k.box((l + r) / 2, 0.044, d / 2, r - l, 0.261, d, 'stone:#aa9c81')
  for (const [x, w] of [
    [l, leftDoor - l],
    [rightDoor, r - rightDoor],
  ]) {
    k.box(x + w / 2, 0.224, d - 0.071, w, 0.809, 0.16, red.tint)
    k.box(x + w / 2, 0.663, d - 0.067, w, 0.079, 0.188, metal)
  }
  for (const x of [l, r]) {
    k.box(x, 0.226, d / 2, 0.129, 0.812, d, red.tint)
    k.box(x, 0.645, d / 2, 0.152, 0.088, d, metal)
    for (const v of [0.041, 0.894, 1.762, d]) {
      k.box(x, 1.478, v, 0.085, 1.879, 0.083, metal)
    }
    k.box(x, low - 0.021, d / 2, 0.128, 0.13, d, metal)
  }
  k.box((l + r) / 2, low - 0.038, d, r - l + 0.119, 0.164, 0.163, metal)
  k.box((l + r) / 2, 0.199, d, r - l, 0.098, 0.117, metal)
  const pane = 'plateGlass:#87a5a4'
  bead(k, l, r, 0.655, low, d - 0.023, pane)
  bead(k, leftDoor, rightDoor, 0.191, 0.655, d - 0.023, pane)
  for (const x of [l, r]) {
    const side: Point[] = [
      [x, 0.655, 0.055],
      [x, 0.655, d],
      [x, low, d],
      [x, high, 0.055],
    ]
    sheet(k, x === r ? side.reverse() : side, pane)
  }
  for (let i = 0; i < 9; i++) {
    const p = i / 8,
      x = l + (r - l) * p
    if (i > 0 && i < 8) {
      const bed = x < leftDoor - 0.08 || x > rightDoor + 0.02 ? 0.659 : 0.181
      k.box(x, (low + bed) / 2, d, 0.092, low - bed, 0.095, metal)
    }
    k.rod(x, high, 0.045, x, low, d, 0.047, metal, 4)
  }
  sheet(
    k,
    [
      [l, low, d],
      [r, low, d],
      [r, high, 0.037],
      [l, high, 0.037],
    ],
    'glass:#68767e'
  )
  k.box((l + r) / 2, high, 0.053, r - l + 0.12, 0.116, 0.124, metal)
  k.box(2.928, 1.132, d + 0.037, 0.177, 0.039, 0.098, 'metal:#a09160')
  // The two cane chairs on the left stay visible through the
  // unshaded panes. The oak table sits behind the double doors.
  for (const x of [1.263, 3.891]) {
    k.box(x, 0.574, 1.613, 0.616, 0.249, 0.698, '#c7b482')
    k.box(x, 0.968, 1.374, 0.634, 0.669, 0.151, '#b8996c')
    k.box(x, 0.986, 1.464, 0.558, 0.49, 0.122, '#bcac7e')
    for (const s of [-1, 1]) {
      k.box(x + s * 0.291, 0.46, 1.618, 0.072, 0.882, 0.629, 'wood:#97754c')
    }
  }
  k.cyl(3.086, 0.78, 1.854, 0.475, 0.483, 0.062, 'wood:#9b7650', 12)
  k.cyl(3.086, 0.452, 1.854, 0.048, 0.102, 0.691, 'wood:#88633f', 6)
  k.cyl(3.086, 0.924, 1.854, 0.083, 0.051, 0.248, '#6e998b', 8)
}

// The arch and a short return of the kitchen are visible through
// the garden doors. Finish the view against the lit splashback.
function kitchen(k: Kit) {
  const l = 1.127,
    r = 2.745,
    spring = 1.749,
    c = (l + r) / 2
  const cream = '#e2dccb',
    cupboard = 'wood:#c7ba91'
  k.box(c, 1.229, -1.365, r - l + 0.05, 2.345, 0.04, '#ad9771')
  for (const x of [l - 0.043, r + 0.043]) k.box(x, 1.267, -0.685, 0.086, 2.286, 1.369, cream)
  k.box(c, 2.358, -0.717, r - l, 0.104, 1.345, cream)
  // A shallow segmental head with a painted soffit.
  const point = (j: number): Point => {
    const t = j / 10
    return [l + (r - l) * t, spring + 1.964 * t * (1 - t), 0.01]
  }
  for (let j = 1; j <= 10; j++) {
    const a = point(j - 1),
      b = point(j)
    sheet(k, [a, b, [b[0], 2.343, 0.01], [a[0], 2.343, 0.01]], cream)
    sheet(k, [b, a, [a[0], a[1], -0.172], [b[0], b[1], -0.172]], '#b0a389')
  }
  k.box(c, 0.595, -1.062, r - l, 0.837, 0.624, cupboard)
  k.box(c, 1.043, -1.022, r - l, 0.064, 0.723, '#a59677')
  k.box(c, 1.332, -1.325, r - l, 0.518, 0.033, '#f8c472')
  k.box(c, 1.886, -1.142, r - l, 0.633, 0.408, cupboard)
  for (let j = -1; j <= 1; j++) {
    k.box(c + j * 0.517, 1.898, -0.929, 0.495, 0.594, 0.036, 'wood:#bea981')
    k.box(c + j * 0.517, 0.605, -0.733, 0.495, 0.75, 0.036, 'wood:#d1c5ae')
  }
  k.box(c, 1.561, -1.088, 1.435, 0.028, 0.093, '!#eab054')
  k.cyl(2.121, 1.176, -1.027, 0.095, 0.124, 0.212, 'metal:#786344', 8)
}

function gardenWall(k: Kit) {
  const span = left + width
  const doors: Hole[] = [
    windowAt(1.944, 1.241, 3.648, 4.819),
    windowAt(5.458, 1.199, 3.654, 4.799),
    { kind: 'door', x: 1.936, w: 1.618, low: 0.162, top: 2.343, deep: 0.081, lights: 0 },
    windowAt(5.389, 0.937, 0.179, 2.226),
  ]
  paintWall(k, {
    w: span,
    base: -0.492,
    tops: [
      [0, eaves],
      [width, ridge],
      [span, eaves],
    ],
    holes: doors,
    paint: () => red,
  })
  for (const h of doors.slice(0, 2)) {
    pane(k, h, 3, 4)
    k.box(h.x, h.top + 0.061, 0.014, h.w + 0.074, 0.129, 0.076, 'stone:#b39174')
  }
  const oak = 'wood:#b19b76'
  k.box(5.389, 1.191, -0.104, 0.952, 2.093, 0.094, oak)
  k.box(5.699, 1.256, -0.04, 0.061, 0.082, 0.074, iron)
  kitchen(k)
  for (const p of [3.283, 4.346]) {
    k.box(p, 1.794, 0.027, 0.437, 0.626, 0.059, 'wood:#66584d')
    k.box(p, 1.794, 0.064, 0.387, 0.571, 0.026, '#f3ead8')
    bead(k, p - 0.159, p + 0.159, 1.713, 2.028, 0.082, '#6e91a6')
    bead(k, p - 0.151, p + 0.145, 1.561, 1.696, 0.081, '#8ba679')
  }
  k.cyl(0.054, 2.434, 0.067, 0.041, 0.041, 5.206, iron, 6)
  glassRoom(k)
}

function house(k: Kit, site: Feature) {
  k.at(origin[0], k.scope === 'building' ? 0 : base - foundationLevel(site), origin[1], yaw, () => {
    street(k)
    entrance(k)
    roof(k)
    k.at(width, 0, -depth, Math.PI, () => gardenWall(k))
    k.at(width, 0, 0, Math.PI / 2, () =>
      painted(
        k,
        depth,
        [
          [0, eaves],
          [depth, eaves],
        ],
        []
      )
    )
    k.at(-left, 0, -depth, -Math.PI / 2, () => {
      const length = depth - upper
      painted(
        k,
        length,
        [
          [0, eaves],
          [length, eaves],
        ],
        []
      )
      k.at(length, 0, 0, 0, () =>
        painted(
          k,
          upper - front,
          [
            [0, 2.655],
            [upper - front, 2.655],
          ],
          []
        )
      )
    })
  })
}

// The two buff houses form one hip and continue to the party wall
// of the Blue Ball. Keep the pub's finished wall and terrace clear.
const rowWidth = Math.hypot(7.7, 1.4),
  divide = Math.hypot(4.8, 0.9)
const rowDepth = 7.842,
  ridgeAt = rowDepth / 2
const sill = 'stone:#c7bda7',
  lip = 4.967,
  peak = 7.352

function sash(k: Kit, h: Hole) {
  const { x, low, top, w } = h
  casement(k, x, low, w, top - low, -h.deep, 1, 'plain', white, Math.round(x * 15))
  bead(k, x - 0.013, x + 0.013, low + 0.034, top - 0.034, -0.083, white)
  bar(k, x, (low + top) / 2, -0.062, w - 0.051, 0.058, 0.054, white)
  k.box(x, top + 0.118, 0.021, w + 0.168, 0.221, 0.093, white)
  k.box(x, low - 0.059, 0.039, w + 0.147, 0.116, 0.131, sill)
}

function cottageDoor(k: Kit, u: number, first: boolean) {
  const paint = first ? 'wood:#dbd6c9' : 'wood:#733e37'
  k.box(u, 1.19, -0.086, 1.066, 2.179, 0.089, white)
  k.box(u, 1.185, -0.039, 0.877, 2.117, 0.061, paint)
  if (first) {
    pane(k, { ...windowAt(u, 0.737, 1.222, 2.149), deep: 0.003 }, 4, 3)
    k.sign(u, 1.152, 0.084, 0.135, 0.071, '53', 'transparent', '#4b4741', 0, { border: false, weight: 600 })
    k.box(u, 0.699, 0.019, 0.643, 0.547, 0.081, paint)
  } else {
    for (let dx of [-0.191, 0.191])
      for (let y of [0.642, 1.625]) {
        k.box(u + dx, y, 0.019, 0.296, 0.637, 0.086, 'wood:#754439')
      }
  }
  k.box(u, 0.972, 0.084, 0.279, 0.084, 0.069, '#55473d')
  k.box(u + 0.353, 1.311, 0.079, 0.073, 0.093, 0.065, 'metal:#735841')
  k.box(u, 2.423, 0.044, 1.279, 0.268, 0.11, white)
  k.box(u, 2.261, 0.105, 1.179, 0.087, 0.101, '#c7c5bd')
  k.box(u, -0.046, 0.178, 1.17, 0.379, 0.539, 'stone:#877c67')
}

function cottageEnds(k: Kit, first: boolean, w: number) {
  const door = first ? 1.136 : w - 0.669
  const openings: Hole[] = [
    { kind: 'door', x: door, w: 1.048, low: 0.111, top: 2.267, lights: 0, deep: 0.12 },
    windowAt(first ? 2.879 : 0.781, first ? 1.242 : 1.067, 0.71, 2.252),
    windowAt(first ? 2.508 : 1.094, 1.01, 3.046, 4.431),
  ]
  paintWall(k, {
    w,
    base: -0.56,
    tops: [
      [0, lip],
      [w, lip],
    ],
    holes: openings,
    paint: () => tile,
    sills: 'street',
  })
  cottageDoor(k, door, first)
  for (const h of openings.slice(1)) sash(k, h)
  k.box(w / 2, lip + 0.002, 0.096, w, 0.12, 0.129, iron)
  k.box(w / 2, lip - 0.097, 0.05, w, 0.086, 0.091, 'wood:#918573')
  k.at(w, 0, -rowDepth, Math.PI, () => {
    const holes = first
      ? [windowAt(2.012, 0.861, 3.081, 4.454), windowAt(1.788, 1.184, 0.909, 2.218)]
      : [windowAt(1.213, 1.049, 3.012, 4.328)]
    paintWall(k, {
      w,
      base: -0.541,
      tops: [
        [0, lip],
        [w, lip],
      ],
      holes,
      paint: () => tile,
    })
    for (const h of holes) sash(k, h)
    k.box(w / 2, lip - 0.052, 0.119, w, 0.109, 0.106, iron)
  })
}

function cottageRoof(k: Kit, first: boolean, w: number) {
  const roof = 'slate:#928766',
    edge = lip - 0.036
  const l = first ? -0.107 : 0,
    r = w,
    s = first ? ridgeAt : 0,
    z = -ridgeAt
  const a: Point = [l, edge, 0.099],
    b: Point = [r, edge, 0.099],
    c: Point = [r, peak, z],
    d: Point = [s, peak, z]
  const end: Point = [l, edge, -rowDepth - 0.099],
    q: Point = [r, edge, -rowDepth - 0.099]
  sheet(k, [a, b, c, d], roof)
  sheet(k, [q, end, d, c], roof)
  k.rod(...d, ...c, 0.066, '#76604f', 5)
  if (!first) {
    // Solid party leaf just below the higher pub wall.
    sheet(
      k,
      [
        [w, lip, 0],
        [w, lip, -rowDepth],
        [w, peak, z],
      ],
      tile.tint
    )
    return
  }
  sheet(k, [end, a, d], roof)
  k.rod(...end, ...d, 0.06, '#645952', 6)
  k.rod(...a, ...d, 0.06, '#645952', 6)
  k.box(-0.109, lip - 0.071, z, 0.109, 0.112, rowDepth + 0.229, iron)
  k.cyl(0.177, 2.364, 0.093, 0.056, 0.056, 5.196, 'metal:#9f9c85', 7)
  const x = 3.824
  k.box(x, 7.556, z, 0.997, 1.659, 0.772, tile.tint)
  k.box(x, 8.29, z, 1.116, 0.149, 0.828, 'brick:#76644a')
  k.box(x, 8.403, z, 1.157, 0.083, 0.879, '#80755f')
  for (let i = 0; i < 4; i++) {
    const px = x + (i - 1.5) * 0.251,
      height = i > 1 ? 0.421 : 0.302
    k.cyl(px, 8.441 + height / 2, z, 0.098, 0.119, height, i === 0 ? '#92513e' : '#aa9b80', 7)
    k.cyl(px, 8.444 + height, z, 0.116, 0.129, 0.056, i === 0 ? '#994d3d' : '#978971', 7)
  }
}

function cottage(first: boolean) {
  return (k: Kit, site: Feature) => {
    const [x, z] = pairAt(first ? 0 : divide, 0),
      w = first ? divide : rowWidth - divide
    k.at(x, k.scope === 'building' ? 0 : 8.38 - foundationLevel(site), z, pairYaw, () => {
      cottageEnds(k, first, w)
      cottageRoof(k, first, w)
      if (first) {
        k.at(0, 0, -rowDepth, -Math.PI / 2, () => {
          paintWall(k, {
            w: rowDepth,
            base: -0.536,
            tops: [
              [0, lip],
              [rowDepth, lip],
            ],
            paint: () => tile,
          })
        })
        climber(
          k,
          [
            [1.824, 0.256],
            [1.987, 0.849],
            [1.826, 1.37],
            [2.066, 2.343],
            [2.527, 2.798],
          ],
          0.244,
          39,
          ['#598344', '#697b30', '#5e7827'],
          0.281
        )
      } else {
        // The long rear range is considerably lower in the survey.
        k.box(w / 2 + 0.078, 1.083, -11.461, w + 0.155, 2.769, 7.297, 'brick:#88684f')
        k.box(w / 2 + 0.078, 2.477, -11.461, w + 0.248, 0.124, 7.413, 'felt:#5c5850')
        k.at(w + 0.155, 0, -15.118, Math.PI, () => {
          casement(k, 0.777, 1.129, 1.124, 0.906, 0.034, 2, 'plain', white)
          k.box(2.229, 1.053, 0.031, 0.969, 2.179, 0.157, 'wood:#685343')
        })
      }
    })
  }
}

function seats(k: Kit) {
  const [x, z] = patio,
    colour = 'enamel:#326982'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, 0.717, 0, 0.766, 0.037, 0.471, colour)
      for (const s of [-1, 1]) {
        k.rod(-0.291, 0.017, s * 0.169, 0.287, 0.702, s * 0.169, 0.022, colour, 5)
        k.rod(0.281, 0.017, s * 0.169, -0.301, 0.702, s * 0.169, 0.022, colour, 5)
        k.box(s * 0.596, 0.443, 0.095, 0.474, 0.041, 0.445, colour)
        for (const side of [-1, 1]) {
          k.rod(
            s * 0.596 + 0.191 * side,
            0.037,
            -0.141,
            s * 0.596 + 0.191 * side,
            0.473,
            0.294,
            0.017,
            colour,
            5
          )
          k.rod(
            s * 0.596 + 0.191 * side,
            0.017,
            0.296,
            s * 0.596 + 0.191 * side,
            0.918,
            -0.196,
            0.017,
            colour,
            5
          )
        }
        for (let j = 0; j < 3; j++)
          k.box(s * 0.596, 0.711 + j * 0.092, -0.11 - j * 0.046, 0.458, 0.037, 0.025, colour)
      }
    })
  )
}

export default {
  homes: { w201115609: house, w201115592: cottage(true), w201115620: cottage(false) },
  *paint(k) {
    yield* paintYard(k, yard)
    pave(k, drive, 0.013, 'looseGravel:#d7b17a', gravelUV)
    pave(k, terrace, 0.022, 'stone:#b8a084')
    yield
    const [x, z] = postAt
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.box(0, 0.578, 0, 0.141, 1.458, 0.139, 'wood:#795238')
        k.box(0, 1.319, 0, 0.144, 0.037, 0.142, 'wood:#91633c')
      })
    )
    seats(k)
  },
} satisfies Place
