import type { Vec2 } from '../geo'
import type { Kit } from './kit'
import type { Point } from './blocks/botolphMasonry'
import { cut as letters } from './regional/cutLetters'

// Free School Lane, Jim Barton (2017) and William M. Connolley (2005).
// Heights and outlines read against the width of the arch. Relief depths,
// the antler tines and the small charges on the cross are estimates.
const stone = 'portland:#fffaef'
const both = [-1, 1]

function cut(k: Kit, a: Point, b: Point, c: Point, la = 1.18, lb = la, lc = la) {
  const turn = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  if (Math.abs(turn) < 1e-10) return
  // Turn the stone grain across the shield, keeping its field within one
  // ashlar block. The bed joint would otherwise run through the antlers.
  const uv = ([x, y]: Point): Vec2 => [1.25 + y, 1.5 - x * 0.88]
  if (turn > 0) k.tri(a, b, c, stone, [uv(a), uv(b), uv(c)], [la, lb, lc])
  else k.tri(a, c, b, stone, [uv(a), uv(c), uv(b)], [la, lc, lb])
}

function bead(k: Kit, x: number, y: number, z: number, w: number, h: number, rise: number) {
  const edge = (j: number): Point => [
    x + w * Math.cos((j * Math.PI) / 4),
    y + h * Math.sin((j * Math.PI) / 4),
    z,
  ]
  for (let i = 0; i < 8; i++) cut(k, edge(i), edge(i + 1), [x, y, z + rise], 0.66, 0.66, 1.53)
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
    mid = point(0.59, 0.21 * bend, 0.47),
    tip = point(1, -0.23 * bend, 0.17)
  for (const s of both) {
    const a = point(s === bend ? 0.38 : 0.53, s * 0.68 + 0.16 * bend, 0.02),
      b = point(0.81, s * 0.59 + bend * 0.15, 0.23)
    cut(k, root, a, mid, 0.48, 0.67, 1.43)
    cut(k, a, b, mid, 0.67, 1.06, 1.43)
    if (w < 0.038) cut(k, mid, b, tip, 1.43, 1.06, 1.15)
    else {
      // Roll the broad ends back into the wall like the lobes in the
      // east-wing view. Keep the tiny tines and claws pointed.
      const lip = point(0.95, s * 0.39 - bend * 0.05, 0.39)
      cut(k, mid, b, lip, 1.43, 1.06, 1.57)
      cut(k, mid, lip, tip, 1.43, 1.57, 0.76)
    }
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
      [x, y, z + w * 0.62],
      [x + r * v, y - r * u, z],
    ] as Point[]
  })
  for (let i = 1; i < row.length; i++) {
    const a = row[i - 1],
      b = row[i]
    for (const j of [0, 2]) {
      cut(k, a[j], b[j], b[1], 0.55, 0.55, 1.56)
      cut(k, a[j], b[1], a[1], 0.55, 1.56, 1.56)
    }
  }
}

function curl(k: Kit, x: number, y: number, z: number, r: number, s: number, width = 0.019) {
  const coil = Array.from({ length: 11 }, (_, j): Vec2 => {
    const a = 0.74 * j - 0.71,
      d = r * (1 - j * 0.078)
    return [x + s * d * Math.cos(a), y + d * Math.sin(a)]
  })
  ridge(k, coil, z, width)
}

// Upright acanthus crockets on each slope. At the spring the leaves
// turn down and spread over the wider pendant below the hood.
export function leaf(
  k: Kit,
  x: number,
  y: number,
  z: number,
  r: number,
  side: number,
  form: 'stem' | 'foot' | 'crocket' = 'crocket'
) {
  const at = (u: number, v: number): Vec2 => [x + side * u * r, y + v * r]
  const root = at(-0.43, -0.65)
  if (form === 'stem') {
    // Close-set leaves wind round the thin stem above the apex.
    blade(k, at(-0.39, -0.87), at(0.52, 1.28), z, 0.58 * r, side)
    blade(k, at(-0.28, -0.72), at(0.85, 0.48), z + 0.13 * r, 0.39 * r, -side)
    ridge(k, [root, at(-0.28, 0.09), at(0.24, 0.46), at(0.48, 1.03)], z + 0.19 * r, 0.14 * r)
  } else if (form === 'foot') {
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
    blade(k, root, at(-0.39, 1.23), depth, 0.42 * r, side)
    blade(k, root, at(1.32, 0.56), depth, 0.52 * r, -side)
    blade(k, root, at(0.49, 1.61), depth + 0.09 * r, 0.43 * r, side)
    blade(k, at(-0.19, -0.68), at(1.17, -0.16), depth + 0.18 * r, 0.34 * r, side)
    // The outboard vein bends down over the long lobe. Leave the hook open.
    ridge(
      k,
      [root, at(0.01, 0.36), at(0.38, 0.93), at(0.83, 1.13), at(1.19, 0.88), at(1.16, 0.51), at(0.94, 0.37)],
      depth + 0.32 * r,
      0.13 * r
    )
    blade(k, at(0.19, 0.57), at(0.89, 0.8), depth + 0.26 * r, 0.28 * r, side)
    ridge(k, [root, at(-0.14, 0.21), at(0.15, 0.87), at(0.37, 1.31)], depth + 0.28 * r, 0.14 * r)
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
    cut(k, [0, 0, 0.196], e, f, 1.22, 0.93, 0.93)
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
    0.035
  )
  curl(k, 0.345 * s, 0.377, 0.193, 0.085, s, 0.016)
  curl(k, 0.357 * s, 0.191, 0.188, 0.085, -s, 0.016)
  ridge(
    k,
    [p(0.422, 0.14), p(0.309, 0.019), p(0.334, -0.088), p(0.457, -0.141), p(0.394, -0.24), p(0.315, -0.294)],
    0.18,
    0.017
  )
  blade(k, p(0.331, -0.057), p(0.475, -0.017), 0.186, 0.045, -s)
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
    blade(k, p(x, y), p(u, v), 0.16, w, s)
}

