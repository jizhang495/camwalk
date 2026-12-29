import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { ashlar, lip, weathered, roundHead, stoneFacet, pilaster, entablature } from './fitzwilliam'
import { lion } from './fitzLions'

type Point = [number, number, number]
const shadow = 'portland:#a1988e'
const patina = 'portland:#898988'
const bronze = 'metal:#443328'

// The side vista has a single line of stepped rectangular panels. Leave
// the flower coffers of the wider central order and the gaps between them.
// https://commons.wikimedia.org/wiki/File:Fitzwilliam_Museum,_Cambridge.jpg
export function passagePanel(k: Kit, width: number, depth: number) {
  const corner = (i: number, inset: number, drop: number): Point => [
    (i < 2 ? -1 : 1) * (width / 2 - inset),
    -drop,
    (i === 0 || i === 3 ? -1 : 1) * (depth / 2 - inset),
  ]
  let ring = [0, 1, 2, 3].map((i) => corner(i, 0, 0))
  for (const [inset, drop, tint] of [
    [0.08, 0.102, weathered],
    [0.174, 0.102, lip],
    [0.206, 0.041, patina],
    [0.302, 0.041, shadow],
    [0.345, 0.145, weathered],
    [0.397, 0.145, ashlar],
    [0.445, 0.028, patina],
  ] as const) {
    const next = ring.map((_, i) => corner(i, inset, drop))
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      stoneFacet(k, ring[i], ring[j], next[i], tint)
      stoneFacet(k, next[i], ring[j], next[j], tint)
    }
    ring = next
  }
  stoneFacet(k, ring[0], ring[2], ring[1], shadow)
  stoneFacet(k, ring[0], ring[3], ring[2], shadow)
}

export function lionStair(k: Kit, width: number) {
  // The real flight projects into the grounds. Fit its tread and landing
  // into the recess instead to retain the mapped clear walking surface.
  const run = 2.586,
    span = 1.92
  k.box(0, 1.0, -3.073, width - 0.232, 2, 1.932, weathered)
  // A clear opening leads through to the side colonnade. The upper lintel
  // and jambs continue back over the landing.
  k.box(0, 12.499, -2.881, width - 0.637, 0.595, 2.434, shadow)
  k.box(0, 12.18, -1.658, width - 0.718, 0.157, 0.238, lip)
  k.at(0, 12.202, -2.933, 0, () => passagePanel(k, width - 3.47, 2.186))
  k.box(0, 12.927, -2.016, width, 0.263, 4.11, weathered)
  entablature(k, width, 4.092)
  k.box(0, 15.57, -1.993, width - 0.133, 1.171, 3.94, ashlar)
  k.box(0, 16.196, -2.001, width + 0.056, 0.124, 4.223, weathered)
  for (let i = 0; i < 13; i++) {
    const z = 0.424 - (run * i) / 13,
      y = ((i + 1) * 2) / 13
    // Each tread shares its back edge with the riser above.
    const a: Point = [-span / 2, y, z],
      b: Point = [span / 2, y, z]
    for (const [dy, dz, tint] of [
      [0, -run / 13, weathered],
      [-2 / 13, 0, shadow],
    ] as const) {
      const c: Point = [-span / 2, y + dy, z + dz],
        d: Point = [span / 2, y + dy, z + dz]
      k.tri(a, b, c, tint)
      k.tri(b, c, d, tint)
    }
  }
  for (const s of [-1, 1]) {
    const u = s * (width / 2 - 0.851)
    k.box(u, 7.372, -2.546, 1.674, 10.89, 3.054, ashlar)
    k.at(0, 0, -1.017, 0, () => pilaster(k, u))
    // The rain-darkened coping projects over a fine drip and two paler
    // descending ledges. Retain the stair clearance and the paw line.
    const x = s * 1.746
    k.box(x, 0.998, -0.857, 1.596, 2.052, 2.562, ashlar)
    k.box(x, 0.294, -0.811, 1.745, 0.624, 2.691, shadow)
    k.box(x, 0.631, -0.813, 1.668, 0.118, 2.602, weathered)
    k.box(x, 2.057, -0.852, 1.641, 0.066, 2.614, weathered)
    k.box(x, 2.107, -0.848, 1.693, 0.034, 2.654, lip)
    k.box(x, 2.166, -0.848, 1.741, 0.084, 2.695, shadow)
    k.box(x, 2.226, -0.838, 1.783, 0.036, 2.734, 'portland:#686769')
    k.box(x, 2.281, -0.838, 1.823, 0.074, 2.782, 'tooledStone:#70736e')
    k.box(x, 2.334, -0.838, 1.797, 0.032, 2.761, shadow)
    // The toes bear on the top block, just behind the projecting drip.
    k.box(x, 2.399, -0.733, 1.472, 0.098, 2.535, 'tooledStone:#626561')
    k.at(x, 2.445, 0.04, 0, () => lion(k, s))
  }
}
// A shallow raised strip on the face of a carved panel or grille.
function strip(k: Kit, path: Vec2[], z: number, thickness: number, tint: string) {
  for (let i = 1; i < path.length; i++) {
    const [x, y] = path[i - 1],
      [u, v] = path[i]
    const q = (thickness * 0.5) / Math.hypot(v - y, u - x)
    const dx = q * (y - v),
      dy = q * (u - x)
    const a: Point = [x - dx, y - dy, z],
      b: Point = [x + dx, y + dy, z],
      c: Point = [u - dx, v - dy, z],
      d: Point = [u + dx, v + dy, z]
    k.tri(a, b, c, tint)
    k.tri(b, c, d, tint)
  }
}
function arc(
  k: Kit,
  x: number,
  y: number,
  z: number,
  r: number,
  angle: number,
  n: number,
  w: number,
  tint: string
) {
  const point = (a: number, d: number): Point => [x + Math.cos(a) * d, y + Math.sin(a) * d, z]
  for (let i = 0; i < n; i++) {
    const a = (angle * i) / n,
      b = (angle * (i + 1)) / n
    k.tri(point(a, r), point(b, r), point(a, r + w), tint)
    k.tri(point(a, r + w), point(b, r), point(b, r + w), tint)
  }
}

