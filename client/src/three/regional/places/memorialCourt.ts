import { CatmullRomCurve3, Vector3 } from 'three'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { cap, iron, stone, weathered } from '../memorialCourt'
import {
  archAt,
  archYaw,
  boxedTrees,
  frontSteps,
  helix,
  landingLevel,
  pines,
  stepRise,
  warrior,
} from '../memorialPlan'
import { scotsPine } from '../scotsPine'
import type { Place } from '../placePainters'
import { pave, type P3 } from '../placeParts'

// Grounds of Clare Memorial Court and Thirkill Court. The front steps follow the straight
// view of 12 May 2022, with their cheeks, landing and boxed trees, and the lamp the view
// of 4 October 2016. The path, both pines, the beds and Henry Moore's Falling Warrior are
// from views of 7 September 2013, the double helix by Charles Jencks of 2005 from another
// of that day. Thirkill Court follows a view of October 2016. Sizes of the sculptures, the
// kinds and places of the shrubs and the edges of the gravel are estimates.
// https://commons.wikimedia.org/wiki/File:Memorial_Court.jpg
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_-_geograph.org.uk_-_5142383.jpg
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_02.JPG
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_05.JPG
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_06.JPG
// https://www.geograph.org.uk/photo/5161899
const both = [-1, 1]
const tread = 'portland:#c2beb4',
  riser = 'portland:#9d978b',
  flags = 'flags:#d3c9b6',
  gravel = 'aggregate:#c3a987',
  bronze = 'plaster:#4f7a70',
  patina = 'matte:#507a70',
  aluminium = 'metal:#c9ccce'

/** Flat slab between two places on the map, with its top at y. */
const slab = (k: Kit, x: number, X: number, z: number, Z: number, y: number, h: number, finish: string) =>
  k.box((x + X) / 2, y - h / 2, (z + Z) / 2, Math.abs(X - x), h, Math.abs(Z - z), finish)

function steps(k: Kit) {
  const { foot, landing, head, back, north, south, low, high } = frontSteps,
    [z, Z] = [-north, -south]
  absolute(k, () => {
    let y = low
    for (const [from, to, n, end] of [
      [foot, landing[0], 5, landing[1]],
      [landing[1], head, 4, back],
    ]) {
      const run = (to - from) / (n - 1)
      for (let i = 0; i < n; i++) {
        const x = from + i * run,
          last = i === n - 1,
          X = last ? end : x + run
        y += stepRise
        slab(k, x + 0.03, X, z, Z, y, 0.05, last ? flags : tread)
        slab(k, x, X, z, Z, y - 0.05, stepRise + 0.25, riser)
        // Joints between the stones of each tread.
        for (let j = 1; j < 6; j++)
          k.box(
            x + 0.032,
            y - 0.026,
            z + ((j + (i % 2) * 0.5) * (Z - z)) / 6,
            0.006,
            0.05,
            0.008,
            'portland:#7d786d'
          )
      }
    }
    // Cheeks slope with the flights and end level beside the terrace.
    const w = frontSteps.cheekWidth
    const line: Vec2[] = [
      [foot + 0.4, low + 0.5],
      [head - 0.5, high + 0.34],
      [-484.7, high + 0.34],
    ]
    for (const c of frontSteps.cheeks) {
      line.slice(1).forEach(([X, Y], i) => {
        const [x, y] = line[i],
          turn = Math.atan2(y - Y, x - X),
          long = Math.hypot(X - x, Y - y)
        k.box((x + X) / 2, (y + Y) / 2 - 0.07, c, long + 0.03, 0.14, w + 0.08, weathered, 0, 0, turn)
        for (const s of both) {
          const side = c + (s * w) / 2
          const quad: P3[] = [
            [x, low - 0.3, side],
            [X, low - 0.3, side],
            [X, Y - 0.1, side],
            [x, y - 0.1, side],
          ]
          const [a, b, d, e] = s < 0 ? quad : [quad[1], quad[0], quad[3], quad[2]]
          k.tri(a, b, d, stone)
          k.tri(a, d, e, stone)
        }
      })
      k.box(foot + 0.36, low + 0.1, c, 0.12, 0.84, w, stone)
      k.box(-484.66, high + 0.05, c, 0.1, 0.5, w, stone)
      // Pale round pots with white flowers at the head of each cheek.
      const [x, y] = [-483.6, high + 0.34]
      k.cyl(x, y + 0.24, c, 0.3, 0.2, 0.48, 'stone:#d9c7a8', 16)
      k.cyl(x, y + 0.46, c, 0.33, 0.33, 0.07, 'stone:#d9c7a8', 16)
      leafyShrub(k, [x, y + 0.44, c], 0.74, 0.34, foliage('#6f8a4c'), { seed: c })
      for (let i = 0; i < 14; i++) {
        const [a, r] = [i * 2.4, 0.09 + 0.018 * i]
        k.ball(x + r * Math.cos(a), y + 0.79 - r * 0.45, c + r * Math.sin(a), 0.035, 0.03, 0.035, '#f1efe6')
      }
    }
  })
}

