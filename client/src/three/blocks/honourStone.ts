import type { Kit } from '../kit'
import { limestone } from '../limestone'

// Gate of Honour, Senate House Passage. Both views in w137017447's record
// show the front order. Abbott's oblique view resolves the east return.
export const ashlar = limestone('#b9a68c', 0.14)
export const pale = 'honedStone:#ae9a80'
export const dark = 'honedStone:#655c50'
export const worn = limestone('#9b907f', 0.46)
const soot = 'honedStone:#433e39'
export const edgeStone = 'honedStone:#9e8c77'
const iron = 'metal:#443833'
const both = [-1, 1]
type Point = [number, number, number]

// Narrow raised or incised lines on a flat face. No boxes behind the face.
function line(k: Kit, a: number, b: number, x: number, y: number, z: number, width: number, finish: string) {
  const scale = width / (2 * Math.hypot(x - a, y - b))
  const dx = (b - y) * scale,
    dy = (x - a) * scale
  const p: Point = [a - dx, b - dy, z],
    q: Point = [x - dx, y - dy, z]
  const r: Point = [x + dx, y + dy, z],
    s: Point = [a + dx, b + dy, z]
  k.tri(p, q, r, finish)
  k.tri(p, r, s, finish)
}

// A raised bead with bevels that follow a full roundel or a half arch.
export function bead(
  k: Kit,
  x: number,
  y: number,
  z: number,
  rx: number,
  ry: number,
  width: number,
  rise: number,
  full = false
) {
  const count = full ? (rx > 0.2 ? 24 : 14) : 14
  const at = (j: number, t: number): Point => {
    const a = (j / count) * Math.PI * (full ? 2 : 1)
    return [x + (rx - t * width) * Math.cos(a), y + (ry - t * width) * Math.sin(a), z + (t === 0.5 ? rise : 0)]
  }
  for (let i = 0; i < count; i++) {
    const a = at(i, 0),
      b = at(i + 1, 0),
      c = at(i, 0.5),
      d = at(i + 1, 0.5)
    k.tri(a, b, c, pale)
    k.tri(b, d, c, pale)
    k.tri(c, d, at(i, 1), edgeStone)
    k.tri(d, at(i + 1, 1), at(i, 1), edgeStone)
  }
}

// Each leaf is folded along its long axis. Alternate the longer fluted
// paterae with rounder flowers in the twelve panels below the cornice.
function flower(k: Kit, x: number, y: number, z: number, r: number, count: number) {
  const at = (i: number, d: number, lift: number): Point => {
    const a = (i * 2 * Math.PI) / count
    return [x + r * d * Math.cos(a), y + r * d * Math.sin(a), z + lift]
  }
  for (let j = 0; j < count; j++) {
    const a = at(j, 0, 0.009),
      b = at(j - 0.42, 0.68, 0),
      c = at(j, 1, 0.024),
      d = at(j + 0.42, 0.68, 0)
    k.tri(a, b, c, pale)
    k.tri(a, c, d, pale)
  }
  k.cyl(x, y, z + 0.015, r * 0.16, r * 0.2, 0.021, pale, 6, Math.PI / 2)
}

// A shadowed, worn foot to each fluted pilaster. Both photographs
// show deposits rising unevenly off the pavement to about knee height.
export function pilaster(k: Kit, x: number) {
  const width = 0.298
  k.box(x, 1.283, 0.089, width, 2.445, 0.186, pale)
  const bottom = 0.212,
    top = 0.757,
    z = 0.184
  const a: Point = [x - width / 2, bottom, z],
    b: Point = [x + width / 2, bottom, z]
  const c: Point = [x + width / 2, top, z],
    d: Point = [x - width / 2, top + 0.084, z]
  k.tri(a, b, c, pale, undefined, [0.115, 0.135, 1])
  k.tri(a, c, d, pale, undefined, [0.115, 1, 1])
  for (let i = -2; i <= 2; i++) {
    const u = x + i * 0.049
    line(k, u, 0.239, u, 2.313, 0.186, 0.009, dark)
  }
  for (const y of [0.09, 0.195, 2.407]) k.box(x, y, 0.148, 0.386, 0.087, 0.221, y > 1 ? pale : dark)
  k.box(x, 2.338, 0.172, 0.329, 0.046, 0.082, dark)
  for (let i = -2; i <= 2; i++) diamond(k, x + i * 0.058, 2.341, 0.215, 0.026, 0.026)
}