// Two antlered heads above a single lower one on the left shield.
function hart(k: Kit, x: number, y: number, r: number) {
  const p = (u: number, v: number): Vec2 => [x + u * r, y + v * r]
  for (const s of both) {
    ridge(k, [p(0, 0.19), p(s * 0.57, 0.54), p(s * 0.82, 0.86), p(s * 0.76, 1.36)], 0.198, 0.015)
    blade(k, p(s * 0.59, 0.58), p(s * 0.43, 1.16), 0.199, 0.016, s)
    blade(k, p(s * 0.79, 0.84), p(s * 0.99, 1.15), 0.2, 0.012, -s)
    blade(k, p(s * 0.13, 0.12), p(s * 0.72, 0.3), 0.203, 0.03, s)
    const u = x + s * 0.024
    cut(k, [u - 0.009, y, 0.218], [u, y - 0.012, 0.22], [u + 0.009, y, 0.218], 0.22)
  }
  bead(k, x, y - 0.007, 0.198, 0.046, 0.062, 0.03)
  bead(k, x, y - 0.055, 0.21, 0.025, 0.041, 0.017)
  cut(k, [x - 0.015, y - 0.072, 0.223], [x, y - 0.087, 0.219], [x + 0.015, y - 0.072, 0.223], 0.4)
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
          // Split ends and two smaller upper cuts distinguish the ermine tails.
          for (const side of both) {
            const tip = x + side * 0.014
            cut(k, [tip, y - 0.017, 0.218], [x, y - 0.01, 0.218], [x, y + 0.012, 0.218], 0.34)
            cut(k, [tip, y + 0.013, 0.218], [x, y + 0.009, 0.218], [tip, y + 0.023, 0.218], 0.42)
          }
        }
      }
    for (const t of both) {
      const x = 0.165 * s,
        y = 0.166 * t
      const p = (u: number, v: number): Vec2 => [x + u, y + v]
      ridge(k, [p(-0.07, 0.03), p(-0.041, 0.006), p(0.02, 0.022), p(0.06, 0.012)], 0.198, 0.029)
      ridge(k, [p(0.045, 0.012), p(0.079, 0.047), p(0.062, 0.078), p(0.031, 0.059)], 0.202, 0.011)
      blade(k, p(-0.055, 0.007), p(-0.086, -0.04), 0.2, 0.023)
      blade(k, p(-0.022, 0.011), p(-0.043, -0.036), 0.2, 0.016)
      blade(k, p(0.032, 0.009), p(0.005, -0.042), 0.201, 0.018)
      blade(k, p(0.024, 0.014), p(0.074, -0.046), 0.2, 0.019)
      bead(k, x - 0.064, y + 0.031, 0.2, 0.032, 0.039, 0.024)
    }
  }
}

export function arms(k: Kit, s: number) {
  k.at(s * 1.397, 5.35, 0, 0, () => {
    for (const d of both) mantling(k, d)
    shield(k)
    if (s > 0) university(k)
    else {
      for (const d of both) hart(k, 0.127 * d, 0.108, 0.119)
      hart(k, 0, -0.173, 0.143)
    }
  })
}

// Rolled edges on two offset sets of five petals, cupped around the seed.
function petals(k: Kit, z: number, r: number, angle: number) {
  const ring = (i: number, t: number, h: number): Point => {
    const a = (i * Math.PI) / 20
    const fold = Math.cos(5 * a)
    const d = r * t * (1 - 0.114 * fold - 0.06 * Math.cos(10 * a))
    return [d * Math.cos(a + angle), 0.96 * d * Math.sin(a + angle), z + h - 0.01 * fold]
  }
  for (let i = 0; i < 40; i++) {
    const a = ring(i, 1.04, 0),
      b = ring(i + 1, 1.04, 0)
    const c = ring(i + 1, 0.92, 0.034),
      d = ring(i, 0.92, 0.034)
    const e = ring(i + 1, 0.42, 0.009),
      f = ring(i, 0.42, 0.009)
    cut(k, a, b, c, 0.52, 0.52, 1.66)
    cut(k, a, c, d, 0.52, 1.66, 1.66)
    cut(k, d, c, e, 1.66, 1.66, 0.67)
    cut(k, d, e, f, 1.66, 0.67, 0.67)
  }
}

