import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { sheet as strip } from '../homeFinish'
import { cradleSwings, slatBench } from '../matthewsGroundParts'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { alongParts, pave, sheet, type P3 } from '../placeParts'
import { at, beam, bumps, rails, seat, seesaw, tower, wall, yaw } from './plans/milneGardens'

// University of Cambridge, Eddington Edition, Summer 2024, p. 2.
// The colourful holds are on the outside of the curved white wall.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWCD-Eddington-Edition_Summer-2024_UPDATED.pdf#page=2
// https://eddington-cambridge.co.uk/news-and-updates/new-playground-at-eddington-opens
// A view from Gildenhowe advertised December 2026 also shows the blue
// railings and the yellow-topped play tower. Omit the opening bunting.
// https://www.onthemarket.com/details/20988386/
const blue = 'enamel:#287999'
const dark = 'enamel:#333234'
const steel = 'metal:#bfbcb3'
const amber = 'enamel:#ee982e'
const sides = [-1, 1]

// Short spans keep the four colours close to the existing ground profile.
function surface(k: Kit) {
  const bands: [string, Vec2[]][] = [
    [
      '#90b785',
      [
        [-7.3, 29.4],
        [-6.4, 27.36],
        [-3.95, 27.2],
        [4.45, 26.95],
        [5.47, 27.9],
        [2.9, 28.84],
        [-0.85, 30.44],
        [-4.27, 32.26],
      ],
    ],
    [
      '#d3846f',
      [
        [-4.27, 32.26],
        [-0.85, 30.44],
        [2.9, 28.84],
        [5.47, 27.9],
        [6.3, 28.71],
        [3.2, 29.92],
        [-0.42, 31.58],
        [-3.66, 33.47],
      ],
    ],
    [
      '#77afc4',
      [
        [-3.66, 33.47],
        [-0.42, 31.58],
        [3.2, 29.92],
        [6.3, 28.71],
        [7.14, 29.5],
        [3.76, 31.1],
        [0.26, 32.75],
        [-2.76, 34.42],
      ],
    ],
    [
      '#c6ad8a',
      [
        [-2.76, 34.42],
        [0.26, 32.75],
        [3.76, 31.1],
        [7.14, 29.5],
        [9.7, 31.85],
        [9.7, 36.16],
        [6.5, 37.21],
        [3.2, 37.48],
        [-1.9, 36.54],
      ],
    ],
    [
      '#c6ad8a',
      [
        [9.7, 31.85],
        [14.78, 36.79],
        [14.78, 41.53],
        [13.85, 42.83],
        [10.34, 42.83],
        [9.7, 36.16],
      ],
    ],
    [
      '#c6ad8a',
      [
        [-1.9, 36.54],
        [3.2, 37.48],
        [6.5, 37.21],
        [9.7, 36.16],
        [10.34, 42.83],
        [6.9, 42.83],
        [2.57, 42.83],
        [-1.9, 42.83],
      ],
    ],
    [
      '#c6ad8a',
      [
        [-7.98, 37.27],
        [-1.9, 36.54],
        [-1.9, 42.83],
        [-7.98, 42.83],
      ],
    ],
  ]
  for (const [tint, row] of bands) pave(k, row.map(at), 0.01, 'aggregate:' + tint)
}

function rail(k: Kit, w: number, last: boolean) {
  const half = w / 2
  for (const x of last ? [-half, half] : [-half]) k.box(x, 0.44, 0, 0.06, 1.04, 0.065, blue)
  for (const y of [0.095, 0.935]) k.box(0, y, 0, w, 0.045, 0.04, blue)
  const count = Math.max(2, Math.ceil(w / 0.125))
  for (let i = 1; i < count; i++) {
    const x = (i * w) / count - half
    for (const s of sides) strip(k, x - 0.009 * s, x + 0.009 * s, 0.1, 0.94, 0.006 * s, blue)
  }
}

function mound(k: Kit, r: number, h: number, finish: string) {
  const rings = 4,
    n = 16
  const point = (i: number, j: number): P3 => {
    const f = j / rings,
      angle = (2 * Math.PI * i) / n
    return [r * f * Math.cos(angle), 0.018 + h * (1 - f * f) ** 2, r * f * Math.sin(angle)]
  }
  for (let i = 0; i < n; i++)
    for (let j = 0; j < rings; j++) {
      const a = point(i, j),
        b = point(i + 1, j),
        c = point(i + 1, j + 1),
        d = point(i, j + 1)
      if (j) k.tri(a, b, c, finish)
      k.tri(a, c, d, finish)
    }
}