// Low, curved stone recesses. The sides taper in behind each pilaster
// and meet an incised sloping sill inside the face of the flutes.
function socket(k: Kit, x: number) {
  const edge = 0.323
  const depth = (u: number) => 0.016 + 0.114 * (u / edge) ** 2
  const profile = [
    [0.21, 0.26],
    [0.468, 0.62],
    [1.15, 0.86],
    [1.428, 0.43],
  ]
  const half = 0.071
  for (const s of both) {
    k.box(x + s * (edge + half / 2), 0.866, 0.062, half, 1.382, 0.14, ashlar)
    k.box(x + s * 0.344, 0.19, 0.077, 0.102, 0.315, 0.153, worn)
  }
  for (let i = 0; i < 8; i++) {
    const point = (j: number, y: number): Point => {
      const u = (j / 4 - 1) * edge
      return [x + u, y, depth(u)]
    }
    for (let j = 1; j < profile.length; j++) {
      const [lo, shade] = profile[j - 1],
        [hi, light] = profile[j]
      const a = point(i, lo),
        b = point(i + 1, lo),
        c = point(i + 1, hi),
        d = point(i, hi)
      k.tri(a, b, c, ashlar, undefined, [shade, shade, light])
      k.tri(a, c, d, ashlar, undefined, [shade, light, light])
    }
  }
  // Keep the weathered toe grounded on the rising paving.
  k.box(x, 0.099, 0.064, 0.77, 0.275, 0.181, dark)
  k.box(x, 0.181, 0.113, 0.791, 0.035, 0.114, worn)
  const at = (u: number, v: number, lift = 0): Point => [
    x + u * (0.32 - 0.148 * v),
    0.227 + 0.212 * v,
    0.153 - 0.117 * v + lift,
  ]
  const a = at(-1, 0),
    b = at(1, 0),
    c = at(1, 1),
    d = at(-1, 1)
  k.tri(a, b, c, worn, undefined, [0.46, 0.51, 0.86])
  k.tri(a, c, d, worn, undefined, [0.46, 0.86, 0.77])
  for (const s of both) {
    const low: Point = [x + s * 0.32, 0.227, 0.02]
    k.tri(low, at(s, s > 0 ? 1 : 0), at(s, s > 0 ? 0 : 1), worn)
  }
  // Connected strokes read as scales rather than isolated raised teeth.
  for (let row = 0; row < 4; row++) {
    let last = at(-1, (row + 0.68) / 4, 0.002)
    const n = 9 - row
    for (let j = 1; j <= n * 2; j++) {
      const v = (row + (j % 2 ? 0.09 : 0.68)) / 4
      const p = at(j / n - 1, v, 0.002)
      const up = (q: Point): Point => [q[0], q[1] + 0.004, q[2] - 0.002]
      k.tri(last, p, up(p), soot)
      k.tri(last, up(p), up(last), soot)
      last = p
    }
  }
}

function strap(k: Kit, x: number) {
  k.box(x, 1.484, 0.113, 0.659, 0.126, 0.067, dark)
  for (const s of both)
    for (let j = 0; j < 44; j++) {
      const at = (i: number) => i / 44
      const y = (i: number) => 1.484 + s * 0.032 * Math.sin(at(i) * Math.PI * 9)
      line(
        k,
        x + at(j) * 0.628 - 0.314,
        y(j),
        x + at(j + 1) * 0.628 - 0.314,
        y(j + 1),
        0.152 + s * 0.002,
        0.012,
        edgeStone
      )
    }
}

