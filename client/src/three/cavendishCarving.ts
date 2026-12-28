import type { Vec2 } from '../geo'
import type { Kit } from './kit'
import type { Point } from './blocks/botolphMasonry'

// Free School Lane, Jim Barton (2017) and William M. Connolley (2005).
// Heights and outlines read against the width of the arch. Relief depths,
// the antler tines and the small charges on the cross are estimates.
const stone = 'portland:#fffaef'
const both = [-1, 1]

function cut(k: Kit, a: Point, b: Point, c: Point, light = 1.18) {
  const turn = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  if (Math.abs(turn) < 1e-10) return
  // Turn the stone grain across the shield, keeping its field within one
  // ashlar block. The bed joint would otherwise run through the antlers.
  const uv = ([x, y]: Point): Vec2 => [1.25 + y, 1.5 - x * 0.88]
  const p = turn > 0 ? b : c,
    q = turn > 0 ? c : b
  k.tri(a, p, q, stone, [uv(a), uv(p), uv(q)], [light, light, light])
}

function bead(k: Kit, x: number, y: number, z: number, w: number, h: number, rise: number) {
  const edge = (j: number): Point => [
    x + w * Math.cos((j * Math.PI) / 4),
    y + h * Math.sin((j * Math.PI) / 4),
    z,
  ]
  for (let i = 0; i < 8; i++) cut(k, edge(i), edge(i + 1), [x, y, z + rise], 1.32)
}

// A folded blade has a raised spine and a small hooked point. Mirroring
// just the bend gives the two halves different lobes and different light.
function blade(k: Kit, p: Vec2, q: Vec2, z: number, w: number, bend = 1) {
  const dx = q[0] - p[0],
    dy = q[1] - p[1],
    r = w / Math.hypot(dx, dy)
  const point = (t: number, side: number, rise: number): Point => [
    p[0] + t * dx - side * r * dy,
    p[1] + t * dy + side * r * dx,
    z + rise * w,
  ]
  const root = point(0, 0, 0),
    mid = point(0.56, 0.18 * bend, 0.67),
    tip = point(1, -0.18 * bend, 0.25)
  for (const s of both) {
    const a = point(s === bend ? 0.31 : 0.48, s * 0.73, 0.02),
      b = point(0.79, s * 0.57 + bend * 0.29, 0.37)
    cut(k, root, a, mid, 1)
    cut(k, a, b, mid, 1.31)
    cut(k, mid, b, tip, 1.48)
  }
}

// A tapered ridge follows a small carving without a cylinder for each bend.
function ridge(k: Kit, points: Vec2[], z: number, width: number) {
  const row = points.map(([x, y], i) => {
    const a = points[i ? i - 1 : 0],
      b = points[Math.min(i + 1, points.length - 1)]
    const u = b[0] - a[0],
      v = b[1] - a[1]
    const w = width * (i === 0 || i === points.length - 1 ? 0.58 : 1),
      r = w / Math.hypot(u, v)
    return [
      [x - r * v, y + r * u, z],
      [x, y, z + w * 0.78],
      [x + r * v, y - r * u, z],
    ] as Point[]
  })
  for (let i = 1; i < row.length; i++) {
    const a = row[i - 1],
      b = row[i]
    for (const j of [0, 1]) {
      cut(k, a[j], b[j], b[j + 1], 1.23)
      cut(k, a[j], b[j + 1], a[j + 1], 1.23)
    }
  }
}

function curl(k: Kit, x: number, y: number, z: number, r: number, s: number, width = 0.019) {
  const coil = Array.from({ length: 9 }, (_, j): Vec2 => {
    const a = 0.89 * j - 0.71,
      d = r * (1 - j * 0.096)
    return [x + s * d * Math.cos(a), y + d * Math.sin(a)]
  })
  ridge(k, coil, z, width)
}

