import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { glazed, sheet, type P3 } from './placeParts'
import { masonry, roof, stone, voussoirs } from './ansteyOutbuildings'
import { gault, rail } from './ansteyRectory'
import { gatehouse } from './places/plans/ansteyHall'

const red = 'brick:#edac8a'
const cream = '#ede6d3'
const dark = 'metal:#3a3633'
const clay = 'agedClay:#837863'
const low = 4.831
const face = gatehouse.left[3]
const west = gatehouse.rear[1]

function casement(k: Kit, x: number, y: number, pair = false) {
  const width = pair ? 1.846 : 1.091,
    h = pair ? 1.496 : 1.621
  const n = pair ? 2 : 1
  for (let i = 0; i < n; i++) {
    const at = x + 0.821 * (i - (n - 1) / 2)
    panel(k, at, y + h / 2, 0.006, 0.902, h, gault)
    glazed(k, at, y + 0.052, 0.613, h - 0.058, {
      frame: cream,
      glass: 'glass:#566067',
      lights: 1,
      transom: 0.542,
      sill: '',
    })
    panel(k, at, y + h / 2, 0.114, 0.027, h - 0.043, cream)
    for (const s of [-1, 1]) panel(k, at, y + h / 2 + s * 0.298, 0.114, 0.61, 0.025, cream)
  }
  k.box(x, y - 0.021, 0.078, width, 0.12, 0.171, stone)
  k.box(x, y + h + 0.09, 0.065, width, 0.165, 0.15, stone)
  voussoirs(k, x, y + h - 0.83 * width, width, 0.194, 0.028, 1.237, gault, red)
}

function floret(k: Kit, x: number, y: number, z: number, r: number) {
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI * i) / 3,
      dx = r * Math.cos(a),
      dy = r * Math.sin(a)
    const tip: P3 = [x + dx, y + dy, z + 0.022]
    const centre: P3 = [x, y, z + 0.046]
    const u = x + dx * 0.64,
      v = y + dy * 0.64
    // Shallow carved petals catch the light against the timber.
    k.tri(centre, [u + dy * 0.257, v - dx * 0.257, z], tip, '#b59d7b')
    k.tri(centre, tip, [u - dy * 0.257, v + dx * 0.257, z], '#c4ad8c')
  }
  k.rod(x, y, z, x, y, z + 0.062, 0.044, cream, 7)
}

// A small hip clips each gable. The trefoil runs inside the two
// white verge boards, with the flowers fixed to the timber itself.
function gable(k: Kit) {
  const e = low - 0.023
  const w = 2.893,
    t = 7.519
  sheet(
    k,
    [
      [-w, e, 0],
      [w, e, 0],
      [0.813, t, 0],
      [-0.813, t, 0],
    ],
    red
  )
  for (const s of [-1, 1]) {
    const edge: P3[] = [
      [s * w, e, -4.091],
      [s * w, e, 0.251],
      [s * 0.813, t, 0.251],
      [0, 8.33, -0.793],
      [0, 8.33, -4.091],
    ]
    sheet(k, s > 0 ? edge.reverse() : edge, clay)
    const shape = [
      [0, t, 7.144],
      [0.589, t, 7.058],
      [0.874, 7.444, 6.963],
      [1.37, 6.823, 6.409],
      [1.546, 6.588, 6.271],
      [2.31, 5.615, 5.377],
      [2.661, 5.165, 4.769],
      [w, 4.862, 4.643],
    ]
    for (let i = 1; i < shape.length; i++) {
      const [a, top, bottom] = shape[i - 1],
        [b, peak, foot] = shape[i]
      const front: P3[] = [
        [s * a, bottom, 0.265],
        [s * b, foot, 0.265],
        [s * b, peak, 0.265],
        [s * a, top, 0.265],
      ]
      sheet(k, s > 0 ? front : front.reverse(), cream)
      k.rod(s * a, top, 0.259, s * b, peak, 0.259, 0.043, rail, 4)
    }
    for (const [x, y] of [
      [0.767, 7.226],
      [1.649, 6.266],
      [2.611, 4.995],
    ])
      floret(k, s * x, y, 0.284, 0.104)
  }
  sheet(
    k,
    [
      [-0.813, t, 0.251],
      [0.813, t, 0.251],
      [0, 8.33, -0.793],
    ],
    clay
  )
  casement(k, 0, 4.342, true)
}

function shield(k: Kit) {
  const x = 1.549,
    y = 3.799
  k.rod(x, y, 0.016, x, y, 0.064, 0.453, '#65573f', 18)
  voussoirs(k, x, y, 0.488, 0.164, 0.021, Math.PI, stone, red)
  voussoirs(k, x, y, 0.361, 0.108, 0.116, 2 * Math.PI, stone)
  for (const [u, v] of [
    [0, 0.193],
    [-0.167, -0.083],
    [0.167, -0.083],
  ])
    floret(k, x + u, y + v, 0.136, 0.143)
  sheet(
    k,
    [
      [x, y - 0.255, 0.207],
      [x + 0.239, y + 0.188, 0.207],
      [x - 0.239, y + 0.188, 0.207],
    ],
    stone
  )
  k.sign(x, y + 0.023, 0.224, 0.279, 0.106, '1865', 'transparent', '#514936', 0, { border: false })
}

