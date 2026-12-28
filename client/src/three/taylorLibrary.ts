import type { Kit } from './kit'
import { collegeGlazing } from './blocks/collegeGlazing'
import { limestone } from './limestone'
import { archRing, block, foil, light, plate, reveal, ribbon, type Pt } from './regional/bodleyMasonry'
import { panel, windowGlass } from './wallPanel'

type Point = [number, number, number]

// Taylor Library, w148880401. The north wall has two surveyed planes.
// Txllxt TxllxT, 12 September 2010, https://commons.wikimedia.org/?curid=71347645
// N Chadwick, 9 January 2016, https://www.geograph.org.uk/photo/4935544
// White brick and carved stone, https://historicengland.org.uk/listing/the-list/list-entry/1122620
const stock = 'stock:#f9edd9:#706350:0.92'
const stained = 'stock:#ffe6b4:#4a3825:0.96'
const dress = limestone('#c49762')
const worn = limestone('#88613e', 0.29)
const edge = limestone('#daa86f')
const recess = limestone('#5b422f', 0.51)
const oak = '#493322'
const drain = 'enamel:#3c3938'

const rectangle = (x: number, w: number, low: number, high: number): Pt[] => [
  [x - w / 2, low],
  [x + w / 2, low],
  [x + w / 2, high],
  [x - w / 2, high],
]

// A shallow segmental head with a narrow dark fillet inside the splay.
// The clear glass, front bevel and drip each follow the same curve.
const sill = 1.21
const crown = (r: number, x: number) => 3.77 + r - 0.22 * (x / (0.97 + r)) ** 2
function segment(x: number, r: number): Pt[] {
  const side = 0.97 + r
  const arc = Array.from({ length: 11 }, (_, i): Pt => {
    const dx = side * (1 - i / 5)
    return [x + dx, crown(r, dx)]
  })
  return [[x - side, sill - r], [x + side, sill - r], ...arc]
}

// Keep the same metre UVs across both surveyed planes. Pale, washed
// faces under the oriel contrast with the dark beds and soot on the
// pier to its right. Vary the deposit over broad areas between openings.
function lowerBrick(k: Kit, w: number, arches: Pt[][], east: boolean) {
  const course = east ? 0 : Math.hypot(9.69, 3.75)
  const tint = (x: number, y: number) => {
    const u = x + course
    const stain = Math.sin(4.15 * u + 1.5 * y) * 0.29 + Math.cos(u * 2.52 - y) * 0.25
    const washed = Math.max(0, 1 - Math.abs(u - 6.93) * 0.6)
    const corner = Math.max(0, 1 - Math.abs(u - 10.39))
    const runoff = 0.53 * Math.sin(19.416 * u + 2.56 * y) + 0.42 * Math.cos(y * 11.755 + u * 6.786)
    const drip = Math.max(0, 1 - Math.abs(y - 3.9) * 1.82)
    const deposit = Math.max(
      0.215,
      1.39 + washed * 0.58 + stain - 0.23 * corner + (0.303 + 0.65 * corner) * runoff - 0.381 * drip
    )
    // At the bend both wall planes share an edge. Limit the dark overlap
    // between the runoff and the deposit at the two neighbouring hoods.
    const bend = corner * Math.max(0, 1 - Math.abs(y - 3.88) * 0.788)
    const underStops = corner * Math.max(0, Math.min(1, (3.43 - y) / 0.61))
    return (deposit + Math.max(0, 1 - deposit) * 0.787 * bend) * (1 - 0.19 * underStops)
  }
  const p = ([x, y]: Pt): Point => [x, y, 0.144]
  const uv = ([x, y]: Pt): Pt => [x + course, y]
  const face = (a: Pt, b: Pt, c: Pt) =>
    k.tri(p(a), p(b), p(c), stained, [uv(a), uv(b), uv(c)], [tint(...a), tint(...b), tint(...c)])
  const band = (a: Pt, b: Pt, top: number) => {
    const c: Pt = [b[0], top]
    face(a, b, c)
    face(a, c, [a[0], top])
  }
  const base = arches[0][0][1]
  const top = 5.155
  band([0, 0.51], [w, 0.51], base)
  for (let i = 0; i <= arches.length; i++) {
    const left = i === 0 ? 0 : arches[i - 1][1][0]
    const right = i === arches.length ? w : arches[i][0][0]
    let low = base
    for (const y of [
      1.09,
      1.318,
      1.535,
      1.86,
      2.12,
      2.386,
      2.673,
      2.889,
      3.158,
      3.365,
      3.713,
      3.927,
      4.289,
      4.746,
      top,
    ]) {
      const n = Math.max(2, Math.round((right - left) / 0.235))
      for (let j = 0; j < n; j++)
        band([left + ((right - left) * j) / n, low], [left + ((right - left) * (j + 1)) / n, low], y)
      low = y
    }
    if (i === arches.length) break
    const arc = arches[i]
    for (let j = 3; j < arc.length; j++) band(arc[j], arc[j - 1], top)
  }
}

