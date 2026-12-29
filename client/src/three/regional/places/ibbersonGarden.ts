import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { pave, type P3 } from '../placeParts'
import { beside, tuft } from '../ruralParts'
import { at, beds, pots, seats, yaw } from './plans/ibbersonGarden'

// South lawn, Homerton. Smb1001, 20 April 2022.
// https://commons.wikimedia.org/wiki/File:Ibberson_Building,_Homerton_College,_Cambridge.jpg
// Local metres parallel and perpendicular to the arched range.
const course = ([x, z]: Vec2): Vec2 => [
  (x - 1187.3) * Math.cos(yaw) - (z - 2020.9) * Math.sin(yaw),
  (x - 1187.3) * Math.sin(yaw) + (z - 2020.9) * Math.cos(yaw),
]
const honey = 'flags:#ffe5af'
const soil = 'aggregate:#987559'
const walk = -0.021
// The last 67 m span of w148114003 is 1.64 m across. Match both
// edges and its surface height without replacing the through path.
const edge = (u: number, side: number) => 2.345 + 0.01495 * u + side * 0.82

function terrace(k: Kit) {
  const flags = (corners: Vec2[], tint = honey) =>
    pave(
      k,
      corners.map(([u, v]) => at(u, v)),
      walk,
      tint,
      course
    )
  // Return to the west glazing, leaving the small bed at the gable.
  flags([
    [-6, 0.54],
    [-2.05, 0.5],
    [-2.05, -5.38],
    [-0.1, -5.38],
    [-0.05, -2.75],
    [-1.34, -2.75],
    [-1.34, 0.43],
    [0, 0.43],
    [0, 0],
    [20.27, 0],
    [20.35, -1.55],
    [27.3, -1.62],
    [27.3, edge(27.3, -1)],
    [-6, edge(-6, -1)],
  ])
  flags(
    [
      [-1.34, -2.75],
      [-0.05, -2.75],
      [0, 0.43],
      [-1.34, 0.43],
    ],
    soil
  )

  flags([
    [-6, edge(-6, 1)],
    [-5.8, edge(-5.8, 1)],
    [-5.8, 6.52],
    [-7.09, 6.52],
  ])
  flags([
    [-0.54, edge(-0.54, 1)],
    [27.3, edge(27.3, 1)],
    [27.3, 4.43],
    [23.78, 4.43],
    [23.5, 4.01],
    [17.36, 3.91],
    [16.68, 4.41],
    [6.88, 4.41],
    [2.1, 3.98],
    [1.27, 4.45],
    [-0.54, 5.42],
  ])
  // Cooler square flags follow the angled front of the seating court.
  // The full width at both doors opens directly onto the long walk.
  flags(
    [
      [6.88, 4.41],
      [16.68, 4.41],
      [17.04, 5.18],
      [17.65, 9.43],
      [9.26, 8.62],
      [9.26, 7.01],
      [6.88, 5.43],
    ],
    'pavement:#e3dad0'
  )
  flags(
    [
      [2.1, 3.98],
      [6.88, 4.41],
      [6.88, 5.43],
      [9.26, 7.01],
      [9.26, 8.62],
      [2.08, 7.98],
      [1.27, 4.45],
    ],
    soil
  )
  flags(
    [
      [16.68, 4.41],
      [17.36, 3.91],
      [23.5, 4.01],
      [23.78, 4.43],
      [23.22, 5.23],
      [17.04, 5.18],
    ],
    soil
  )
  // The warm, unbound approach fills the gap between the treads and
  // the bend of w148114081. Meet its east edge from V16.5 to V19.6.
  flags([
    [-7.09, 6.52],
    [-5.8, 6.52],
    [-7.81, 16.78],
    [-8.26, 19.6],
    [-9.09, 16.5],
  ])
  flags(
    [
      [-5.8, 6.52],
      [-0.54, 6.52],
      [-0.54, 5.42],
      [1.27, 4.45],
      [2.08, 7.98],
      [-0.71, 8.21],
      [-2.25, 11.16],
      [-3.77, 14.71],
      [-5.37, 17.33],
      [-6.07, 19.62],
      [-8.26, 19.6],
      [-7.81, 16.78],
    ],
    'aggregate:#d7b48b'
  )
}