// Sweep the two faces and the reveal around a real opening. In the first
// section the steel chute emerges through an upright arch. The second
// panel has a wide oval and the short return a narrow vertical slot.
function whiteWall(k: Kit, w: number, index: number) {
  const [high, a, b, y] = [
    [2.94, 0.28, 0.28, 2.02],
    [2.54, 0.45, 0.33, 1.42],
    [2.67, 0.135, 0.69, 1.29],
  ][index]
  const cream = 'matte:#f0eeea'
  const cheek = 'matte:#d1cbc1'
  const edge = w / 2,
    d = 0.132
  const cuts: [number, number][] = [[-edge, 0]]
  for (let i = 0; i <= 16; i++) {
    const t = (i * Math.PI) / 16
    cuts.push([-a * Math.cos(t), b * Math.sin(t)])
  }
  cuts.push([edge, 0])
  for (let j = 1; j < cuts.length; j++) {
    const [l, h] = cuts[j - 1],
      [r, g] = cuts[j]
    const arch = index === 0 && j > 1 && j < cuts.length - 1
    const floorL = arch ? 1.25 : y - h
    const floorR = arch ? 1.25 : y - g
    for (const side of sides) {
      const z = side * d
      const band = (a: number, b: number, c: number, e: number) => {
        const ring: P3[] = [
          [l, a, z],
          [r, b, z],
          [r, c, z],
          [l, e, z],
        ]
        sheet(k, side > 0 ? ring : ring.reverse(), cream)
      }
      band(-0.09, -0.09, floorR, floorL)
      band(y + h, y + g, high, high)
    }
    if (h + g > 0.001) {
      sheet(
        k,
        [
          [l, floorL, -d],
          [l, floorL, d],
          [r, floorR, d],
          [r, floorR, -d],
        ],
        cheek
      )
      sheet(
        k,
        [
          [l, y + h, -d],
          [r, y + g, -d],
          [r, y + g, d],
          [l, y + h, d],
        ],
        cheek
      )
    }
  }
  for (const s of sides) {
    if (index === 0) {
      const jamb: P3[] = [
        [s * a, 1.25, -d],
        [s * a, y, -d],
        [s * a, y, d],
        [s * a, 1.25, d],
      ]
      sheet(k, s < 0 ? jamb : jamb.reverse(), cheek)
    }
    // The end panels also close the joints at each turn in the wall.
    if (index !== 1) k.cyl(s * edge, high / 2 - 0.03, 0, d, d, high + 0.1, cream, 10)
  }
  k.rod(-edge, high, 0, edge, high, 0, 0.134, cream, 10)
  // Red, green and ochre routes. Leave the apertures and the lip clear.
  const colours = ['#9f3025', '#1c6944', '#ba7d26']
  for (let col = 0; col < Math.floor(w / 0.25); col++) {
    const x = -edge + 0.16 + col * 0.25
    for (let row = 0; row < 4; row++) {
      const t = row < 2 ? 0.31 + 0.38 * row : high - 0.28 - (row - 2) * 0.41
      const y1 = t + 0.078 * Math.sin(2 * col + row * 7)
      if (Math.abs(x) < a + 0.11 && y1 > (index ? y - b : 1.25) - 0.12 && y1 < y + b + 0.12) continue
      k.cyl(x, y1, -0.164, 0.052, 0.083, 0.102, colours[(row + col * 2 + index) % 3], 6, -Math.PI / 2)
    }
  }
}

// Two short steel slides. The last portion flattens just above the surface.
function slide(k: Kit, length: number, high: number, trim: string) {
  const lip: [number, number][] = [
    [0, high],
    [0.15, high - 0.045],
    [length * 0.62, 0.44],
    [length * 0.8, 0.24],
    [length, 0.19],
  ]
  for (let i = 1; i < lip.length; i++) {
    const [a, y] = lip[i - 1],
      [b, z] = lip[i]
    const angle = Math.atan2(y - z, b - a)
    k.box(0, (y + z) / 2, (a + b) / 2, 0.49, 0.048, Math.hypot(z - y, b - a) + 0.01, steel, angle)
    for (const s of sides) {
      const x = 0.25 * s
      k.box(x, (y + z) / 2 + 0.06, (a + b) / 2, 0.042, 0.17, Math.hypot(z - y, b - a) + 0.04, trim, angle)
      k.rod(x, y + 0.14, a, x, z + 0.14, b, 0.025, steel, 6)
    }
  }
}