// The hood ends are small carved heads. Flat planes in the eyes, hair
// and cheeks catch light even where the arch is in shade. One stop in
// the close view turns towards the next window.
function headStop(k: Kit, x: number, yaw: number) {
  k.at(x, 3.361, 0.202, yaw, () => {
    const ring = (y: number, w: number, d: number): Point[] =>
      [
        [-1, -0.44],
        [-0.95, 0.69],
        [-0.55, 1],
        [0.55, 1],
        [0.95, 0.69],
        [1, -0.44],
      ].map(([u, v]) => [u * w, y, v * d])
    const bands = [
      ring(-0.135, 0.056, 0.111),
      ring(-0.025, 0.105, 0.133),
      ring(0.074, 0.104, 0.132),
      ring(0.099, 0.146, 0.156),
      ring(0.166, 0.115, 0.101),
    ]
    for (let i = 1; i < bands.length; i++) {
      const a = bands[i - 1],
        b = bands[i]
      for (let j = 1; j < a.length; j++) {
        const tint = i > 2 ? worn : dress
        k.tri(a[j - 1], a[j], b[j], tint)
        k.tri(a[j - 1], b[j], b[j - 1], tint)
      }
    }
    const jaw = bands[0],
      crest = bands[4]
    for (let i = 2; i < jaw.length; i++) {
      k.tri(jaw[0], jaw[i], jaw[i - 1], worn)
      k.tri(crest[0], crest[i - 1], crest[i], dress)
    }
    // The carved locks wrap into the returns so that the profile is
    // recognisable when the head is turned away from the camera.
    function curl(x: number, y: number, z: number, w: number, h: number) {
      const knot = (i: number): Point => [
        x + w * Math.sin((i * Math.PI) / 4),
        y + h * Math.cos((i * Math.PI) / 4),
        z,
      ]
      for (let i = 0; i < 8; i++)
        k.tri(knot(i + 1), knot(i), [x - 0.008, y + 0.005, z + 0.029], i < 3 || i > 6 ? dress : worn)
    }
    for (let j = -2; j <= 2; j++)
      curl(j * 0.045, 0.111 + 0.014 * Math.cos(j * 2.87), 0.126 - 0.008 * Math.abs(j), 0.033, 0.036)
    const nose: Point = [0, -0.022, 0.189]
    for (const s of [-1, 1]) {
      for (let j = 0; j < 3; j++)
        curl(s * (0.101 + j * 0.006), 0.058 - j * 0.054, 0.089 - 0.006 * j, 0.029, 0.043)
      const cheek: Point = [s * 0.033, -0.035, 0.128]
      const bridge: Point = [0, 0.06, 0.131]
      if (s > 0) k.tri(nose, cheek, bridge, edge)
      else k.tri(nose, bridge, cheek, edge)
      ribbon(
        k,
        [
          [0, 0.037],
          [s * 0.049, 0.052],
          [s * 0.081, 0.037],
        ],
        0.018,
        0.111,
        0.154,
        dress
      )
      panel(k, s * 0.044, 0.019, 0.135, 0.044, 0.015, recess)
      panel(k, s * 0.044, 0.009, 0.138, 0.028, 0.006, edge)
      ribbon(
        k,
        [
          [s * 0.109, -0.059],
          [s * 0.132, 0.054],
          [s * 0.086, 0.124],
        ],
        0.046,
        -0.016,
        0.102,
        worn
      )
    }
    panel(k, 0, -0.063, 0.132, 0.056, 0.009, recess)
    panel(k, 0, -0.073, 0.129, 0.045, 0.009, edge)
  })
}