export function relief(k: Kit, w: number) {
  for (const s of both) {
    const x = s * 1.705
    // Shallow recess below the roundel, with cut-stone apron and a
    // carved strip under the lintel. The inscrutable rim text is omitted.
    socket(k, x)
    strap(k, x)
    k.cyl(x, 1.98, 0.043, 0.309, 0.309, 0.105, ashlar, 24, Math.PI / 2)
    bead(k, x, 1.98, 0.095, 0.31, 0.31, 0.047, 0.039, true)
    flower(k, x, 1.98, 0.098, 0.113, 10)
    k.box(x, 2.307, 0.08, 0.74, 0.036, 0.163, pale)
    bead(k, x, 2.322, 0.051, 0.366, 0.127, 0.035, 0.066)
  }

  k.box(0, 2.816, 0.048, w, 0.377, 0.136, worn)
  const pitch = (w - 0.45) / 12
  for (let j = 0; j < 13; j++) {
    const u = (j - 6) * pitch
    k.box(u, 2.816, 0.13, 0.086, 0.344, 0.06, pale)
    for (const d of [-1, 0, 1]) line(k, u + d * 0.019, 2.685, u + d * 0.019, 2.955, 0.161, 0.008, dark)
    if (j === 12) continue
    const x = u + pitch / 2
    bead(k, x, 2.817, 0.119, 0.122, 0.122, 0.015, 0.011, true)
    flower(k, x, 2.817, 0.12, 0.111, j % 2 ? 8 : 14)
  }
  for (const s of both) {
    k.box(s * 0.384, 3.066, 0.15, 0.254, 0.19, 0.24, dark)
    k.box(s * 0.384, 3.107, 0.239, 0.311, 0.118, 0.13, worn)
  }
}

function diamond(k: Kit, x: number, y: number, z: number, w: number, h: number) {
  const a: Point = [x - w, y, z],
    b: Point = [x, y - h, z],
    c: Point = [x + w, y, z],
    d: Point = [x, y + h, z]
  const tip: Point = [x, y, z + 0.033]
  k.tri(a, b, tip, pale)
  k.tri(b, c, tip, pale)
  k.tri(c, d, tip, pale)
  k.tri(d, a, tip, pale)
}

// Abbott's oblique photograph shows heavy swept masonry, darker at
// the foot, between the outlying obelisks and upper arcade.
export function returns(k: Kit) {
  const sweep = [
    [2.17, 3.192],
    [1.85, 3.373],
    [1.587, 3.594],
    [1.393, 3.866],
    [1.249, 4.214],
    [1.154, 4.624],
    [1.103, 4.911],
  ]
  for (const s of both) {
    let run = 0
    for (let i = 1; i < sweep.length; i++) {
      const [a, b] = sweep[i - 1],
        [x, y] = sweep[i]
      const point = (u: number, v: number, front: boolean): Point => [u * s, v, front ? 0.031 : -1.546]
      const q = point(a, b, s > 0),
        r = point(x, y, s > 0),
        t = point(a, b, s < 0),
        u = point(x, y, s < 0)
      const finish = i <= 3 ? worn : ashlar
      // Follow the curving stone in metres. XY projection collapses the
      // side texture into a single streak when seen from along the passage.
      const end = run + Math.hypot(x - a, y - b)
      const low = 0.16 + 0.84 * Math.min(1, (b - 3.19) / 1.24)
      const high = 0.16 + 0.84 * Math.min(1, (y - 3.19) / 1.24)
      k.tri(
        q,
        t,
        r,
        ashlar,
        [
          [q[2], run],
          [t[2], run],
          [r[2], end],
        ],
        [low, low, high]
      )
      k.tri(
        r,
        t,
        u,
        ashlar,
        [
          [r[2], end],
          [t[2], run],
          [u[2], end],
        ],
        [high, low, high]
      )
      run = end
      for (const side of both) {
        const left: Point = point(1.094, b, side > 0)
        const p = point(a, b, side > 0),
          v = point(x, y, side > 0),
          w = point(1.094, y, side > 0)
        if (side === s) {
          k.tri(left, p, v, finish, undefined, [low, low, high])
          k.tri(left, v, w, finish, undefined, [low, high, high])
        } else {
          k.tri(left, v, p, finish, undefined, [low, high, low])
          k.tri(left, w, v, finish, undefined, [low, high, high])
        }
      }
    }
    for (const z of [0.037, -1.536]) {
      const x = s * 2.207
      k.box(x, 3.32, z, 0.293, 0.246, 0.31, dark)
      k.box(x, 3.539, z, 0.325, 0.064, 0.336, soot)
      k.box(x, 3.451, z, 0.257, 0.123, 0.252, worn)
      diamond(k, x, 3.379, z + 0.156, 0.062, 0.096)
      diamond(k, x, 3.248, z + 0.156, 0.059, 0.05)
      k.cyl(x, 4.128, z, 0.039, 0.139, 1.124, worn, 4, 0, Math.PI / 4)
      k.ball(x, 4.751, z, 0.061, 0.086, 0.061, soot)
    }
  }
}

