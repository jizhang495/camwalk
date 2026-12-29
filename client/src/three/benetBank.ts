import { masonry, opening, type Opening, panel, type Point, sash, sheet, stroke } from './blocks/botolphMasonry'
import { pediment } from './blocks/clareOldCourt'
import { both, brass, gauged, roundHead } from './blocks/peasHillFronts'
import { balusters } from './blocks/trinityEssex'
import { streetThreshold } from './coreFrontage'
import type { Kit } from './kit'
import { turned, type Profile } from './regional/turnedStone'
import { windowGlass } from './wallPanel'

// The former bank, w1095395397. Smb1001, 17 September 2022.
// https://commons.wikimedia.org/wiki/File:16_Bene%27t_Street,_Cambridge.jpg
// The two inscriptions identify the corner. The mapped number is 15,
// with No. 16 on the next footprint. One left-to-right wall per call.
const stone = 'honedStone:#d4ccc0'
const light = 'honedStone:#e4dacc'
const worn = 'honedStone:#b5aa9c'
const joint = '#776b61'
const brick = 'stock:#efeaff:#9c907f:0.83'
const paint = 'enamel:#322c29'
const black = '#151419'
const ivory = '#eeeee9'
const depth = 0.096
const baluster: Profile = [
  [0.125, 0],
  [0.115, 0.055],
  [0.067, 0.107],
  [0.097, 0.175],
  [0.047, 0.32],
  [0.066, 0.379],
  [0.113, 0.421],
  [0.114, 0.465],
]

// The Bath House side of the street is about 7 m away. The span to
// Podarok on Free School Lane opens out a little at the bend. Let the
// same probe and moving street reflection cross all the lights.
function pane(k: Kit, x: number, y: number, z: number, w: number, h: number, gap: number, tint: string) {
  const l = x - w / 2,
    r = x + w / 2
  const a: Point = [l, y, z],
    c: Point = [r, y + h, z]
  const u: [number, number] = [l, gap],
    v: [number, number] = [r, gap]
  k.tri(a, [r, y, z], c, tint, [u, v, v], [0.73, 0.84, 1.21])
  k.tri(a, c, [l, y + h, z], tint, [u, v, u], [0.73, 1.21, 1.06])
}

function returnSash(k: Kit, x: number, base: number) {
  const height = 3.53 - base,
    y = base + height / 2
  pane(k, x, base, 0.029, 1.66, height, 7.6, 'streetWindow:#b2b7b5')
  for (const s of both) {
    k.box(x + s * 0.782, y, 0.061, 0.096, height, 0.068, ivory)
    k.box(x, y + s * (height / 2 - 0.044), 0.062, 1.496, 0.088, 0.068, ivory)
    panel(k, x + s * 0.245, y, 0.056, 0.027, height - 0.142, ivory)
    panel(k, x, y + (s * (height - 0.14)) / 4, 0.058, 1.48, 0.026, ivory)
  }
  k.box(x, y, 0.06, 1.485, 0.067, 0.068, ivory)
}

