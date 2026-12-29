import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { stud } from '../regional/boathouseParts'
import { coat, slope, type Point } from '../regional/defrevilleParts'

// Keith Edkins, 20 August 2012, https://www.geograph.org.uk/photo/3095298.
// The vane is estimated from the twin dials. The bird sitting on the date
// bar in this photograph isn't part of the metalwork.
const gilt = '#dbc27a'
const black = 'metal:#28262a'
const sides = [-1, 1]
const dial = '#15171b'

// Stroke the small Arabic figures in the plane of the dial. Using plain
// triangles also keeps the gilding on the two openwork dates see-through.
const digits: Vec2[][] = [
  [
    [3, 0],
    [1, 1],
    [0, 4],
    [0, 6],
    [1, 9],
    [3, 10],
    [5, 9],
    [6, 6],
    [6, 4],
    [5, 1],
    [3, 0],
  ],
  [
    [1, 8],
    [3, 10],
    [3, 0],
  ],
  [
    [0, 8],
    [1, 9.5],
    [3, 10],
    [5, 9.5],
    [6, 8],
    [5, 6],
    [0, 0],
    [6, 0],
  ],
  [
    [0, 9],
    [3, 10],
    [5, 9],
    [5, 7],
    [3, 5.5],
    [5, 5],
    [6, 3],
    [5, 1],
    [3, 0],
    [0, 1],
  ],
  [
    [5, 0],
    [5, 10],
    [0, 3],
    [6, 3],
  ],
  [
    [6, 10],
    [1, 10],
    [0, 5.5],
    [3, 6],
    [5, 5],
    [6, 3],
    [5, 1],
    [3, 0],
    [0, 1],
  ],
  [
    [5, 10],
    [2, 9],
    [0, 6],
    [0, 3],
    [1, 1],
    [3, 0],
    [5, 1],
    [6, 3],
    [5, 5],
    [3, 6],
    [0, 5],
  ],
  [
    [0, 10],
    [6, 10],
    [2, 0],
  ],
  [
    [3, 5],
    [1, 6],
    [0, 8],
    [1, 9.5],
    [3, 10],
    [5, 9.5],
    [6, 8],
    [5, 6],
    [1, 4],
    [0, 2],
    [1, 0.5],
    [3, 0],
    [5, 0.5],
    [6, 2],
    [5, 4],
    [3, 5],
  ],
  [
    [1, 0],
    [4, 1],
    [6, 4],
    [6, 7],
    [5, 9],
    [3, 10],
    [1, 9],
    [0, 7],
    [1, 5],
    [3, 4],
    [6, 5],
  ],
]

function stroke(k: Kit, a: Vec2, b: Vec2, z: number, width: number, tint = gilt) {
  const x = b[0] - a[0],
    y = b[1] - a[1],
    f = width / (2 * Math.hypot(x, y))
  const at = (p: Vec2, s: number): Point => [p[0] - s * y * f, p[1] + s * x * f, z]
  k.tri(at(a, -1), at(b, -1), at(b, 1), tint)
  k.tri(at(a, -1), at(b, 1), at(a, 1), tint)
}

function figures(k: Kit, label: string, x: number, y: number, z: number, height: number, a = 0) {
  const c = (Math.cos(a) * height) / 10,
    s = (Math.sin(a) * height) / 10
  for (const [i, digit] of [...label].entries()) {
    const offset = (i + 0.5 - label.length / 2) * 8.6 - 3
    const p = ([u, v]: Vec2): Vec2 => [x + c * (u + offset) - s * (v - 5), y + s * (u + offset) + c * (v - 5)]
    const path = digits[Number(digit)]
    for (let j = 1; j < path.length; j++) stroke(k, p(path[j - 1]), p(path[j]), z, height * 0.115)
  }
}

function clock(k: Kit) {
  k.cyl(0, 0, 0.025, 0.556, 0.565, 0.078, dial, 32, Math.PI / 2)
  const polar = (i: number, r: number): Vec2 => [
    r * Math.sin((i * Math.PI) / 30),
    r * Math.cos((i * Math.PI) / 30),
  ]
  for (let i = 0; i < 60; i++) {
    stroke(k, polar(i, 0.513), polar(i + 1, 0.513), 0.076, 0.007)
    stroke(k, polar(i, 0.508), polar(i, 0.532), 0.076, i % 5 ? 0.006 : 0.012)
    if (i % 2 === 0) {
      stroke(k, polar(i, 0.311), polar(i + 2, 0.311), 0.076, 0.006)
      stroke(k, polar(i, 0.533), polar(i + 2, 0.533), 0.076, 0.006)
    }
    if (i % 5 === 0) figures(k, String(i / 5 || 12), ...polar(i, 0.412), 0.076, 0.122, (-i * Math.PI) / 30)
  }
  // Fixed hands for this architectural model.
  for (const [i, length, wide] of [
    [30.8, 0.31, 0.026],
    [10, 0.473, 0.021],
  ]) {
    const p = polar(i, length)
    stud(k, [0, 0], p, wide, gilt, 0.088, 0.016)
    k.cyl(...p, 0.089, 0.034, 0.034, 0.02, gilt, 8, Math.PI / 2)
  }
  k.cyl(0, 0, 0.104, 0.039, 0.039, 0.018, gilt, 10, Math.PI / 2)
}

