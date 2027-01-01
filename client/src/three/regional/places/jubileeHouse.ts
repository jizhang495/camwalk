import type { Feature } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import { climber, creeper } from '../defrevilleParts'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import { coat, sheet as panel, type Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { gravelUV, pave, pitched, sheet } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  base,
  bench,
  deep,
  drive,
  end,
  foldout,
  garage,
  origin,
  table,
  tall,
  yard,
  yaw,
} from './plans/jubileeHouse'

const buff = coat('gault:#af805b:#896343:.56')
const brick = 'stock:#b4875e',
  sill = 'stone:#a08e78',
  frame = '#e5dfcb'
const slate = 'slate:#746352',
  timber = 'wood:#77614b',
  lead = 'metal:#574d47'
const light = (x: number, low = 1.21, w = 1.745, top = 2.389, lights = 2): Hole => ({
  kind: 'window',
  x,
  low,
  w,
  top,
  lights,
  deep: 0.102,
})

function wall(k: Kit, w: number, left: number, holes: Hole[] = [], right = left) {
  paintWall(k, {
    w,
    base: -0.62,
    tops: [
      [0, left],
      [w, right],
    ],
    holes,
    paint: () => buff,
  })
  for (const { x, w, low, top, deep, lights } of holes) {
    if (lights) casement(k, x, low, w, top - low, -deep, lights, 'plain', frame, 4)
    else {
      // Two glimpses behind the glass. These rooms face the private garden.
      panel(k, x - w / 2, x + w / 2, low, top, -deep, 'plateGlass:#9faeab')
      for (const s of [-1, 1]) {
        bar(k, x + (s * (w - 0.05)) / 2, (low + top) / 2, -0.068, 0.05, top - low, 0.075, frame)
        bar(k, x, s < 0 ? low + 0.029 : top - 0.029, -0.068, w, 0.058, 0.075, frame)
      }
      bar(k, x, (low + top) / 2, -0.076, 0.064, top - low, 0.074, frame)
      if (top > 3) bar(k, x, top - 0.406, -0.06, w, 0.075, 0.084, frame)
    }
    if (low > 0.62) k.box(x, low - 0.039, -0.022, w + 0.131, 0.081, 0.291, sill)
  }
}

function rooms(k: Kit) {
  // The July particulars show the upstairs curtains and exposed ceiling,
  // and a music room with an upright piano under a broad side window.
  const linen = '#be8173',
    oak = 'wood:#694733'
  for (const y of [0.44, 2.782]) {
    k.box(2.15, y - 0.079, -2.19, 4.097, 0.141, 4.29, '#847365')
    k.box(2.15, y + 1.119, -4.32, 4.097, 2.241, 0.123, '#987c64')
    k.box(3.971, y + 1.12, -2.26, 0.073, 2.245, 4.37, '#b9a384')
  }
  sheet(
    k,
    [
      [0.025, 4.813, -0.076],
      [0.025, 4.813, -4.3],
      [4.183, 6.543, -4.3],
      [4.183, 6.543, -0.076],
    ],
    oak
  )
  k.tri([0.144, 4.96, -4.241], [4.103, 4.96, -4.241], [4.103, 6.614, -4.241], '#967352')
  for (const x of [1.819, 3.09])
    for (let i = 0; i < 4; i++)
      k.box(
        x + (i - 1.5) * 0.081,
        3.93,
        -0.298 - 0.026 * (i % 2),
        0.104,
        2.156,
        0.087,
        linen,
        0,
        0,
        (i - 1.5) * 0.057
      )
  k.rod(1.496, 4.999, -0.318, 3.397, 4.999, -0.318, 0.023, oak, 6)
  k.box(2.417, 3.044, -1.177, 1.784, 0.409, 0.621, '#9e8c72')
  k.box(2.417, 3.412, -1.446, 1.813, 0.408, 0.159, '#bfae8c')
  k.box(2.417, 3.41, -1.288, 0.371, 0.35, 0.149, '#b67756', -0.133, 0.084)
  k.cyl(3.489, 3.444, -1.919, 0.027, 0.027, 1.191, oak, 6)
  k.cyl(3.489, 4.053, -1.919, 0.104, 0.239, 0.237, '#f0d5a1', 10)
  k.box(0.696, 3.06, -2.604, 0.984, 0.433, 2.639, '#af745c')
  k.box(0.304, 3.441, -2.604, 0.221, 0.619, 2.671, linen)
  // The two pianos face one another across the room below.
  k.box(0.479, 1.021, -1.749, 0.581, 1.168, 1.497, 'wood:#402924')
  k.box(0.844, 1.147, -1.749, 0.178, 0.067, 1.37, frame)
  k.box(1.688, 1.716, -0.214, 0.201, 1.308, 0.068, '#cdc4a6')
  k.box(3.181, 1.071, -1.714, 0.588, 1.282, 1.633, oak)
  k.box(2.81, 1.173, -1.715, 0.19, 0.069, 1.468, frame)
  k.box(2.327, 0.862, -1.723, 0.55, 0.162, 0.827, '#805641')
  for (const x of [2.104, 2.559]) for (const z of [-2.066, -1.38]) k.box(x, 0.604, z, 0.057, 0.364, 0.057, oak)
  for (const z of [-1.44, -3.616]) k.rod(0.094, 4.756, z, 4.102, 6.453, z, 0.126, oak, 6)
}