// Paired spirals and leaves run outwards from the central boss.
// Broad relief is legible here, the faces on the original are too small to copy.
function scroll(k: Kit, s: number, width: number) {
  const at = (theta: number): Point => {
    const a = theta * 1.88 * Math.PI,
      radius = 0.012 + 0.078 * theta
    return [s * (width * 0.098 + radius * Math.cos(a)), 5.16 + radius * Math.sin(a), 0.042]
  }
  for (let j = 0; j < 14; j++) {
    const [a, b] = at(j / 14),
      [x, y] = at((j + 1) / 14)
    line(k, a, b, x, y, 0.044, 0.024, pale)
  }
  const leaf = (a: number, b: number, u: number, v: number, d: number) => {
    const start: Point = [s * width * a, b, 0.021],
      end: Point = [s * width * u, v, 0.019]
    const x = (s * width * (a + u)) / 2,
      y = (b + v) / 2
    const tip: Point = [x, y + 0.015, 0.068],
      lo: Point = [x, y - s * d, 0.016],
      hi: Point = [x, y + s * d, 0.016]
    k.tri(start, lo, tip, pale)
    k.tri(lo, end, tip, pale)
    k.tri(end, hi, tip, ashlar)
    k.tri(hi, start, tip, ashlar)
  }
  leaf(0.031, 5.126, 0.119, 5.258, 0.044)
  leaf(0.116, 5.124, 0.185, 5.222, 0.049)
  leaf(0.135, 5.112, 0.249, 5.11, 0.034)
  leaf(0.204, 5.129, 0.277, 5.167, 0.026)
}

function pediment(k: Kit, width: number) {
  k.tri([-width / 2, 5.042, 0], [width / 2, 5.042, 0], [0, 5.478, 0], ashlar)
  for (const s of both) {
    const span = width / 2 + 0.035
    k.box(
      (s * span) / 2,
      5.275,
      -0.022,
      Math.hypot(span, 0.455),
      0.057,
      0.141,
      dark,
      0,
      0,
      -s * Math.atan2(0.455, span)
    )
    k.box(
      (s * span) / 2,
      5.236,
      -0.005,
      Math.hypot(span, 0.455),
      0.026,
      0.071,
      pale,
      0,
      0,
      -s * Math.atan2(0.455, span)
    )
    scroll(k, s, width)
  }
  flower(k, 0, 5.207, 0.013, 0.144, 9)
  for (let i = 0; i < 22; i++) {
    const u = width * ((i + 0.5) / 22 - 0.5)
    line(k, u, 4.97, u, 5.015, 0.055, 0.023, dark)
  }
}