// Three upright acanthus crockets on each slope. At the spring the leaves
// turn down and spread over the wider pendant below the hood.
export function leaf(k: Kit, x: number, y: number, z: number, r: number, side: number) {
  const foot = r > 0.16
  const at = (u: number, v: number): Vec2 => [x + side * u * r, y + v * r]
  const root = at(-0.43, -0.65)
  if (foot) {
    for (const s of both) {
      blade(k, at(-0.21, 0.52), at(0.87 * s, 0.16), z, 0.46 * r, s * side)
      blade(k, at(0.12, 0.24), at(0.75 * s, -0.71), z + 0.18 * r, 0.43 * r, s * side)
    }
    blade(k, at(0, 0.25), at(0.12, -1.06), z + 0.26 * r, 0.54 * r, side)
    curl(k, x + side * 0.024, y + 0.023, z + 0.39 * r, 0.122, side, 0.032)
    for (const s of both) blade(k, at(-0.11, -0.18), at(s * 0.98, -0.25), z + 0.31 * r, 0.38 * r, s * side)
  } else {
    // The curled tip projects beyond the outer arris, not behind the hood.
    const depth = z + 0.24 * r
    blade(k, root, at(-0.39, 1.32), depth, 0.52 * r, side)
    blade(k, root, at(1.38, 0.68), depth, 0.67 * r, -side)
    blade(k, root, at(0.49, 1.65), depth + 0.09 * r, 0.57 * r, side)
    blade(k, at(-0.19, -0.68), at(1.24, -0.16), depth + 0.18 * r, 0.39 * r, side)
    curl(k, x + 0.62 * r * side, y + 0.5 * r, depth + 0.28 * r, 0.59 * r, side, 0.16 * r)
    ridge(k, [root, at(0.07, 0.21), at(0.49, 0.52), at(0.37, 1.31)], depth + 0.29 * r, 0.17 * r)
  }
}

// A convex-sided escutcheon with a shallow roll into the wall. Leave the
// carved field almost flat so the small charges sit on it along their length.
function shield(k: Kit) {
  const edge: Vec2[] = [
    [-0.275, 0.3],
    [-0.139, 0.287],
    [0, 0.298],
    [0.139, 0.287],
    [0.275, 0.3],
    [0.281, -0.173],
    [0.266, -0.249],
    [0.217, -0.287],
    [0.094, -0.291],
    [0.039, -0.298],
    [0, -0.327],
    [-0.039, -0.298],
    [-0.094, -0.291],
    [-0.217, -0.287],
    [-0.266, -0.249],
    [-0.281, -0.173],
  ]
  const rim = (i: number, t: number, z: number): Point => [edge[i][0] * t, edge[i][1] * t, z]
  edge.forEach((_, i) => {
    const j = (i + 1) % edge.length
    const a = rim(i, 1.06, 0.154),
      b = rim(j, 1.06, 0.154)
    const c = rim(j, 1, 0.184),
      d = rim(i, 1, 0.184)
    const e = rim(j, 0.954, 0.196),
      f = rim(i, 0.954, 0.196)
    cut(k, a, b, c, 0.93)
    cut(k, a, c, d, 0.93)
    cut(k, d, c, e, 1.46)
    cut(k, d, e, f, 1.46)
    cut(k, [0, 0, 0.196], e, f, 1.3)
  })
}