// The dark casements across Bene’t Street interrupt the light falling
// into the middle panes. Shade the pane itself so the probe can move
// across one continuous piece of glass. The fine glints start at a
// glazing bar or transom, with a different height in each bay.
function pane(k: Kit, a: number, b: number, index: number, j: number, tint: string) {
  const tilt = 0.012 * Math.sin(index * 5.36 + j * 1.439)
  const drift = 0.052 * Math.cos(index * 2.513 + j * 0.633)
  const z = (x: number, y: number) => 0.035 + tilt * (x - a - 0.5 * (b - a)) + 0.003 * (y - 2.36)
  const u = a + (b - a) * (0.38 + drift)
  // A narrow line of shade on the brighter stone reflected across
  // the street. Keep it continuous with the broader gradients above.
  const rows = [
    [1.802, 0.17, 0.24, 0.47],
    [1.946 + drift, 0.946, 0.13, 0.19],
    [2.167 + drift, 0.785, 1.173, 0.841],
    [2.498 + drift, 0.92, 1.389, 0.697],
    [2.522 + drift, 0.23, 0.345, 0.089],
    [2.569 + drift, 0.73, 1.109, 0.139],
    [2.819 + drift, 1.061, 0.37, 0.113],
    [2.96, 0.51, 0.43, 0.22],
  ]
  const sample = (i: number, col: number) => {
    const x = [a, u, b][col],
      y = rows[i][0]
    const p: Point = [x, y, z(x, y)]
    const f = rows[i][(index + j) % 2 ? 3 - col : col + 1]
    return { p, f }
  }
  for (let i = 1; i < rows.length; i++) {
    for (let col = 0; col < 2; col++) {
      const l = sample(i - 1, col),
        r = sample(i - 1, col + 1),
        q = sample(i, col + 1),
        p = sample(i, col)
      k.tri(l.p, r.p, q.p, tint, undefined, [l.f, r.f, q.f])
      k.tri(l.p, q.p, p.p, tint, undefined, [l.f, q.f, p.f])
    }
  }
  const edge = (index + j) % 2 ? a + 0.062 : b - 0.062
  const sliver = index === 1 || index === 3 ? 'glass:#f1f3f5' : 'glass:#d3d8da'
  const length = 0.291 + 0.127 * Math.sin(index + j * 5.12)
  if ((index + j) % 3 !== 0) panel(k, edge, 2.96 - length * 0.5, 0.053, 0.019, length, sliver)
  if (j === 1) {
    const left = a + (b - a) * (0.415 + drift * 4)
    panel(k, left, 1.938 + drift, 0.053, 0.021, 0.275 + drift * 2, sliver)
    if (index % 2 === 0) {
      panel(k, left + 0.012, 1.8 - length / 2, 0.05, 0.023, length, sliver)
      panel(k, left + 0.049, 1.737, 0.047, 0.46, 0.016, 'glass:#e3c691')
    }
  }
}