/** Clipped bay in a square box, on a stone plinth with a garland. */
function boxedTree(k: Kit) {
  k.box(0, 0.09, 0, 1.12, 0.2, 0.92, weathered)
  k.box(0, 0.38, 0, 1, 0.42, 0.8, stone)
  k.box(0, 0.62, 0, 1.12, 0.1, 0.92, weathered)
  let p = [-0.32, 0.5]
  for (let i = 1; i <= 6; i++) {
    const q = [-0.32 + (0.64 * i) / 6, 0.5 - 0.16 * Math.sin((i * Math.PI) / 6)]
    k.rod(p[0], p[1], 0.41, q[0], q[1], 0.41, 0.03, cap, 5)
    p = q
  }
  for (const s of both) k.ball(s * 0.33, 0.5, 0.41, 0.06, 0.06, 0.04, cap)
  k.box(0, 0.99, 0, 0.7, 0.64, 0.7, 'matte:#77716a')
  for (const s of both)
    for (const t of both) {
      k.box(s * 0.33, 1.02, t * 0.33, 0.09, 0.74, 0.09, 'matte:#625d56')
      k.ball(s * 0.33, 1.42, t * 0.33, 0.05, 0.05, 0.05, 'matte:#625d56')
    }
  k.cyl(0, 1.5, 0, 0.04, 0.05, 0.5, 'matte:#5b4a38', 6)
  const leaves = foliage('#46602c')
  // Broad pyramids, more than a metre wide at the foot in May 2022.
  leafyShrub(k, [0, 1.28, 0], 1.42, 1.5, leaves, { seed: 1 })
  leafyShrub(k, [0, 2.1, 0], 1.16, 1.4, leaves, { seed: 2.1 })
  leafyShrub(k, [0, 3, 0], 0.76, 1.15, leaves, { seed: 3.4 })
}

type Ring = [x: number, y: number, z: number, across: number, up: number]
/** Smooth limb through several oval sections, closed at both ends. */
function limb(k: Kit, line: Ring[], finish: string, sides = 12) {
  const point = ([x, y, z, a, b]: Ring, i: number, j: number): P3 => {
    // Sections stand square to the line through their neighbours.
    const p = line[Math.max(0, i - 1)],
      q = line[Math.min(line.length - 1, i + 1)]
    const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]],
      n = Math.hypot(...d),
      [dx, dy, dz] = d.map((v) => v / n)
    const flat = Math.hypot(dx, dz) || 1
    const right = Math.hypot(dx, dz) > 1e-6 ? [-dz / flat, 0, dx / flat] : [0, 0, 1]
    const up = [right[1] * dz - right[2] * dy, right[2] * dx - right[0] * dz, right[0] * dy - right[1] * dx]
    const t = (j * 2 * Math.PI) / sides,
      [c, s] = [a * Math.cos(t), b * Math.sin(t)]
    return [x + c * right[0] - s * up[0], y + c * right[1] - s * up[1], z + c * right[2] - s * up[2]]
  }
  for (let i = 1; i < line.length; i++)
    for (let j = 0; j < sides; j++) {
      const [a, b, c, d] = [
        point(line[i - 1], i - 1, j),
        point(line[i - 1], i - 1, j + 1),
        point(line[i], i, j + 1),
        point(line[i], i, j),
      ]
      k.tri(a, b, c, finish)
      k.tri(a, c, d, finish)
    }
  for (const i of [0, line.length - 1]) {
    const [x, y, z, a, b] = line[i]
    k.ball(x, y, z, a, b, Math.min(a, b), finish)
  }
}