function mantling(k: Kit, s: number) {
  const p = (x: number, y: number): Vec2 => [s * x, y]
  // The two stems meet over the shield and coil back into the corners.
  ridge(
    k,
    [
      p(0, 0.412),
      p(0.115, 0.323),
      p(0.224, 0.324),
      p(0.385, 0.38),
      p(0.466, 0.294),
      p(0.422, 0.132),
      p(0.335, 0.035),
      p(0.329, -0.174),
      p(0.439, -0.312),
    ],
    0.154,
    0.046
  )
  curl(k, 0.345 * s, 0.377, 0.181, 0.085, s)
  curl(k, 0.341 * s, 0.188, 0.169, 0.085, -s)
  curl(k, 0.399 * s, -0.057, 0.174, 0.076, s)
  for (const [x, y, u, v, w] of [
    [0.011, 0.311, 0.015, 0.46, 0.042],
    [0.081, 0.311, 0.213, 0.398, 0.065],
    [0.247, 0.333, 0.209, 0.435, 0.066],
    [0.375, 0.328, 0.507, 0.352, 0.053],
    [0.422, 0.201, 0.512, 0.282, 0.053],
    [0.395, 0.213, 0.496, 0.096, 0.061],
    [0.344, 0.055, 0.474, 0.01, 0.059],
    [0.338, -0.121, 0.491, -0.049, 0.072],
    [0.332, -0.127, 0.475, -0.254, 0.074],
    [0.327, -0.19, 0.301, -0.338, 0.068],
    [0.33, -0.22, 0.441, -0.324, 0.05],
  ])
    blade(k, p(x, y), p(u, v), 0.162, w * 1.13, s)
}

// Two antlered heads above a single lower one on the left shield.
function hart(k: Kit, x: number, y: number, r: number) {
  const p = (u: number, v: number): Vec2 => [x + u * r, y + v * r]
  for (const s of both) {
    ridge(k, [p(0, 0.22), p(s * 0.57, 0.54), p(s * 0.89, 0.86), p(s * 0.94, 1.36)], 0.198, 0.013)
    blade(k, p(s * 0.59, 0.58), p(s * 0.54, 1.16), 0.199, 0.019, s)
    blade(k, p(s * 0.13, 0.18), p(s * 0.62, 0.35), 0.201, 0.025, s)
  }
  bead(k, x, y - 0.009, 0.198, 0.048, 0.072, 0.021)
  bead(k, x, y - 0.056, 0.208, 0.026, 0.036, 0.015)
}

// The four walking charges face the same way. The raised cross carries
// small incisions round a central open book.
function university(k: Kit) {
  const pale = 'portland:#f7f2e9'
  k.box(0, 0, 0.202, 0.123, 0.586, 0.027, pale)
  for (const s of both) {
    k.box(0.163 * s, 0.01, 0.202, 0.203, 0.125, 0.027, pale)
    k.box(0.024 * s, 0.01, 0.221, 0.043, 0.067, 0.019, stone, 0, 0.16 * s)
    for (let j = 0; j < 3; j++)
      for (const d of both) {
        const t = s * (0.094 + j * 0.071)
        for (const [x, y] of [
          [t, d * 0.031 + 0.01],
          [d * 0.028, t],
        ]) {
          cut(k, [x - 0.011, y - 0.013, 0.218], [x + 0.011, y - 0.013, 0.218], [x, y + 0.017, 0.218], 0.47)
        }
      }
    for (const t of both) {
      const x = 0.165 * s,
        y = 0.166 * t
      const p = (u: number, v: number): Vec2 => [x + u, y + v]
      ridge(
        k,
        [p(-0.082, 0.032), p(-0.041, 0.006), p(0.022, 0.02), p(0.059, 0.004), p(0.067, 0.059), p(0.028, 0.047)],
        0.198,
        0.022
      )
      blade(k, p(-0.055, 0.007), p(-0.086, -0.04), 0.2, 0.018)
      blade(k, p(-0.022, 0.011), p(-0.043, -0.036), 0.2, 0.016)
      blade(k, p(0.024, 0.014), p(0.074, -0.046), 0.2, 0.019)
      bead(k, x - 0.075, y + 0.031, 0.2, 0.025, 0.03, 0.013)
    }
  }
}

export function arms(k: Kit, s: number) {
  k.at(s * 1.397, 5.35, 0, 0, () => {
    for (const d of both) mantling(k, d)
    shield(k)
    if (s > 0) university(k)
    else {
      for (const d of both) hart(k, 0.127 * d, 0.11, 0.119)
      hart(k, 0, -0.183, 0.151)
    }
  })
}

