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
const stock = 'stock:#fff7df:#75634b:1'
const stained = 'stock:#ffe8bb:#4a3825:0.96'
const washedPier = 'stock:#ffe6b4:#594328:0.74'
const darkBeds = 'stock:#ffe6b4:#3b291b:0.78'
const dress = limestone('#c49762')
const worn = limestone('#88613e', 0.29)
const edge = limestone('#daa86f')
// The exposed corner has pale, washed beds and much less ochre in the
// dressings than the sheltered bank windows farther down Bene’t Street.
const cornerStock = 'stock:#cee5ff:#747274:0.79'
const streetStock = 'stock:#dbe8f4:#79736a:0.79'
const cornerDress = limestone('#c7ae8f')
const cornerEdge = limestone('#d2c9b7')
const cornerShade = limestone('#8f8579', 0.32)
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

// The projecting bay sits over a wider pier. In the matched view the
// adjacent opening ends about 20 cm farther east than equal spacing gives.
const extraPierWidth = 0.2
const orielCentre = (pitch: number) => 2 * pitch - extraPierWidth / 2

// Pale, washed faces under the oriel contrast with the dark beds and soot
// on the pier to its right. Keep the same UVs across the bend.
function lowerBrick(k: Kit, w: number, arches: Pt[][], east: boolean) {
  const course = east ? 0 : Math.hypot(9.69, 3.75)
  const centre = orielCentre((east ? w : course) / 3)
  const tint = (x: number, y: number) => {
    const u = x + course
    const stain = Math.sin(4.15 * u + 1.5 * y) * 0.29 + Math.cos(u * 2.52 - y) * 0.25
    const washed = Math.max(0, 1 - Math.abs(u - centre) * 0.6)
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
    // Broken deposits under the projecting string course, most visible
    // between the corbel and the two hoods at the change of plane.
    const field = Math.max(0, Math.min(1, (y - 3.9) * 1.93))
    const soot = field * (0.21 + 0.18 * Math.cos(u * 6.2 + y) + 0.37 * runoff)
    const light = Math.max(
      0.17,
      (deposit + Math.max(0, 1 - deposit) * 0.787 * bend) * (1 - 0.19 * underStops) - soot
    )
    return east ? light : 0.49 + light * 0.78
  }
  const p = ([x, y]: Pt): Point => [x, y, 0.144]
  const base = arches[0][0][1]
  const face = (a: Pt, b: Pt, c: Pt) => {
    const washed = east && a[0] >= arches[1][1][0] && a[0] < arches[2][0][0] && c[1] <= 3.158
    const deep = c[1] < 1.86 && Math.abs((a[0] + b[0]) / 2 - centre) > 0.315
    const finish = !east ? streetStock : washed ? (deep ? darkBeds : washedPier) : stained
    // The photograph shows about 18 courses below the lowest roll.
    // Fit the taller beds between the sill and the corbel only.
    const uv = ([x, y]: Pt): Pt => [x + course, washed ? base + 0.72 * (y - base) : y]
    k.tri(p(a), p(b), p(c), finish, [uv(a), uv(b), uv(c)], [tint(...a), tint(...b), tint(...c)])
  }
  const band = (a: Pt, b: Pt, top: number) => {
    const c: Pt = [b[0], top]
    face(a, b, c)
    face(a, c, [a[0], top])
  }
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
    for (let j = 3; j < arc.length; j++) {
      const a = arc[j],
        b = arc[j - 1]
      band(a, b, 4.42)
      band([a[0], 4.42], [b[0], 4.42], 4.82)
      band([a[0], 4.82], [b[0], 4.82], top)
    }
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
      ring(0.099, 0.119, 0.134),
      ring(0.156, 0.089, 0.095),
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
      curl(j * 0.045, 0.104 + 0.014 * Math.cos(j * 2.87), 0.142 - 0.009 * Math.abs(j), 0.037, 0.044)
    const nose: Point = [0, -0.022, 0.197]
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

// Cool plaster at the left, the warmer stone opposite the third bay and
// a grey return in the bend. The panes keep their moving probe. The
// differences in the light they catch from the street are approximate.
const streetGlass = [
  ['#665742', '#887557', '#707272'],
  ['#9a9991', '#b9bdc2', '#9ea4a8'],
  ['#8d7456', '#9e825e', '#8c9394'],
  ['#767875', '#858988', '#646964'],
  ['#826953', '#78654c', '#666157'],
]
// The western windows face the open street. Keep the sky probe, without
// the measured Bene’t Street reflection or its opposite shopfronts.
const westGlass = ['#9babb2', '#a69e8c', '#b5aa96', '#8c979b', '#989889']

function pane(k: Kit, x: number, a: number, b: number, bay: number, j: number) {
  const west = bay >= streetGlass.length
  const glass = west
    ? 'glass:' + westGlass[(bay + j * 2) % westGlass.length]
    : 'streetWindow:' + streetGlass[bay][j]
  const tilt = 0.005 * Math.cos(5.36 * bay + 1.439 * j)
  // U follows the two wall planes, with the opposite sash centred from
  // the close photograph. V is the perpendicular distance in metres from
  // each bay to No. 9 or the Chop House, including the turn at the corner.
  const origin = (bay < 3 ? 0 : Math.hypot(9.69, 3.75)) - 9.31
  const across = west ? 0 : [8.67, 8.75, 8.93, 9.29, 9.9][bay]
  const steps = j === 1 ? 4 : 2
  const line = (y: number, strength: number) =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps
      const u = a + (b - a) * t
      // The short chords tuck into the timber rebate under the arch.
      const h = y || crown(0, u) + 0.008
      const p: Point = [x + u, h, 0.041 + tilt * (u - (a + b) / 2) + (h - 2.36) * 0.001]
      const uv: Pt = west ? [x + u, h] : [x + u + origin, across]
      const variation = j === 1 ? 0.18 : 0.49
      const shade = 1 - 0.24 * (2 * t - 1) ** 2 + variation * mottling(i + bay, j + y)
      return { p, uv, light: strength * shade }
    })
  let low = line(sill, 0.35)
  for (const [y, strength] of [
    [1.8, 0.7],
    [2.35, 0.89],
    [3.25, 1.17],
    [0, 0.69],
  ]) {
    const high = line(y, strength)
    for (let i = 1; i <= steps; i++) {
      const l = low[i - 1],
        r = low[i],
        p = high[i - 1],
        q = high[i]
      k.tri(l.p, r.p, q.p, glass, [l.uv, r.uv, q.uv], [l.light, r.light, q.light])
      k.tri(l.p, q.p, p.p, glass, [l.uv, q.uv, p.uv], [l.light, q.light, p.light])
    }
    low = high
  }
}