// The two adjacent passage dials have radiating hour lines. The next
// face around the angle carries a lattice. Fine marks indicate the scales
// without inventing legible hour labels or claiming a working instrument.
function dial(k: Kit, lattice: boolean) {
  const face = 'matte:#b0c3d3',
    edge = 'matte:#908675',
    black = 'matte:#484348'
  k.box(0, 0, 0, 0.779, 0.81, 0.034, face)
  for (const s of both) {
    k.box(0, s * 0.405, 0.017, 0.802, 0.023, 0.04, edge)
    k.box(s * 0.39, 0, 0.017, 0.02, 0.794, 0.04, edge)
    line(k, -0.296, s * 0.31, 0.296, s * 0.31, 0.022, 0.009, edge)
    line(k, s * 0.296, -0.31, s * 0.296, 0.31, 0.022, 0.009, edge)
    for (let j = -9; j <= 9; j++) {
      const x = j * 0.03,
        h = j % 3 === 0 ? 0.035 : 0.017
      line(k, x, s * 0.31, x, s * (0.31 - h), 0.023, 0.005, edge)
      line(k, s * 0.296, x, s * (0.296 - h), x, 0.023, 0.005, edge)
      if (s < 0 && j % 3 === 0) line(k, x - 0.017, -0.38, x + 0.017, -0.332, 0.022, 0.01, edge)
    }
  }
  if (lattice) {
    for (const s of both)
      for (let j = -3; j <= 3; j++) {
        const d = j * 0.145
        line(
          k,
          s * (-0.289 + Math.max(d, 0)),
          -0.289 - Math.min(d, 0),
          s * (0.289 + Math.min(d, 0)),
          0.289 - Math.max(d, 0),
          0.024,
          0.007,
          j === 0 ? black : edge
        )
      }
    k.cyl(-0.343, 0.36, 0.026, 0.028, 0.028, 0.016, '#924234', 8, Math.PI / 2)
    k.rod(-0.218, -0.225, 0.04, 0.258, 0.263, 0.174, 0.009, iron, 5)
    k.rod(0.183, 0.182, 0.024, 0.183, 0.182, 0.153, 0.01, iron, 5)
  } else {
    const hinge = 0.227
    for (let j = -7; j <= 7; j++) {
      const a = j * 0.203
      const length = Math.min(0.289 / Math.abs(Math.sin(a)), 0.523 / Math.cos(a))
      line(k, 0, hinge, length * Math.sin(a), hinge - length * Math.cos(a), 0.024, 0.007, black)
    }
    k.cyl(0, hinge, 0.035, 0.084, 0.084, 0.018, 'metal:#c3a572', 14, Math.PI / 2)
    k.rod(0, hinge, 0.035, 0, -0.309, 0.455, 0.012, iron, 6)
    k.rod(0, -0.038, 0.024, 0, -0.154, 0.334, 0.008, iron, 5)
    for (const s of both)
      for (let j = -1; j < 2; j++) {
        const y = j * 0.161 + 0.061
        line(k, s * 0.321, y - 0.03, s * 0.365, y + 0.03, 0.022, 0.011, edge)
        line(k, s * 0.321, y + 0.03, s * 0.365, y - 0.03, 0.022, 0.011, edge)
      }
  }
}

function pinnacle(k: Kit, x: number, z: number, centre: boolean) {
  const base = centre ? 5.33 : 5.047
  k.box(x, (base + 5.763) / 2, z, 0.148, 5.763 - base, 0.152, centre ? ashlar : worn)
  k.box(x, 5.773, z, 0.204, 0.052, 0.206, dark)
  for (const y of [5.502, 5.661]) {
    diamond(k, x, y, z + 0.077, 0.047, 0.056)
    k.at(x, y, z, x < 0 ? -Math.PI / 2 : Math.PI / 2, () => diamond(k, 0, 0, 0.075, 0.046, 0.056))
  }
  k.ball(x, 5.875, z, 0.071, 0.099, 0.071, soot)
}

// Short flutes, narrow necking and folded leaves on the four capitals.
// Only the relief visible from the passage is resolved individually.
export function order(k: Kit, x: number) {
  k.cyl(x, 4.265, 0.189, 0.059, 0.075, 1.297, edgeStone, 10)
  for (const y of [3.666, 3.712, 4.743]) k.cyl(x, y, 0.189, 0.085, 0.086, 0.026, dark, 10)
  k.cyl(x, 4.804, 0.189, 0.103, 0.059, 0.093, worn, 8)
  for (let i = -2; i <= 2; i++) {
    const r = i * 0.56
    const at = (a: number, d: number, y: number): Point => [x + Math.sin(a) * d, y, 0.189 + Math.cos(a) * d]
    const root = at(r, 0.065, 4.761),
      tip = at(r, 0.118, 4.834)
    k.tri(root, at(r + 0.231, 0.113, 4.812), tip, pale)
    k.tri(root, tip, at(r - 0.231, 0.113, 4.812), pale)
  }
  for (const s of [-1, 0, 1]) {
    const at = (y: number, side: number): Point => {
      const r = 0.075 - (0.016 * (y - 3.6165)) / 1.297
      const u = s * r * 0.315 + side * 0.0027
      return [x + u, y, 0.191 + r - Math.abs(u) * Math.tan(Math.PI / 10)]
    }
    const a = at(3.742, -1),
      b = at(3.742, 1),
      c = at(4.713, 1),
      d = at(4.713, -1)
    k.tri(a, b, c, dark)
    k.tri(a, c, d, dark)
  }
}