// There are two genuine openings through the front wall. Their tiles,
// soffits and a closed door are visible past the garden gate.
function porch(k: Kit) {
  const [l, r] = gatehouse.railing
  const rear = gatehouse.rear[3]
  const mid = (l + r) / 2,
    rise = 1.966,
    radius = 0.916
  const width = (r - l) / 2
  masonry(k, [l, r, rear, face], low, red, rise + radius)
  masonry(k, [l, r, rear, face], 0.164, '#894636')
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 4; j++)
      if ((i + j) % 2)
        k.box(l + 0.287 + i * 0.519, 0.175, rear + 0.271 + j * 0.517, 0.497, 0.021, 0.489, '#40372f')
  k.at(0, 0, rear, 0, () => {
    // The recessed wall sits two metres back under a tiled soffit.
    panel(k, mid, 1.473, 0.011, r - l, 2.805, 'brick:#754b3e')
    k.box(2.296, 1.232, 0.053, 1.188, 2.341, 0.08, '#41372e')
    glazed(k, 0.327, 0.91, 1.344, 1.493, {
      frame: '#65594c',
      glass: 'glass:#302e2b',
      lights: 2,
      transom: 0.49,
      sill: 'honedStone:#786652',
    })
  })
  k.at(0, 0, face, 0, () => {
    for (const x of [l + width / 2, r - width / 2]) {
      const depth = 0.382
      const p = (i: number, z: number): P3 => [
        x - radius * Math.cos((i * Math.PI) / 16),
        rise + radius * Math.sin((i * Math.PI) / 16),
        z,
      ]
      for (let i = 0; i < 16; i++) {
        const a = p(i, 0),
          b = p(i + 1, 0)
        sheet(k, [a, b, [b[0], rise + radius, 0], [a[0], rise + radius, 0]], red)
        sheet(k, [b, a, p(i, -depth), p(i + 1, -depth)], stone)
      }
      voussoirs(k, x, rise, radius, 0.233, 0.039, Math.PI, gault, red)
    }
    for (const side of [-1, 1]) k.box(mid + side * (width - 0.073), rise / 2, -0.191, 0.15, rise, 0.382, red)
    k.cyl(mid, rise / 2, -0.153, 0.122, 0.168, rise, stone, 11)
    for (const [y, w, h] of [
      [0.311, 0.394, 0.342],
      [1.861, 0.414, 0.213],
      [2.004, 0.46, 0.115],
    ])
      k.box(mid, y, -0.145, w, h, 0.437, stone)
    floret(k, mid, 1.843, 0.092, 0.123)
    shield(k)
  })
}

function pier(k: Kit, x: number, h: number, width: number) {
  k.box(x, h / 2 - 0.163, 0, width, h + 0.221, width, red)
  for (const y of [h - 0.932, h - 0.553]) k.box(x, y, 0, width + 0.021, 0.113, width + 0.021, gault)
  k.box(x, h - 0.216, 0, width + 0.143, 0.094, width + 0.143, stone)
  k.box(x, h - 0.093, 0, width + 0.069, 0.148, width + 0.069, stone)
  k.box(x, h + 0.009, 0, width + 0.184, 0.071, width + 0.184, 'honedStone:#9a917e')
}

function gardenGate(k: Kit) {
  const [l, r] = gatehouse.railing
  const mid = (l + r) / 2
  k.at(0, 0, face + 0.069, 0, () => {
    k.box((mid - 2.693) / 2, 0.253, 0, mid + 2.693, 0.864, 0.241, red)
    k.box((mid - 2.693) / 2, 0.733, 0, mid + 2.693, 0.162, 0.268, stone)
    for (const x of [-2.693, mid, r - 0.174]) pier(k, x, 1.996, 0.361)
    for (let i = 0; i < 12; i++) k.box(mid + 0.284 + i * 0.133, 0.936, 0, 0.023, 1.619, 0.023, dark)
    for (const y of [0.162, 0.594, 1.509]) k.box(mid + 0.972, y, 0, 1.631, 0.032, 0.044, dark)
    for (const y of [1.409, 1.696]) k.box(-0.616, y, 0, 3.849, 0.027, 0.033, dark)
    floret(k, mid + 0.997, 1.111, 0.071, 0.179)
  })
}

