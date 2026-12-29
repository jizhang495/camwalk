import type { Kit } from './kit'
import { limestone } from './limestone'
import { foliage, leafCard } from './plants'
import { foil, plate, reveal, ribbon, type Pt } from './regional/bodleyMasonry'
import { panel } from './wallPanel'

// St Bene't's, w134521042. The 2026 tower view and 2017 west view show
// the same north and west faces. The 2018 view looks into the north porch.
// Keep the measured ridges and 18.6 m parapet in BenetStreet.
export const aisleStone = limestone('#b19b77')
const flint = 'flint:#a89681'
const smallFlint = 'flint:#a59280'
const rubble = 'flint:#af997b'
const quoin = limestone('#9e937f', 0.19)
export const porchStone = limestone('#a49b85', 0.17)
const dress = limestone('#a99980', 0.3)
const worn = limestone('#867a66', 0.46)
const soot = limestone('#625743', 0.58)
const glass = 'leaded:#242533'
const lead = 'matte:#4b4d56'
const iron = 'metal:#26262a'
const dark = 'matte:#101018'
type Point = [number, number, number]

// The 2018 porch is noticeably stained under both rakes, behind the
// roses and at the damp foot. The lime beds remain much paler.
function porchLight([x, y]: Point) {
  const rake = 6.18 - (2.45 / 2.805) * Math.abs(x) - y
  const wet = 0.12 * Math.sin(5.6 * x + 1.1 * y) + 0.082 * Math.cos(3.2 * x - 6.3 * y)
  const foot = 0.47 * Math.max(0, 1 - Math.max(0, y) / 0.92)
  const runoff = 0.42 * Math.max(0, 1 - Math.abs(rake - 0.35) / 0.87)
  const rose = 0.21 * Math.max(0, 1 - Math.abs(Math.hypot(x, y - 1.99) - 1.81) / 0.52)
  return Math.max(0.26, 1.13 + wet - foot - runoff - rose)
}

// The porch has a light lime bed behind the worn blocks. Avoid a second
// layer of stones inside the doorway or in front of the carved trefoil.
export function ashlarFace(k: Kit, a: Point, b: Point, c: Point, tint: string) {
  const porch = tint === porchStone
  const uv = ([x, y]: Point): [number, number] => (porch ? [x * 2.36, y * 2.54] : [x * 1.93, y * 2.18])
  k.tri(a, b, c, tint, [uv(a), uv(b), uv(c)], porch ? [1.68, 1.68, 1.68] : undefined)
}

// Use intact faces from the five courses in the shared limestone scan.
// Shorter, darker stones and wider irregular joints distinguish the porch
// from the more even north aisle. All still batch with the dressings.
const faceSamples: Pt[] = [
  [0.946, 0.47],
  [0.39, 0.57],
  [0.85, 0.72],
  [2.2, 0.66],
  [1.807, 0.47],
]
const porchRadius = 1.026,
  porchSpring = 1.986,
  porchRise = 1.471
