import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, type P3 } from './placeParts'
import type { swings } from './places/plans/grantchesterRec'

// Equipment profiles from Grantchester Village's November 2024 gallery.
// https://grantchester.org.uk/recreation-ground-2/ See grantchesterRec
// for the matching mats, clearances and the separate garden boundaries.
const chrome = 'metal:#c3c7ca'
const ash = 'matte:#9d7348'
const oak = 'matte:#775238'
const dark = 'matte:#343841'
const lime = 'enamel:#afce77'
const green = 'enamel:#57802c'
const yellow = 'enamel:#e9b62a'
const both = [-1, 1]

// A level lip, a curved run and a short flat exit, flanged on both sides.
// Local Z is downhill. The wider polished chute has a reverse curve halfway.
function chute(k: Kit, run: Vec2[], half: number, silver: boolean) {
  const floor = silver ? 'metal:#e0dedb' : 'matte:#303539'
  for (let i = 1; i < run.length; i++) {
    const [z, y] = run[i - 1],
      [b, a] = run[i]
    sheet(
      k,
      [
        [-half, y, z],
        [-half, a, b],
        [half, a, b],
        [half, y, z],
      ],
      floor
    )
    for (const side of both) {
      const x = side * half
      const h = i === run.length - 1 ? 0.025 : 0.14
      const rim: P3[] = [
        [x, y - 0.044, z],
        [x, a - 0.044, b],
        [x, a + h, b],
        [x, y + 0.14, z],
      ]
      sheet(k, side > 0 ? rim.reverse() : rim, silver ? 'metal:#868a8e' : dark)
      if (silver) {
        const inner = rim.map(([p, h, z]): P3 => [p - 0.024 * side, h, z])
        sheet(k, inner.reverse(), 'metal:#73777a')
      }
      k.rod(x, y + 0.14, z, x, a + h, b, 0.015, silver ? chrome : dark, 5)
    }
  }
  const [z, h] = run[run.length - 1]
  k.rod(-half, h, z, half, h, z, 0.038, silver ? chrome : dark, 8)
  for (const s of both) k.rod(half * 0.72 * s, h, z - 0.11, half * 0.72 * s, -0.06, z - 0.11, 0.031, dark, 5)
}

// A clear crawl tube. The open annular ends, inner lining and dark seams
// stay visible through the frame from either the lawn or the steps.
function tube(k: Kit) {
  const point = (i: number, z: number, r: number): P3 => [
    -0.31 + r * Math.cos((i * Math.PI) / 8),
    0.357 + r * Math.sin((i * Math.PI) / 8),
    z,
  ]
  for (let i = 0; i < 16; i++) {
    for (const d of both) {
      const z = 0.657 * d
      const rim = [point(i, z, 0.251), point(i, z, 0.29), point(i + 1, z, 0.29), point(i + 1, z, 0.251)]
      sheet(k, d > 0 ? rim : rim.reverse(), chrome)
      const corner = (j: number) =>
        point(
          j,
          z,
          0.306 / Math.max(Math.abs(Math.sin((j * Math.PI) / 8)), Math.abs(Math.cos((j * Math.PI) / 8)))
        )
      sheet(k, [point(i, z, 0.29), corner(i), corner(i + 1), point(i + 1, z, 0.29)], dark)
    }
    const sleeve = (r: number) => [
      point(i, -0.657, r),
      point(i + 1, -0.657, r),
      point(i + 1, 0.657, r),
      point(i, 0.657, r),
    ]
    sheet(k, sleeve(0.279), chrome)
    if (i % 2 === 0) {
      for (const s of both) k.cyl(...point(i, s * 0.658, 0.302), 0.008, 0.008, 0.011, chrome, 5, Math.PI / 2)
    }
    sheet(k, sleeve(0.251).reverse(), 'metal:#797b7c')
  }
}