// Two halves of the Cavendish motto fold up towards the ends of the scroll.
// https://capturingcambridge.org/centre/free-school-lane/old-cavendish-laboratory-free-school-lane/
function scroll(k: Kit) {
  const band = (x: number, y: number, relief = 0): Point => {
    const t = Math.abs(x) / 0.433
    return [x, -0.348 + t * (0.083 + 0.056 * t) + y, 0.226 - 0.019 * t + 0.081 * y + relief]
  }
  for (const s of both) {
    for (let i = 0; i < 6; i++) {
      const a = (s * i * 0.433) / 6,
        b = (s * (i + 1) * 0.433) / 6
      const l = band(a, -0.044),
        r = band(b, -0.044),
        u = band(b, 0.044),
        v = band(a, 0.044)
      cut(k, l, r, u, 1.53, 1.53, 1.24)
      cut(k, l, u, v, 1.53, 1.24, 1.24)
      const left = band(a, -0.053, -0.05),
        right = band(b, -0.053, -0.05)
      cut(k, l, r, right, 1.08, 1.08, 0.43)
      cut(k, l, right, left, 1.08, 0.43, 0.43)
    }
    curl(k, s * 0.407, -0.27, 0.187, 0.084, s, 0.018)
    const x = s * 0.433
    const a = band(x, 0.044),
      b = band(x, -0.044),
      c: Point = [x + s * 0.034, -0.27, 0.175],
      d: Point = [x + s * 0.026, -0.179, 0.171]
    cut(k, a, b, c, 1.25, 1.21, 0.56)
    cut(k, a, c, d, 1.25, 0.56, 0.87)
  }
  const incised = 'portland:#746450'
  letters(k, 'CAVENDO', 0.357, 0.051, incised, (x, y) => band(x - 0.216, y - 0.025, 0.004), 0.155)
  letters(k, 'TUTUS', 0.319, 0.051, incised, (x, y) => band(x + 0.206, y - 0.025, 0.004), 0.155)
}

export function rose(k: Kit) {
  k.at(0, 5.103, 0, 0, () => {
    for (const s of both) {
      const p = (x: number, y: number): Vec2 => [x * s, y]
      ridge(k, [p(0.08, 0.127), p(0, 0.225), p(0.072, 0.286), p(0.054, 0.327)], 0.156, 0.021)
      blade(k, p(0, 0.188), p(0.122, 0.29), 0.166, 0.048, s)
      // Small leaves fill the taper between the hood and the arch.
      ridge(k, [p(0.181, -0.063), p(0.39, -0.174), p(0.515, -0.306), p(0.698, -0.498)], 0.154, 0.032)
      ridge(k, [p(0.051, -0.369), p(0.236, -0.406), p(0.452, -0.424), p(0.691, -0.502)], 0.156, 0.016)
      curl(k, 0.35 * s, -0.373, 0.184, 0.053, s, 0.011)
      for (const [x, y, u, v] of [
        [0.187, -0.061, 0.341, -0.111],
        [0.26, -0.117, 0.174, -0.239],
        [0.33, -0.162, 0.255, -0.254],
        [0.411, -0.217, 0.332, -0.367],
        [0.286, -0.305, 0.13, -0.421],
        [0.413, -0.306, 0.256, -0.421],
        [0.516, -0.313, 0.357, -0.447],
        [0.51, -0.311, 0.479, -0.479],
        [0.534, -0.35, 0.678, -0.4],
        [0.595, -0.386, 0.558, -0.479],
      ])
        blade(k, p(x, y), p(u, v), 0.156, 0.065, s)
    }
    scroll(k)
    blade(k, [0, 0.226], [0, 0.419], 0.175, 0.043)
    k.cyl(0, 0, 0.168, 0.208, 0.22, 0.037, stone, 10, Math.PI / 2)
    blade(k, [0, -0.189], [0, -0.376], 0.218, 0.046)
    petals(k, 0.167, 0.257, Math.PI / 2)
    petals(k, 0.199, 0.155, -Math.PI / 2)
    // The centre is stippled, with a ring of seeds inside the petal rims.
    k.ball(0, 0, 0.225, 0.071, 0.071, 0.052, stone)
    for (let j = 0; j < 9; j++) {
      const a = (2 * Math.PI * j) / 9
      bead(k, 0.047 * Math.cos(a), 0.047 * Math.sin(a), 0.261, 0.014, 0.014, 0.009)
    }
    bead(k, 0, 0, 0.276, 0.019, 0.019, 0.009)
  })
}