// The panelled door and its six-light transom share a single deep reveal.
function entrance(k: Kit, x: number, base: number) {
  const top = 2.62
  k.box(x, base - 0.041, 0.063, 1.66, 0.105, 0.121, worn)
  panel(k, x, (base + top) / 2, 0.022, 1.66, top - base, paint)
  for (const s of both) {
    const u = x + s * 0.384
    for (const [a, b] of [
      [0.07, 0.51],
      [0.6, 1.29],
      [1.4, 2.07],
      [2.15, 2.51],
    ]) {
      const y = base + ((a + b) / 2) * (1 - base / top)
      const h = (b - a) * (1 - base / top)
      panel(k, u, y, 0.029, 0.59, h, '#736452')
      panel(k, u, y, 0.037, 0.559, h - 0.025, black)
      k.box(u, y, 0.047, 0.449, h - 0.115, 0.035, a === 1.4 ? 'enamel:#4d3e2b' : paint)
    }
    k.box(x + s * 0.793, (3.53 + base) / 2, 0.049, 0.077, 3.53 - base, 0.077, black)
    panel(k, x + s * 0.25, 3.082, 0.046, 0.027, 0.828, paint)
  }
  k.box(x, (base + top) / 2, 0.04, 0.047, top - base, 0.056, black)
  pane(k, x - 0.255, 2.613, 0.023, 1.02, 0.913, 7.1, 'streetWindow:#c8b99d')
  pane(k, x + 0.51, 2.613, 0.023, 0.51, 0.913, 7.1, 'streetWindow:#96b8d8')
  for (const [y, h] of [
    [top, 0.081],
    [3.067, 0.029],
    [3.505, 0.058],
  ])
    k.box(x, y, 0.043, 1.524, h, 0.043, paint)
  // Keep the legible street lettering. The tiny number is unresolved.
  k.box(x - 0.384, 1.339, 0.044, 0.64, 0.085, 0.024, 'enamel:#493d2c')
  k.sign(x - 0.384, 1.339, 0.063, 0.578, 0.077, 'Bene’t Street', 'transparent', '#f6dfae', 0, {
    border: false,
    height: 0.88,
    weight: 500,
    pixelsPerMetre: 512,
  })
  const mark = x + 0.386
  panel(k, mark, 1.58, 0.069, 0.183, 0.219, ivory)
  panel(k, mark, 1.507, 0.076, 0.161, 0.045, '#a2232c')
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6,
      b = ((i + 1) * Math.PI) / 6
    stroke(
      k,
      mark + 0.061 * Math.cos(a),
      1.606 + 0.061 * Math.sin(a),
      mark + 0.061 * Math.cos(b),
      1.606 + 0.061 * Math.sin(b),
      0.076,
      0.014,
      '#a2232c'
    )
  }
  stroke(k, mark - 0.043, 1.649, mark + 0.043, 1.563, 0.078, 0.016, '#a2232c')
  k.box(x + 0.682, 1.078, 0.056, 0.068, 0.325, 0.043, brass)
  k.cyl(x + 0.682, 1.097, 0.089, 0.047, 0.047, 0.063, brass, 8, Math.PI / 2)
  k.box(x + 1.061, 1.192, 0.124, 0.205, 0.438, 0.019, '#e8d1a5')
  k.box(x + 1.282, 1.07, 0.124, 0.061, 0.227, 0.023, black)
  for (let i = 0; i < 3; ++i) panel(k, x + 1.061, 1.138 + i * 0.061, 0.137, 0.12, 0.029, joint)
}

// Folded tips and volutes in the same pale limestone as the panels.
function leaf(k: Kit, x: number, y: number, z: number, dx: number, dy: number, w: number) {
  const a: Point = [x, y, z],
    b: Point = [x + dx, y + dy, z]
  const mid: Point = [x + dx * 0.6, y + dy * 0.6, z + w * 0.71]
  const scale = w / Math.hypot(dx, dy)
  for (const s of both) {
    const p: Point = [mid[0] + dy * scale * s, mid[1] - dx * scale * s, z]
    const start = s > 0 ? a : b,
      end = s > 0 ? b : a
    k.tri(start, p, mid, worn)
    k.tri(mid, p, end, light)
  }
}

function scroll(k: Kit, x: number, y: number, z: number, r: number, s: number) {
  const point = (i: number, d: number, h: number): Point => {
    const a = i * 0.524,
      radial = r * (1 - i * 0.056 + d)
    return [x + s * Math.cos(a) * radial, y + Math.sin(a) * radial, z + h * r]
  }
  for (let i = 0; i < 14; i++) {
    const a = s > 0 ? i : i + 1,
      b = s > 0 ? i + 1 : i
    const p = point(a, 0, 0.264),
      q = point(b, 0, 0.264)
    sheet(k, point(a, -0.16, 0), p, q, point(b, -0.16, 0), worn)
    sheet(k, p, point(a, 0.16, 0), point(b, 0.16, 0), q, light)
  }
}