export function toddlerTower(k: Kit) {
  for (const side of both) {
    for (const end of both) {
      k.box(side * 0.617, 1.006, end * 0.606, 0.072, 1.962, 0.073, oak)
      k.box(side * 0.617, 0.034, end * 0.606, 0.061, 0.176, 0.06, chrome)
    }
    // Through slots in the green side panels.
    const x = side * 0.618
    for (const y of [1.226, 1.811]) k.box(x, y, 0, 0.036, 0.208, 1.16, green)
    for (let i = -2; i <= 2; i++) k.box(x, 1.52, i * 0.248, 0.034, 0.384, 0.171, green)
    const u = side * 0.721,
      z = side * 0.469
    const red = 'enamel:#b42c24'
    k.rod(u, 0, z, u, 0.87, z, 0.024, red, 6)
    k.rod(u, 0.87, z, side * 0.853, 0.919, z, 0.026, red, 6)
    k.cyl(side * 0.929, 0.89, z, 0.088, 0.024, 0.18, red, 10, 0, 0, -side * 1.98)
    k.cyl(side * 1.013, 0.852, z, 0.066, 0.069, 0.008, '#56241b', 10, 0, 0, -side * 1.98)
    const hand = 0.31 + side * 0.224
    k.rod(hand, 1.08, 0.62, hand, 1.47, 0.62, 0.017, chrome, 6)
    for (const y of [1.08, 1.47]) k.rod(hand, y, 0.62, hand, y, 0.54, 0.017, chrome, 6)
    k.rod(hand, 0.062, 1.24, hand, 0.975, 0.641, 0.037, dark, 5)
  }
  k.box(0, 0.948, 0, 1.19, 0.061, 1.23, dark)
  k.box(-0.31, 1.617, 0.609, 0.584, 0.591, 0.042, 'enamel:#ecebe0')
  for (const x of [-0.542, -0.079])
    for (const y of [1.38, 1.86]) k.cyl(x, y, 0.634, 0.013, 0.013, 0.014, dark, 6, Math.PI / 2)
  k.box(0.31, 1.55, -0.609, 0.574, 0.724, 0.037, green)
  for (const s of both) k.box(0, 1.475, s * 0.606, 0.056, 1.01, 0.062, oak)
  for (let j = 1; j <= 5; j++) {
    const y = 0.159 * j,
      z = 1.306 - 0.106 * j
    k.box(0.314, y, z, 0.424, 0.067, 0.115, chrome)
    k.box(0.314, y - 0.012, z + 0.058, 0.42, 0.009, 0.004, '#60666a')
  }
  tube(k)
  k.at(-0.29, 0, -0.63, Math.PI, () =>
    chute(
      k,
      [
        [0, 0.965],
        [0.23, 0.91],
        [0.54, 0.635],
        [0.86, 0.309],
        [1.16, 0.153],
        [1.53, 0.148],
      ],
      0.242,
      false
    )
  )

  // Low black pyramid with bright corner strips, apex and telescope.
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      const top: P3 = [0, 3.014, 0],
        l: P3 = [-0.728, 1.945, 0.728],
        r: P3 = [0.728, 1.945, 0.728]
      k.tri(l, r, top, dark)
      k.tri([-0.123, 2.837, 0.124], [0.123, 2.837, 0.124], [0, 3.019, 0], yellow)
      k.rod(...l, -0.112, 2.86, 0.112, 0.017, chrome, 4)
    })
  k.rod(0.002, 1.951, 0.734, 0.002, 2.861, 0.121, 0.015, chrome, 4)
  k.cyl(-0.393, 2.202, 0.566, 0.191, 0.19, 0.023, '#283522', 10, 0.978)
  k.rod(-0.488, 2.238, 0.548, -0.498, 2.159, 0.816, 0.056, '#182025', 8)
  k.rod(-0.498, 2.159, 0.816, -0.5, 2.156, 0.829, 0.043, '#294238', 8)
}