function screen(k: Kit, x: number, y: number, n: number, h: number) {
  for (let i = 0; i <= n; i++) k.box(x + i * 0.147, y + h / 2, 0.14, 0.031, h, 0.038, timber)
  for (let j = 0; j <= h; j += 0.243) k.box(x + n * 0.074, y + j, 0.158, n * 0.147 + 0.01, 0.034, 0.042, timber)
}

// Long brick blade with one roof falling to the kitchen garden.
function highWing(k: Kit) {
  const low = 5.024,
    high = 6.782
  wall(k, tall, low, [light(2.437, 1.153, 1.755, 2.399, 0), light(2.477, 2.848, 1.756, 5.042, 0)], high)
  rooms(k)
  sheet(
    k,
    [
      [1.559, 5.042, 0.017],
      [3.375, 5.042, 0.017],
      [3.375, 6.392, 0.017],
      [1.559, 5.645, 0.017],
    ],
    'slate:#54443b'
  )
  for (const y of [5.273, 5.514, 5.755, 5.996, 6.237]) {
    const x = Math.max(1.568, (y - low) / 0.416)
    k.box((x + 3.37) / 2, y, 0.041, 3.37 - x, 0.026, 0.047, lead)
  }
  screen(k, 3.642, 0.122, 4, 2.607)
  k.box(0.536, 4.056, 0.093, 0.266, 0.379, 0.218, '#d9cbb4')
  k.cyl(0.253, 4.887, 0.241, 0.247, 0.231, 0.041, 'metal:#9f9d91', 10, 0.963)
  k.rod(0.283, 4.429, 0.029, 0.253, 4.865, 0.222, 0.028, lead, 6)
  k.at(tall, 0, -deep, Math.PI, () => wall(k, tall, high, [light(2.105, 0.286, 2.41, 2.362)], low))
  k.at(0, 0, -deep, -Math.PI / 2, () => {
    wall(k, deep, low, [
      light(1.812, 1.301, 2.052, 2.286),
      light(4.174, 0.361, 0.916, 2.393, 1),
      light(7.473, 1.356, 1.521, 2.387),
      light(10.812, 0.329, 1.867, 2.315),
      light(1.902, 3.544, 1.777, 4.493),
      light(6.173, 3.751, 0.841, 4.658, 1),
      light(10.23, 3.355, 2.536, 4.648),
    ])
    panel(k, 0.193, 2.97, 0.243, 1.296, 0.024, 'slate:#5b5048')
    k.box(4.174, 1.372, -0.008, 0.877, 0.077, 0.067, frame)
    k.box(3.833, 1.278, 0.036, 0.132, 0.027, 0.069, lead)
    screen(k, 4.784, 0.791, 5, 1.881)
  })
  k.at(tall, 0, 0, Math.PI / 2, () => {
    wall(k, deep, high, [
      light(1.809, 3.487, 0.554, 4.423, 1),
      light(10.538, 3.415, 1.617, 4.708),
      light(11.427, 2.011, 2.089, 2.332),
    ])
    panel(k, 10.231, 12.486, 0.132, 2.005, 0.02, 'slate:#594e48')
  })
  sheet(
    k,
    [
      [-0.089, low, 0.074],
      [tall + 0.052, high + 0.044, 0.074],
      [tall + 0.052, high + 0.044, -deep - 0.07],
      [-0.089, low, -deep - 0.07],
    ],
    slate
  )
  for (const z of [0.059, -deep - 0.048])
    k.rod(-0.077, low - 0.016, z, tall + 0.049, high + 0.026, z, 0.057, lead, 7)
  k.box(-0.074, low - 0.023, -deep / 2, 0.113, 0.153, deep + 0.177, lead)
  k.cyl(-0.018, 2.44, 0.041, 0.048, 0.048, 5.012, lead, 7)
}