// The carved lunette shows a chariot, two horses and figures in the sky.
// Study of the 2011 entrance photo and the 2023 museum guide, p4.
// https://commons.wikimedia.org/wiki/File:Cambridge,_fitzwilliam_museum,_esterno_02.JPG
function chariot(k: Kit) {
  const base = 7.64
  roundHead(k, 0, base, 1.967, 0.351, weathered)
  for (const [r, w, tint] of [
    [1.775, 0.122, ashlar],
    [1.915, 0.034, shadow],
    [2.06, 0.019, weathered],
  ] as const)
    arc(k, 0, base, 0.36, r, Math.PI, 24, w, tint)
  function stone(outline: Vec2[], x: number, y: number, z: number, finish = ashlar) {
    const ridge: Point = [x, base + y, z]
    const edge = ([u, v]: Vec2): Point => [u, base + v, 0.03]
    outline.forEach((a, i) => stoneFacet(k, edge(a), edge(outline[(i + 1) % outline.length]), ridge, finish))
  }
  for (const [x, y, s] of [
    [0.25, 0.38, 1],
    [0.035, 0.728, 0.77],
  ]) {
    const point = (u: number, v: number): Vec2 => [x + s * u, y + s * v]
    stone(
      [
        point(-0.34, 0.03),
        point(-0.15, 0.194),
        point(0.353, 0.11),
        point(0.726, 0.464),
        point(1.001, 0.408),
        point(1.121, 0.05),
        point(0.888, 0.153),
        point(0.648, -0.192),
        point(-0.05, -0.206),
      ],
      x + 0.415 * s,
      y,
      0.255
    )
    for (const d of [-1, 1]) {
      const foot = (u: number, v: number): Vec2 => point(d > 0 ? u : 0.349 - u, v)
      stone(
        [
          foot(0.45, -0.116),
          foot(0.671, -0.056),
          foot(1.068, -0.03),
          foot(1.259, -0.348),
          foot(0.975, -0.161),
          foot(0.731, -0.194),
        ],
        ...foot(0.876, -0.097),
        0.194
      )
    }
  }
  stone(
    [
      [-0.984, 0.444],
      [-0.412, 0.602],
      [-0.023, 0.536],
      [-0.123, 0.083],
      [-0.644, 0.127],
    ],
    -0.33,
    0.321,
    0.231
  )
  for (const [x, y, h] of [
    [-0.265, 1.568, 0.91],
    [-1.267, 0.738, 0.479],
    [0.396, 1.152, 0.466],
  ]) {
    stone(
      [
        [x - 0.079, y - 0.117],
        [x - 0.196, y - 0.159],
        [x - 0.101, y - h * 0.699],
        [x + 0.15, y - h],
        [x + 0.068, y - 0.172],
      ],
      x - 0.04,
      y - h * 0.49,
      0.25
    )
    stone(
      [
        [x - 0.084, y - 0.089],
        [x - 0.09, y + 0.077],
        [x + 0.049, y + 0.136],
        [x + 0.098, y - 0.056],
        [x, y - 0.191],
      ],
      x + 0.037,
      y,
      0.206
    )
    for (const s of [-1, 1])
      strip(
        k,
        [
          [x, base + y - 0.189],
          [x + s * h * 0.327, base + y - h * 0.252],
          [x + s * h * 0.495, base + y + h * 0.014],
        ],
        0.12,
        0.058,
        lip
      )
  }
  arc(k, -0.41, base + 0.221, 0.255, 0.19, Math.PI * 2, 14, 0.049, lip)
  for (let i = 0; i < 3; i++) {
    const x = 0.202 * Math.cos((i * Math.PI) / 3),
      y = 0.202 * Math.sin((i * Math.PI) / 3)
    strip(
      k,
      [
        [-0.41 - x, base + 0.221 - y],
        [-0.41 + x, base + 0.221 + y],
      ],
      0.248 + i * 0.002,
      0.036,
      ashlar
    )
  }
}