function blocks(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  z: number,
  tint: string,
  gable = false
) {
  const porch = tint === porchStone
  const support = tint === quoin
  // The tall corner support has dark weatherings over a warmer shaft.
  // Keep its individual courses close in tone to each other.
  const facing = support && high <= 3.69 ? dress : tint
  const pitch = porch ? 0.229 : 0.259
  const count = Math.max(1, Math.round((high - low) / pitch))
  const pick = (n: number) => {
    const v = 45711.12 * Math.sin(n * 71.374)
    return v - Math.floor(v)
  }
  const rake = (h: number) => {
    if (porch) return 2.805 * Math.min(1, (6.18 - h) / 2.45)
    return gable ? (r * (high - h)) / (high - low) : Infinity
  }
  // The west and north aisle have narrow, pale joints. Leave the solid
  // wall behind them for the skyline. Follow the slate verge on the gable.
  if (tint === aisleStone) {
    const bed = limestone('#c4b294', 0.07)
    const d = z * 0.5
    if (gable) ashlarFace(k, [l, low, d], [r, low, d], [0, high, d], bed)
    else panel(k, (l + r) / 2, (high + low) / 2, d, r - l, high - low, bed)
  }
  // Short and tall courses share a bed. Keep the bottom, springing
  // and top of each panel fixed while allowing the intervening lifts
  // to differ by a few centimetres.
  const level = (i: number) => {
    const offset = i === 0 || i === count ? 0 : (pick(i + low) - 0.5) * (porch ? 0.064 : 0.042)
    return low + ((high - low) * i) / count + offset
  }
  for (let i = 0; i < count; i++) {
    const y = level(i)
    const seed = y + l * 3.31
    const bed = (porch ? 0.017 : 0.012) * (0.75 + 0.5 * pick(seed))
    const top = level(i + 1) - bed
    const edge = Math.min(r, rake(y))
    // A half-ellipse clears the pointed opening, ending under the three orders.
    const height = Math.max(0, y - porchSpring) / porchRise
    const opening = porch && height < 1 ? porchRadius * Math.sqrt(1 - height ** 2) : 0
    let x = Math.max(l, -rake(y))
    while (x < edge) {
      const p = pick(x + seed)
      const width = (porch ? 0.53 : 0.58) * (0.52 + 0.87 * p)
      // Carry the end stones up to the rake instead of leaving an
      // exposed triangle of mortar where the course narrows.
      const joint = Math.max(x + width, -rake(top) + 0.14)
      const end = joint + (porch ? 0.33 : 0.2) > Math.min(edge, rake(top)) ? edge : joint
      const right = end - bed
      const stone = (a: number, b: number) => {
        if (b - a < 0.026) return
        const leftTop = Math.max(a, -rake(top)),
          rightTop = Math.min(b, rake(top))
        if (rightTop - leftTop < 0.012) return
        // Small losses at the ends of the stones, most visible on the
        // porch. Keep each corner inside its own bed and rake.
        const wear = (porch ? 0.011 : 0.008) * pick(8.2 * a + seed)
        const bl: Point = [Math.max(a, -rake(y + wear)), y + wear, z],
          br: Point = [b - wear, y, z],
          tr: Point = [rightTop, top - wear, z],
          tl: Point = [leftTop + wear, top, z]
        const tone = pick(a * 21.21 + y)
        const shade = (v: Point) => {
          if (porch) return (0.61 + tone * 1.02) * porchLight(v)
          if (support) return (high > 3.69 ? 0.74 : 0.93) + tone * 0.35
          const shelter = gable ? rake(v[1]) - Math.abs(v[0]) : high - v[1]
          const streak = Math.cos(2.65 * v[0] + 0.7 * v[1]) * Math.sin(6.2 * v[0] - 3.8 * v[1])
          return 0.83 + tone * 0.48 + 0.116 * streak - 0.26 * Math.max(0, 1 - shelter / 0.5)
        }
        const row = Math.floor(faceSamples.length * pick(seed * 4.13 + a))
        const [u, span] = faceSamples[row]
        const v = 0.6 * row + 0.035
        const uv = ([s, h]: Point): Pt => [
          u + (s - a) * Math.min(1.9, span / (b - a)),
          v + (h - y) * (0.53 / (top - y)),
        ]
        k.tri(bl, br, tr, facing, [uv(bl), uv(br), uv(tr)], [shade(bl), shade(br), shade(tr)])
        k.tri(bl, tr, tl, facing, [uv(bl), uv(tr), uv(tl)], [shade(bl), shade(tr), shade(tl)])
      }
      if (opening) {
        stone(x, Math.min(right, -opening))
        stone(Math.max(x, opening), right)
      } else stone(x, right)
      x = end
    }
  }
}

// Hilton's west view shows flatter, warmer pieces in the middle stage.
// Keep the flint scan's irregular beds across scales. The long raised
// courses on Trinity Lane form stripes on this much taller wall.
function courses(k: Kit, a: Point, b: Point, c: Point, tint: string) {
  const uv = ([x, y]: Point): Pt => {
    const drift = Math.sin(x * 1.87 + 0.63 * y)
    if (tint === rubble) return [1.16 * x + 0.087 * y + 0.074 * drift, 1.87 * y + 0.128 * drift]
    if (tint === smallFlint) return [1.28 * x + 0.061 * y, 1.57 * y + 0.094 * drift]
    return [0.97 * x + 0.086 * y, 1.23 * y + 0.084 * drift]
  }
  const gain = ([x, y]: Point) => {
    const foot = 1.18 + 1.13 * Math.min(1, (y + 0.75) / 11.04)
    return (y > 14.64 ? 1.82 : foot) + (tint === rubble ? 0.39 : 0.28) * Math.sin(3.8 * x + 1.6 * y)
  }
  k.tri(a, b, c, tint, [uv(a), uv(b), uv(c)], [gain(a), gain(b), gain(c)])
}

const repair = 6.3
function masonry(k: Kit, l: number, r: number, low: number, high: number, tint: string) {
  const n = Math.ceil((r - l) / 0.62)
  // Let the change in masonry above the west light follow the broken bed.
  const edge = (x: number, y: number): Point => [x, y === repair ? y + 0.174 * Math.sin(x * 3.96) : y, 0]
  for (let i = 0; i < n; i++) {
    const x = l + ((r - l) * i) / n,
      u = l + ((r - l) * (i + 1)) / n
    courses(k, edge(x, low), edge(u, low), edge(u, high), tint)
    courses(k, edge(x, low), edge(u, high), edge(x, high), tint)
  }
}

