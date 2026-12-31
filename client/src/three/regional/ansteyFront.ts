import type { Kit } from '../kit'
import { climber } from '../climber'
import { panel } from '../wallPanel'
import { sheet, stack, type P3 } from './placeParts'
import { house } from './places/plans/ansteyHall'
import { masonry, roof, red, stone, voussoirs } from './ansteyOutbuildings'
import { rail } from './ansteyRectory'

const tile = 'agedClay:#795e49'
const early = 'brick:#d49c81'
const cream = '#e8ddca'
const glass = ['glass:#3c4548', 'glass:#484c4a', 'glass:#596568']
const centre = (house.entry[0] + house.entry[1]) / 2

// Tall north windows have 9 over 6 panes below and 9 over 9 above.
// The later east extension has lighter frames and brick heads.
function sash(k: Kit, x: number, y: number, w: number, h: number, rows: number, top: number, ashlar = false) {
  const mid = y + h / 2,
    thin = ashlar ? 0.035 : 0.026
  if (ashlar) panel(k, x, mid, 0.018, w + 0.271, h + 0.208, stone)
  else k.box(x, y + h + 0.098, 0.019, w + 0.163, 0.185, 0.051, 'brick:#b88264')
  panel(k, x, mid, 0.033, w + 0.132, h + 0.123, cream)
  panel(k, x, mid, 0.041, w, h, glass[Math.floor(Math.abs(x * 7 + mid)) % 3])
  for (const u of [-1, 1]) panel(k, x + (u * w) / 6, mid, 0.061, thin, h, cream)
  for (let j = 1; j < rows; j++) panel(k, x, y + h * (1 - j / rows), 0.059, w, j === top ? 0.076 : thin, cream)
  k.box(x, y - 0.072, 0.061, w + (ashlar ? 0.348 : 0.227), 0.094, 0.173, stone)
}

// The cap is either segmental or straight-sided. Both the door and the
// central architectural frame project further than a dormer surround.
function pediment(
  k: Kit,
  y: number,
  w: number,
  h: number,
  z: number,
  curve: boolean,
  face: string,
  trim: string
) {
  const n = curve ? 10 : 2
  const edge = (i: number): P3 => {
    const t = (2 * i) / n - 1
    return [(w * t) / 2, y + h * (curve ? 1 - t * t : 1 - Math.abs(t)), z]
  }
  const gauge = w * 0.032
  for (let i = 0; i < n; i++) {
    const a = edge(i),
      b = edge(i + 1)
    sheet(k, [[0, y, z], b, a], face)
    k.rod(...a, ...b, gauge, trim, 4)
  }
  k.box(0, y, z - 0.086, w + 0.119, gauge * 1.343, 0.262, trim)
}

function dormer(k: Kit, x: number, curve: boolean, back = false) {
  k.at(x, 0, back ? -14.788 : -2.535, back ? Math.PI : 0, () => {
    k.box(0, 9.863, -0.853, 1.445, 1.527, 1.732, rail)
    k.at(0, 0, 0.014, 0, () => {
      panel(k, 0, 9.866, 0.024, 1.245, 1.34, cream)
      panel(k, 0, 9.871, 0.03, 1.119, 1.218, 'glass:#586169')
      for (const s of [-1, 1]) {
        panel(k, s * 0.181, 9.871, 0.048, 0.031, 1.218, cream)
        panel(k, 0, 9.871 + s * 0.302, 0.044, 1.119, 0.031, cream)
      }
      panel(k, 0, 9.871, 0.039, 1.119, 0.063, cream)
      pediment(k, 10.609, 1.643, curve ? 0.486 : 0.584, 0.124, curve, '#99948b', cream)
    })
    for (const s of [-1, 1]) {
      const face: P3[] = [
        [s * 0.888, 10.64, 0.167],
        [0, 11.231, 0.147],
        [0, 11.231, -1.883],
        [s * 0.888, 10.64, -1.884],
      ]
      sheet(k, s > 0 ? face.reverse() : face, 'metal:#6a6f70')
    }
  })
}