export function entrance(k: Kit) {
  // The bronze leaves stand open against the deep reveal. Beyond them
  // are the revolving door, separate glazed transom and scalloped grille.
  const gold = 'metal:#a47f52',
    frame = 'metal:#332e28'
  k.box(0, 9.795, -1.48, 2.714, 6.154, 3.014, ashlar)
  k.box(0, 4.296, -2.865, 2.596, 4.761, 0.057, '#1d1915')
  k.box(0, 1.901, -1.434, 2.69, 0.198, 2.923, shadow)
  k.box(0, 2.461, -2.372, 1.697, 0.911, 0.722, bronze)
  k.box(0, 2.776, -1.988, 1.605, 0.236, 0.06, '!#e4d486')
  for (const x of [-0.54, 0, 0.54]) k.box(x, 3.139, -2.136, 0.251, 0.302, 0.171, '#504536')
  k.box(0, 3.665, -2.824, 1.622, 1.535, 0.049, '#865f4a')
  k.box(0, 3.592, -2.786, 0.813, 1.274, 0.038, '#c1ab84')
  for (const side of [-1, 1]) k.box(side * 0.88, 3.703, -2.614, 0.204, 1.672, 0.201, '#765446')
  k.box(0, 2.954, -2.291, 1.784, 0.092, 0.832, '#b39464')
  k.box(0, 4.461, -1.448, 2.271, 0.212, 2.188, frame)
  k.box(0, 3.199, -1.114, 0.074, 2.401, 0.071, bronze)
  for (let i = 0; i < 4; i++) {
    k.at(0, 0, -1.114, (Math.PI * (i + 0.398)) / 2, () => {
      k.box(0, 3.192, 0.489, 0.028, 2.362, 0.934, 'plateGlass:#bfd2ce')
      k.box(0, 3.186, 0.941, 0.051, 2.362, 0.056, frame)
      k.box(0.026, 3.075, 0.767, 0.04, 0.357, 0.044, gold)
      k.box(0, 2.052, 0.476, 0.058, 0.137, 0.953, frame)
    })
  }
  k.box(0, 5.597, -0.353, 2.2, 2.22, 0.045, 'plateGlass:#bfcdd4')
  k.box(0, 5.07, -0.687, 2.202, 1.159, 0.051, '#667986')
  k.box(0, 6.172, -0.687, 2.214, 1.052, 0.054, '#32383f')
  for (let row = 0; row < 5; row++) {
    const n = row % 2 ? 5 : 6
    for (let i = 0; i < n; i++)
      arc(k, (i - (n - 1) / 2) * 0.358, 5.695 + 0.193 * row, -0.295, 0.151, Math.PI, 6, 0.032, bronze)
  }
  for (const [y, h] of [
    [4.481, 0.115],
    [5.621, 0.171],
    [5.721, 0.039],
    [6.723, 0.096],
  ])
    k.box(0, y, -0.301, 2.276, h, 0.248, bronze)
  for (const s of [-1, 1]) {
    k.box(s * 0.388, 5.078, -0.28, 0.038, 1.13, 0.082, bronze)
    k.box(s * 1.102, 4.352, -0.221, 0.131, 4.738, 0.349, frame)
    k.box(s * 1.192, 4.387, -0.024, 0.107, 4.86, 0.997, bronze)
    for (let i = 0; i < 7; i++) {
      const y = 2.377 + i * 0.676
      k.box(s * 1.132, y, 0.053, 0.031, 0.612, 0.717, frame)
      k.box(s * 1.111, y, 0.052, 0.021, 0.507, 0.608, bronze)
    }
    k.box(s * 1.271, 4.468, 0.197, 0.193, 5.024, 0.684, ashlar)
    k.box(s * 1.488, 4.443, 0.14, 0.296, 4.991, 0.517, weathered)
    k.box(s * 1.856, 4.479, 0.164, 0.451, 5.019, 0.623, 'portland:#e8d6b4')
    for (const [y, h, w] of [
      [2.315, 0.664, 0.514],
      [2.668, 0.073, 0.549],
      [6.892, 0.329, 0.529],
      [7.114, 0.115, 0.619],
      [7.358, 0.426, 0.532],
      [7.568, 0.134, 0.708],
    ])
      k.box(s * 1.848, y, 0.215, w, h, 0.67, ashlar)
    k.box(s * 2.782, 2.754, 0.318, 0.827, 1.519, 0.855, ashlar)
    k.box(s * 2.782, 3.543, 0.313, 0.957, 0.121, 1.039, lip)
  }
  k.box(0, 6.781, 0.196, 2.779, 0.226, 0.706, ashlar)
  k.box(0, 7.154, 0.204, 3.67, 0.551, 0.512, weathered)
  k.box(0, 7.47, 0.218, 3.727, 0.131, 0.69, lip)
  k.box(0, 7.572, 0.202, 3.813, 0.103, 0.461, ashlar)
  for (const [text, y, width] of [
    ['MVNIFICENTIA · RICARDI · VICECOMITIS · FITZWILLIAM', 7.245, 3.004],
    ['A · D · MDCCCXVI', 7.043, 1.138],
  ] as const)
    k.sign(0, y, 0.476, width, 0.19, text, 'transparent', '#775936', 0, {
      font: 'Georgia,serif',
      weight: 500,
      tracking: 0.03,
      pixelsPerMetre: 475,
    })
  chariot(k)
}
// An original two-handled vase motif stands in for the changing
// exhibition artwork. All of the colour fields share the matte batch.
export function exhibition(k: Kit) {
  const glaze = '#382e35',
    gold = '#e8ae58',
    clay = '#b85b39'
  const body: Vec2[] = [
    [0, 0.328],
    [0.132, 0.341],
    [0.208, 0.184],
    [0.422, 0.299],
    [0.97, 0.555],
    [1.404, 0.628],
    [1.609, 0.549],
    [1.786, 0.265],
    [2.192, 0.244],
    [2.228, 0.352],
    [2.366, 0.331],
  ]
  const xy = (x: number, y: number, z: number): Point => [x, y, z]
  function band(x: number, w: number, a: number, b: number, z: number, tint: string) {
    const p = xy(x - w / 2, a, z),
      q = xy(x + w / 2, b, z)
    k.tri(p, xy(x + w / 2, a, z), q, tint)
    k.tri(p, q, xy(x - w / 2, b, z), tint)
  }
  band(0, 1.824, -1.241, 3.625, 0.009, '#914638')
  band(0, 1.824, -0.458, 3.425, 0.013, '#e3956a')
  band(0, 1.824, -0.329, 3.416, 0.018, '#f8bf8a')
  for (const s of [-1, 1]) {
    strip(
      k,
      [
        [0.202 * s, 2.164],
        [0.453 * s, 2.153],
        [0.534 * s, 2.053],
        [0.422 * s, 1.666],
      ],
      0.026,
      0.091,
      glaze
    )
    for (let i = 1; i < body.length; i++) {
      const [y, r] = body[i - 1],
        [v, d] = body[i]
      const p = xy(0, y, 0.033),
        q = xy(s * d, v, 0.033)
      const tint = i === 4 || i === 5 || i === 8 ? clay : glaze
      k.tri(p, xy(s * r, y, 0.033), q, tint)
      k.tri(p, q, xy(0, v, 0.033), tint)
    }
    for (let i = 0; i < 4; i++) {
      const x = i * 0.112 * s
      k.tri(
        xy(x, 1.286, 0.042),
        xy(x + s * 0.099, 1.286, 0.042),
        xy(x * 0.696 + s * 0.022, 0.819, 0.042),
        glaze
      )
    }
  }
  for (const [y, w] of [
    [0.764, 0.904],
    [1.321, 1.162],
    [1.504, 1.156],
    [1.897, 0.488],
    [2.232, 0.661],
  ])
    band(0, w, y, y + 0.029, 0.048, gold)
  band(0, 1.463, -0.033, 0, 0.049, glaze)
}