/** Falling Warrior by Henry Moore on its bronze plinth. The feet point along local X. */
function fallingWarrior(k: Kit) {
  const { w, d } = warrior
  k.box(0, 0, 0, w + 0.75, 0.14, d + 0.7, 'portland:#aaa396')
  k.box(0, 0.09, 0, w + 0.1, 0.1, d + 0.1, 'portland:#b0a99c')
  k.box(0, 0.42, 0, w - 0.16, 0.62, d - 0.18, bronze)
  k.box(0, 0.75, 0, w, 0.15, d, 'plaster:#6f9a8e')
  const y = 0.825
  // Shield below the falling shoulder, a hollow dish on its rim.
  k.at(-0.7, y + 0.27, 0.02, -Math.PI / 2 - 0.35, () => {
    k.cyl(0, 0, 0, 0.29, 0.26, 0.05, patina, 24, Math.PI / 2)
    k.cyl(0, 0, -0.035, 0.24, 0.2, 0.04, bronze, 24, Math.PI / 2)
    k.ball(0, 0, 0.02, 0.2, 0.2, 0.06, patina)
  })
  // Head, neck and body in one line, then both legs with the feet in the air.
  k.ball(-0.52, y + 0.45, 0.02, 0.1, 0.085, 0.085, patina)
  limb(
    k,
    [
      [-0.5, y + 0.44, 0.02, 0.06, 0.06],
      [-0.4, y + 0.42, 0, 0.065, 0.06],
      [-0.27, y + 0.36, 0, 0.17, 0.11],
      [-0.12, y + 0.31, 0, 0.19, 0.13],
      [0.05, y + 0.24, 0, 0.15, 0.13],
      [0.2, y + 0.2, 0, 0.18, 0.15],
      [0.32, y + 0.22, 0, 0.17, 0.14],
    ],
    patina
  )
  limb(
    k,
    [
      [0.26, y + 0.2, 0.08, 0.1, 0.12],
      [0.42, y + 0.27, 0.11, 0.09, 0.11],
      [0.55, y + 0.38, 0.12, 0.07, 0.08],
      [0.67, y + 0.53, 0.12, 0.05, 0.055],
      [0.73, y + 0.62, 0.12, 0.035, 0.035],
    ],
    patina
  )
  limb(
    k,
    [
      [0.24, y + 0.21, -0.08, 0.1, 0.12],
      [0.36, y + 0.33, -0.13, 0.08, 0.09],
      [0.44, y + 0.47, -0.15, 0.055, 0.055],
    ],
    patina
  )
  // The arm that props him up, with its hand on the plinth.
  limb(
    k,
    [
      [-0.22, y + 0.38, 0.14, 0.07, 0.07],
      [-0.17, y + 0.24, 0.24, 0.052, 0.055],
      [-0.1, y + 0.09, 0.27, 0.045, 0.045],
      [0.02, y + 0.04, 0.26, 0.05, 0.035],
    ],
    patina,
    8
  )
}

/** Double helix by Charles Jencks: a tapering stair of base pairs below two arching strands. */
function doubleHelix(k: Kit) {
  const turns = 1.6,
    n = 44,
    top = 2.05
  const reach = (t: number) => 0.62 - 0.32 * t
  const strand = (t: number, s: number): P3 => {
    const a = 0.5 + 2 * Math.PI * turns * t
    return [s * reach(t) * Math.cos(a), 0.12 + top * t, s * reach(t) * Math.sin(a)]
  }
  k.cyl(0, 0.02, 0, 1.25, 1.45, 0.16, 'grass:#6f9a4c', 24)
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1),
      a = 0.5 + 2 * Math.PI * turns * t
    k.box(0, 0.12 + top * t, 0, 2 * reach(t), 0.036, 0.16 - 0.07 * t, aluminium, 0, -a)
  }
  for (const s of both) {
    for (let i = 0; i < 26; i++) {
      const [p, q] = [strand(i / 26, s), strand((i + 1) / 26, s)]
      k.rod(...p, ...q, 0.036, aluminium, 6)
    }
    // Each strand goes on over the top and comes down on the other side.
    const from = strand(1, s),
      side = Math.sign(from[0]) || 1
    const path: P3[] = [from]
    for (const [x, y] of [
      [0.1, 2.5],
      [-0.25, 2.75],
      [-0.7, 2.78],
      [-1.06, 2.5],
      [-1.24, 1.95],
      [-1.3, 1.2],
      [-1.32, 0.05],
    ])
      path.push([side * x, y, from[2] * Math.max(0, 1 - Math.abs(x) * 0.7)])
    for (let i = 1; i < path.length; i++) {
      k.rod(...path[i - 1], ...path[i], 0.05, aluminium, 8)
      k.ball(...path[i], 0.05, 0.05, 0.05, aluminium)
    }
  }
}