const archHeight = (t: number) => 0.57 * Math.sin(t) + 0.43 * (1 - Math.abs(Math.cos(t)))

// Sweep a face between two concentric profiles. A deep reveal has equal
// radii at different depths. The outer hood also widens towards the front.
function arch(
  k: Kit,
  x: number,
  y: number,
  r: number,
  rise: number,
  z: number,
  front: number,
  band: number,
  tint: string,
  fill?: string,
  round = false,
  wall?: [number, string]
) {
  const steps = r > 0.7 ? 16 : 10
  let a: Point = [x + r, y, z],
    b: Point = [x + r + band, y, front]
  let distance = 0
  for (let j = 1; j <= steps; j++) {
    const t = (Math.PI * j) / steps,
      u = Math.cos(t)
    const v = round ? Math.sin(t) : archHeight(t)
    const c: Point = [x + r * u, y + rise * v, z]
    const d: Point = [x + (r + band) * u, y + (rise + band) * v, front]
    if (fill) k.tri([x, y, z], a, c, fill)
    if (band === 0) {
      // Unroll the return using distance along the pointed head and depth.
      const next = distance + Math.hypot(c[0] - a[0], c[1] - a[1])
      k.tri(a, b, c, tint, [
        [distance, z],
        [distance, front],
        [next, z],
      ])
      k.tri(c, b, d, tint, [
        [next, z],
        [distance, front],
        [next, front],
      ])
      distance = next
    } else {
      k.tri(a, b, c, tint)
      k.tri(c, b, d, tint)
    }
    if (wall) {
      const p: Point = [b[0], wall[0], front],
        q: Point = [d[0], wall[0], front]
      if (wall[1] === flint || wall[1] === smallFlint) {
        courses(k, b, p, d, wall[1])
        courses(k, d, p, q, wall[1])
      } else {
        ashlarFace(k, b, p, d, wall[1])
        ashlarFace(k, d, p, q, wall[1])
      }
    }
    a = c
    b = d
  }
}

// Radial joints above the three-light window and the porch door. The
// dressed stones meet the outside of the existing projecting moulding.
function voussoirs(k: Kit, spring: number, r: number, rise: number, width: number) {
  arch(k, 0, spring, r, rise, 0.013, 0.014, width, limestone('#beac8d'))
  const point = (t: number, offset: number): Point => [
    (r + offset) * Math.cos(t),
    spring + (rise + offset) * archHeight(t),
    0.019,
  ]
  for (let i = 0; i < 24; i++) {
    const lo = (Math.PI * i) / 24 + 0.004
    const hi = (Math.PI * (i + 1)) / 24 - 0.004
    const a = point(lo, 0),
      b = point(lo, width),
      c = point(hi, width),
      d = point(hi, 0)
    // Unroll a single face of the limestone scan so that a bed joint
    // running along the aisle never cuts through an individual wedge.
    const row = (3 * i) % faceSamples.length
    const [u, w] = faceSamples[row]
    const v = row * 0.6 + 0.035
    const tint = i % 5 === 2 ? quoin : dress
    k.tri(a, b, c, tint, [
      [u, v],
      [u + w, v],
      [u + w, v + 0.53],
    ])
    k.tri(a, c, d, tint, [
      [u, v],
      [u + w, v + 0.53],
      [u, v + 0.53],
    ])
  }
}