export function pirateBoat(k: Kit) {
  const sidewall = 'matte:#503825',
    rim = '#d5bb82'
  for (const side of both) {
    const x = side * 0.46
    for (const sign of both) {
      k.box(x, 0.22, sign * 0.717, 0.047, 0.365, 1.18, sidewall)
      k.box(x, 0.052, sign * 0.714, 0.052, 0.081, 1.19, 'enamel:#295989')
      for (let j = 0; j < 7; j++) {
        const z = sign * (0.129 + j * 0.163)
        k.rod(x + side * 0.029, 0.082, z, x + side * 0.029, 0.113, z + 0.078 * sign, 0.017, 'enamel:#80b4c9', 4)
        k.rod(
          x + side * 0.029,
          0.113,
          z + sign * 0.078,
          x + side * 0.029,
          0.082,
          z + sign * 0.163,
          0.017,
          'enamel:#80b4c9',
          4
        )
      }
      for (const y of [0.159, 0.273, 0.386]) k.box(x + side * 0.024, y, sign * 0.711, 0.006, 0.009, 1.175, rim)
      k.cyl(side * 0.494, 0.268, sign * 1.057, 0.108, 0.108, 0.014, rim, 12, 0, 0, Math.PI / 2)
      k.cyl(side * 0.503, 0.268, sign * 1.057, 0.087, 0.087, 0.009, '#292520', 12, 0, 0, Math.PI / 2)
    }
    k.box(0, 0.38, side * 0.75, 0.89, 0.053, 0.42, 'matte:#a86c40')
    k.box(0, 0.198, side * 1.27, 0.89, 0.37, 0.036, sidewall)
  }
  k.box(0, 0.078, 0, 0.934, 0.117, 2.517, dark)
  k.rod(0, 0.14, 0, 0, 1.475, 0, 0.041, '#3c3931', 7)
  k.box(0, 1.306, -0.135, 0.045, 0.263, 0.266, '#29292c')
}

// The roofed frame has a rope ladder facing west, a sand-coloured panel
// wall and a pair of stainless rings looking towards the slide.
function rail(k: Kit, x: number, z: number, deck: number) {
  k.box(x, deck + 0.407, z, 0.049, 0.469, 0.215, 'enamel:#ced2cd')
  const d = Math.sign(z)
  k.rod(x, deck + 0.169, z + d * 0.155, x, deck + 0.624, z + d * 0.155, 0.018, chrome, 6)
  for (const h of [0.166, 0.618]) k.rod(x, deck + h, z + d * 0.155, x, deck + h, z - d * 0.11, 0.018, chrome, 6)
}

function parapet(k: Kit, x: number, z: number, deck: number, span: number) {
  for (let j = 0; j < 6; j++) k.box(x, deck + 0.158 + 0.111 * j, z, 0.055, 0.107, span, ash)
}

export function adventureTower(k: Kit) {
  const height = 1.29
  for (const a of [-0.676, 0.676]) {
    k.rod(a, -0.085, 0, a, 3.22, 0, 0.059, oak, 7)
    for (const b of [-0.684, 0.684]) k.rod(a, -0.11, b, a, 2.87, b, 0.059, oak, 7)
    for (const b of [-0.503, 0.503]) rail(k, a, b, height)
  }
  for (const side of both) {
    const z = side * 0.821
    const edge: P3[] = [
      [-0.79, 2.848, z],
      [0.79, 2.848, z],
      [0.79, 3.24, 0],
      [-0.79, 3.24, 0],
    ]
    sheet(k, side > 0 ? edge : edge.reverse(), dark)
    k.rod(-0.79, 2.84, z, 0.79, 2.84, z, 0.041, dark, 5)
    k.rod(-0.79, 3.236, 0, -0.79, 2.84, z, 0.043, dark, 5)
  }
  k.box(0, height - 0.067, 0, 1.43, 0.13, 1.453, ash)
  k.box(0.335, 0.574, 0.615, 0.635, 1.23, 0.069, '#1d1c1a')
  for (let j = 0; j < 3; j++)
    k.rod(0.035, 0.217 + 0.378 * j, 0.677, 0.672, 0.217 + 0.378 * j, 0.677, 0.02, chrome, 6)
  for (const side of both) {
    const z = side * 0.684
    k.rod(0, 0, z, 0, 2.87, z, 0.057, oak, 7)
    rail(k, -0.04, z, height)
  }
  parapet(k, -0.697, -0.34, height, 0.6)
  for (let i = 0; i < 3; i++) {
    const z = -0.663 + i * 0.318
    k.rod(-1.38, 0.049, z, -0.69, height, z, 0.013, '#252627', 4)
  }
  for (let i = 1; i < 6; i++) {
    const x = -1.38 + i * 0.115
    k.rod(x, i * 0.21, -0.676, x, i * 0.21, 0, 0.014, '#252627', 4)
  }
  for (let i = 0; i < 3; i++) k.rod(0.69, 0.4 * i + 0.18, 0, 0.69, 0.4 * i + 0.18, 0.677, 0.024, chrome, 6)
}