function entrance(k: Kit) {
  // The low eaves continue over the recessed hall.
  k.box(6.79, 2.838, -2.575, 5.162, 0.079, 1.255, 'wood:#756655')
  const lightOak = 'wood:#867159'
  k.at(tall, 0, -3.13, 0, () => {
    wall(k, 9.35 - tall, 2.946, [
      light(0.991, 0.456, 1.871, 2.451),
      light(2.822, 1.674, 0.478, 2.496, 1),
      light(4.008, 1.674, 0.472, 2.496, 1),
    ])
    for (const x of [2.822, 4.008]) {
      panel(k, x - 0.196, x + 0.196, 1.721, 2.412, -0.011, 'glass:#91a697')
      k.box(x, 2.234, 0.006, 0.446, 0.053, 0.052, frame)
    }
    k.box(1.366, 1.413, -0.032, 0.046, 1.972, 0.075, frame)
    k.box(0.52, 1.503, -0.045, 0.937, 0.057, 0.061, frame)
    k.box(1.105, 1.341, 0.03, 0.144, 0.03, 0.092, lead)
    k.box(0.971, 0.079, 0.282, 1.914, 0.621, 0.704, sill)
    k.box(0.966, -0.041, 0.763, 1.933, 0.429, 0.343, sill)
    k.box(0.966, -0.177, 1.082, 1.967, 0.314, 0.348, sill)
    k.box(2.359, 2.161, 0.044, 0.128, 0.166, 0.095, '#ead7a0')
    for (const x of [2.266, 3.449]) {
      k.cyl(x, -0.041, 0.287, 0.259, 0.166, 0.478, '#87543c', 9)
      k.cyl(x, 0.191, 0.287, 0.276, 0.27, 0.076, '#a5684d', 9)
      k.cyl(x, 0.223, 0.287, 0.231, 0.228, 0.028, '#413122', 9)
      climber(
        k,
        [
          [x, 0.248],
          [x - 0.094, 0.456],
          [x + 0.031, x < 3 ? 0.899 : 0.509],
        ],
        0.27,
        16,
        ['#708340', '#9aa841', '#566333'],
        0.238,
        0.218
      )
    }
    k.sign(2.331, 1.838, 0.016, 0.113, 0.086, '23', '#29231c', '#b98e66', 0, { border: false })
  })
  k.at(9.35, 0, -3.13, -Math.PI / 2, () => wall(k, 1.23, 2.866))
  k.at(9.35, 0, -1.9, 0, () => {
    wall(k, end - 9.35, 2.864, [light(1.957, 1.402, 1.597, 2.509)])
    climber(
      k,
      [
        [1.54, 0.612],
        [1.876, 1.356],
        [1.457, 1.972],
        [1.579, 2.384],
      ],
      0.473,
      43,
      ['#567833', '#6c8c49', '#536e32'],
      0.292,
      0.188
    )
    creeper(
      k,
      [
        [1.627, 2.031],
        [2.289, 2.439],
        [2.817, 2.346],
      ],
      0.179,
      26,
      ['#658431', '#567030'],
      0.241,
      0.218
    )
    for (let i = 0; i < 4; i++) {
      const dx = 0.107 + i * 0.956
      k.rod(dx, 2.719, 0.17, dx + 0.903, 1.31, 0.17, 0.026, lightOak, 5)
      k.rod(dx, 1.31, 0.125, dx + 0.903, 2.719, 0.125, 0.026, lightOak, 5)
    }
  })
  k.cyl(9.351, 1.247, -1.813, 0.049, 0.049, 3.058, lead, 7)
  for (const x of [9.677, 12.746]) {
    k.box(x, 0.582, -0.617, 0.284, 1.736, 0.284, brick)
    k.box(x, 1.446, -0.617, 0.323, 0.093, 0.334, sill)
  }
  k.box(11.213, 1.41, -0.614, 2.798, 0.102, 0.122, lightOak)
}