// Paired cartouches under the projecting cornice. Keep the centres
// plain, only the curled frames are legible in the photograph.
function cartouche(k: Kit, x: number) {
  const point = (i: number, scale: number, z: number): Point => {
    const a = (Math.PI * i) / 8
    return [x + 0.257 * scale * Math.cos(a) * (1 + 0.18 * Math.sin(a)), 10.53 + 0.353 * scale * Math.sin(a), z]
  }
  for (let i = 0; i < 16; i++) {
    const j = i + 1
    k.tri([x, 10.53, 0.224], point(i, 0.79, 0.192), point(j, 0.79, 0.192), stone)
    sheet(k, point(i, 0.79, 0.192), point(i, 1, 0.239), point(j, 1, 0.239), point(j, 0.79, 0.192), worn)
    sheet(k, point(i, 1, 0.239), point(i, 1.16, 0.162), point(j, 1.16, 0.162), point(j, 1, 0.239), light)
  }
  for (const s of both) {
    scroll(k, x + s * 0.237, 10.757, 0.222, 0.103, s)
    scroll(k, x + s * 0.132, 10.209, 0.22, 0.089, -s)
    leaf(k, x + s * 0.052, 10.121, 0.218, s * 0.237, 0.269, 0.051)
    leaf(k, x + s * 0.221, 10.329, 0.225, s * 0.117, 0.208, 0.046)
    leaf(k, x + s * 0.288, 10.528, 0.21, s * 0.06, 0.153, 0.04)
    leaf(k, x + s * 0.039, 10.916, 0.211, s * 0.189, -0.12, 0.042)
  }
  leaf(k, x, 10.053, 0.201, 0, 0.162, 0.048)
}

function tablet(k: Kit, x: number) {
  k.box(x, 4.486, 0.114, 1.984, 0.818, 0.107, stone)
  for (const s of both) {
    k.box(x + s * 0.949, 4.487, 0.161, 0.095, 0.78, 0.059, worn)
    const a = x + s * 1.039
    const b = x + s * 1.29
    const inner = x + s * 0.983,
      lower = b + s * 0.137,
      upper = a + s * 0.073
    sheet(
      k,
      [Math.min(inner, lower), 4.109, 0.154],
      [Math.max(inner, lower), 4.109, 0.154],
      [Math.max(inner, upper), 4.814, 0.154],
      [Math.min(inner, upper), 4.814, 0.154],
      stone,
      0.53,
      0.86
    )
    stroke(k, a, 4.814, b, 4.213, 0.167, 0.161, worn)
    stroke(k, a, 4.814, b, 4.213, 0.176, 0.093, light)
    for (let j = 0; j < 3; ++j) {
      const v = b - s * (0.041 + 0.044 * j),
        y = 4.306 + j * 0.115
      leaf(k, v, y, 0.18, -s * 0.134, 0.118, 0.038)
      leaf(k, v, y, 0.177, s * 0.025, 0.149, 0.037)
    }
    leaf(k, b + s * 0.215, 4.112, 0.177, -s * 0.177, 0.166, 0.061)
    scroll(k, a, 4.761, 0.191, 0.095, s)
    scroll(k, b, 4.235, 0.195, 0.161, -s)
  }
  // Roman capitals with relief shading on both sides of the same building.
  for (const [i, text] of ['BARCLAYS', 'BANK', 'LIMITED'].entries())
    k.sign(x, 4.684 - i * 0.202, 0.174, 1.638, 0.205, text, 'transparent', '#938677', 0, {
      border: false,
      weight: 500,
      height: 1.04,
      tracking: 0.038,
      raised: true,
    })
}

function keystone(k: Kit, x: number, y: number, carved: boolean) {
  const high = y + (carved ? 0.364 : 0.325)
  sheet(
    k,
    [x - 0.128, y, 0.173],
    [x + 0.128, y, 0.173],
    [x + 0.203, high, 0.228],
    [x - 0.203, high, 0.228],
    stone
  )
  for (const s of both) {
    stroke(k, x + s * 0.128, y, x + s * 0.203, high, 0.231, 0.017, joint)
    if (carved) {
      stroke(k, x + s * 0.041, y + 0.042, x + s * 0.12, high - 0.061, 0.236, 0.068, light)
      scroll(k, x + s * 0.12, high - 0.075, 0.239, 0.069, s)
    }
  }
  if (carved) leaf(k, x, y + 0.016, 0.219, 0, 0.307, 0.072)
  k.box(x, high, 0.174, 0.481, 0.071, 0.148, light)
}