// Raised timber decks and the bowed bridge across the grass bank.
// The base of each post starts in a steel shoe partway up the slope.
export function doubleSlide(k: Kit) {
  const stages = [
    [-3.64, -2.8, 1.61, 0.26],
    [-2.51, -0.82, 1.89, 0.74],
    [-0.65, 0.5, 1.914, 1.29],
  ]
  for (const [i, [x, z, h, low]] of stages.entries()) {
    if (i === 2) {
      // Keep the posts either side of the opening, on the slide's axis.
      k.at(x, 0, z, -1.233, () => {
        k.box(0, h - 0.072, -0.334, 1.53, 0.134, 0.79, ash)
        for (const side of both) {
          const a = side * 0.764
          for (const b of [0.041, -0.729]) {
            k.rod(a, low - 0.24, b, a, h + 1.194, b, 0.058, oak, 7)
            k.rod(a, h + 1.19, b, a, h + 1.25, b, 0.062, dark, 6)
          }
          parapet(k, a, -0.341, h, 0.726)
          rail(k, a, 0.14, h)
        }
      })
      continue
    }
    k.box(x, h - 0.063, z, 1.19, 0.125, 1.33, ash)
    for (const side of both) {
      const q = z + 0.619 * side
      for (const u of [-0.54, 0.54]) {
        const top = h + (i === 0 ? 1.096 : 0.987)
        k.rod(x + u, low - 0.36, q, x + u, top, q, 0.059, oak, 7)
        k.rod(x + u, low - 0.51, q, x + u, low + 0.35, q, 0.067, chrome, 7)
        k.rod(x + u, top, q, x + u, top + 0.068, q, 0.062, dark, 7)
      }
    }
    parapet(k, x - 0.55, z, h, 1.15)
    const [u, v, y] = stages[i + 1]
    for (const side of [-0.35, 0.35]) {
      const m = (x + u) / 2 + side,
        n = (z + v) / 2
      const w = (h + y) / 2 - 0.213
      k.rod(x + side, h, z + 0.55, m, w, n, 0.026, '#202228', 5)
      k.rod(m, w, n, u + side, y, v - 0.55, 0.026, '#202228', 5)
    }
  }
  // Hanging rings link the roofed platform to the first landing.
  k.rod(-4.195, 2.819, -4.425, -4.18, 2.717, -3.41, 0.026, chrome, 6)
  for (const z of [-4.24, -3.92, -3.6]) {
    const x = -4.195 + (z + 4.425) * 0.015
    for (const d of both) k.rod(x, 2.819 - (z + 4.425) * 0.1, z, x, 2.44, z + d * 0.091, 0.01, chrome, 4)
    k.rod(x, 2.44, z - 0.091, x, 2.44, z + 0.091, 0.014, chrome, 5)
  }
  k.at(-0.667, 0, 0.494, -1.233, () => {
    chute(
      k,
      [
        [0, 1.937],
        [0.27, 1.876],
        [0.714, 1.549],
        [1.048, 1.405],
        [1.381, 1.318],
        [1.734, 1.146],
        [2.735, 0.517],
        [3.062, 0.371],
        [3.366, 0.289],
        [3.92, 0.269],
      ],
      0.658,
      true
    )
  })
  for (const s of [-0.5, 0.5]) {
    k.rod(1.1 + s, -0.12, 3.52, 1.1 + s, 1.992, 3.52, 0.059, oak, 7)
    k.rod(1.1 + s, 1.933, 3.52, -0.67 + s, 2.238, 1.14, 0.023, chrome, 6)
  }
  for (let i = 0; i < 5; i++) k.rod(0.6, 0.48 + 0.35 * i, 3.52, 1.6, 0.48 + 0.35 * i, 3.52, 0.041, ash, 6)
}