// Pale arched stones are washed where they face the street. The long
// jambs retain darker runs below the stops. Keep the same ashlar courses
// across these changes and grade the actual face up to the splay.
function archFace(k: Kit, outside: Pt[], mouth: Pt[], bay: number) {
  for (let i = 0; i < outside.length; i++) {
    const j = (i + 1) % outside.length
    const jamb = i === 1 || j === 0
    const steps = jamb ? 11 : 1
    const gain = i === 0 ? 1.02 : jamb ? 0.88 : 1.35
    const stone = (ring: Pt[], n: number): StoneSample => {
      const t = n / steps
      const x = ring[i][0] + (ring[j][0] - ring[i][0]) * t
      const y = ring[i][1] + (ring[j][1] - ring[i][1]) * t
      const patch = mottling(x + bay, y)
      return { p: [x, y, 0.158], uv: [2 * x, 2 * y], value: gain + (jamb ? 0.88 : 0.6) * patch }
    }
    for (let n = 0; n < steps; n++) {
      cut(
        k,
        stone(outside, n),
        stone(outside, n + 1),
        stone(mouth, n + 1),
        stone(mouth, n),
        bay >= 3 ? cornerEdge : edge
      )
    }
  }
}

function hall(k: Kit, x: number, i: number) {
  const trim = i >= 3 ? cornerDress : dress
  const glass = segment(x, 0)
  const frame = segment(x, 0.055)
  const mouth = segment(x, 0.153)
  const outside = segment(x, 0.325)
  archFace(k, outside, mouth, i)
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
  reveal(k, mouth, frame, 0.158, 0.082, trim, 0.53)
  plate(k, frame, [glass], 0.076, oak)
  reveal(k, glass, glass, 0.076, 0.04, oak)

  // Two dark transoms and unequal lights, with the central pane much
  // wider than either side. Vary the reflected light across the street.
  const rail = 1.8,
    head = 2.96
  const columns = [-0.97, -0.551, 0.551, 0.97]
  for (let j = 0; j < 3; j++) {
    const a = columns[j],
      b = columns[j + 1]
    pane(k, x, a, b, i, j)
    for (const edge of [a + 0.078, b - 0.078]) {
      panel(k, x + edge, rail - 0.029, 0.112, 0.061, 0.036, '#221e1b')
      panel(k, x + edge, head + 0.027, 0.112, 0.061, 0.031, '#221e1b')
    }
  }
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
  block(k, x, 0.81, 0.943, 2.625, 0.14, 0.204, i >= 3 ? cornerEdge : edge, true)

  // The narrow projecting bead is lighter than the dirt on the
  // underside of the hood. Return it vertically into the carved stops.
  const stop = 1.331
  const hood: Pt[] = [[x + stop, 3.462], ...segment(x, 0.361).slice(2), [x - stop, 3.462]]
  ribbon(k, hood, 0.07, 0.131, 0.224, i >= 3 ? cornerShade : worn)
  ribbon(k, hood, 0.036, 0.219, 0.245, trim)
  for (const s of [-1, 1]) {
    if ((i === 1 && s === 1) || (i === 2 && s === -1)) continue
    headStop(k, x + s * stop, i === 3 && s === -1 ? 0.76 : -0.17 * s)
  }
  return outside
}