function hall(k: Kit, x: number, i: number) {
  const glass = segment(x, 0)
  const frame = segment(x, 0.055)
  const mouth = segment(x, 0.153)
  const outside = segment(x, 0.325)
  plate(k, outside, [mouth], 0.158, dress)
  // Narrow water marks directly below the carved stops. Vary the
  // affected courses and retain some clean, recently washed jambs.
  for (const s of [-1, 1]) {
    if ((i + s) % 3 === 0) continue
    const u = x + s * 1.219
    const low = 2.673 + 0.383 * Math.sin(i * 3.77 + s)
    k.tri(
      [u - 0.045, 3.424, 0.161],
      [u + 0.008, low, 0.161],
      [u + 0.034, 3.424, 0.161],
      dress,
      undefined,
      [0.48, 0.937, 0.73]
    )
    panel(k, u, 1.739 + 0.148 * Math.sin(i * 3.44 + s), 0.164, 0.148, 0.009, worn)
  }
  reveal(k, mouth, frame, 0.158, 0.082, edge)
  plate(k, frame, [glass], 0.076, oak)
  reveal(k, glass, glass, 0.076, 0.04, oak)

  // Two dark transoms and unequal lights, with the central pane much
  // wider than either side. Vary the reflected light across the street.
  const sky = ['glass:#97826b', 'glass:#b9bdc2', 'glass:#886e47', 'glass:#77766f', 'glass:#8a7758']
  const room = ['glass:#856b49', 'glass:#a9a69c', 'glass:#a38052', 'glass:#746a58', 'glass:#89674a']
  const rail = 1.8,
    head = 2.96
  const columns = [-0.97, -0.551, 0.551, 0.97]
  for (let j = 0; j < 3; j++) {
    const a = columns[j],
      b = columns[j + 1]
    const u = x + (a + b) / 2
    const side = i === 2 && j === 2 ? 'glass:#98a0a3' : room[(i + j + 1) % room.length]
    const tint = j === 1 ? room[i] : side
    windowGlass(k, u, (sill + rail) / 2, 0.036, b - a, rail - sill, 0, true, room[(i + 3) % room.length])
    pane(k, x + a, x + b, i, j, tint)
    if ((j + i) % 3 === 0) {
      const u = x + a + 0.079
      panel(k, u, 3.14, 0.044, 0.022, 0.36, 'glass:#d3dcdf')
      panel(k, u + 0.078, 3.234, 0.042, 0.16, 0.013, 'glass:#9d9b95')
    }
    for (const edge of [a + 0.078, b - 0.078]) {
      panel(k, x + edge, rail - 0.029, 0.112, 0.061, 0.036, '#221e1b')
      panel(k, x + edge, head + 0.027, 0.112, 0.061, 0.031, '#221e1b')
    }
  }
  plate(k, [[x - 0.97, head], [x + 0.97, head], ...glass.slice(2)], [], 0.036, sky[i])
  // A fine step of light on the raised wood, separated from the glass
  // by the nearly black rebate. The stiles run across both transoms.
  const rebate = '#211915'
  for (const y of [rail, head]) {
    k.box(x, y, 0.054, 1.95, 0.079, 0.068, rebate)
    k.box(x, y, 0.094, 1.95, 0.043, 0.024, '#664e37')
    panel(k, x, y + 0.017, 0.109, 1.95, 0.009, '#a1825e')
  }
  for (const side of [-1, 1]) {
    const u = side * columns[2]
    const h = crown(0, u) - sill
    k.box(x + u, sill + h / 2, 0.068, 0.087, h, 0.092, rebate)
    k.box(x + u, sill + h / 2, 0.115, 0.044, h, 0.018, '#685340')
    panel(k, x + u - 0.016, sill + h / 2, 0.127, 0.009, h, '#94765a')
  }
  block(k, x, 0.81, 0.943, 2.625, 0.14, 0.204, edge, true)

  const hood = segment(x, 0.361).slice(2)
  const stop = 1.331
  ribbon(k, [[x + stop, 3.462], ...hood, [x - stop, 3.462]], 0.07, 0.131, 0.224, worn)
  for (const s of [-1, 1]) {
    if ((i === 1 && s === 1) || (i === 2 && s === -1)) continue
    headStop(k, x + s * stop, i === 3 && s === -1 ? 0.76 : -0.17 * s)
  }
  return outside
}