export function climbingRamp(k: Kit) {
  const deck = 1.362
  k.box(0, deck - 0.05, 0, 1.19, 0.101, 1.13, ash)
  for (const x of both) {
    for (const z of both) k.rod(x * 0.549, 0, z * 0.525, x * 0.549, 2.216, z * 0.525, 0.051, oak, 7)
    k.box(x * 0.541, 0.546, 0, 0.051, 1.025, 0.951, ash)
  }
  parapet(k, 0.53, 0, deck, 1)
  const roof: P3[] = [
    [-0.548, 3.25, -0.526],
    [0.548, 3.34, -0.526],
    [0.456, 3.62, 0.472],
  ]
  for (const p of roof) k.rod(p[0], deck, p[2], ...p, 0.04, ash, 7)
  k.tri(roof[0], roof[1], roof[2], 'matte:#cec7ab')

  const point = (a: number): Vec2 => [1.362 * Math.cos(a), 0.542 + 1.073 * Math.sin(a)]
  for (let i = 0; i < 12; i++) {
    const [y, z] = point(i * 0.123),
      [v, b] = point((i + 1) * 0.123)
    sheet(
      k,
      [
        [-0.37, y, z],
        [-0.37, v, b],
        [0.37, v, b],
        [0.37, y, z],
      ],
      i % 2 ? 'matte:#b28459' : ash
    )
    if (i % 3 === 1) k.rod(-0.128, y + 0.021, z + 0.018, 0.128, y + 0.021, z + 0.018, 0.025, dark, 5)
    for (const side of [-0.18, 0.18]) k.rod(-z, y, side, -b, v, side, 0.034, '#373a3d', 5)
  }
  for (const side of [-0.18, 0.18]) {
    k.rod(side, -0.05, 1.61, side, 0.216, 1.61, 0.025, chrome, 6)
    k.rod(-1.61, -0.05, side, -1.61, 0.215, side, 0.026, chrome, 6)
    k.rod(0.54, 1.168, side, 1.506, 1.168, side, 0.026, chrome, 6)
    k.rod(1.506, 1.168, side, 1.761, 0.792, side, 0.026, chrome, 6)
    k.rod(1.761, 0.792, side, 1.761, 0.02, side, 0.026, chrome, 6)
  }
}