// Looking back from No. 17, the small slide comes off the side of a
// triangular platform. The second, taller orange board is beyond a bridge.
function climbingFrame(k: Kit) {
  const plan: Vec2[] = [
    [-0.4, -0.79],
    [-0.4, 0.79],
    [0.76, 0],
  ]
  for (const [i, [x, z]] of plan.entries()) {
    const [a, b] = plan[(i + 1) % 3]
    k.cyl(x, 1.61, z, 0.048, 0.048, 3.41, dark, 8)
    k.cyl(x, 3.32, z, 0.064, 0.064, 0.046, steel, 8)
    k.rod(x, 3.25, z, 0, 3.25, 0, 0.046, dark, 6)
    k.rod(x, 1.05, z, a, 1.05, b, 0.05, dark, 6)
  }
  sheet(
    k,
    plan.map(([x, z]) => [x, 1.1, z]),
    dark
  )
  sheet(k, plan.map(([x, z]): P3 => [x, 1.035, z]).reverse(), dark)
  for (const s of sides) {
    k.box(-0.41, 1.49, 0.54 * s, 0.043, 0.74, 0.49, s > 0 ? amber : 'enamel:#adc73e')
    k.rod(-0.46, 0, 0.29 * s, -0.46, 2.07, 0.29 * s, 0.024, steel, 6)
    k.rod(-0.46, 2.07, 0.29 * s, -0.42, 2.24, 0.26 * s, 0.024, steel, 6)
    k.rod(-0.42, 2.24, 0.26 * s, -0.28, 2.34, 0.24 * s, 0.024, steel, 6)
    k.rod(-0.28, 2.34, 0.24 * s, -0.05, 2.34, 0.23 * s, 0.024, steel, 6)
  }
  for (let i = 0; i < 5; i++)
    k.rod(-0.46, 0.22 + i * 0.214, -0.29, -0.46, 0.22 + i * 0.214, 0.29, 0.029, steel, 7)
  k.cyl(0, 3.36, 0, 0.09, 0.9, 0.2, amber, 12)
  k.cyl(0, 3.25, 0, 0.9, 0.9, 0.04, dark, 12)
  k.at(0.18, 0, 0.35, 0.83, () => slide(k, 1.65, 1.09, amber))

  k.at(1, 0, -0.93, 0.68, () => {
    k.box(0, 1.1, 0, 1.74, 0.09, 0.75, dark)
    for (const s of sides) {
      const z = 0.38 * s
      k.rod(-0.86, 1.96, z, 0.86, 1.96, z, 0.026, steel, 6)
      for (let i = 0; i < 7; i++) {
        const x = -0.81 + i * 0.27
        k.rod(x, 1.11, z, x, 1.96, z, 0.014, steel, 5)
      }
    }
  })
  k.box(1.85, 1.16, -1.45, 1.03, 0.1, 1.78, dark)
  for (const s of sides) {
    const z = -1.45 + s * 0.83
    const h = s > 0 ? 2.49 : 2.96
    k.cyl(1.83, h / 2 - 0.04, z, 0.054, 0.054, h + 0.1, dark, 7)
    k.cyl(1.83, h + 0.09, z, 0.016, 0.059, 0.16, amber, 7)
    k.rod(1.83, 1.87, z, 2.21, 2.15, -1.45 + s * 0.33, 0.028, steel, 6)
    k.rod(2.21, 2.15, -1.45 + s * 0.33, 2.46, 1.21, -1.45 + s * 0.33, 0.028, steel, 6)
  }
  k.at(2.32, 0, -1.4, Math.PI / 2, () => {
    k.box(0, 0.59, 0.68, 0.68, 0.1, 1.87, amber, 0.74)
    for (const s of sides)
      for (let j = 1; j <= 4; j++)
        k.rod(
          s * 0.22 - 0.077,
          1.24 - j * 0.24,
          j * 0.25,
          s * 0.22 + 0.077,
          1.24 - j * 0.24,
          j * 0.25,
          0.031,
          dark,
          6
        )
  })
}

function rocker(k: Kit) {
  k.box(0, 0.28, 0, 0.21, 0.64, 0.21, dark)
  k.box(0, 0.55, 0, 0.27, 0.09, 1.4, dark)
  for (const s of sides) {
    k.box(0, 0.62, 0.65 * s, 0.37, 0.05, 0.28, dark)
    k.rod(0, 0.55, 0.39 * s, 0, 0.84, 0.39 * s, 0.024, blue, 6)
    k.rod(-0.18, 0.84, 0.39 * s, 0.18, 0.84, 0.39 * s, 0.021, blue, 6)
    for (let i = 0; i < 6; i++) k.cyl(0, 0.5, s * (0.12 + i * 0.064), 0.12, 0.12, 0.026, amber, 8, Math.PI / 2)
  }
}

export default {
  *paint(k) {
    surface(k)
    yield
    for (const row of rails) yield* alongParts(k, row.map(at), 2.4, (w, _, last) => rail(k, w, last))
    stand(k, at(tower), yaw, () => climbingFrame(k))
    yield
    for (let i = 1; i < wall.length; i++) {
      const [x, z] = at(wall[i - 1]),
        [a, b] = at(wall[i])
      stand(k, [(x + a) / 2, (z + b) / 2], Math.atan2(z - b, a - x), () =>
        whiteWall(k, Math.hypot(a - x, b - z), i - 1)
      )
    }
    stand(k, at([7.06, 30.39]), yaw - Math.PI / 2, () => slide(k, 2.19, 1.31, steel))
    yield
    for (const [p, r, h, tint] of bumps) {
      const [x, z] = at(p)
      terrain(k, () => k.at(x, 0, z, 0, () => mound(k, r, h, tint)))
    }
    stand(k, at(seesaw), yaw, () => rocker(k))
    cradleSwings(k, at(beam), yaw)
    slatBench(k, at(seat), yaw)
  },
} satisfies Place