// Two light stone nosings and inset riser lights. The sampled ground
// drops most steeply at V5–8 m. Rise gently over the flags to the lip
// and drop in two 6 cm increments. The long walk stays at grade.
function steps(k: Kit) {
  const left = -5.8,
    right = -0.54
  const point = (u: number, v: number, h: number): P3 => {
    const [x, z] = at(u, v)
    return [x, h, z]
  }
  const profile = (u: number) => [
    point(u, edge(u, 1), walk),
    point(u, 5.67, 0.099),
    point(u, 5.67, 0.039),
    point(u, 6.1, 0.039),
    point(u, 6.1, walk),
    point(u, 6.52, walk),
  ]
  const a = profile(left),
    b = profile(right)
  terrain(k, () => {
    for (let i = 1; i < a.length; i++) {
      const finish = i % 2 ? honey : 'stone:#d6a46c'
      k.tri(a[i - 1], a[i], b[i], finish)
      k.tri(a[i - 1], b[i], b[i - 1], finish)
    }
    for (const [i, j, m] of [
      [0, 1, 2],
      [0, 2, 4],
      [2, 3, 4],
    ]) {
      k.tri(a[i], a[m], a[j], 'stone:#c19f77')
      k.tri(b[i], b[j], b[m], 'stone:#c19f77')
    }
    for (const [i, v] of [5.67, 6.1].entries()) {
      const [x, z] = at(-3.36, v)
      k.at(x, 0.069 - 0.06 * i, z, yaw, () => {
        k.box(0, 0, 0.004, 0.42, 0.058, 0.012, 'metal:#615f59')
        k.box(0, 0, 0.012, 0.34, 0.035, 0.006, 'matte:#bcc6c0')
      })
    }
  })
}

// Pale weathered square posts, narrow upright slats and a darker rail.
// The short seat under the west window has a plain plank top.
function bench(k: Kit, { p: [x, z], angle, width }: (typeof seats)[number], plain: boolean) {
  const timber = plain ? 'matte:#a6886b' : 'matte:#d3c3a3'
  const rail = plain ? 'matte:#715643' : 'matte:#73614d'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, angle, () => {
      for (const side of [-1, 1]) {
        const u = side * (width / 2 - 0.047)
        k.box(u, 0.38, 0, 0.075, 0.06, 0.52, rail)
        k.box(u, 0.17, 0.217, 0.075, 0.52, 0.075, rail)
        if (plain) k.box(u, 0.17, -0.217, 0.075, 0.52, 0.075, rail)
        else {
          k.box(u, 0.435, -0.217, 0.084, 1.05, 0.084, timber)
          k.box(u, 0.529, 0.217, 0.061, 0.22, 0.061, timber)
          k.box(u, 0.64, 0.03, 0.077, 0.048, 0.49, timber)
        }
      }
      for (let i = 0; i < 4; i++) k.box(0, 0.424, i * 0.121 - 0.13, width, 0.038, 0.104, timber)
      if (plain) return
      k.box(0, 0.473, -0.217, width - 0.16, 0.068, 0.053, rail)
      k.box(0, 0.884, -0.217, width - 0.16, 0.088, 0.078, timber)
      for (let i = -8; i <= 8; i++)
        k.box(i * 0.096, 0.673, -0.217, 0.051, 0.35, 0.04, i % 4 ? 'matte:#ad9f8c' : 'matte:#bfb59d')
    })
  )
}

function tub(k: Kit, [x, z]: Vec2, height: number) {
  const clay = 'matte:#806151'
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.2, z, 0.308, 0.203, 0.52, clay)
    k.cyl(x, 0.475, z, 0.332, 0.332, 0.063, clay)
    k.cyl(x, 0.509, z, 0.302, 0.302, 0.009, 'matte:#453934')
    leafyShrub(k, [x, 0.5, z], 0.62, height, foliage('#577447'), { cards: 22, seed: x % 5 })
  })
}

function* planting(k: Kit) {
  for (const [i, line] of beds.entries()) {
    for (let n = 0; n < (i ? 8 : 11); n++) {
      const { x, z } = beside(line, n * 0.79, 0.16 * Math.sin(n * 4))
      const high = 0.89 + 0.17 * Math.sin(n * 2 + i)
      // Overlapping crowns on exposed, branching brown stems.
      rigid(k, k.ground(x, z), () => {
        for (const s of [-1, 1])
          k.rod(x, -0.08, z, x + s * 0.25, 0.61, z + 0.21 * Math.sin(n + s), 0.024, '#654e34', 5)
        leafyShrub(k, [x, 0.26, z], 1.48, high, foliage(n % 2 ? '#789340' : '#608237'), {
          cards: 61,
          seed: n * 2.34,
          size: 0.41,
        })
      })
    }
    yield
  }
  // The grey-green edging turns onto the long side of the bed.
  for (let i = 0; i < 17; i++) {
    const [x, z] = at(2.05 + i * 0.436, 7.57 + i * 0.033 + 0.1 * Math.sin(i * 2))
    rigid(k, k.ground(x, z), () => {
      leafyShrub(k, [x, -0.04, z], 0.87, 0.58 + 0.053 * Math.cos(i), foliage(i % 3 ? '#75855c' : '#8a866b'), {
        cards: 23,
        size: 0.29,
        seed: i * 3.71,
      })
    })
  }
  for (let i = 0; i < 14; i++) {
    tuft(k, ...at(-0.31 - 0.68 * (i % 2), -2.58 + 0.22 * i), 0.36, 'matte:#79804a')
  }
}

export default {
  *paint(k) {
    terrace(k)
    steps(k)
    yield
    for (const seat of seats) {
      bench(k, seat, seat === seats[0])
      yield
    }
    for (const [i, p] of pots.entries()) tub(k, p, [0.71, 0.45, 0.55, 0.62][i])
    yield
    yield* planting(k)
  },
} satisfies Place