/** Dark eight-sided post with a square lantern beside the drive. */
function lamp(k: Kit) {
  k.cyl(0, 0.1, 0, 0.2, 0.22, 0.3, 'matte:#2b2826', 8)
  k.cyl(0, 1.3, 0, 0.105, 0.125, 2.3, 'matte:#2b2826', 8)
  k.cyl(0, 2.48, 0, 0.15, 0.08, 0.12, iron, 8)
  k.at(0, 2.76, 0, 0.3, () => {
    k.cyl(0, 0, 0, 0.17, 0.12, 0.42, 'glass:#c9cbbd', 4)
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2
      k.rod(
        0.12 * Math.sin(a),
        -0.22,
        0.12 * Math.cos(a),
        0.175 * Math.sin(a),
        0.22,
        0.175 * Math.cos(a),
        0.014,
        iron,
        4
      )
    }
    k.cyl(0, 0.28, 0, 0.05, 0.23, 0.14, iron, 4)
    k.cyl(0, 0.4, 0, 0.07, 0.07, 0.1, iron, 6)
    k.ball(0, 0.48, 0, 0.04, 0.05, 0.04, iron)
  })
}

const greens = ['#5f7d36', '#738a3c', '#4a682a', '#83944a', '#66853a', '#8b8a42']
/** Planting along a wall from a to b. Doors and treads stay clear. */
function* bed(k: Kit, a: Vec2, b: Vec2, deep: number, open: Vec2[] = [], tall = 1) {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [ux, uz] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long]
  // Outdoors lies on the right of whoever walks from a to b.
  const at = (s: number, r: number): Vec2 => [a[0] + ux * s - uz * r, a[1] + uz * s + ux * r]
  let from = 0
  for (const [s, S] of [...open, [long, long]]) {
    if (s - from > 0.4) {
      pave(k, [at(from, 0), at(s, 0), at(s, deep), at(from, deep)], -0.014, 'matte:#6b5846')
      // Tall shrubs against the wall, grasses and lower plants along the edge.
      let i = 0
      for (let t = from + 0.6; t < s - 0.5; t += 0.95, i++) {
        const seed = Math.abs(Math.sin(t * 12.9 + a[0] * 3.1)) * 100,
          size = tall * (1.02 + 0.55 * (seed % 1)),
          green = foliage(greens[Math.floor(seed) % greens.length])
        const [x, z] = at(t, Math.min(0.58 * size + 0.05, deep / 2))
        rigid(k, k.ground(x, z), () =>
          leafyShrub(k, [x, -0.03, z], 1.15 * size, size * (0.8 + 0.35 * ((seed * 7) % 1)), green, {
            seed: seed % 6,
          })
        )
        const [u, v] = at(t + 0.45, deep - 0.38 - 0.12 * ((seed * 3) % 1))
        if (t + 0.85 > s) continue
        rigid(k, k.ground(u, v), () => {
          const kind = Math.floor(seed * 13) % 5
          if (kind < 2)
            clump(k, [u, -0.02, v], 0.55 + 0.25 * (seed % 1), 0.85, kind ? '#b8a273' : '#9aa85a', {
              seed,
              cards: 18,
              light: 1.1,
            })
          else if (kind === 2) clump(k, [u, -0.02, v], 0.5, 0.7, '#8b8e9c', { seed, cards: 14, spikes: true })
          else leafyShrub(k, [u, -0.03, v], 0.72, 0.42 + 0.2 * (seed % 1), green, { seed: seed % 6 })
        })
      }
      yield
    }
    from = S
  }
}

// Each way round the library, drawn as the smooth bend of the view of September 2013.
const bends: Vec2[][] = [
  [
    [-535.9, -109.7],
    [-531, -109.9],
    [-523.5, -110.3],
    [-518.9, -111.3],
    [-514.6, -114.2],
    [-511.6, -117.1],
    [-509.3, -118.6],
    [-507, -118.9],
  ],
  [
    [-507, -127.7],
    [-509.6, -127.9],
    [-512.5, -129.2],
    [-517.4, -133.1],
    [-521.4, -134.6],
    [-528, -134.6],
    [-535.9, -134.3],
  ],
]
const verges: Vec2[][] = [
  // Great court, Thirkill Court and the lawns in front of the college.
  [
    [-537.6, -158.4],
    [-498.6, -158.4],
    [-498.4, -86.4],
    [-537.6, -86.4],
  ],
  [
    [-575.6, -97],
    [-546, -97],
    [-544, -80],
    [-544, -63],
    [-568.4, -63],
    [-568.6, -80],
    [-575.6, -80.4],
  ],
  [
    [-488.6, -172],
    [-483.4, -172],
    [-483, -128.9],
    [-488.4, -128.9],
  ],
  [
    [-488, -117.6],
    [-482.8, -117.6],
    [-482.6, -73.2],
    [-460.4, -73],
    [-454.8, -76.4],
    [-450, -83.8],
    [-446.4, -80.2],
    [-446.4, -67],
    [-532.8, -66.4],
    [-532.8, -74.8],
    [-492, -75.6],
    [-487.4, -84.4],
  ],
]
/** Paved path about a metre each side of a smooth line through the points. */
function bend(k: Kit, points: Vec2[], y: number, finish: string) {
  const line = new CatmullRomCurve3(
    points.map(([x, z]) => new Vector3(x, 0, z)),
    false,
    'centripetal'
  ).getSpacedPoints(32)
  const edge = (i: number, r: number): P3 => {
    const a = line[Math.max(0, i - 1)],
      b = line[Math.min(line.length - 1, i + 1)],
      d = a.distanceTo(b)
    return [line[i].x - ((b.z - a.z) / d) * r, y, line[i].z + ((b.x - a.x) / d) * r]
  }
  terrain(k, () => {
    for (let i = 1; i < line.length; i++) {
      const [a, b, c, d] = [edge(i - 1, -1), edge(i - 1, 1), edge(i, 1), edge(i, -1)]
      k.tri(a, b, c, finish)
      k.tri(a, c, d, finish)
    }
  })
}