// The grooves wrap round both faces of the corner. Use the interior
// of a single block in the shared Portland scan, as on St Bene’t’s,
// so a second pattern of horizontal beds never crosses the mitre.
const samples = [
  [0.946, 0.47],
  [0.39, 0.57],
  [0.85, 0.72],
  [2.2, 0.66],
  [1.807, 0.47],
]
const lip = (d: number) => d * 1.07163
function courses(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  rows: number,
  z: number,
  turn: number
) {
  const left = (d: number) => l - (turn < 0 ? lip(d) : 0)
  const right = (d: number) => r + (turn > 0 ? lip(d) : 0)
  const a = left(z),
    b = right(z)
  const foot = low < 0
  const finish = foot ? 'portland:#c0c3cf' : 'portland:#edf0ff'
  const pieces = Math.max(1, Math.round((r - l) / 1.08))
  for (let i = 0; i < rows; i++) {
    const y = low + (i * (high - low)) / rows
    const top = low + ((i + 1) * (high - low)) / rows
    const d = z - 0.018
    const seat = top - 0.016
    sheet(k, [a, seat, z], [b, seat, z], [right(d), top - 0.003, d], [left(d), top - 0.003, d], light)
    sheet(k, [left(d), top - 0.003, d], [right(d), top - 0.003, d], [b, top, z], [a, top, z], joint)
    const split = (j: number) => a + ((b - a) * j) / pieces + (j && j < pieces ? 0.12 * Math.sin(i * 5 + a) : 0)
    for (let j = 0; j < pieces; j++) {
      const x = split(j),
        end = split(j + 1)
      const row = Math.floor(Math.abs(x * 13.6 + y * 19.1)) % samples.length
      const [u, width] = samples[row]
      const tone = 1.15 + 0.084 * Math.sin(5.83 * x + i * 2.67)
      const steps = foot ? 9 : 3
      // The damp mark breaks up across the plinth. Short runoff below
      // the string course and at the piers leaves the centre paler.
      const shade = (v: number, h: number) => {
        const drip = Math.sin(v * 14.2 + h * 1.3) * Math.cos(v * 5.34 - h)
        if (foot) return Math.max(0.15, 0.25 + h * 1.42 + 0.21 * drip)
        const sheltered = (top > 3.52 && y < 4.5) || y > 9.7 || (y > 1.4 && top < 1.79)
        return tone + 0.12 * drip - (sheltered ? 0.27 * (1 + 0.6 * drip) : 0)
      }
      for (let n = 0; n < steps; n++) {
        const p = x + (n * (end - x)) / steps,
          q = x + ((n + 1) * (end - x)) / steps
        const levels = foot ? [y, 0.07, 0.32, seat] : [y, seat]
        for (let t = 1; t < levels.length; t++) {
          const lo = levels[t - 1],
            hi = levels[t]
          const uv = (v: number, h: number): [number, number] => [
            u + (width * (v - x)) / (end - x),
            row * 0.6 + 0.038 + (0.52 * (h - y)) / (seat - y),
          ]
          const A: Point = [p, lo, z],
            C: Point = [q, hi, z]
          k.tri(
            A,
            [q, lo, z],
            C,
            finish,
            [uv(p, lo), uv(q, lo), uv(q, hi)],
            [shade(p, lo), shade(q, lo), shade(q, hi)]
          )
          k.tri(
            A,
            C,
            [p, hi, z],
            finish,
            [uv(p, lo), uv(q, hi), uv(p, hi)],
            [shade(p, lo), shade(q, hi), shade(p, hi)]
          )
        }
      }
      if (j) panel(k, x, (y + seat) / 2, z + 0.003, 0.009, seat - y, '#998f81')
    }
  }
}