// The central belfry pair shares a stone shaft. The two outer louvres
// sit higher on their own sills, with much smaller circular vents above.
function bells(k: Kit, width: number, stoneFaces: boolean) {
  const lo = 14.63,
    top = 18.3
  const upper = stoneFaces ? smallFlint : flint
  const strip = (l: number, r: number, t = top) => masonry(k, l, r, lo, t, upper)
  const middle = stoneFaces ? rubble : flint
  if (stoneFaces) masonry(k, -width / 2, width / 2, -0.75, repair, smallFlint)
  masonry(k, -width / 2, width / 2, stoneFaces ? repair : -0.75, 10.29, middle)
  masonry(k, -width / 2, width / 2, 10.29, lo, middle)
  for (const s of [-1, 1]) {
    const outer = 0.254 * width
    const x = s * outer
    const r = 0.289
    strip(Math.min((s * width) / 2, x + s * r), Math.max((s * width) / 2, x + s * r))
    strip(Math.min(s * 0.64, x - s * r), Math.max(s * 0.64, x - s * r))
    strip(x - r, x + r, 15.41)
    arch(k, x, 16.82, r, r, -0.186, 0, 0, worn, dark, true, [top, upper])
    panel(k, x, 16.115, -0.186, 2 * r, 1.41, dark)
    for (const j of [-1, 1]) k.box(x + j * (r + 0.022), 16.115, -0.093, 0.044, 1.41, 0.186, worn)
    const blade = stoneFaces ? 'matte:#959396' : 'matte:#757477'
    for (let i = 0; i < 13; i++) k.box(x, 15.476 + i * 0.104, -0.096, 0.577, 0.05, 0.132, blade, 0.42)
    k.box(x, 15.371, -0.075, 0.637, 0.078, 0.214, quoin)
    for (const [radius, z, tint] of [
      [0.192, 0.012, quoin],
      [0.136, 0.028, dark],
    ] as const)
      k.cyl(x - s * 0.302, 17.518, z, radius, radius, 0.028, tint, 12, Math.PI / 2)
    const centre = s * 0.32
    arch(k, centre, 16.182, 0.32, 0.32, -0.304, 0, 0, soot, dark, true, [top, upper])
    k.box(s * 0.676, 15.406, -0.151, 0.072, 1.552, 0.302, worn)
    k.box(s * 0.721, 15.982, 0.036, 0.332, 0.078, 0.121, quoin)
    for (let i = 0; i < 10; i++) k.box(centre, 14.79 + i * 0.139, -0.217, 0.634, 0.051, 0.104, iron, 0.4)
  }
  panel(k, 0, 15.406, -0.304, 1.28, 1.552, dark)
  k.cyl(0, 15.37, -0.058, 0.077, 0.113, 1.32, dress, 10)
  for (const y of [14.79, 15.93, 16.04]) k.cyl(0, y, -0.058, 0.132, 0.128, 0.086, worn, 10)
  k.box(0, 16.125, -0.064, 0.322, 0.134, 0.368, quoin)
  if (stoneFaces) {
    // The short stone strip down from the parapet meets the paired heads.
    k.box(0, 17.37, 0.011, 0.117, 1.81, 0.09, quoin)
    k.box(0, 16.49, 0.028, 0.255, 0.093, 0.113, dress)
  }
}

// Hilton’s 2017 west view and the 2026 tower view show the two mullions
// dividing at the spring. The outer arms meet the hood and the inner ones
// cross above the centre light, leaving a small glazed eye at the apex.
function westHead(k: Kit, x: number, spring: number, r: number, rise: number) {
  for (const side of [-1, 1]) {
    const stem = (path: Pt[], width: number, depth: number, tint: string) =>
      ribbon(
        k,
        path.map(([u, v]): Pt => [x + side * r * u, spring + rise * v]),
        width * 0.81,
        0.052,
        depth,
        tint
      )
    stem(
      [
        [1 / 3, -0.012],
        [0.353, 0.118],
        [0.431, 0.213],
        [0.523, 0.328],
        [0.549, 0.432],
        [0.526, 0.522],
        [0.462, 0.641],
        [0.409, 0.784],
      ],
      0.083,
      0.151,
      dress
    )
    stem(
      [
        [1 / 3, -0.012],
        [0.305, 0.124],
        [0.233, 0.208],
        [0.186, 0.31],
        [0.167, 0.409],
        [0.111, 0.504],
        [0, 0.584],
        [-0.1, 0.669],
        [-0.157, 0.756],
        [-0.139, 0.839],
        [-0.08, 0.93],
        [0, 0.997],
      ],
      0.072,
      side < 0 ? 0.156 : 0.16,
      dress
    )
    // Curved cusps spring from the arms of each side light.
    stem(
      [
        [0.541, 0.392],
        [0.422, 0.378],
        [0.347, 0.337],
        [0.305, 0.265],
      ],
      0.048,
      0.135,
      worn
    )
    stem(
      [
        [0.458, 0.653],
        [0.335, 0.656],
        [0.232, 0.696],
        [0.157, 0.756],
      ],
      0.057,
      0.14,
      worn
    )
    stem(
      [
        [0.186, 0.31],
        [0.292, 0.41],
        [0.323, 0.491],
        [0.303, 0.567],
      ],
      0.042,
      0.133,
      worn
    )
  }
}