// Each upper light has its own cusped head. White joinery and curtains
// sit behind the stone webs, which cast the deeper shade in the corners.
function upper(k: Kit, x: number, y: number, z: number, count: number, seed: number): Pt[] {
  const pitch = 0.749
  const width = count * pitch
  const arch = { x, sill: y, w: width + 0.28, spring: y + 2.21, apex: y + 3.34 }
  const outer = archRing(arch, 0, 0.13, 5)
  const openings: Pt[][] = []
  const w = pitch - 0.134
  for (let i = 0; i < count; i++) {
    const u = x + (i + (1 - count) / 2) * pitch
    const spring = y + 2.055
    const shape = light(u, w, y, spring, spring + 0.57, 0.28)
    const index = seed + i
    openings.push(shape)
    plate(k, shape.slice(2), [], z - 0.103, 'glass:#82919e')
    collegeGlazing(k, u, (y + spring) / 2, z - 0.103, w, spring - y, {
      seed: index,
      style: 'sash',
      curtain: index % 5 === 0 ? 'drawn' : 'open',
      rail: 0.57,
    })
    for (const side of [-1, 1]) {
      block(k, u + side * (w / 2 - 0.021), y, spring, 0.043, z - 0.117, z - 0.076, '#f4eee7')
    }
    k.box(u, y + 1.172, z - 0.092, w, 0.049, 0.049, '#eae7de')
  }
  const foilLight = foil(x, y + 2.882, 0.192, 4, 0, 3)
  openings.push(foilLight)
  plate(k, foilLight, [], z - 0.103, 'glass:#343435')
  plate(k, outer, openings, z, dress)
  for (const hole of openings) reveal(k, hole, hole, z, 0.115, edge)
  ribbon(k, outer.slice(2), 0.084, z - 0.012, z + 0.084, worn)
  k.box(x, y - 0.069, z, width + 0.455, 0.118, 0.202, edge)
  return outer
}

// Mottled soffit and the square boss above the washed pier. Grade
// the actual surfaces, keeping a single set of ashlar maps through the
// changes of plane. The narrow dark line is directly under the drip.
type StoneSample = { p: Point; uv: Pt; value: number }
function cut(k: Kit, a: StoneSample, b: StoneSample, c: StoneSample, d: StoneSample, finish: string) {
  k.tri(a.p, b.p, c.p, finish, [a.uv, b.uv, c.uv], [a.value, b.value, c.value])
  k.tri(a.p, c.p, d.p, finish, [a.uv, c.uv, d.uv], [a.value, c.value, d.value])
}

// Scatter small differences in the stone without aligning a band of
// colour with a diagonal of the mesh or a ray of the quatrefoil.
function mottling(i: number, j: number) {
  const n = Math.sin(i * 137.03 + j * 11.543) * 835.155
  return n - Math.floor(n) - 0.5
}

function soffit(k: Kit, x: number) {
  const cols = 25,
    rows = 7
  const point = (i: number, j: number): StoneSample => {
    const v = (j + (j === 0 || j === rows ? 0 : 0.23 * Math.sin(i * 4.613 + j * 3.11))) / rows
    const t = (i + (i === 0 || i === cols ? 0 : 0.205 * Math.cos(i * 1.784 - j * 6.04))) / cols
    const u = (2 * t - 1) * (1.222 + 0.455 * v)
    const patch = 0.695 * mottling(i, j)
    const lip = 0.289 * v ** 6 + 0.19 * (2 * t - 1) ** 8
    return {
      p: [x + u, 4.35 + 0.675 * v, 0.517 + 0.333 * v],
      uv: [u + 0.73, 0.75 * v + 0.25],
      value: 1.168 + patch - lip,
    }
  }
  let line = Array.from({ length: cols + 1 }, (_, i) => point(i, 0))
  for (let j = 1; j <= rows; j++) {
    const next = line.map((_, i) => point(i, j))
    const finish = 'portland:#edb881'
    for (let i = 0; i < cols; i++) {
      if ((i + j) % 2) cut(k, line[i], line[i + 1], next[i + 1], next[i], finish)
      else cut(k, line[i + 1], next[i + 1], next[i], line[i], finish)
    }
    line = next
  }
}

function boss(k: Kit, x: number, flower: Pt[]) {
  const corners = rectangle(x, 1.024, 3.209, 4.23)
  const ring = (level: number) =>
    flower.map(([u, v], i): StoneSample => {
      const t = (i * 4) / flower.length
      const a = corners[(Math.floor(t) + 1) % 4],
        b = corners[(Math.floor(t) + 2) % 4]
      const p = u + (a[0] + (b[0] - a[0]) * (t % 1) - u) * level
      const q = v + (a[1] + (b[1] - a[1]) * (t % 1) - v) * level
      const wear = 0.426 * mottling(i, level * 10.582)
      return {
        p: [p, q, 0.462],
        uv: [p - x + 0.76, q - 3.1],
        value: 1.221 + wear - 0.189 * level ** 4,
      }
    })
  let inside = ring(0)
  for (const t of [0.337, 0.729, 1]) {
    const outer = ring(t)
    for (let i = 0; i < flower.length; i++) {
      const next = (i + 1) % flower.length
      cut(k, inside[i], outer[i], outer[next], inside[next], edge)
    }
    inside = outer
  }
}