// The service door and the two stone-capped piers vary in height.
// Keep the carriage gates shut. The through drive uses the passage
// in the clock stable well south of the lodge.
function yardGate(k: Kit) {
  const { door, eastPier, westPier, leaves } = gatehouse
  const [l, r, , f] = leaves
  masonry(k, door, 2.871, red)
  k.at(5.662, 0, door[3], 0, () => {
    k.box(0, 1.179, 0.027, 1.104, 2.47, 0.062, 'weatheredOak:#878571')
    k.rod(0, 1.858, 0, 0, 1.858, 0.07, 0.564, 'weatheredOak:#878571', 15)
    voussoirs(k, 0, 1.858, 0.582, 0.189, 0.094, Math.PI, gault, red)
    for (const s of [-1, 1]) k.box(s * 0.638, 0.889, 0.031, 0.157, 1.899, 0.111, gault)
    k.box(0.196, 2.903, -0.16, 2.854, 0.103, 0.478, stone)
  })
  for (const [u, v, a, c] of [eastPier, westPier])
    k.at((u + v) / 2, 0, (a + c) / 2, 0, () => pier(k, 0, 3.445, v - u))
  const wood = 'weatheredOak:#526150'
  masonry(k, leaves, 2.488, wood)
  const width = (r - l) / 2
  for (let i = 0; i < 2; i++) {
    k.at(l + (i + 0.5) * width, 0, f, 0, () => {
      for (let j = 0; j < 9; j++) panel(k, width * ((j + 0.5) / 9 - 0.5), 1.24, 0.019, 0.017, 2.421, '#30392f')
      for (const y of [0.118, 1.016, 2.389]) k.box(0, y, 0.051, width - 0.046, 0.109, 0.074, wood)
      k.rod(
        (i ? 1 : -1) * (width / 2 - 0.102),
        0.177,
        0.055,
        (i ? -1 : 1) * (width / 2 - 0.102),
        2.338,
        0.055,
        0.073,
        wood,
        4
      )
    })
  }
}

// The north and west gables break the eaves. A complete hip would
// carry two gutters across the first-floor casements.
function lodgeRoof(k: Kit) {
  const east = gatehouse.left[0],
    south = gatehouse.rear[2]
  const a: P3 = [east, low, face],
    b: P3 = [west, low, face],
    c: P3 = [west, low, south],
    d: P3 = [east, low, south]
  const u: P3 = [-0.607, 8.327, -4.792],
    v: P3 = [0.937, 8.327, -4.792]
  for (const side of [
    [a, b, v, u],
    [b, c, v],
    [c, d, u, v],
    [d, a, u],
  ])
    sheet(k, side, clay)
  for (const [l, r, z, s] of [
    [2.272, west, face, 1],
    [east, west, south, -1],
  ]) {
    k.box((l + r) / 2, low - 0.093, z + s * 0.068, r - l, 0.146, 0.227, rail)
    k.rod(l, low - 0.064, z + s * 0.214, r, low - 0.064, z + s * 0.214, 0.071, dark, 6)
  }
  k.box(east - 0.021, low - 0.067, (south + face) / 2, 0.182, 0.151, face - south, rail)
}

export function lodgeHouse(k: Kit) {
  const { left, rear, end, south } = gatehouse
  for (const section of [left, rear, end]) masonry(k, section, low, red)
  lodgeRoof(k)
  porch(k)
  k.at(0, 0, face, 0, () => {
    casement(k, -1.967, 1.379)
    k.at(-0.603, 0, 0.019, 0, () => gable(k))
    for (const [a, b] of [
      [-3.564, -0.722],
      [3.514, west],
    ])
      k.box((a + b) / 2, 0.247, 0.021, b - a, 0.543, 0.084, gault)
    k.box(0.42, 3.301, 0.029, 7.964, 0.058, 0.091, gault)
    for (let i = 0; i < 12; i++)
      k.box(west - 0.111, 0.211 + i * 0.394, 0.019, i % 2 ? 0.221 : 0.357, 0.181, 0.049, gault)
  })
  k.at(west, 0, -4.713, Math.PI / 2, () => {
    gable(k)
    casement(k, 1.338, 0.922, true)
    k.box(-1.284, 1.053, 0.029, 1.517, 2.256, 0.068, 'weatheredOak:#575440')
    voussoirs(k, -1.284, 1.842, 0.797, 0.15, 0.113, Math.PI, stone, red)
  })
  k.at(0, 0, rear[2], Math.PI, () => casement(k, -2.218, 0.973, true))
  masonry(k, south, 2.428, gault)
  roof(k, south, 2.428, 4.322, gault, 0.574)
  k.at(south[1], 0, -10.996, Math.PI / 2, () => {
    for (const x of [-1.941, 1.914])
      glazed(k, x, 0.812, 0.819, 1.267, { lights: 2, frame: cream, transom: 0.525 })
    k.box(0, 1.008, 0.044, 0.996, 2.157, 0.093, 'weatheredOak:#585646')
    k.box(0, 2.123, 0.039, 1.263, 0.145, 0.119, stone)
  })
  for (const x of [-0.461, 0.095, 0.652]) {
    k.box(x, 8.818, -4.816, 0.465, 2.354, 0.528, red)
    k.box(x, 9.906, -4.816, 0.533, 0.155, 0.611, stone)
    k.box(x, 10.141, -4.816, 0.564, 0.306, 0.668, red)
  }
  gardenGate(k)
  yardGate(k)
}