function ionic(k: Kit, x: number) {
  const base = 0.674,
    high = 7.165
  k.cyl(x, (base + high) / 2, 0.194, 0.19, 0.241, high - base, stone, 12)
  for (const [y, r, h] of [
    [0.718, 0.322, 0.144],
    [0.864, 0.295, 0.108],
    [7.087, 0.244, 0.084],
    [7.226, 0.29, 0.134],
  ])
    k.cyl(x, y, 0.183, r, r, h, stone, 12)
  k.box(x, 7.402, 0.173, 0.739, 0.137, 0.573, stone)
  for (const s of [-1, 1]) {
    k.rod(x + s * 0.237, 7.259, 0.161, x + s * 0.237, 7.259, 0.477, 0.119, stone, 9)
    k.rod(x + s * 0.237, 7.259, 0.474, x + s * 0.237, 7.259, 0.488, 0.051, '#89775f', 8)
  }
  k.box(x, 9.869, 0.009, 0.374, 0.593, 0.382, stone)
  k.box(x, 10.207, 0.009, 0.462, 0.115, 0.474, stone)
  k.cyl(x, 10.436, 0.018, 0.166, 0.109, 0.364, stone, 7)
  k.cyl(x, 10.699, 0.018, 0.027, 0.134, 0.176, '#a68f60', 7)
}

function entrance(k: Kit) {
  const [l, r, , f] = house.entry
  masonry(k, house.entry, 9.997, early)
  k.at(centre, 0, f, 0, () => {
    // Six-panelled private door. A small pool of shade runs under
    // the segmental hood and the larger triangular pediment.
    panel(k, 0, 2.041, 0.017, 1.945, 3.012, stone)
    k.box(0, 2.046, 0.053, 1.452, 2.821, 0.082, 'weatheredOak:#47322f')
    for (const s of [-1, 1]) {
      for (const [y, h] of [
        [1.153, 0.83],
        [2.016, 0.592],
        [2.871, 0.871],
      ]) {
        panel(k, s * 0.329, y, 0.103, 0.544, h, '#261f23')
        panel(k, s * 0.329, y, 0.111, 0.474, h - 0.062, '#413238')
      }
      k.box(s * 0.855, 2.028, 0.126, 0.172, 2.919, 0.239, stone)
      k.box(s * 0.863, 3.518, 0.157, 0.265, 0.213, 0.357, stone)
      ionic(k, s * 1.421)
      for (let i = 0; i < 14; i++)
        k.box(s * ((r - l) / 2 - 0.153), 0.774 + i * 0.552, 0.041, i % 2 ? 0.317 : 0.482, 0.537, 0.088, stone)
    }
    k.box(0.546, 1.829, 0.137, 0.083, 0.079, 0.049, 'metal:#aa8a42')
    pediment(k, 3.649, 2.074, 0.581, 0.246, true, stone, stone)
    sash(k, 0, 5.498, 1.102, 2.285, 6, 3, true)
    k.box(0, 8.217, 0.173, 4.25, 0.169, 0.546, stone)
    pediment(k, 8.376, 4.273, 1.327, 0.474, false, early, stone)
    for (let i = -8; i <= 8; i++) k.box(i * 0.227, 8.366, 0.588, 0.108, 0.112, 0.107, cream)
    k.box(0, 9.996, 0.065, 4.33, 0.131, 0.312, stone)
    for (let i = 0; i < 5; i++) {
      const h = 0.648 - i * 0.143
      k.box(0, h / 2 - 0.126, 0.231 + i * 0.329, 3.523 + 0.094 * i, h + 0.252, 0.358, stone)
    }
  })
}

function north(k: Kit) {
  const [l, j, , f] = house.extension
  const r = house.main[1]
  k.at(0, 0, f, 0, () => {
    for (const [x, w] of [
      [(l + j) / 2, j - l],
      [(j + r) / 2, r - j],
    ]) {
      k.box(x, 0.508, 0.068, w, 0.869, 0.137, x < j ? red : early)
      k.box(x, 0.994, 0.093, w, 0.113, 0.21, stone)
      k.box(x, 4.692, 0.064, w, 0.128, 0.125, x < j ? red : stone)
      k.box(x, 8.34, 0.193, w, 0.171, 0.377, stone)
      k.box(x, 8.579, 0.213, w + 0.075, 0.267, 0.443, rail)
      const n = Math.round(w / 0.404)
      for (let i = 0; i < n; i++) k.box(x + w * ((i + 0.5) / n - 0.5), 8.184, 0.129, 0.145, 0.169, 0.274, stone)
    }
    for (const [edge, s] of [
      [j, 1],
      [r, -1],
    ])
      for (let i = 0; i < 21; i++) {
        const length = i % 2 ? 0.384 : 0.553
        k.box(edge + (s * length) / 2, 1.206 + i * 0.332, 0.037, length, 0.308, 0.076, stone)
      }
    for (const x of [
      -2.833, 0.276, 3.315, 6.364, 10.095, 12.746, 15.379, 17.962, 23.509, 26.245, 28.938, 31.697,
    ]) {
      const original = x > j
      if (x < 4 || original) sash(k, x, 1.551, 1.088, 2.496, original ? 5 : 4, original ? 3 : 2, original)
      sash(k, x, 5.498, 1.088, 2.285, original ? 6 : 4, original ? 3 : 2, original)
    }
    k.cyl(2.393, 4.121, 0.187, 0.067, 0.067, 8.32, cream, 7)
  })
  const [u, v, , front] = house.returnWing
  masonry(k, house.returnWing, 3.511, red)
  roof(k, [u, v, f, 4.176], 3.511, 5.127, red, 1, tile)
  roof(k, [u, v, 3.231, front], 3.511, 4.411, red, 1, tile)
  k.at(u, 0, 0, -Math.PI / 2, () => {
    for (const z of [-0.807, 1.305, 3.238, 5.196, 7.125]) sash(k, z, 0.693, 0.954, 1.857, 4, 2)
  })
  stack(k, 5.117, 2.239, 3.47, 6.138, red, 1)
  entrance(k)
}