// Face edges meet at a 93.96° turn. Every course and coping runs to
// the same mitre, without a drainpipe hiding the seam.
function corner(k: Kit, w: number, front: boolean) {
  const span = front ? 5.12 : 4.36
  const x = front ? w - span / 2 : span / 2
  const l = x - span / 2
  const r = x + span / 2
  function band(y: number, h: number, d: number, tint: string, length = span) {
    const left = front ? r - length : l,
      right = front ? r : l + length
    const a = front ? left : -lip(d)
    const b = front ? w + lip(d) : right
    const low = y - h / 2,
      high = y + h / 2
    panel(k, (a + b) / 2, y, d, b - a, h, tint)
    sheet(k, [a, high, d], [b, high, d], [right, high, 0], [left, high, 0], tint)
    sheet(k, [left, low, 0], [right, low, 0], [b, low, d], [a, low, d], tint)
    if (front) sheet(k, [left, low, 0], [a, low, d], [a, high, d], [left, high, 0], tint)
    else sheet(k, [b, low, d], [right, low, 0], [right, high, 0], [b, high, d], tint)
  }
  const base = front
    ? streetThreshold(k, 'w1095395397', { x: 81.77, z: -7.22, yaw: Math.atan2(-2.77, -5.99) }, x, 0.16)
    : 1.724
  const z = 0.121
  const stop = front ? l : r
  k.at(stop, 1.708, z / 2, ((front ? -1 : 1) * Math.PI) / 2, () => panel(k, 0, 0, 0, z, 4.46, stone))
  for (const s of both) {
    const a = s < 0 ? l : x + 0.83
    const b = s < 0 ? x - 0.83 : r
    const turn = s > 0 === front ? s : 0
    if (front) courses(k, a, b, -0.52, 0.58, 1, z, turn)
    courses(k, a, b, 0.58, 3.53, 10, z, turn)
    const jamb = x + s * 0.83
    k.at(jamb, (3.53 + base) / 2, 0.069, (-s * Math.PI) / 2, () => panel(k, 0, 0, 0, 0.113, 3.53 - base, worn))
  }
  courses(k, l, r, 3.53, 3.912, 1, z, front ? 1 : -1)
  sheet(k, [x - 0.83, 3.53, 0.015], [x + 0.83, 3.53, 0.015], [x + 0.83, 3.53, z], [x - 0.83, 3.53, z], worn)
  if (front) {
    panel(k, x, (base - 0.52) / 2, 0.022, 1.66, base + 0.52, worn)
    entrance(k, x, base)
  } else {
    courses(k, l, r, -0.52, 0.58, 1, z, -1)
    courses(k, x - 0.83, x + 0.83, 0.58, 1.465, 3, z, 0)
    courses(k, x - 0.83, x + 0.83, 1.465, base - 0.117, 1, z, 0)
    returnSash(k, x, base)
    k.box(x, base - 0.07, 0.064, 1.894, 0.138, 0.15, worn)
    k.box(x, base - 0.024, 0.071, 1.921, 0.053, 0.137, light)
  }
  for (const s of both) stroke(k, x + s * 0.83, 3.53, x + s * 1.043, 3.92, 0.126, 0.021, joint)
  keystone(k, x, 3.53, true)
  band(3.92, 0.079, 0.169, worn)
  band(4.015, 0.118, 0.234, light)
  band(4.092, 0.039, 0.247, joint)

  const main = opening(0, 1.61, 5.016, 6.802, 0.074)
  const upper = opening(0, 1.54, 8.416, 10.256, 0.074)
  k.at(x, 0, depth, 0, () => {
    masonry(k, span - 1.58, 4.104, 11.255, brick, [main, upper], worn)
    sash(k, main, front ? '#9dbbd8' : '#86a4c0')
    sash(k, upper, front ? '#86a6ce' : '#8099b4')
    // Side curtains behind the glazing bars of the principal sash.
    for (const s of both)
      for (let j = 0; j < 5; j++)
        panel(k, s * (0.478 + j * 0.054), 5.91, -0.063, 0.055, 1.642, j % 2 ? '#b8c3cd' : '#edefe9', 0.93, 0.85)
  })
  tablet(k, x)
  for (const o of [main, upper]) {
    const h = o.head - o.sill
    for (const s of both) {
      const u = x + s * (o.w / 2 + 0.122)
      k.box(u, o.sill + h / 2, 0.114, 0.245, h, 0.098, stone)
      if (o === main) k.box(u - s * 0.056, o.sill + h / 2, 0.156, 0.049, h, 0.067, light)
    }
    k.box(x, o.head + 0.117, 0.114, o.w + 0.49, 0.235, 0.103, stone)
    k.box(x, o.sill - 0.118, 0.122, o.w + 0.612, 0.094, 0.167, worn)
  }
  k.box(x, 7.808, 0.099, 1.921, 0.926, 0.084, stone)
  k.box(x, 7.163, 0.123, 2.277, 0.277, 0.135, worn)
  pediment(k, x, 7.313, 0.159, 2.454, 0.512, worn)
  pediment(k, x, 7.37, 0.176, 1.898, 0.334, stone)
  for (const s of both) {
    stroke(k, x + s * 1.234, 7.338, x, 7.85, 0.268, 0.033, light)
    stroke(k, x + s * 0.945, 7.34, x, 7.674, 0.286, 0.02, worn)
  }
  k.box(x, 7.113, 0.167, 2.22, 0.046, 0.155, light)
  k.box(x, 7.234, 0.171, 2.258, 0.038, 0.138, stone)
  keystone(k, x, 10.265, false)

  for (const s of both) {
    const turn = s > 0 === front ? s : 0
    const a = s < 0 ? l : r - 0.79
    const b = a + 0.79
    const u = (a + b + turn * lip(0.169)) / 2
    courses(k, a, b, 4.096, 9.986, 19, 0.169, turn)
    courses(k, a, b, 9.986, 11.002, 1, 0.169, turn)
    for (const edge of both) {
      if (edge === turn) continue
      k.at(edge < 0 ? a : b, 7.554, 0.093, (edge * Math.PI) / 2, () => panel(k, 0, 0, 0, 0.152, 6.902, worn))
    }
    cartouche(k, u)
  }
  band(11.026, 0.171, 0.209, stone)
  band(11.132, 0.065, 0.258, light)
  band(11.244, 0.167, 0.207, worn)
  const teeth = Math.round(span / 0.346)
  for (let i = 0; i < teeth; i++)
    k.box(l + ((i + 0.5) * span) / teeth, 11.254, 0.244, 0.168, 0.163, 0.177, light)
  band(11.375, 0.103, 0.372, light)
  band(11.521, 0.193, 0.324, stone)
  band(11.675, 0.119, 0.37, worn)
  band(11.769, 0.077, 0.376, light)
  band(12.315, 0.12, 0.229, worn)
  for (const s of both) {
    if (s > 0 === front) {
      band(12.111, 0.656, 0.251, stone, 0.71)
      band(12.465, 0.098, 0.289, light, 0.75)
      continue
    }
    const u = x + s * (span / 2 - 0.347)
    k.box(u, 12.111, 0.054, 0.713, 0.656, 0.394, stone)
    k.box(u, 12.465, 0.066, 0.785, 0.098, 0.445, light)
  }
  const count = front ? 8 : 7
  for (let i = 0; i < count; i++)
    turned(k, baluster, x + ((i + 0.5) / count - 0.5) * (span - 1.404), 11.8, 0.121, 1, stone, 6)
  // Narrow green roof flashing glimpsed above the corner balustrade.
  const inset = 0.17
  const run = span - lip(inset) - 0.28
  const flashing = front ? l + 0.28 + run / 2 : lip(inset) + run / 2
  k.box(flashing, 12.276, -inset, run, 1.01, 0.114, 'glass:#42606b')
  k.box(flashing, 12.898, -inset, run, 0.274, 0.143, 'metal:#63b3ae')
  k.box(flashing, 13.036, -inset, run, 0.035, 0.154, 'metal:#36545a')
  return front ? l : r
}