// Diamond glazing, branching mullions and cusps. The large light in the
// end of the north aisle has three divisions and no broad transom.
function light(k: Kit, x: number, sill: number, spring: number, r: number, rise: number, n: number, bars = 4) {
  const h = spring - sill,
    y = (spring + sill) / 2
  const pane = n === 3 ? 'leaded:#465063' : glass
  panel(k, x, y, 0.028, 2 * r, h, pane)
  arch(k, x, spring, r, rise, 0.028, 0.134, 0.049, soot, pane)
  arch(k, x, spring, r + 0.049, rise + 0.049, 0.134, 0.171, 0.085, dress)
  arch(k, x, spring, r + 0.134, rise + 0.134, 0.171, -0.012, 0, worn)
  k.box(x, sill - 0.071, 0.082, 2 * r + 0.421, 0.148, 0.256, quoin, -0.16)
  for (const s of [-1, 1]) {
    k.box(x + s * (r + 0.024), y, 0.067, 0.049, h, 0.134, soot)
    k.box(x + s * (r + 0.091), y, 0.082, 0.085, h, 0.178, dress)
    k.box(x + s * (r + 0.082), spring, 0.105, 0.214, 0.114, 0.237, worn)
  }
  const w = (2 * r) / n
  for (let i = 0; i < n; i++) {
    const u = x - r + (i + 0.5) * w
    if (i) k.box(u - w / 2, y, 0.086, n === 3 ? 0.074 : 0.092, h, 0.131, dress)
    arch(k, u, spring, w / 2 - 0.047, 0.43 * w, 0.083, 0.145, 0.053, worn)
    for (const s of [-1, 1])
      arch(k, u + s * w * 0.197, spring + 0.092 * w, 0.155 * w, 0.171 * w, 0.09, 0.104, 0.031, worn)
    for (let j = 1; j < bars; j++) k.box(u, sill + (j * h) / bars, 0.054, w - 0.074, 0.032, 0.032, iron)
  }
  if (n === 3) return westHead(k, x, spring, r, rise)
  for (let i = 1; i < n; i++) {
    const u = x - r + i * w
    const h = rise * 0.806
    for (const s of [-1, 1]) {
      // Each branch bows out above the mullion, then turns back on
      // itself to meet the next cusp.
      const p = s * w
      ribbon(
        k,
        [
          [u, spring],
          [u + 0.038 * p, spring + h * 0.154],
          [u + 0.213 * p, spring + h * 0.293],
          [u + 0.287 * p, spring + h * 0.456],
          [u + 0.279 * p, spring + h * 0.594],
          [u + 0.167 * p, spring + h * 0.761],
          [u + 0.044 * p, spring + h * 0.877],
          [u, spring + h],
        ],
        0.063,
        0.056,
        0.143,
        '#806b50'
      )
    }
  }
}

// The flowering stems are visible in both the 2018 and 2026 views.
// Follow the outside of the orders, with the denser spray on the left.
function roses(k: Kit, s: number) {
  const leaf = foliage('#546836')
  const path = [
    [1.84, 0.22],
    [1.672, 1.68],
    [1.576, 2.47],
    [1.121, 3.477],
    [0.378, 3.891],
  ]
  for (let j = 1; j < path.length; j++) {
    const [x, y] = path[j - 1],
      [a, b] = path[j]
    k.rod(x * s, y, 0.217, a * s, b, 0.217, 0.018, 'matte:#493725', 5)
    const n = j === 1 ? 5 : s < 0 ? 25 : 14
    for (let i = 0; i < n; i++) {
      const u = s * (x + ((a - x) * i) / n),
        v = y + ((b - y) * i) / n
      const angle = i * 2.4 + j,
        p = Math.cos(angle),
        q = Math.sin(angle)
      const z = 0.31 + p * 0.067
      leafCard(
        k,
        (l, h) => [u + p * h * 0.427 - l * q * 0.128, v + q * h * 0.427 + l * p * 0.128, z + h * 0.046],
        leaf.tints[i % 4]
      )
      if (j > 1 && i % 6 === 3) {
        const X = u + 0.239 * p,
          Y = v + 0.239 * q
        for (const t of [-1, 1])
          k.tri(
            [X - t * 0.054, Y, z + 0.153],
            [X, Y - t * 0.081, z + 0.176],
            [X + t * 0.054, Y, z + 0.151],
            t < 0 ? '#c32b48' : '#9d1423'
          )
      }
    }
  }
}

// A convex section with a front and a back. Both faces of the open leaf
// and the narrow edges between its boards are visible through the gate.
function slab(k: Kit, ring: Pt[], depth: number, tint: string) {
  const face = (i: number, sign = 1): Point => [...ring[i], (sign * depth) / 2]
  for (let i = 2; i < ring.length; i++) {
    k.tri(face(0), face(i - 1), face(i), tint)
    k.tri(face(0, -1), face(i, -1), face(i - 1, -1), tint)
  }
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length
    const d = Math.hypot(ring[j][0] - ring[i][0], ring[j][1] - ring[i][1])
    k.tri(face(i), face(i, -1), face(j, -1), tint, [
      [0, 0],
      [0, depth],
      [d, depth],
    ])
    k.tri(face(i), face(j, -1), face(j), tint, [
      [0, 0],
      [d, depth],
      [d, 0],
    ])
  }
}