// Lime post-and-chain frames, plus the timber nest under the trees. The
// front and back ends of the single swing each have a third, splayed leg.
export function swingFrame(k: Kit, { kind, span, high, spread }: (typeof swings)[number]) {
  const nest = kind === 'basket',
    single = kind === 'single'
  const colour = nest ? 'matte:#938463' : lime
  const r = nest ? 0.074 : single ? 0.024 : 0.026
  k.rod(-span / 2 - r, high, 0, span / 2 + r, high, 0, r, colour, 8)
  for (const s of both) {
    const x = (s * span) / 2
    if (single) k.rod(x, high, 0, x + s * 0.748, -0.053, 0, r, lime, 6)
    if (kind === 'cradle') {
      k.rod(x, high, 0, x + s * 0.086, high - 0.693, 0, r, lime, 6)
      for (const z of [-1, -0.33, 0.33, 1])
        k.rod(x + s * 0.086, high - 0.693, 0, x + s * 0.146, 0, z * spread, 0.021, lime, 6)
    } else for (const z of both) k.rod(x, high, 0, x, -0.078, z * spread, r, colour, 7)
  }
  const seats = kind === 'cradle' ? [-0.51, 0.51] : [0]
  for (const x of seats) {
    const half = nest ? 0.46 : 0.133
    for (const s of both) {
      k.rod(x + s * (half + 0.084), high, 0, x + s * half, 0.571, 0, 0.006, chrome, 4)
      for (const t of both)
        k.rod(x + s * half, 0.576, 0, x + s * half, 0.449, t * (nest ? 0.272 : 0.101), 0.007, chrome, 4)
    }
    if (nest) {
      k.cyl(x, 0.409, 0, 0.56, 0.514, 0.078, 'enamel:#335b75', 16)
      k.cyl(x, 0.456, 0, 0.49, 0.489, 0.015, 'matte:#272c31', 16)
    } else k.box(x, 0.445, 0, 0.412, 0.037, single ? 0.22 : 0.31, '#272832')
    if (kind === 'cradle')
      for (const side of both) {
        k.box(x + side * 0.196, 0.552, 0, 0.044, 0.184, 0.305, dark)
        k.box(x, 0.617, side * 0.15, 0.392, 0.048, 0.035, dark)
      }
  }
}

export function roundPlatform(k: Kit) {
  // A flush aluminium base with an open sector to board from the lawn.
  k.cyl(0, 0.006, 0, 1.027, 1.026, 0.047, dark, 24)
  k.cyl(0, 0.031, 0, 0.991, 0.99, 0.009, yellow, 24)
  k.cyl(0, 0.037, 0, 0.952, 0.952, 0.01, 'metal:#bbbcb5', 24)
  const pt = (i: number, h: number): P3 => [
    0.83 * Math.cos((i * Math.PI) / 12),
    h,
    0.83 * Math.sin((i * Math.PI) / 12),
  ]
  for (let i = 9; i < 27; i++) {
    k.rod(...pt(i, 0.841), ...pt(i + 1, 0.841), 0.021, lime, 6)
    if (i % 2 === 1) k.rod(...pt(i, 0.412), ...pt(i + 2, 0.412), 0.018, lime, 5)
  }
  for (const i of [9, 13, 18, 23, 27]) k.rod(...pt(i, 0.041), ...pt(i, 0.841), 0.019, lime, 6)
  for (const a of [13, 23])
    k.at(0, 0, 0, (-a * Math.PI) / 12, () => {
      k.box(0.626, 0.444, 0, 0.325, 0.033, 0.535, dark)
      k.rod(0.468, 0.055, 0, 0.468, 0.445, 0, 0.019, lime, 6)
    })
}

export function exerciseLadder(k: Kit) {
  for (const side of both) {
    const x = 0.464 * side,
      z = 1.72 * side
    for (const t of both) k.box(x, 1.145, t * 1.72, 0.103, 2.415, 0.103, 'enamel:#212429')
    k.box(x, 2.209, 0, 0.075, 0.058, 3.38, lime)
    k.rod(-0.46, 0.258, z, 0.46, 0.258, z, 0.021, lime, 6)
  }
  for (let i = -4; i <= 4; i++) k.rod(-0.464, 2.184, i * 0.356, 0.464, 2.184, i * 0.356, 0.022, lime, 6)
  k.box(-0.523, 1.742, -1.724, 0.01, 0.18, 0.089, '#e0e5d9')
  k.box(-0.53, 1.764, -1.724, 0.007, 0.055, 0.087, '#417890')
}

export function pullUps(k: Kit) {
  for (const side of [-1, 0, 1]) {
    const h = side === 1 ? 1.914 : 2.268,
      x = side * 1.04
    k.box(x, h / 2 - 0.044, 0, 0.103, h + 0.088, 0.103, 'metal:#b0b9b5')
    for (const y of [h - 0.069, h - 0.176]) k.box(x, y, 0.055, 0.017, 0.018, 0.009, dark)
    if (side) k.rod(0, h - 0.099, 0, x, h - 0.099, 0, 0.024, lime, 6)
  }
}