function bedrooms(k: Kit) {
  const w = end - tall
  k.at(end, 0, -1.9, Math.PI / 2, () => wall(k, 8.26, 2.908, [light(4.234, 1.45, 1.128, 2.412)]))
  k.at(end, 0, -10.16, Math.PI, () => {
    wall(k, w, 2.903, [light(1.826, 1.227), light(5.167, 1.335), light(7.931, 0.277, 1.909, 2.31)])
    k.cyl(3.912, 1.222, 0.067, 0.044, 0.044, 3.242, lead, 6)
    for (let i = 0; i < 3; i++) k.box(7.841, 0.037 - i * 0.151, 0.137 + i * 0.283, 1.62, 0.237, 0.325, sill)
  })
  k.at(tall + w / 2, 0, -6.075, 0, () =>
    pitched(k, {
      w: w / 2,
      d: 4.121,
      eaves: 2.903,
      ridge: 4.571,
      over: 0.23,
      verge: 0.084,
      finish: 'slate:#9a8a76',
      wall: brick,
      trim: '#594d42',
    })
  )
  // Above the low ridge the landing roof continues the front pitch
  // to a tile-hung cheek and deep window beside the chimney.
  k.at(6.521, 0, -9.21, Math.PI, () => {
    paintWall(k, {
      w: 2.291,
      base: 3.161,
      tops: [
        [0, 5.855],
        [2.291, 5.855],
      ],
      holes: [light(1.08, 3.327, 1.932, 4.716)],
      paint: () => buff,
    })
    casement(k, 1.08, 3.327, 1.932, 1.389, -0.101, 2, 'plain', frame)
    panel(k, 0, 2.276, 4.716, 5.825, 0.023, 'slate:#54463d')
  })
  sheet(
    k,
    [
      [6.521, 3.183, -9.21],
      [6.521, 5.86, -9.21],
      [6.521, 4.57, -6.075],
      [6.521, 3.183, -6.075],
    ],
    brick
  )
  sheet(
    k,
    [
      [4.199, 4.576, -6.072],
      [6.577, 4.576, -6.072],
      [6.577, 5.873, -9.286],
      [4.199, 5.873, -9.286],
    ],
    slate
  )
  k.box(6.334, 5.137, -8.078, 0.401, 2.513, 0.596, brick)
  k.box(6.334, 6.42, -8.078, 0.463, 0.103, 0.646, sill)
  k.cyl(6.334, 6.531, -8.078, 0.061, 0.084, 0.135, lead, 8)
}

function house(k: Kit, site: Feature) {
  k.at(origin[0], k.scope === 'building' ? 0 : base - foundationLevel(site), origin[1], yaw, () => {
    highWing(k)
    entrance(k)
    bedrooms(k)
  })
}