function skyline(k: Kit) {
  roof(k, [-4.051, 34.327, -8.951, -2.139], 8.614, 12.339, early, 1, tile)
  roof(k, [-4.051, 7.839, -15.29, -7.524], 8.611, 12.377, red, 1, tile)
  for (const [x, y] of [
    [7.839, 14.249],
    [27.009, 34.327],
  ])
    roof(k, [x, y, -14.972, -4.41], 8.614, 12.313, early, 1, tile)
  k.box(20.629, 8.586, -10.364, 13.101, 0.142, 6.196, rail)
  k.rod(7.859, 8.695, -2.15, 10.516, 12.419, -5.512, 0.084, rail, 5)
  for (const [i, x] of [0.276, 3.315, 6.364, 12.746, 15.379, 17.962, 23.509, 26.245, 28.938].entries())
    dormer(k, x, i % 3 !== 1)
  for (const x of [-0.614, 4.959]) dormer(k, x, false, true)
  // The long groups have drums in a transverse row at the two ends.
  for (const [x, z, start, h, count, side] of [
    [-4.292, -4.437, 3.946, 13.75, 1, 0],
    [-3.584, -5.13, 8.481, 12.946, 1, 0],
    [1.689, -7.538, 10.228, 14.461, 4, 0],
    [5.328, -8.294, 10.161, 13.57, 1, 0],
    [7.12, -9.215, 10.183, 14.621, 4, 1],
    [16.984, -8.776, 8.512, 14.123, 2, 0],
    [23.592, -8.511, 8.527, 14.274, 2, 0],
    [33.698, -8.156, 8.222, 14.273, 3, 1],
  ])
    k.at(x, 0, z, side ? Math.PI / 2 : 0, () => {
      const w = 0.411 * count + 0.372
      k.box(0, (start + h) / 2, 0, w, h - start, 0.873, early)
      for (const y of [h - 0.468, h - 0.083]) k.box(0, y, 0, w + 0.291, 0.166, 1.067, early)
      for (let i = 0; i < count; i++)
        k.cyl(0.416 * (i - (count - 1) / 2), h + 0.269, 0, 0.129, 0.164, 0.562, '#b79068', 8)
    })
}

// South bow of 1909. Each light occupies a tangent of the curve.
// The coping and railing continue across the two storeys of glass.
function gardenBow(k: Kit) {
  const [l, r, b, f] = house.bow
  const radius = f - b,
    sections = 5
  k.at((l + r) / 2, 0, f, Math.PI, () => {
    k.cyl(0, 0.388, 0, radius, radius, 0.931, early, 16)
    k.cyl(0, 8.084, 0, radius + 0.116, radius + 0.087, 0.434, stone, 16)
    const step = Math.PI / sections
    for (let i = -2; i <= 2; i++) {
      const theta = i * step,
        d = radius * Math.cos(step / 2)
      const w = 2 * radius * Math.sin(step / 2)
      k.at(d * Math.sin(theta), 0, d * Math.cos(theta), theta, () => {
        k.box(0, 4.344, -0.156, w + 0.042, 7.176, 0.312, cream)
        for (const y of [1.071, 5.581]) sash(k, 0, y, w - 0.169, y > 2 ? 2.062 : 2.563, 5, 2, true)
        k.box(0, 4.446, 0.073, w + 0.049, 0.155, 0.131, stone)
        k.box(0, 9.349, 0.027, w + 0.041, 0.063, 0.051, rail)
        climber(
          k,
          [
            [-0.622, 4.134],
            [0, 4.495],
            [0.617, 4.313],
          ],
          true
        )
        climber(k, [
          [-0.556, 0.854],
          [0, 0.986],
          [0.577, 0.837],
        ])
        if (Math.abs(i) === 1)
          climber(
            k,
            [
              [0.417, 0.473],
              [0.338, 1.839],
              [0.574, 2.312],
              [0.426, 4.265],
            ],
            true
          )
        for (let i = 0; i < 7; i++) k.box((i / 7 - 0.5) * w, 8.836, 0.031, 0.026, 1.077, 0.026, rail)
      })
    }
  })
}