// Westlake's 2018 view has curled black straps on the closed left leaf.
// The right leaf swings into the porch, past the short stone reveal.
function porchDoor(k: Kit, r: number, spring: number, rise: number) {
  panel(k, 0, 1.71, -1.337, r * 2.32, 3.72, dark)
  k.box(0, -0.055, -0.646, 2 * r, 0.122, 1.414, worn)
  k.box(0, spring + rise + 0.033, -0.807, 2.36, 0.066, 1.08, dark)
  for (const s of [-1, 1]) {
    k.box(s * 1.148, 1.712, -0.824, 0.058, 3.71, 1.04, dark)
    k.box(s * (r + 0.068), 1.693, -0.301, 0.14, 3.552, 0.061, soot)
    k.at(s * (r - 0.036), 0, -0.261, s > 0 ? -1.091 : 0, () => {
      const w = (r - 0.041) / 7
      // Cut the head in the closed position, then swing the entire leaf.
      // Sample the same two-centred profile as the soffit at both edges.
      const top = (x: number): Pt => {
        const u = (r - 0.036 - Math.abs(x)) / r
        return [x, spring + rise * (0.57 * Math.sqrt(1 - u * u) + 0.43 * (1 - u))]
      }
      for (let i = 0; i < 7; i++) {
        const x = -s * (i + 0.5) * w
        const l = x - w / 2 + 0.0025,
          t = x + w / 2 - 0.0025
        const wood = i % 2 ? 'matte:#635755' : 'matte:#5b5052'
        slab(k, [[l, 0], [t, 0], top(t), top(x), top(l)], 0.079, s > 0 ? 'matte:#31292b' : wood)
      }
      for (const y of [0.625, 1.927]) k.box(-s * 0.369, y, 0.053, 0.738, 0.056, 0.038, iron)
      k.ball(-s * 0.893, 1.093, 0.084, 0.046, 0.052, 0.067, iron)
    })
  }
  for (const y of [0.625, 1.927]) {
    for (const s of [-1, 1]) {
      const scroll: [number, number][] = []
      for (let i = 0; i <= 14; i++) {
        const a = -Math.PI / 2 + 0.393 * i,
          t = 0.184 - i * 0.01
        scroll.push([-0.565 + t * Math.cos(a), y + s * (0.184 + t * Math.sin(a))])
      }
      ribbon(k, scroll, 0.034, -0.217, -0.168, iron)
    }
    k.ball(-0.252, y, -0.175, 0.051, 0.052, 0.036, iron)
  }
  k.box(-0.532, 1.297, -0.208, 0.439, 0.502, 0.038, iron)
  panel(k, -0.532, 1.297, -0.181, 0.337, 0.398, 'matte:#bbae94')
  panel(k, -0.532, 1.358, -0.172, 0.326, 0.184, 'matte:#702f20')
}

// The exposed weatherings slope down away from the wall. Close each side
// with a wedge so the stepped shoulders are solid even from the west.
function buttress(k: Kit, x: number, width: number, height: number, stoneFaces: boolean, levels: Pt[]) {
  let low = -0.14
  for (const [i, [y, front]] of levels.entries()) {
    const rear = levels[i + 1]?.[1] ?? 0.009
    k.box(x, (low + y) / 2, (front - 0.02) / 2, width, y - low, front + 0.02, quoin)
    if (stoneFaces) blocks(k, x - width / 2, x + width / 2, low, y, front + 0.009, quoin)
    k.at(x, 0, 0, -Math.PI / 2, () => {
      slab(
        k,
        [
          [rear, y],
          [front, y],
          [rear, y + height],
        ],
        width,
        dress
      )
    })
    const d = front - rear
    k.box(
      x,
      y + height / 2,
      (front + rear) / 2,
      width + 0.037,
      0.057,
      Math.hypot(height, d) + 0.042,
      worn,
      Math.atan2(height, d)
    )
    low = y
  }
}