// Broad sloping corbel and its small shield over the pier between two
// ground lights. Keep the relief shallow at the rail, with the projecting
// brick bay and the deepest part of the cornice above head height.
function oriel(k: Kit, x: number) {
  const shield: Pt[] = [
    [x - 0.148, 3.907],
    [x - 0.116, 3.7],
    [x, 3.577],
    [x + 0.116, 3.7],
    [x + 0.148, 3.907],
  ]
  const flower = foil(x, 3.774, 0.302, 4, 0, 6)
  k.box(x, 3.71, 0.238, 1.024, 1.028, 0.321, dress)
  boss(k, x, flower)
  reveal(k, flower, flower, 0.462, 0.057, dress)
  plate(k, flower, [], 0.405, worn)
  ribbon(k, [...flower, flower[0]], 0.018, 0.452, 0.476, dress)
  // Small folded leaves in the four open lobes behind the plain shield.
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    const point = (u: number, v: number, depth: number): Point => [
      x + u * Math.cos(a) - v * Math.sin(a),
      3.774 + u * Math.sin(a) + v * Math.cos(a),
      depth,
    ]
    for (const sign of [-1, 1]) {
      const start = point(0.108, sign * 0.012, 0.407),
        tip = point(0.229, sign * 0.084, 0.415),
        fold = point(0.203, sign * 0.045, 0.452)
      const side = point(0.153, sign * 0.099, 0.433)
      k.tri(start, sign > 0 ? fold : tip, sign > 0 ? tip : fold, dress)
      k.tri(start, sign > 0 ? tip : side, sign > 0 ? side : tip, edge)
      const nub = point(0.227, sign * 0.017, 0.435)
      const outer = point(0.256, sign * 0.054, 0.42)
      k.tri(nub, sign > 0 ? outer : fold, sign > 0 ? fold : outer, edge)
      k.tri(fold, sign > 0 ? outer : tip, sign > 0 ? tip : outer, dress)
    }
  }
  // The small, pale rectangular inset in the pier has no legible text.
  k.box(x + 0.187, 2.015, 0.151, 0.186, 0.119, 0.032, recess)
  panel(k, x + 0.187, 2.015, 0.171, 0.146, 0.086, edge)
  plate(k, shield, [], 0.47, edge)
  reveal(k, shield, shield, 0.405, -0.065, dress)
  for (const s of [-1, 1]) {
    k.box(x + 0.512 * s, 3.708, 0.394, 0.013, 1.041, 0.136, dress)
    const u = x + s * 0.689
    k.cyl(u, 3.403, 0.286, 0.167, 0.092, 0.347, worn, 7)
    for (let j = 0; j < 3; j++) {
      const h = 3.518 - j * 0.103
      ribbon(
        k,
        [
          [u - s * 0.093, h + 0.091],
          [u, h - 0.015],
          [u + s * 0.095, h - 0.046],
          [u + s * 0.119, h + 0.051],
        ],
        0.038,
        0.345,
        0.458,
        dress
      )
    }
    k.cyl(u - s * 0.053, 3.294, 0.395, 0.083, 0.054, 0.145, edge, 6, -0.31)
  }
  for (let i = 0; i < 3; i++) {
    k.box(x, 3.004 + i * 0.086, 0.268, 0.666 + 0.137 * i, 0.103, 0.287 + 0.068 * i, i === 1 ? worn : dress)
    k.box(x, 4.096 + i * 0.106, 0.246, 2.072 + 0.195 * i, 0.125, 0.427 + 0.059 * i, i === 1 ? dress : edge)
  }
  const a: [number, number, number] = [x - 1.222, 4.35, 0.517],
    b: [number, number, number] = [x + 1.222, 4.35, 0.517],
    c: [number, number, number] = [x + 1.677, 5.025, 0.85],
    d: [number, number, number] = [x - 1.677, 5.025, 0.85]
  soffit(k, x)
  for (const [l, h] of [
    [b, c],
    [d, a],
  ]) {
    const u: typeof a = [l[0], l[1], 0.131]
    const v: typeof a = [h[0], h[1], 0.131]
    k.tri(l, u, v, worn)
    k.tri(l, v, h, worn)
  }
  for (const y of [5.035, 5.176, 5.272, 5.636, 9.214])
    k.box(
      x,
      y,
      0.474,
      y === 5.176 ? 3.61 : 3.506,
      0.113,
      y === 5.176 ? 0.985 : 0.887,
      y === 5.035 ? worn : edge
    )
  // Worn roll mouldings cast narrow, broken lines of shade beneath the drip.
  k.box(x, 5.081, 0.874, 3.54, 0.052, 0.182, worn)
  k.box(x, 5.241, 0.925, 3.631, 0.041, 0.113, dress)
  k.box(x, 5.566, 0.849, 3.439, 0.046, 0.099, worn)
  // Fine joints on the sloping underside continue the line of the
  // stepped masonry across the corbel.
  const joint = (u: number, v: number): Point => [x + u, 4.35 + v * 0.675, 0.521 + 0.333 * v]
  const seam = (u: number, v: number, w: number, h: number) => {
    const p = joint(u, v),
      q = joint(u + w, v),
      r = joint(u + w, v + h),
      s = joint(u, v + h)
    k.tri(p, q, r, worn)
    k.tri(p, r, s, worn)
  }
  seam(-1.416, 0.467, 2.832, 0.016)
  for (const side of [-1, 1]) {
    seam(side * 0.433, 0, 0.011, 0.466)
    seam(side * 0.857, 0.485, 0.011, 0.47)
  }
  const main = upper(k, x, 5.765, 0.843, 3, 8)
  plate(k, rectangle(x, 3.36, 5.069, 9.222), [main], 0.843, stock)
  for (const s of [-1, 1]) block(k, x + s * 1.657, 5.052, 9.178, 0.055, 0.135, 0.841, stock)
  k.box(x, 9.268, 0.485, 3.407, 0.055, 0.821, drain)
}