// Each upper light has its own cusped head. White joinery and curtains
// sit behind the stone webs, which cast the deeper shade in the corners.
function upper(k: Kit, x: number, y: number, z: number, count: number, seed: number, openStreet = false): Pt[] {
  const pitch = 0.749
  const width = count * pitch
  const arch = { x, sill: y, w: width + 0.28, spring: y + 2.21, apex: y + 3.34 }
  const outer = archRing(arch, 0, 0.13, 5)
  // The three lights over the dial have a shallow hood following their
  // heads. The paired opening above them retains a high pointed arch.
  const clock = openStreet && count === 3
  if (clock) {
    for (let i = 2; i < outer.length; i++) {
      const t = 1 - (2 * (i - 2)) / (outer.length - 3)
      outer[i] = [x + (arch.w * t) / 2, y + 2.945 - 0.25 * t * t]
    }
  }
  const openings: Pt[][] = []
  const w = pitch - 0.134
  for (let i = 0; i < count; i++) {
    const u = x + (i + (1 - count) / 2) * pitch
    const spring = y + 2.055
    const shape = light(u, w, y, spring, spring + 0.57, 0.28)
    const index = seed + i
    openings.push(shape)
    // Break up the brightest pair with a grey fold on one side and a
    // little less sky in the other. Keep the three lower lights clear.
    const sky = !openStreet ? 'glass:#82919e' : seed === 25 ? 'glass:#a7baca' : 'glass:#bfced8'
    plate(k, shape.slice(2), [], z - 0.103, sky)
    if (openStreet && (clock || index % 5 !== 0)) {
      // These sashes face the open sky above the wall opposite. Keep the
      // lower pane a little greyer under the white meeting rail.
      const low =
        clock && i === 1 ? 'glass:#bac9d1' : ['glass:#b6babc', 'glass:#a3afb8', 'glass:#acbdc1'][index % 3]
      windowGlass(k, u, y + 0.586, z - 0.103, w, 1.172, 0, true, low)
      windowGlass(k, u, y + 1.6135, z - 0.103, w, 0.883, 0, false, sky)
    } else {
      collegeGlazing(k, u, (y + spring) / 2, z - 0.103, w, spring - y, {
        seed: index,
        style: 'sash',
        curtain: index % 5 === 0 ? 'drawn' : 'open',
        curtainTint: openStreet && index === 25 ? 'glass:#a8afae' : undefined,
        rail: 0.57,
      })
    }
    for (const side of [-1, 1]) {
      block(k, u + side * (w / 2 - 0.021), y, spring, 0.043, z - 0.117, z - 0.076, '#f4eee7')
    }
    k.box(u, y + 1.172, z - 0.092, w, 0.049, 0.049, '#eae7de')
  }
  const lip = openStreet ? cornerEdge : edge
  for (const offset of clock ? [-pitch / 2, pitch / 2] : [0]) {
    const hole = foil(x + offset, y + (clock ? 2.642 : 2.882), clock ? 0.127 : 0.192, 4, 0, 3)
    openings.push(hole)
    plate(k, hole, [], z - 0.103, 'glass:#343435')
  }
  plate(k, outer, openings, z, openStreet ? cornerDress : dress)
  for (const hole of openings) reveal(k, hole, hole, z, 0.115, lip)
  ribbon(k, outer.slice(2), 0.084, z - 0.012, z + 0.084, openStreet ? cornerShade : worn)
  if (openStreet) {
    ribbon(k, outer.slice(2), 0.044, z + 0.077, z + 0.115, lip)
    for (const shape of openings.slice(0, count)) ribbon(k, shape.slice(2), 0.038, z - 0.016, z + 0.04, lip)
  }
  k.box(x, y - 0.069, z, width + 0.455, 0.118, 0.202, lip)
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
    const patch = 0.85 * mottling(i, j)
    const lip = 0.289 * v ** 6 + 0.19 * (2 * t - 1) ** 8
    return {
      p: [x + u, 4.35 + 0.675 * v, 0.517 + 0.333 * v],
      uv: [u + 0.73, 0.75 * v + 0.25],
      value: 1.262 + patch - lip,
    }
  }
  let line = Array.from({ length: cols + 1 }, (_, i) => point(i, 0))
  for (let j = 1; j <= rows; j++) {
    const next = line.map((_, i) => point(i, j))
    const finish = 'portland:#f7b36f'
    for (let i = 0; i < cols; i++) {
      if ((i + j) % 2) cut(k, line[i], line[i + 1], next[i + 1], next[i], finish)
      else cut(k, line[i + 1], next[i + 1], next[i], line[i], finish)
    }
    line = next
  }
}