function porch(k: Kit, stoneFaces: boolean) {
  const r = porchRadius,
    spring = porchSpring,
    rise = porchRise
  const backing = stoneFaces ? porchStone : quoin
  if (stoneFaces) {
    blocks(k, -2.805, 2.805, -0.16, 6.18, 0.007, porchStone)
    voussoirs(k, spring, r + 0.435, rise + 0.435, 0.253)
  }
  for (const s of [-1, 1]) {
    // Front ashlar stops at the opening, leaving a deep recess to the door.
    const l = Math.min(s * r, s * 2.805),
      u = Math.max(s * r, s * 2.805)
    ashlarFace(k, [l, -0.75, 0], [u, -0.75, 0], [u, 3.73, 0], backing)
    ashlarFace(k, [l, -0.75, 0], [u, 3.73, 0], [l, 3.73, 0], backing)
    roses(k, s)
    k.box(s * (r + 0.04), 0.914, -0.162, 0.08, 2.145, 0.324, soot)
    for (let i = 0; i < 3; i++)
      k.box(
        s * (r + 0.073 + i * 0.145),
        0.927,
        0.048 + i * 0.046,
        0.145,
        2.126,
        0.117 + i * 0.092,
        i === 1 ? worn : dress
      )
    k.box(s * (r + 0.258), spring, 0.142, 0.57, 0.13, 0.376, quoin)
    buttress(k, s * 2.511, 0.58, 0.36, stoneFaces, [
      [1.518, 0.505],
      [1.94, 0.333],
      [2.362, 0.16],
    ])
  }
  arch(k, 0, spring, r, rise, -0.324, 0, 0, soot, undefined, false, [3.73, backing])
  for (let i = 0; i < 3; i++) {
    const d = i * 0.145,
      z = i * 0.092
    arch(k, 0, spring, r + d, rise + d, z, z + 0.062, 0.145, i === 1 ? worn : dress)
    arch(k, 0, spring, r + d + 0.145, rise + d + 0.145, z + 0.062, z + 0.092, 0, soot)
  }
  arch(k, 0, spring, r + 0.435, rise + 0.435, 0.276, -0.012, 0, worn)
  porchDoor(k, r, spring, rise)
  // A continuous chamfer around the trefoil, with three recessed cheeks.
  const lobe = (radius: number) => foil(0, 5.069, radius, 3, Math.PI / 2, 8)
  const outer = lobe(0.469),
    rim = lobe(0.398),
    throat = lobe(0.349)
  reveal(k, outer, outer, 0.014, -0.123, worn)
  reveal(k, outer, rim, 0.137, 0.031, dress)
  reveal(k, rim, throat, 0.106, 0.094, soot)
  plate(k, throat, [], 0.012, dark)
}

// The 2018 porch and 2026 tower views show a narrow rubble parapet
// behind the lower slate slope. Its coping sits below the nave ridge.
function northParapet(k: Kit) {
  k.at(56.8, 0, 27.86, Math.PI, () => {
    k.box(0, 9.804, -0.213, 13.15, 1.412, 0.398, quoin)
    masonry(k, -6.575, 6.575, 9.13, 10.515, smallFlint)
    k.box(0, 9.847, -0.142, 13.24, 0.108, 0.54, dress)
    k.box(0, 10.552, -0.158, 13.29, 0.103, 0.571, quoin)
    k.box(0, 10.622, -0.158, 13.33, 0.045, 0.592, lead)
    for (const side of [-1, 1]) k.box(6.466 * side, 9.8, -0.157, 0.218, 1.437, 0.4, dress)
    for (const x of [-0.1, 6.148]) {
      k.box(x, 9.589, 0.115, 0.347, 0.326, 0.251, iron)
      k.box(x, 9.746, 0.111, 0.421, 0.074, 0.31, iron)
      k.cyl(x, 7.883, 0.11, 0.072, 0.072, 3.09, iron, 6)
    }
  })
}