// The return changes to a lower cornice over buff brick. Only the
// first two ground-floor lights are fully legible. Simplify beyond them.
function range(k: Kit, w: number) {
  const pitch = w / 6
  const holes: Opening[] = []
  for (let i = 0; i < 6; i++) {
    const x = pitch * (i - 2.5)
    holes.push(opening(x, 1.856, 1.762, 4.512, 0.071), opening(x, 1.287, 7.735, 9.449, 0.071))
  }
  masonry(k, w, -0.52, 10.38, brick, holes, worn)
  k.box(0, 0.064, -0.044, w, 1.131, 0.124, worn)
  k.box(0, 6.758, 0.029, w, 0.156, 0.148, stone)
  for (const [i, o] of holes.entries()) {
    const { x, sill, head, w: width } = o
    const h = head - sill
    const y = (head + sill) / 2
    if (i % 2) {
      sash(k, o, i % 3 ? '#93a0b3' : '#758293')
      gauged(k, x, head - 0.052, width, 'stock:#d0c9c1', joint)
      continue
    }
    if (i < 4) pane(k, x, sill, -o.depth, width, h, 7.4, 'streetWindow:#8a8577')
    else windowGlass(k, x, y, -o.depth, width, h, i, true, 'glass:#665f58')
    for (const s of both) {
      k.box(x + s * (width / 2 - 0.039), y, -0.032, 0.087, h, 0.056, black)
      k.box(x, y + s * (h / 2 - 0.037), -0.029, width, 0.074, 0.063, black)
    }
    k.box(x, y, -0.026, width, 0.091, 0.061, black)
    if (i < 4) {
      // Flat stone architraves and a pair of corbels under each sill.
      for (const s of both) {
        const u = x + s * 1.053
        k.box(u, y, 0.014, 0.246, h, 0.082, stone)
        k.box(u - s * 0.081, y, 0.071, 0.037, h, 0.047, worn)
        k.box(u, sill - 0.251, -0.03, 0.171, 0.311, 0.127, worn)
      }
      k.box(x, head + 0.238, 0.027, 2.295, 0.476, 0.099, stone)
      if (i === 0) pediment(k, x, 4.969, 0.089, 2.574, 0.458, stone)
      else {
        k.box(x, 4.969, 0.059, 2.617, 0.11, 0.206, light)
        roundHead(k, x, 5.015, 1.221, 0.526, 0.113, worn, light)
      }
      k.box(x, sill - 0.054, -0.017, 2.449, 0.109, 0.115, stone)
    } else {
      gauged(k, x, head, width, 'stock:#cec3b4', joint)
      k.box(x, sill - 0.054, -0.018, width + 0.24, 0.108, 0.107, stone)
    }
  }
  k.box(0, 10.131, 0.039, w, 0.134, 0.162, stone)
  const count = Math.round(w / 0.34)
  for (let i = 0; i < count; i++)
    k.box(((i + 0.5) / count - 0.5) * w, 10.279, 0.073, 0.151, 0.166, 0.144, light)
  k.box(0, 10.492, 0.046, w, 0.27, 0.291, worn)
  k.box(0, 10.689, 0.052, w, 0.126, 0.331, light)
  // The retained roof shell reaches 11.8 m. Show the recessed dark
  // backing through the parapet without cutting into that measured roof.
  panel(k, 0, 11.271, -0.06, w, 1.054, '#4c5156')
  for (let i = 0; i <= 3; i++) {
    const x = (w - 0.414) * (i / 3 - 0.5)
    k.box(x, 11.082, 0.019, 0.414, 0.7, 0.216, stone)
    if (i < 3) {
      const span = (w - 0.414) / 3
      balusters(k, x + span / 2, 10.744, 11.358, 0.019, span - 0.414, 15)
    }
  }
  k.box(0, 11.397, 0.024, w, 0.137, 0.258, worn)
}

export function benetBank(k: Kit, w: number, face: 'front' | 'side') {
  const front = face === 'front'
  const edge = corner(k, w, front)
  if (front) {
    // The narrow joint against the adjoining shop stays on this footprint.
    k.box(edge / 2, 5.64, 0.037, edge, 12.32, 0.077, worn)
    for (let i = 0; i < 38; i++) panel(k, edge / 2, 0.58 + i * 0.295, 0.079, edge, 0.019, joint)
    k.box(edge / 2, 0.017, 0.053, edge, 1.127, 0.089, 'tooledStone:#a2998e')
  } else k.at((w + edge) / 2, 0, depth, 0, () => range(k, w - edge))
}