function boss(k: Kit, x: number, flower: Pt[]) {
  const corners = rectangle(x, 1.024, 3.209, 4.253)
  const ring = (level: number) =>
    flower.map(([u, v], i): StoneSample => {
      const t = (i * 4) / flower.length
      const a = corners[(Math.floor(t) + 1) % 4],
        b = corners[(Math.floor(t) + 2) % 4]
      const p = u + (a[0] + (b[0] - a[0]) * (t % 1) - u) * level
      const q = v + (a[1] + (b[1] - a[1]) * (t % 1) - v) * level
      const wear = 0.64 * mottling(i, level * 10.582)
      return {
        p: [p, q, 0.462],
        uv: [p - x + 0.76, q - 3.1],
        value: 1.453 + wear - 0.268 * level ** 4,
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
  reveal(k, flower, flower, 0.462, 0.037, dress)
  plate(k, flower, [], 0.425, worn)
  ribbon(k, [...flower, flower[0]], 0.018, 0.452, 0.476, dress)
  // Paired curled leaves sit inside the recessed quatrefoil. Fold each
  // scroll over a bright ridge, leaving the dark stone visible at its eye.
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    const point = (u: number, v: number, depth: number): Point => [
      x + u * Math.cos(a) - v * Math.sin(a),
      3.774 + u * Math.sin(a) + v * Math.cos(a),
      depth,
    ]
    for (const side of [-1, 1]) {
      const strip = (j: number) => {
        const angle = (j - 2) * 0.87
        const radius = 0.074 - j * 0.007
        const p = (r: number, z: number) =>
          point(0.202 + r * Math.sin(angle), side * (0.054 + r * Math.cos(angle)), z)
        return [p(radius + 0.02, 0.424), p(radius, 0.469 - 0.001 * j), p(radius - 0.019, 0.453)]
      }
      let start = strip(0)
      for (let j = 1; j <= 6; j++) {
        const end = strip(j)
        for (let n = 0; n < 2; n++) {
          const left = side > 0 ? end : start,
            right = side > 0 ? start : end
          const foot = n ? 1.65 : 0.74,
            tip = n ? 1.06 : 1.65
          k.tri(left[n], right[n], right[n + 1], edge, undefined, [foot, foot, tip])
          k.tri(left[n], right[n + 1], left[n + 1], edge, undefined, [foot, tip, tip])
        }
        start = end
      }
    }
  }
  // The small, pale rectangular inset in the pier has no legible text.
  k.box(x + 0.187, 2.015, 0.151, 0.186, 0.119, 0.032, recess)
  panel(k, x + 0.187, 2.015, 0.171, 0.146, 0.086, edge)
  // A small bevel catches the sky on the otherwise plain shield.
  const bevel = shield.map(([u, y]): Pt => [x + (u - x) * 0.91, 3.77 + (y - 3.77) * 0.9])
  reveal(k, shield, shield, 0.405, -0.065, dress)
  reveal(k, shield, bevel, 0.47, -0.015, edge, 0.92)
  plate(k, bevel, [], 0.485, edge)
  for (const s of [-1, 1]) {
    k.box(x + 0.512 * s, 3.708, 0.394, 0.013, 1.041, 0.136, dress)
    const u = x + s * 0.689
    k.cyl(u, 3.403, 0.286, 0.167, 0.092, 0.347, worn, 7)
    for (let j = 0; j < 3; j++) {
      // Folded curls flank the shield. Let each tip turn out of the
      // carved block towards the light before it tucks back underneath.
      const h = 3.512 - j * 0.105
      const curl = [
        [-0.122, 0.093, 0.392],
        [-0.071, -0.012, 0.404],
        [0.035, -0.066, 0.36],
        [0.122, -0.019, 0.375],
        [0.103, 0.068, 0.433],
        [0.054, 0.052, 0.482],
        [0.029, 0.005, 0.409],
      ].map(([dx, dy, z]): Point => [u + s * (dx - 0.017 * j), h + dy, z])
      const ridge: Point = [u + s * (0.036 - 0.017 * j), h - 0.018, 0.507 - 0.021 * j]
      const root: Point = [u, h, 0.286]
      for (let n = 0; n < curl.length; n++) {
        const p = curl[n],
          q = curl[(n + 1) % curl.length]
        k.tri(s > 0 ? p : q, s > 0 ? q : p, ridge, n < 3 ? worn : n === 5 ? edge : dress)
        k.tri(s > 0 ? q : p, s > 0 ? p : q, root, worn)
      }
    }
    k.cyl(u - s * 0.053, 3.294, 0.395, 0.083, 0.054, 0.145, edge, 6, -0.31)
  }
  for (let i = 0; i < 3; i++) {
    const low = 3.004 + i * 0.086,
      high = 4.096 + i * 0.106
    const foot = 0.333 + 0.0685 * i,
      cornice = 1.036 + 0.0975 * i
    k.box(x, low, 0.268, 2 * foot, 0.103, 0.287 + 0.068 * i, worn)
    const zFoot = 0.411 + 0.034 * i
    k.rod(x - foot - 0.004, low, zFoot, x + foot + 0.004, low, zFoot, 0.041, edge)
    const z = 0.46 + 0.0295 * i
    // The lowest two mouldings die into the plain face of the boss.
    const end = cornice + 0.004
    if (i === 2) {
      k.box(x, high, 0.246, 2 * cornice, 0.125, 0.545, dress)
      k.rod(x - end, high, z, x + end, high, z, 0.043, edge)
    } else {
      for (const s of [-1, 1]) {
        const u = x + (s * (cornice + 0.512)) / 2
        k.box(u, high, 0.246, cornice - 0.512, 0.125, 0.427 + 0.059 * i, dress)
        k.rod(x + 0.514 * s, high, z, x + end * s, high, z, 0.043, edge)
      }
    }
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
  k.rod(x - 1.77, 5.081, 0.926, x + 1.77, 5.081, 0.926, 0.046, dress)
  k.rod(x - 1.815, 5.241, 0.954, x + 1.815, 5.241, 0.954, 0.03, edge)
  k.box(x, 5.566, 0.849, 3.439, 0.046, 0.099, worn)
  k.rod(x - 1.716, 5.612, 0.913, x + 1.716, 5.612, 0.913, 0.035, dress)
  // Fine joints on the sloping underside continue the line of the
  // stepped masonry across the corbel.
  const joint = (u: number, v: number): Point => [x + u, 4.35 + v * 0.675, 0.521 + 0.333 * v]
  const seam = (u: number, v: number, w: number, h: number) => {
    const p = joint(u, v),
      q = joint(u + w, v),
      r = joint(u + w, v + h),
      s = joint(u, v + h)
    k.tri(p, q, r, dress)
    k.tri(p, r, s, dress)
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

// A paler expanse of stock brick runs round the bend beside the oriel.
// The change is confined to the storey between the two string courses.
function upperCorner(k: Kit, left: number, right: number) {
  const n = Math.ceil((right - left) / 0.28)
  const point = (i: number, y: number): StoneSample => {
    const x = left + (right - left) * (i / n)
    const bend = x - right
    const width = x - left
    const wash = Math.min(1, width * 2.25, 2.5 * (y - 5.155), 1.3 * (9.22 - y))
    const stain = 0.32 * Math.cos(7 * bend - y) + 0.55 * mottling(bend, y)
    return { p: [x, y, 0.144], uv: [x, y], value: 1 + wash * (1.02 + stain) }
  }
  let low = 5.155
  for (const high of [5.47, 5.93, 6.55, 7.21, 8.62, 9.22]) {
    for (let i = 0; i < n; i++) {
      cut(k, point(i, low), point(i + 1, low), point(i + 1, high), point(i, high), stock)
    }
    low = high
  }
}

// The white brick at the exposed end is several shades lighter than
// under the oriel. Run the same courses through the spandrels and darken
// the few beds immediately beneath each ledge. Each opening runs from
// lower left to lower right, then around the head towards the left.
function exposedBrick(k: Kit, start: number, end: number, low: number, high: number, holes: Pt[][]) {
  const point = (x: number, y: number): StoneSample => {
    const drip = Math.max(0, 1 - (high - y) / 0.5)
    const weather = 0.17 * Math.sin(x * 4.2 + y * 0.73) + 0.32 * mottling(x, y)
    const wash = low < 1 ? 1.45 : 1.99
    return { p: [x, y, 0.144], uv: [x, y], value: wash + weather - 0.52 * drip }
  }
  const band = (a: Pt, b: Pt, y: number) =>
    cut(k, point(...a), point(...b), point(b[0], y), point(a[0], y), streetStock)
  const pier = (l: number, r: number) => {
    const n = Math.ceil((r - l) / 0.47)
    for (let j = 0; j < n; j++) {
      const x = l + (j * (r - l)) / n,
        u = l + ((j + 1) * (r - l)) / n
      let y = low
      for (const h of [low + 0.63, high - 1.63, high - 0.52, high]) {
        band([x, y], [u, y], h)
        y = h
      }
    }
  }
  let x = start
  for (const hole of holes) {
    const [l, sill] = hole[0],
      r = hole[1][0]
    pier(x, l)
    band([l, low], [r, low], sill)
    for (let i = 3; i < hole.length; i++) band(hole[i], hole[i - 1], high)
    x = r
  }
  pier(x, end)
}

// The photograph resolves two gable ends above the paired lights. Both
// copings stay below the 15.1 m roof samples behind them. The narrow
// parapets do not replace or lift the surveyed roof.
function bankGable(k: Kit, x: number, z: number, half: number) {
  const foot = 13.18,
    apex = 14.716
  const rake: Pt[] = [
    [x - half, foot],
    [x, apex],
    [x + half, foot],
  ]
  const [l, tip, r] = rake
  const p = ([u, y]: Pt, d: number): Point => [u, y, z - d]
  k.tri(p(l, 0), p(r, 0), p(tip, 0), cornerStock, [l, r, tip], [1.91, 1.85, 1.25])
  k.tri(p(r, 0.325), p(l, 0.325), p(tip, 0.325), cornerStock, [r, l, tip])
  ribbon(k, rake, 0.124, z - 0.36, z + 0.052, cornerShade)
  ribbon(k, rake, 0.069, z + 0.049, z + 0.097, cornerEdge)
}

// Tapered weatherings at each end of the old portal cornice. Keep their
// feet on the existing 4.28 m cap, clear of the clock and its lettering.
function clockWeathering(k: Kit, side: number) {
  const base: Pt[] = [
    [-0.54, -0.38],
    [-0.54, 0.365],
    [0, 0.538],
    [0.54, 0.365],
    [0.54, -0.38],
  ]
  const finish = limestone('#948f86', 0.42)
  const point = (j: number, h: number, rim: number): StoneSample => {
    const [x, z] = base[j]
    const span = 1 - h * 0.94 + rim
    const p: Point = [side * (1.6 + h * 0.068) + span * x, 4.573 + 0.703 * h, 0.323 + span * (z - 0.323)]
    return { p, uv: [0.52 * j, h], value: 0.85 + 0.4 * h + 0.15 * mottling(j, h) }
  }
  let low = 0
  for (const high of [0.19, 0.46, 0.77, 1]) {
    for (let j = 1; j < base.length; j++) {
      const a = point(j - 1, low, 0.025),
        b = point(j, low, 0.025)
      cut(k, a, b, point(j, high, 0), point(j - 1, high, 0), finish)
      cut(k, point(j - 1, low, 0), point(j, low, 0), b, a, cornerShade)
      if (high === 1) k.tri(point(j - 1, high, 0).p, point(j, high, 0).p, [side * 1.668, 5.307, 0.293], finish)
    }
    low = high
  }
}

// Small relief in the otherwise blind pier next to the drain. Only
// the frame and three raised horizontal courses resolve in the source.
function pierRelief(k: Kit, x: number) {
  for (const s of [-1, 1]) {
    block(k, x + s * 0.342, 6.47, 7.91, 0.103, 0.14, 0.23, cornerDress)
    k.box(x, 7.19 + s * 0.677, 0.197, 0.808, 0.105, 0.141, cornerEdge)
  }
  panel(k, x, 7.19, 0.148, 0.594, 1.28, cornerShade)
  for (const y of [6.81, 7.19, 7.57]) {
    const line: Pt[] = [
      [x - 0.23, y + 0.045],
      [x - 0.115, y - 0.009],
      [x + 0.13, y + 0.025],
      [x + 0.207, y - 0.04],
    ]
    ribbon(k, line, 0.115, 0.146, 0.239, cornerDress)
    for (const s of [-1, 1]) block(k, x + 0.134 * s, y - 0.118, y + 0.028, 0.064, 0.144, 0.219, cornerEdge)
  }
}

// The 2016 photograph shows three lights over the bank entrance, then two
// above the string. The bay sits on the clock surround's existing cornice.
// In the west wall's coordinates, the dial axis is at (−1.977, −1.168).
function clockBay(k: Kit) {
  k.at(-1.977, 0, -1.168, -0.823, () => {
    const ashlar = limestone('#cbbfad')
    const apron = limestone('#bca88d', 0.09)
    const bottom = 4.573,
      top = 13.2
    const front = 0.248,
      half = 1.68
    bankGable(k, 0, front, 1.479)
    const lights = [upper(k, 0, 5.565, front, 3, 18, true), upper(k, 0, 9.47, front, 2, 25, true)]
    // The short apron lies in the shadow of the sill and picks up the
    // warmer stone of the portal. Its joint falls behind the string.
    plate(k, rectangle(0, 2 * half, bottom, 5.196), [], front, apron)
    plate(k, rectangle(0, 2 * half, 5.196, top), lights, front, ashlar)
    // Short cheeks meet the two brick faces. Close the projecting stone
    // over the clock and under the roof without covering the lights.
    const outline: Pt[] = [
      [-2.648, -0.839],
      [-half, front],
      [half, front],
      [2.306, -0.558],
    ]
    for (let j = 1; j < outline.length; j++) {
      const [x, z] = outline[j - 1],
        [u, v] = outline[j]
      const width = Math.hypot(u - x, v - z)
      k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
        if (j !== 2) {
          plate(k, rectangle(width / 2, width, bottom, 5.196), [], 0, apron)
          plate(k, rectangle(width / 2, width, 5.196, top), [], 0, ashlar)
        }
        for (const y of [4.63, 5.196, 9.22, 13.18]) {
          k.box(width / 2, y - 0.057, 0.016, width + 0.046, 0.045, 0.101, cornerShade)
          k.box(width / 2, y, 0.028, width + 0.082, 0.083, 0.134, cornerEdge)
        }
      })
      k.tri([x, bottom, z], [0, bottom, -0.14], [u, bottom, v], worn)
      k.tri([x, top, z], [u, top, v], [0, top, -0.14], 'slate:#827e77')
    }
    for (const s of [-1, 1]) {
      block(k, s * (half - 0.073), 4.631, top, 0.148, front - 0.028, front + 0.053, cornerDress)
      clockWeathering(k, s)
    }
    // Small carved flower on the apron below the three-light opening.
    const flower = foil(0, 4.919, 0.174, 4)
    plate(k, flower, [], front + 0.008, worn)
    ribbon(k, [...flower, flower[0]], 0.035, front, front + 0.046, edge)
    plate(k, foil(0, 4.919, 0.096, 4, Math.PI / 4), [], front + 0.027, dress)
  })
}

// Panoramax 301583d3-1e79-487b-8be4-64fa16eac19d, kkbbxym, 10 December
// 2025, confirms the dark transoms and low arches on the clock's right.
// Retain the previous four bay axes along this 14.47 m elevation. Details
// farther south are inferred from the bank's other elevations.
function trumpington(k: Kit, w: number) {
  clockBay(k)
  const bays = Array.from({ length: 4 }, (_, i) => ((i + 0.5) * w) / 4)
  const arches = bays.map((x, i) => hall(k, x, streetGlass.length + i))
  exposedBrick(k, 0, w, 0.64, 5.196, arches)
  const first = bays.map((x, i) => upper(k, x, 5.354, 0.144, 2, 16 + 3 * i, true))
  const high = bays.map((x, i) => upper(k, x, 9.47, 0.144, 2, 28 + 3 * i, true))
  exposedBrick(k, 0, w, 5.196, 9.22, first)
  exposedBrick(k, 0, w, 9.22, 13.13, high)
  for (const u of [0.009, w - 0.009]) block(k, u, 0.64, 13.13, 0.018, -0.021, 0.141, streetStock)
  for (const y of [0.665, 5.196, 9.22]) {
    k.box(w / 2, y - 0.069, 0.151, w, 0.047, 0.14, cornerShade)
    k.box(w / 2, y, 0.126, w, 0.094, 0.251, cornerEdge)
  }
  // The short guard sits on the stone base inside its drip line. Only
  // the first two bays can be seen in the view past the clock.
  const iron = 'enamel:#232426'
  const span = w / 2 - 0.45
  for (const y of [0.752, 1.061]) k.box(w / 4, y, 0.229, span, 0.031, 0.044, iron)
  for (let i = 0; i <= 50; i++) {
    const x = 0.225 + (i * span) / 50
    const width = i % 25 === 0 ? 0.042 : 0.022
    k.box(x, 0.904, 0.229, width, 0.416, 0.03, iron)
    const tip: Point = [x, 1.185, 0.229]
    const l: Point = [x - 0.033, 1.11, 0.229]
    const r: Point = [x + 0.033, 1.11, 0.229]
    const ridge: Point = [x, 1.083, 0.25]
    k.tri(l, ridge, tip, iron)
    k.tri(ridge, r, tip, iron)
  }
}

export function taylorLibrary(k: Kit, w: number, face: 'library' | 'inner' | 'trumpington') {
  if (face === 'trumpington') return trumpington(k, w)
  const east = face === 'library'
  const n = east ? 3 : 2
  const pitch = w / n
  const arches = Array.from({ length: n }, (_, j) => {
    const x = (j + 0.5) * pitch - (east && j === 1 ? extraPierWidth : 0)
    return hall(k, x, j + (east ? 0 : 3))
  })
  lowerBrick(k, w, arches, east)
  // The projecting bay has a brick back at the upper floor. The pair
  // to its west is set into the turn towards the Corpus Clock.
  const first = upper(k, pitch / 2, 5.354, 0.144, 2, east ? 7 : 10, !east)
  if (east) {
    const right = orielCentre(pitch) + 1.43
    plate(k, rectangle(right / 2, right, 5.155, 9.22), [first], 0.144, stock)
    upperCorner(k, right, w)
  } else {
    exposedBrick(k, 0, w, 5.155, 9.22, [first])
    pierRelief(k, 1.5 * pitch)
    bankGable(k, pitch / 2, 0.144, 1.292)
  }
  const high = [upper(k, pitch / 2, 9.47, 0.144, 2, east ? 11 : 14, !east)]
  if (east) high.push(upper(k, orielCentre(pitch), 9.47, 0.144, 2, 14))
  if (east) plate(k, rectangle(w / 2, w, 9.22, 13.2), high, 0.144, stock)
  else exposedBrick(k, 0, w, 9.22, 13.2, high)
  // Close the thin returns to the shell at the street ends and the bend.
  for (const u of [0.009, w - 0.009]) block(k, u, 0.55, 13.2, 0.018, -0.021, 0.141, stock)
  k.box(w / 2, -0.145, 0.069, w, 1.47, 0.187, worn)
  k.box(w / 2, 0.568, 0.099, w, 0.118, 0.189, dress)
  for (const y of [5.196, 9.22, 13.202]) {
    k.box(w / 2, y - 0.069, 0.151, w, 0.047, 0.14, east ? worn : cornerShade)
    k.box(w / 2, y, 0.126, w, 0.094, 0.251, east ? edge : cornerEdge)
  }
  if (east) oriel(k, orielCentre(pitch))
  const x = east ? 0.154 : w - 0.184
  k.cyl(x, 6.59, 0.207, 0.048, 0.053, 13.217, drain, 8)
  for (let i = 0; i < 5; i++) k.cyl(x, 1.19 + 2.65 * i, 0.21, 0.068, 0.066, 0.068, drain, 8)
}