// A shallow shell fan sits inside each of the three little blind arches.
export function shellHead(k: Kit, x: number) {
  const p: Point = [x, 4.293, 0.153]
  for (let i = 0; i < 11; i++) {
    const at = (j: number): Point => [
      x + 0.143 * Math.cos((j * Math.PI) / 11),
      4.301 + 0.134 * Math.sin((j * Math.PI) / 11),
      0.151,
    ]
    k.tri(p, at(i), at(i + 1), i % 2 ? dark : edgeStone)
  }
  k.box(x, 4.302, 0.176, 0.318, 0.023, 0.061, pale)
  for (const s of both) {
    k.box(x + s * 0.227, 4.48, 0.198, 0.078, 0.049, 0.112, edgeStone)
    k.box(x + s * 0.166, 4.287, 0.173, 0.068, 0.04, 0.075, edgeStone)
  }
}

// Six-sided cap above the dial. Walk across each panel in metres and up
// the curve to keep grain on the shoulders. Soot builds up under the lip.
function cap(k: Kit, z: number) {
  const profile = [
    [0.868, 6.964, 0.67],
    [0.89, 6.99, 0.9],
    [0.888, 7.012, 0.55],
    [0.915, 7.034, 0.73],
    [0.909, 7.064, 1.05],
    [0.862, 7.077, 0.58],
    [0.852, 7.279, 0.84],
    [0.821, 7.421, 0.98],
    [0.768, 7.533, 1.04],
    [0.642, 7.649, 0.92],
    [0.42, 7.768, 1.04],
    [0.116, 7.88, 0.86],
  ]
  const stone = limestone('#736d62', 0.36)
  const at = (i: number, stage: number): Point => {
    const theta = (i * Math.PI) / 3,
      [r, y] = profile[stage]
    return [r * Math.sin(theta), y, z + r * Math.cos(theta)]
  }
  let height = 0
  for (let j = 1; j < profile.length; j++) {
    const [r, y, lo] = profile[j - 1],
      [v, w, hi] = profile[j]
    const top = height + Math.hypot(w - y, v - r)
    for (let i = 0; i < 6; i++) {
      const a = at(i, j - 1),
        b = at(i + 1, j - 1),
        c = at(i + 1, j),
        d = at(i, j)
      const u = i * 0.864
      k.tri(
        a,
        b,
        c,
        stone,
        [
          [u, height],
          [u + r, height],
          [u + v, top],
        ],
        [lo, lo, hi]
      )
      k.tri(
        a,
        c,
        d,
        stone,
        [
          [u, height],
          [u + v, top],
          [u, top],
        ],
        [lo, hi, hi]
      )
    }
    height = top
  }
  k.cyl(0, 8.02, z, 0.112, 0.117, 0.304, worn, 6)
  k.cyl(0, 8.191, z, 0.137, 0.137, 0.042, dark, 6)
  k.ball(0, 8.283, z, 0.074, 0.098, 0.074, dark)
}

export function crown(k: Kit) {
  const z = -0.716
  k.at(0, 0, 0.249, 0, () => pediment(k, 2.546))
  for (const s of both) {
    k.at(s * 1.266, 0, z, (s * Math.PI) / 2, () => pediment(k, 1.99))
    // Intersecting roof pitches behind the three visible pediments.
    k.box(s * 0.638, 5.263, z, 1.421, 0.089, 1.945, worn, 0, 0, -s * 0.347)
    k.box(0, 5.263, z + s * 0.489, 2.551, 0.089, 1.101, worn, s * 0.446)
    for (const x of [-1.129, 0, 1.129]) pinnacle(k, x, z + s * 0.813, x === 0)
    pinnacle(k, s * 1.116, z, true)
  }
  k.cyl(0, 6.127, z, 0.865, 0.865, 1.89, ashlar, 6)
  const reach = 0.865 * Math.cos(Math.PI / 6) + 0.016
  for (const s of both)
    for (const a of [Math.PI / 6, Math.PI / 2]) {
      k.at(s * Math.sin(a) * reach, 6.536, z + Math.cos(a) * reach, s * a, () => dial(k, a === Math.PI / 2))
    }
  cap(k, z)
}