const place: Place = {
  ribbon(k, f, index, { point, half }) {
    const band = (y: number, r: number, R: number, finish: string) => {
      const [a, b, c, d] = [point(0, r, y), point(0, R, y), point(1, R, y), point(1, r, y)]
      k.tri(a, b, c, finish)
      k.tri(a, c, d, finish)
    }
    // Gravel round the lawn, with a stone kerb on the grass side.
    if (f.id === 'w99120409') band(-0.009, -half, half, gravel)
    if (f.id === 'w139286010' || f.id === 'w139286011') band(-0.021, -half, half, gravel)
  },
  *paint(k) {
    steps(k)
    yield
    for (const line of bends) bend(k, line, -0.018, flags)
    // The mapped lawns stop short of the paths. Grass below them closes the gaps.
    for (const ring of verges) pave(k, ring, -0.034, 'grass:#78a556')
    yield
    for (const p of boxedTrees) {
      const [x, z] = archAt(...p)
      rigid(k, frontSteps.high, () => k.at(x, 0, z, archYaw, () => boxedTree(k)))
    }
    yield
    // Drive up to the steps, then the flags behind the arch.
    pave(
      k,
      [
        [-432.8, -129.6],
        [-432.4, -118.8],
        [-474.62, -117.4],
        [-474.62, -128.7],
      ],
      -0.027,
      'asphalt:#bdb4a6'
    )
    pave(
      k,
      [
        [-497.7, -117.9],
        [-507.5, -117.8],
        [-507.6, -128.9],
        [-498, -128.9],
      ],
      -0.0265,
      flags
    )
    yield
    // Gravel between the walls and the drive of Thirkill Court.
    for (const ring of [
      [
        [-574.4, -80.6],
        [-574.4, -64.5],
        [-567.4, -65],
        [-568.8, -68.8],
        [-568.9, -80.6],
      ],
      [
        [-570.5, -66],
        [-570.5, -62.7],
        [-539, -62.8],
        [-539, -66],
      ],
      [
        [-543.6, -79.6],
        [-543.4, -66],
        [-533, -67.5],
        [-533, -76],
      ],
    ] as Vec2[][])
      pave(k, ring, -0.0125, gravel)
    yield
    for (const [{ at, yaw }, draw] of [
      [warrior, fallingWarrior],
      [helix, doubleHelix],
    ] as const)
      terrain(k, () => rigid(k, k.ground(...at), () => k.at(at[0], 0, at[1], yaw, () => draw(k))))
    terrain(k, () => k.at(-457, 0, -116.9, 0, () => lamp(k)))
    yield
    for (const pine of pines) {
      scotsPine(k, pine.at, pine)
      yield
    }
    // Beds along the walls of the great court, clear of its doors and paths.
    yield* bed(k, [-501.6, -85.9], [-532.4, -85.9], 1.9, [[13.8, 17]])
    yield* bed(k, [-498.1, -117.3], [-497.5, -91.6], 1.75, [[8.6, 12.2]])
    yield* bed(k, [-498.6, -152.6], [-498.3, -129.4], 1.75, [[11.7, 15.3]], 1.05)
    // Thirkill Court, both sides of the memorial door, and the front of the south range.
    yield* bed(k, [-574.3, -73.8], [-574.3, -84.9], 1.2, [[5.9, 9.4]], 0.95)
    yield* bed(k, [-540.4, -62.9], [-569.4, -62.9], 1.1, [
      [4, 7.4],
      [23.6, 27],
    ])
  },
}
export default place