// The 2026 consent describes a replacement. Retain the existing garage
// shown in the particulars until there is evidence of the new work.
function outbuilding(k: Kit) {
  const [x, z] = garage
  const u = 1.693,
    v = 3.444,
    hi = 4.104,
    lo = 2.574
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, (lo - 0.284) / 2, 0, u * 2, lo + 0.284, v * 2, brick)
      k.at(-u, 0, 0, -Math.PI / 2, () => {
        panel(k, -v, v, 1.625, hi, 0.025, 'slate:#60534d')
        panel(k, -v, v, 0.21, 1.62, 0.018, 'wood:#78614b')
        for (let i = 0; i < 23; i++) k.box(-v + i * 0.307, 0.93, 0.032, 0.022, 1.41, 0.051, lead)
      })
      for (const s of [-1, 1]) {
        const a: Point = [-u, lo, s * v],
          b: Point = [u, lo, s * v],
          c: Point = [-u, hi, s * v]
        sheet(k, s > 0 ? [a, b, c] : [b, a, c], brick)
        k.rod(-u, hi, s * v, u, lo, s * v, 0.067, lead, 5)
      }
      sheet(
        k,
        [
          [-u - 0.045, hi + 0.041, v + 0.108],
          [u + 0.088, lo - 0.02, v + 0.108],
          [u + 0.088, lo - 0.02, -v - 0.1],
          [-u - 0.045, hi + 0.041, -v - 0.1],
        ],
        slate
      )
      k.box(-u, hi - 0.085, 0, 0.144, 0.206, v * 2 + 0.122, lead)
      k.box(0, 1.074, v + 0.027, 2.671, 2.171, 0.126, '#51493e')
      k.box(0, 1.049, v + 0.106, 2.489, 2.021, 0.079, 'enamel:#7d8178')
      for (let i = 1; i < 7; i++) k.box(0, 0.042 + i * 0.292, v + 0.152, 2.491, 0.017, 0.016, '#585f59')
      k.box(0, 0.817, v + 0.184, 0.193, 0.034, 0.059, lead)
      k.box(-0.267, 0.966, -4.681, 3.219, 2.462, 2.474, 'wood:#69503e')
      k.box(-0.267, 2.599, -5.884, 3.219, 0.973, 0.116, 'wood:#69503e')
      for (const s of [-1, 1]) {
        const side = -0.267 + s * 1.6095
        const wedge: Point[] = [
          [side, 2.19, -3.41],
          [side, 2.19, -5.96],
          [side, 3.077, -5.96],
        ]
        sheet(k, s > 0 ? wedge : wedge.reverse(), timber)
      }
      sheet(
        k,
        [
          [-1.891, 2.264, -3.411],
          [1.425, 2.264, -3.411],
          [1.425, 3.086, -5.968],
          [-1.891, 3.086, -5.968],
        ],
        'metal:#7d807a'
      )
    })
  )
}

// Removable furniture follows the two garden photographs, July 2019 particulars.
function gardens(k: Kit) {
  const oak = 'wood:#847560'
  rigid(k, k.ground(...bench), () =>
    k.at(bench[0], 0, bench[1], yaw - 0.584, () => {
      k.box(0, 0.421, 0, 1.63, 0.065, 0.548, oak)
      for (const x of [-0.753, 0.753]) {
        k.box(x, 0.449, -0.243, 0.072, 0.884, 0.084, oak)
        k.box(x, 0.302, 0.232, 0.07, 0.662, 0.074, oak)
        k.box(x, 0.62, 0, 0.105, 0.076, 0.61, oak)
      }
      k.box(0, 0.842, -0.261, 1.591, 0.088, 0.066, oak)
      for (let i = -6; i <= 6; i++) k.box(i * 0.114, 0.617, -0.253, 0.061, 0.41, 0.048, oak)
    })
  )
  const [x, z] = table
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.cyl(0, 0.732, 0, 0.571, 0.54, 0.066, oak, 14)
      for (let i = 0; i < 4; i++)
        k.at(0, 0, 0, (i * Math.PI) / 2 + 0.214, () => {
          k.box(0, 0.39, 0.283, 0.036, 0.741, 0.067, oak)
          k.box(0, 0.423, 0.766, 0.493, 0.043, 0.423, frame)
          for (const side of [-1, 1]) {
            k.rod(0.217 * side, 0, 0.609, 0.217 * side, 0.892, 1.016, 0.022, frame, 5)
            k.rod(0.217 * side, 0, 0.971, 0.217 * side, 0.429, 0.649, 0.022, frame, 5)
          }
          k.box(0, 0.805, 0.996, 0.477, 0.157, 0.046, frame, -0.27)
        })
    })
  )
  const [u, v] = foldout
  rigid(k, k.ground(u, v), () =>
    k.at(u, 0, v, yaw - 0.084, () => {
      k.box(0, 0.723, 0, 2.743, 0.056, 1.522, frame)
      k.box(0, 0.756, 0, 2.696, 0.012, 1.473, '#3f846d')
      k.box(0, 0.763, 0, 2.713, 0.01, 0.017, frame)
      k.box(0, 0.843, 0, 0.018, 0.155, 1.477, '#5e645b')
      for (const side of [-1, 1])
        for (const t of [-1, 1])
          k.rod(side * 1.04, 0.016, t * 0.647, side * 0.916, 0.733, t * 0.594, 0.026, lead, 6)
    })
  )
}

export default {
  homes: { w179316412: house },
  *paint(k) {
    yield* paintYard(k, yard)
    pave(k, drive, 0.018, 'looseGravel:#b49a74', gravelUV)
    outbuilding(k)
    yield
    gardens(k)
  },
} satisfies Place