export function churchOpenings(k: Kit, stoneFaces: boolean) {
  k.at(50.23, 0, 18.275, Math.PI, () => porch(k, stoneFaces))
  if (stoneFaces) {
    northParapet(k)
    // The exposed west return runs back to the north aisle.
    k.at(47.425, 0, 20.29, -Math.PI / 2, () => blocks(k, -2.015, 1.89, 0, 3.73, 0.009, aisleStone))
  }
  k.at(43.34, 0, 25.1, -Math.PI / 2, () => {
    if (stoneFaces) {
      blocks(k, -2.92, 2.92, 0, 6.23, 0.009, aisleStone)
      blocks(k, -2.92, 2.92, 6.23, 7.7, 0.009, aisleStone, true)
      voussoirs(k, 4.354, 1.257 + 0.134, 2.048 + 0.134, 0.193)
      k.box(0, 1.483, 0.046, 5.84, 0.1, 0.139, dress, -0.17)
    }
    light(k, 0, 1.676, 4.354, 1.257, 2.048, 3, stoneFaces ? 6 : 4)
    for (const s of [-1, 1]) {
      k.cyl(2.624 * s, 3.096, 0.094, 0.077, 0.077, 6.282, iron, 8)
      k.cyl(2.624 * s, 6.027, 0.094, 0.198, 0.077, 0.274, iron, 8)
      if (stoneFaces) {
        k.rod(2.624 * s, 6.107, 0.094, s < 0 ? -3.164 : 2.92, 6.23, 0.094, 0.069, iron, 6)
        for (const y of [2.5, 4.91]) k.cyl(2.624 * s, y, 0.094, 0.098, 0.098, 0.066, iron, 8)
      }
    }
  })
  k.at(0, 0, 22.18, Math.PI, () => {
    // Omit the courses hidden behind the north porch.
    if (stoneFaces) {
      blocks(k, -62.72, -53.035, 0, 6.23, 0.009, aisleStone)
      blocks(k, -47.425, -43.34, 0, 6.23, 0.009, aisleStone)
      blocks(k, -53.035, -47.425, 3.73, 6.23, 0.009, aisleStone)
      k.box(-52.82, 6.211, 0.251, 19.21, 0.149, 0.126, iron)
    }
    // The north-west buttress returns beside the rainwater head. Its
    // upper weatherings are visible above the fence in both west views.
    buttress(k, -43.678, 0.652, 0.165, stoneFaces, [
      [1.23, 0.242],
      [2.46, 0.206],
      [3.69, 0.172],
      [4.58, 0.135],
      [5.327, 0.096],
    ])
    // Two weathered shoulders form the V beside the rainwater head.
    if (stoneFaces) {
      k.at(-43.678, 0, 0.045, 0, () => {
        for (const s of [-1, 1]) {
          slab(
            k,
            [
              [Math.min(0, s * 0.326), 5.321],
              [Math.max(0, s * 0.326), 5.321],
              [s * 0.326, 5.81],
            ],
            0.118,
            worn
          )
        }
      })
    }
    light(k, -45.877, 1.773, 4.004, 0.481, 0.842, 1)
    for (const x of [53.985, 57.31, 60.95]) light(k, -x, 1.775, 4.004, 0.69, 1.081, 2)
  })
  k.at(68.635, 0, 33.87, Math.PI / 2, () => {
    for (const x of [-4.24, 0, 4.24]) light(k, x, 1.781, 4.038, 0.697, 1.092, 2)
  })
  k.at(64.72, 0, 25.1, Math.PI / 2, () => light(k, 0.397, 1.764, 4.074, 0.738, 1.112, 2))

  k.box(46.75, 6.94, 31.685, 6.944, 15.38, 7.294, flint)
  k.box(46.75, 16.481, 31.685, 6.24, 3.703, 6.59, flint)
  for (const y of [10.29, 14.63]) {
    k.box(46.75, y - 0.051, 31.685, 7.143, 0.132, 7.493, worn)
    k.box(46.75, y + 0.018, 31.685, 7.231, 0.065, 7.581, lead)
  }
  k.box(46.75, 18.448, 31.685, 7.064, 0.321, 7.414, lead)
  // Back-projecting the top of the vane in both west views gives
  // approximately 25.5 m at the centre of the roof, above the parapet.
  k.at(46.75, 18.6, 31.685, 0, () => {
    k.cyl(0, 1.891, 0, 0.127, 0.406, 3.801, lead, 10)
    k.cyl(0, 5.106, 0, 0.049, 0.082, 3.245, iron, 10)
    k.cyl(0, 3.972, 0, 0.171, 0.175, 0.104, iron, 10)
    k.ball(0, 6.058, 0, 0.154, 0.176, 0.154, iron)
    for (let j = 0; j < 4; j++) {
      k.at(0, 6.058, 0, (j * Math.PI) / 2, () => {
        k.rod(0, 0, 0, 0.974, 0, 0, 0.027, iron, 6)
        for (const s of [-1, 1]) k.rod(0.557, 0, 0, 0.932, s * 0.117, 0, 0.02, iron, 5)
      })
    }
    k.ball(0, 6.819, 0, 0.071, 0.106, 0.071, iron)
    k.rod(-0.377, 6.794, 0, 0.408, 6.794, 0, 0.024, iron, 6)
  })
  for (const s of [-1, 1]) {
    k.at(46.75, 0, 31.685 + s * 3.665, s > 0 ? 0 : Math.PI, () => bells(k, 6.98, stoneFaces))
    k.at(46.75 + s * 3.49, 0, 31.685, (s * Math.PI) / 2, () => bells(k, 7.33, stoneFaces))
    for (const t of [-1, 1]) {
      const x = 46.75 + 3.348 * s,
        z = 31.685 + 3.523 * t
      k.box(x, 8.786, z, 0.323, 19.053, 0.323, quoin)
      for (let j = 0; j < 13; j++) {
        // Longer stones bond into the rubble on alternate returns.
        const toe = stoneFaces ? 0.166 + 0.053 * Math.sin(3.54 * j) : 0
        const a = j % 2 ? toe : 0,
          b = j % 2 ? 0 : toe
        k.box(x - (a * s) / 2, 0.533 + j * 1.397, z - (b * t) / 2, 0.362 + a, 0.579, 0.362 + b, dress)
      }
    }
  }
  k.at(43.26, 0, 31.685, -Math.PI / 2, () => {
    light(k, 0.101, 1.426, 4.311, 0.974, 1.633, 2)
    panel(k, 0, 8.031, 0.036, 0.522, 1.522, dark)
    for (const s of [-1, 1]) k.box(s * 0.292, 8.031, 0.061, 0.09, 1.638, 0.137, quoin)
  })
}