// The 1885 end is nearer the viewer in the west three-quarter photograph.
function dates(k: Kit) {
  for (const s of sides) {
    const x = s * 0.76
    for (const y of [13.05, 13.23]) {
      stud(k, [s * 0.08, y], [x, y], 0.019, black, 0, 0.02)
      stud(k, [x, y], [x - s * 0.057, 13.14], 0.019, black, 0, 0.02)
      stud(k, [s * 0.08, y], [0, y + (13.14 - y) * 0.65], 0.018, black, 0, 0.02)
    }
    figures(k, s < 0 ? '1875' : '1885', s * 0.391, 13.14, 0, 0.16)
    for (const y of [12.997, 13.383]) {
      const curl = (i: number): Vec2 => {
        const a = i * 0.8,
          r = 0.067 - i * 0.0039
        return [s * (0.067 - Math.cos(a) * r), y + Math.sin(a) * r]
      }
      for (let i = 0; i < 13; i++) stroke(k, curl(i), curl(i + 1), 0, 0.016, black)
    }
  }
}

function vane(k: Kit) {
  k.cyl(0, 13.41, 0, 0.012, 0.023, 1.22, black, 8)
  k.cyl(0, 12.8, 0, 0.046, 0.065, 0.075, 'metal:#83796d', 8)
  k.at(0, 0, 0, -Math.PI / 2, () => dates(k))
  k.cyl(0, 13.595, 0, 0.113, 0.091, 0.045, gilt, 10)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      x = Math.cos(a) * 0.15,
      z = Math.sin(a) * 0.15
    k.rod(x * 0.64, 13.596, z * 0.64, x, 13.72, z, 0.009, gilt, 5)
    k.ball(x, 13.72, z, 0.017, 0.017, 0.017, black)
  }
  k.ball(0, 13.97, 0, 0.071, 0.071, 0.071, black)
  k.cyl(0, 13.97, 0, 0.072, 0.072, 0.027, gilt)
  k.at(0, 14.25, 0, 0.48, () => {
    k.cyl(0, -0.14, 0, 0.012, 0.011, 0.164, gilt, 5)
    k.ball(0, 0, 0, 0.12, 0.083, 0.033, gilt)
    k.ball(-0.07, 0.081, 0, 0.052, 0.105, 0.026, gilt)
    k.tri([-0.105, 0.15, 0], [-0.19, 0.12, 0], [-0.09, 0.118, 0], gilt)
    k.tri([-0.105, 0.172, 0], [-0.082, 0.217, 0], [-0.052, 0.163, 0], gilt)
    k.tri([0.03, -0.01, 0], [0.128, 0.134, 0], [0.21, 0.084, 0], gilt)
    k.tri([0.21, 0.084, 0], [0.225, -0.107, 0], [0.1, 0.038, 0], gilt)
  })
}

// Cross-gabled roof. Each ridge runs from the spindle to a gable,
// meeting a neighbour at the valley over the corner pilaster.
export function jesusClock(k: Kit) {
  const pale = '#d7d4cb',
    wood = '#896850',
    cap = '#6d4834'
  const tiles = coat('mossyClay:#865735')
  k.box(0, 9.31, 0, 1.75, 0.92, 1.75, '#584436')
  for (const [y, w, colour] of [
    [9.66, 1.86, '#453426'],
    [9.75, 1.96, wood],
    [9.84, 1.82, '#ac9580'],
  ] as const)
    k.box(0, y, 0, w, 0.09, w, colour)
  for (let i = 0; i < 4; i++) {
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      k.at(0, 11.51, 0.753, 0, () => {
        k.box(0, -0.595, -0.041, 1.51, 2.09, 0.082, pale)
        k.tri([-0.76, 0.45, 0], [0.76, 0.45, 0], [0, 1.17, 0], pale)
        k.box(0, 0.795, 0.006, 0.014, 0.745, 0.016, '#c2b69c')
        k.box(0, -0.571, 0.007, 1.44, 0.022, 0.024, '#a69d8b')
        k.box(0, -1.454, 0.013, 1.44, 0.091, 0.064, '#c8b69c')
        for (let j = 0; j < 4; j++) k.box(0, -0.858 - j * 0.121, 0.012, 1.39, 0.031, 0.034, '#aea99a')
        clock(k)
      })
      k.box(0.754, 10.878, 0.754, 0.116, 2.08, 0.116, '#eee4d1')
      for (let j = 0; j < 3; j++) {
        const w = 0.14 + j * 0.03
        k.box(0.754, 11.887 + j * 0.034, 0.754, w, 0.032, w, j === 1 ? wood : '#af987e')
      }
      for (const s of sides) {
        const corner: Point = [s * 0.899, 11.942, 0.899]
        slope(k, [[0, 12.76, 0], [0, 12.76, 0.899], corner], tiles)
        stud(k, [0, 12.66], [s * 0.818, 11.915], 0.088, '#5d4839', 0.773, 0.16)
        stud(k, [0, 12.733], [s * 0.879, 11.934], 0.069, wood, 0.846, 0.09)
        if (s > 0) k.rod(0, 12.762, 0, ...corner, 0.025, '#c6b38a', 5)
      }
      k.rod(0, 12.759, 0, 0, 12.759, 0.912, 0.048, cap, 8)
    })
  }
  vane(k)
}