function garden(k: Kit) {
  const { east, west, extension, main } = house
  for (const [section, pair] of [
    [east, [9.751, 12.731]],
    [west, [29.311, 32.041]],
    [extension, [-1.689, 1.94, 5.551]],
  ] as const) {
    const [l, r, z] = section
    k.at(0, 0, z, Math.PI, () => {
      for (const x of pair) {
        sash(k, -x, 1.482, 1.167, 2.515, 5, 2)
        sash(k, -x, 5.528, 1.167, 2.104, 5, 2)
      }
      k.box(-(l + r) / 2, 4.711, 0.052, r - l, 0.142, 0.145, early)
      k.box(-(l + r) / 2, 8.311, 0.152, r - l + 0.161, 0.297, 0.324, cream)
    })
  }
  k.at(0, 0, main[2], Math.PI, () => {
    for (const x of [16.032, 18.071, 23.269, 26.116]) {
      if (x > 16.05) sash(k, -x, 1.116, 1.044, 2.531, 5, 2)
      sash(k, -x, 5.526, 1.042, 2.113, 5, 2)
    }
    k.at(-16.032, 0, 0.029, 0, () => {
      k.box(0, 1.716, 0.029, 1.387, 2.653, 0.079, 'weatheredOak:#805d3d')
      panel(k, 0, 2.251, 0.073, 1.029, 1.299, 'glass:#44514d')
      panel(k, 0, 2.251, 0.079, 0.034, 1.299, '#60442d')
      for (const y of [2.033, 2.472]) panel(k, 0, y, 0.081, 1.029, 0.034, '#60442d')
      k.rod(0, 3.031, 0, 0, 3.031, 0.069, 0.636, 'glass:#465054', 16)
      voussoirs(k, 0, 3.031, 0.641, 0.186, 0.121, Math.PI, stone)
      pediment(k, 3.904, 2.357, 0.631, 0.278, false, stone, stone)
      for (const s of [-1, 1]) k.box(s * 0.824, 2.154, 0.077, 0.256, 3.536, 0.201, stone)
      for (let j = 0; j < 3; j++)
        k.box(0, 0.138 - 0.061 * j, 0.251 + 0.319 * j, 2.719, 0.502 - 0.122 * j, 0.371, stone)
    })
    for (const [l, r] of [
      [east[1], house.bow[0]],
      [house.bow[1], west[0]],
    ]) {
      k.box(-(l + r) / 2, 9.349, 0.027, r - l + 0.041, 0.063, 0.051, rail)
      const n = Math.ceil((r - l) / 0.164)
      for (let j = 0; j <= n; j++) k.box(-l - ((r - l) * j) / n, 8.978, 0.031, 0.026, 0.824, 0.026, rail)
      climber(
        k,
        [
          [-l, 4.267],
          [-l - 1.538, 4.513],
          [-r + 0.821, 4.179],
          [-r, 4.311],
        ],
        true
      )
    }
    for (const x of [-24.621, -17.172]) {
      climber(
        k,
        [
          [x, 0.229],
          [x - 0.374, 1.321],
          [x + 0.342, 2.419],
          [x, 4.136],
          [x - 1.672, 4.859],
          [x - 2.564, 4.296],
        ],
        true
      )
      climber(k, [
        [x + 0.023, 1.673],
        [x + 0.472, 3.852],
        [x, 5.232],
        [x + 0.291, 6.771],
        [x - 0.07, 7.917],
      ])
    }
  })
  gardenBow(k)
}

export function ansteyFront(k: Kit) {
  const { main, east, west, extension } = house
  for (const section of [main, east, west]) masonry(k, section, 8.614, early)
  masonry(k, extension, 8.614, red)
  north(k)
  skyline(k)
  garden(k)
  k.at(main[1], 0, 0, Math.PI / 2, () => {
    for (const z of [4.347, 8.862, 12.374]) for (const y of [1.599, 5.498]) sash(k, z, y, 1.091, 2.238, 5, 2)
    k.box(8.319, 4.737, 0.069, 12.829, 0.121, 0.142, stone)
    k.box(8.156, 5.079, 0.312, 1.297, 10.897, 0.711, early)
  })
}