// Rolled edges on two offset sets of five petals, cupped around the seed.
function petals(k: Kit, z: number, r: number, angle: number) {
  const ring = (i: number, t: number, h: number): Point => {
    const a = (i * Math.PI) / 15
    const fold = Math.cos(5 * a)
    const d = r * t * (1 - 0.092 * fold - 0.048 * Math.cos(10 * a))
    return [d * Math.cos(a + angle), 0.94 * d * Math.sin(a + angle), z + h + 0.009 * fold]
  }
  for (let i = 0; i < 30; i++) {
    const a = ring(i, 1.04, 0),
      b = ring(i + 1, 1.04, 0)
    const c = ring(i + 1, 0.88, 0.033),
      d = ring(i, 0.88, 0.033)
    const e = ring(i + 1, 0.41, 0.018),
      f = ring(i, 0.41, 0.018)
    cut(k, a, b, c, 1.15)
    cut(k, a, c, d, 1.15)
    cut(k, d, c, e, 1.43)
    cut(k, d, e, f, 1.43)
  }
}

export function rose(k: Kit) {
  k.at(0, 5.103, 0, 0, () => {
    for (const s of both) {
      const p = (x: number, y: number): Vec2 => [x * s, y]
      ridge(k, [p(0.08, 0.127), p(0, 0.225), p(0.046, 0.299)], 0.156, 0.027)
      blade(k, p(0, 0.188), p(0.107, 0.281), 0.166, 0.051, s)
      // Small leaves fill the taper between the hood and the arch.
      ridge(k, [p(0.181, -0.063), p(0.39, -0.174), p(0.515, -0.306), p(0.693, -0.467)], 0.154, 0.04)
      for (const [x, y, u, v] of [
        [0.187, -0.061, 0.341, -0.111],
        [0.26, -0.117, 0.174, -0.239],
        [0.33, -0.162, 0.255, -0.254],
        [0.411, -0.217, 0.332, -0.367],
        [0.37, -0.304, 0.153, -0.397],
        [0.516, -0.306, 0.347, -0.404],
        [0.51, -0.311, 0.479, -0.454],
        [0.534, -0.35, 0.678, -0.4],
        [0.595, -0.386, 0.558, -0.479],
      ])
        blade(k, p(x, y), p(u, v), 0.156, 0.065, s)
      // The scroll dips to the spring of the carved field. Only short
      // incised strokes can be distinguished in the two photographs.
      const band = (t: number, v: number, z: number): Point => [
        s * (0.446 * t),
        -0.333 + 0.135 * t * t + v,
        z - 0.009 * t,
      ]
      for (let i = 0; i < 10; i++) {
        const a = i / 10,
          b = (i + 1) / 10
        const l = band(a, -0.041, 0.194),
          r = band(b, -0.041, 0.194),
          u = band(b, 0.041, 0.199),
          v = band(a, 0.041, 0.199)
        cut(k, l, r, u, 1.46)
        cut(k, l, u, v, 1.46)
        cut(k, l, r, band(b, -0.057, 0.154), 1.04)
        cut(k, l, band(b, -0.057, 0.154), band(a, -0.057, 0.154), 1.04)
        if (i > 0) {
          cut(k, band(a, -0.023, 0.2), band(a + 0.026, -0.021, 0.2), band(a + 0.012, 0.023, 0.203), 0.69)
          if (i % 3 !== 1)
            cut(
              k,
              band(a + 0.011, -0.023, 0.2),
              band(a + 0.047, 0.023, 0.203),
              band(a + 0.068, 0.023, 0.203),
              0.72
            )
        }
      }
      curl(k, s * 0.398, -0.262, 0.168, 0.084, s, 0.022)
    }
    k.cyl(0, 0, 0.168, 0.208, 0.22, 0.037, stone, 10, Math.PI / 2)
    blade(k, [0, -0.189], [0, -0.347], 0.198, 0.058)
    petals(k, 0.167, 0.257, Math.PI / 2)
    petals(k, 0.199, 0.155, -Math.PI / 2)
    k.ball(0, 0, 0.224, 0.069, 0.069, 0.052, stone)
  })
}