export function taylorLibrary(k: Kit, w: number, face: 'library' | 'inner') {
  const east = face === 'library'
  const n = east ? 3 : 2
  const pitch = w / n
  const holes: Pt[][] = []
  const arches = Array.from({ length: n }, (_, j) => hall(k, (j + 0.5) * pitch, j + (east ? 0 : 3)))
  lowerBrick(k, w, arches, east)
  // The projecting bay has a brick back at the upper floor. The pair
  // to its west is set into the turn towards the Corpus Clock.
  for (const y of [5.354, 9.47]) {
    holes.push(upper(k, pitch / 2, y, 0.144, 2, (east ? 2 : 5) + Math.round(y)))
    if (east && y > 9) holes.push(upper(k, 2 * pitch, y, 0.144, 2, 14))
  }
  plate(k, rectangle(w / 2, w, 5.155, 13.2), holes, 0.144, stock)
  // Close the thin returns to the shell at the street ends and the bend.
  for (const u of [0.009, w - 0.009]) block(k, u, 0.55, 13.2, 0.018, -0.021, 0.141, stock)
  k.box(w / 2, -0.145, 0.069, w, 1.47, 0.187, worn)
  k.box(w / 2, 0.568, 0.099, w, 0.118, 0.189, dress)
  for (const y of [5.196, 9.22, 13.202]) {
    k.box(w / 2, y - 0.069, 0.151, w, 0.047, 0.14, worn)
    k.box(w / 2, y, 0.126, w, 0.094, 0.251, edge)
  }
  if (east) oriel(k, 2 * pitch)
  const x = east ? 0.154 : w - 0.184
  k.cyl(x, 6.59, 0.207, 0.048, 0.053, 13.217, drain, 8)
  for (let i = 0; i < 5; i++) k.cyl(x, 1.19 + 2.65 * i, 0.21, 0.068, 0.066, 0.068, drain, 8)
}
