import { masonry, opening, panel, sheet, stroke, type Opening, type Point } from './blocks/botolphMasonry'
import type { Kit } from './kit'
import { brasserie } from './trinity16Room'

// 16 and 16A Trinity Street, w1288648581. Magnus Manske, Commons
// 16_And_16A,_Trinity_Street.jpg, 27 August 2016. The photograph predates
// The Ivy. The later refit and colours are discussed in the site record.
const brick = 'stock:#e3d3ba:#b8aa91:0.88',
  stone = 'honedStone:#d6c0a1',
  reveal = 'portland:#b3997e',
  white = '#efece4',
  iron = 'metal:#302e2b',
  brass = 'metal:#dbb56e',
  mint = '#90aaa4',
  trim = '#547473',
  glass = 'plateGlass:#98a4aa'

// The upper ends of successive uprights bend back down to the next one.
// Only the rails and returns need solid sections at this scale.
function guard(k: Kit, x: number, y: number, w: number) {
  const n = Math.round(w / 0.094),
    step = w / n,
    l = x - w / 2,
    z = 0.325
  for (const h of [0.047, 0.092, 0.421, 0.536]) k.box(x, y + h, z, w + 0.017, 0.017, 0.02, iron)
  for (const s of [-1, 1]) {
    const a = x + (s * w) / 2
    for (const b of [0.052, 0.535]) k.box(a, y + b, 0.213, 0.019, 0.022, 0.222, iron)
    k.box(a, y + 0.29, 0.214, 0.012, 0.48, 0.013, iron)
    k.box(a, y + 0.29, z, 0.019, 0.49, 0.019, iron)
  }
  for (let i = 0; i < n; i++) {
    const a = l + i * step
    if (i) panel(k, a, y + 0.288, z, i === n / 2 ? 0.018 : 0.011, 0.49, iron)
    const loop = (t: number): Point => [a + step * (0.5 - 0.5 * Math.cos(t)), y + 0.53 + 0.068 * Math.sin(t), z]
    for (let j = 0; j < 5; j++) {
      const p = loop((j * Math.PI) / 5),
        q = loop(((j + 1) * Math.PI) / 5)
      stroke(k, p[0], p[1], q[0], q[1], z, 0.012, iron)
    }
  }
}

// A thin reflective pane over the dim room. Deep transoms shaded from
// above, side curtains towards the hotel, clear on the right.
function glazing(k: Kit, o: Opening, row: number, index: number, rail: number) {
  const { x, w, head, sill } = o
  const tint =
    row === 2
      ? ['#898b86', '#5c636b', '#7f8993'][index]
      : row
        ? ['#807c72', '#7b756b', '#707982', '#75808a'][index]
        : ['#78796f', '#797265', '#624d42', '#553e39'][index]
  const at = (a: number, b: number, body: string) => panel(k, x, (a + b) / 2, 0.027, w, b - a, body, 1.04, 0.47)
  if (row === 2 && index === 2) {
    // The shaded inner leaf of the south attic casement.
    for (const s of [-1, 1])
      panel(k, x + (s * w) / 4, (sill + head) / 2, 0.027, w / 2, head - sill, s < 0 ? '#494344' : tint, 1, 0.43)
  } else if (row) at(sill, head, tint)
  else {
    at(sill, rail, tint)
    at(rail, head, '#393736')
  }
  if (index < 2 && row < 2)
    for (const s of [-1, 1]) {
      const n = row ? 2 : index === 0 ? 6 : 4
      for (let i = 0; i < n; i++)
        panel(
          k,
          x + s * (w / 2 - 0.082 - i * 0.045),
          (sill + rail) / 2,
          0.033,
          0.046,
          rail - sill,
          i % 2 ? '#a89d84' : '#d6cdb8',
          0.62,
          0.27
        )
    }
  panel(k, x, (sill + head) / 2, 0.044, w - 0.1, head - sill - 0.1, glass)
}

function light(k: Kit, o: Opening, row: number, index: number) {
  const { x, w, sill, head } = o,
    h = head - sill,
    y = (head + sill) / 2,
    single = w < 0.8
  for (const s of [-1, 1]) {
    k.box(x + (s * (w + 0.085)) / 2, y, 0.149, 0.087, h, 0.036, stone)
    k.box(x + (s * (w - 0.058)) / 2, y, 0.057, 0.06, h, 0.066, white)
    k.box(x + s * (w / 2 - 0.018), y, 0.088, 0.027, h, 0.026, '#ded9ce')
    k.box(x, y + (s * (h - 0.058)) / 2, 0.055, w - 0.114, 0.061, 0.056, white)
  }
  k.box(x, head + 0.054, 0.15, w + 0.175, 0.108, 0.036, stone)
  k.box(x, sill - 0.047, 0.138, w + 0.223, 0.094, 0.204, 'honedStone:#ebdac0')
  k.box(x, sill + 0.022, 0.099, w + 0.008, 0.04, 0.135, white)
  // Three lights per leaf on the middle storey, with a further
  // transom light on the taller floor below. The attic has pairs.
  const rail = row === 0 ? head - 0.602 : row === 1 ? head : head - 0.344
  glazing(k, o, row, index, rail)
  if (!single) {
    k.box(x, y, 0.064, 0.084, h - 0.125, 0.074, white)
    panel(k, x, y, 0.102, 0.012, h - 0.12, '#bcb7ad')
  }
  if (row !== 1) {
    k.box(x, rail, 0.071, w - 0.115, row === 0 ? 0.104 : 0.064, 0.077, white)
    k.box(x, rail - (row ? 0.025 : 0.042), 0.103, w - 0.088, 0.023, 0.036, '#ddd8cf')
  }
  if (!row)
    for (const s of [-1, 1]) {
      const u = x + (s * w) / 4
      for (const t of [-1, 1])
        k.box(u + t * (w / 4 - 0.068), (rail + head) / 2, 0.064, 0.034, head - rail - 0.107, 0.033, white)
      for (const a of [rail + 0.068, head - 0.081]) k.box(u, a, 0.071, w / 2 - 0.097, 0.038, 0.034, white)
    }
  if (row < 2)
    for (const v of [sill + (rail - sill) / 3, rail - (rail - sill) / 3])
      k.box(x, v, 0.062, w - 0.112, 0.023, 0.027, '#f6f3ee')
  if (row < 2 || single) guard(k, x, sill, w + 0.012)
}

// Damp stock below the four middle-storey sills. Keep the bond and UV
// origin of the wall and fade to the unmarked brick at the heads below.
function sillCourses(k: Kit, w: number, low: number, openings: Opening[]) {
  const high = openings[0].sill
  let a = -w / 2,
    shade = 0.64
  const to = (b: number, tone: number) => {
    k.tri([a, low, 0], [b, low, 0], [b, high, 0], brick, undefined, [1, 1, tone])
    k.tri([a, low, 0], [b, high, 0], [a, high, 0], brick, undefined, [1, tone, shade])
    a = b
    shade = tone
  }
  for (const [i, { x }] of openings.entries()) {
    to(x - 0.79, 0.64)
    to(x - 0.48, i === 1 ? 0.38 : 0.31)
    to(x + 0.49, i === 3 ? 0.26 : 0.36)
    to(x + 0.8, 0.64)
  }
  to(w / 2, 0.64)
}

// The single buff pot immediately behind the south coping is visible
// from No. 16. The view from No. 15 shows the side of its short stack.
function southCorner(k: Kit, w: number, top: number) {
  const x = w - 0.294,
    z = -0.225
  k.box(x, top + 0.284, z, 0.445, 1.002, 0.421, brick)
  k.box(x, top + 0.796, z, 0.479, 0.071, 0.463, '#77695a')
  k.box(x, top + 0.86, z, 0.512, 0.065, 0.49, '#554d46')
  k.cyl(x, top + 0.925, z, 0.14, 0.19, 0.07, '#877c67', 10)
  k.cyl(x, top + 1.199, z, 0.108, 0.128, 0.49, '#d6b582', 12)
  k.cyl(x, top + 1.368, z, 0.122, 0.122, 0.031, '#b5976d', 12)
  k.cyl(x, top + 1.443, z, 0.134, 0.134, 0.061, '#c8a677', 12)
  k.cyl(x, top + 1.475, z, 0.094, 0.094, 0.009, '#4f4337', 12)
  // Left cheek of the cast hopper. The adjoining pipe belongs to No. 15.
  k.box(w - 0.127, top - 0.556, 0.202, 0.254, 0.15, 0.124, 'enamel:#505054')
  k.box(w - 0.137, top - 0.472, 0.214, 0.274, 0.032, 0.16, 'metal:#75767b')
  k.box(w - 0.103, top - 0.649, 0.201, 0.206, 0.041, 0.114, iron)
}

function upper(k: Kit, w: number, top: number) {
  const stringCourse = top - 2.19
  const rows = [
    [1.29, 3.24, 5.21, 7.12].map((x) => opening(x, 1.107, 4.596, 6.918, 0.123)),
    [1.29, 3.24, 5.21, 7.12].map((x) => opening(x, 1.104, 8.027, 9.747, 0.123)),
    [2.31, 4.111, 6.016].map((x, i) =>
      opening(x, i === 1 ? 0.566 : 1.106, stringCourse + 0.099, top - 0.927, 0.123)
    ),
  ]
  const holes = rows.map((row) => row.map((o) => ({ ...o, x: o.x - w / 2 })))
  k.at(w / 2, 0, 0.15, 0, () => {
    masonry(k, w, 4.24, holes[0][0].head, brick, holes[0], reveal)
    sillCourses(k, w, holes[0][0].head, holes[1])
    masonry(k, w, holes[1][0].sill, top, brick, [...holes[1], ...holes[2]], reveal)
  })
  rows.forEach((openings, row) => openings.forEach((o, i) => light(k, o, row, i)))
  k.box(w / 2, stringCourse, 0.16, w, 0.103, 0.157, stone)
  k.box(w / 2, stringCourse + 0.065, 0.17, w, 0.029, 0.174, '#746857')
  for (const x of [0, w]) {
    const a = x ? 0.15 : 0,
      b = 0.15 - a
    sheet(k, [x, 4.24, a], [x, 4.24, b], [x, top, b], [x, top, a], brick)
  }
  // Two parapet gables stand in front of the measured roof.
  const peaks = [rows[2][0].x, rows[2][2].x]
  const half = 1.33,
    rise = 1.293
  let left = 0
  for (const x of peaks) {
    k.box((left + x - half) / 2, top, 0.024, x - half - left, 0.052, 0.331, '#695e54')
    k.tri([x - half, top, 0.15], [x + half, top, 0.15], [x, top + rise, 0.15], brick)
    k.tri([x + half, top, -0.115], [x - half, top, -0.115], [x, top + rise, -0.115], brick)
    for (const s of [-1, 1])
      k.box(
        x + (s * half) / 2,
        top + rise / 2,
        0.023,
        Math.hypot(half, rise) + 0.041,
        0.049,
        0.332,
        '#675d50',
        0,
        0,
        -s * Math.atan2(rise, half)
      )
    left = x + half
  }
  k.box((left + w) / 2, top, 0.024, w - left, 0.052, 0.331, '#695e54')
  southCorner(k, w, top)
  // The wall lantern is just inside No. 15’s downpipe.
  const x = w - 0.301
  k.box(x, 5.47, 0.206, 0.1, 0.655, 0.113, iron)
  k.rod(x, 5.2, 0.201, x, 5.577, 0.467, 0.049, iron, 8)
  k.cyl(x, 6.389, 0.462, 0.132, 0.132, 1.542, '#f1e6c9', 16)
  for (const y of [5.62, 7.16]) {
    k.cyl(x, y, 0.462, 0.165, 0.165, 0.105, iron, 16)
    k.cyl(x, y + 0.052, 0.462, 0.178, 0.178, 0.023, '#756d61', 16)
  }
}

function roundel(k: Kit, x: number, y: number, z: number, r: number, band: number, tint: string) {
  const at = (i: number, radius: number): Point => {
    const a = (i * Math.PI) / 10
    return [x + radius * Math.cos(a), y + radius * Math.sin(a), z]
  }
  for (let i = 0; i < 20; i++) sheet(k, at(i, r), at(i + 1, r), at(i + 1, r - band), at(i, r - band), tint)
}

// One Two Culinary Stew, 28 March 2018. The front has three large
// fixed lights and two glass quadrants returning to the recessed pair.
const fan = 2.676,
  fascia = 3.195,
  sill = 0.685
const bend = 0.666,
  doorZ = -0.458

function fanlight(k: Kit, l: number, r: number, z: number, count: number) {
  const y = (fan + fascia) / 2,
    step = (r - l) / count
  panel(k, (l + r) / 2, y, z - 0.021, r - l, fascia - fan, glass)
  for (const h of [fan, fascia]) k.box((l + r) / 2, h, z, r - l, 0.062, 0.052, mint)
  for (let i = 0; i < count; i++) {
    const u = l + (i + 0.5) * step
    const radius = Math.min(0.243, step / 2)
    roundel(k, u, y, z + 0.007, radius, 0.034, mint)
    roundel(k, u, y, z + 0.01, radius - 0.028, 0.007, trim)
  }
}

function lettering(k: Kit) {
  const gold = '#ffe0a1'
  for (const [i, text] of ['THE IVY', 'CAMBRIDGE', 'BRASSERIE'].entries())
    k.sign(0, [1.693, 1.519, 1.424][i], 0, 0.574, i ? 0.093 : 0.127, text, 'transparent', gold, 0, {
      font: 'Arial',
      tracking: 0.16,
      height: 0.84,
      weight: i ? 500 : 700,
      border: false,
    })
  for (const y of [1.348, 1.597]) panel(k, 0, y, 0, 0.642, 0.007, brass)
  for (const x of [-0.321, 0.321]) panel(k, x, 1.472, 0, 0.007, 0.249, brass)
}

function windowBay(k: Kit, l: number, r: number) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, 0.309, 0.061, w, 0.723, 0.147, mint)
  k.box(x, 0.346, 0.143, w - 0.126, 0.446, 0.029, trim)
  k.box(x, 0.346, 0.154, w - 0.166, 0.406, 0.029, mint)
  k.box(x, sill, 0.089, w, 0.059, 0.165, mint)
  panel(k, x, (sill + fan) / 2, 0.128, w, fan - sill, glass)
  fanlight(k, l, r, 0.149, 3)
}

function curvedReturn(k: Kit, x: number, s: number) {
  const corner = (i: number, h: number, offset: number): Point => {
    const a = ((s > 0 ? i : 8 - i) * Math.PI) / 16
    return [x + s * (bend + offset) * Math.sin(a), h, doorZ + (0.128 - doorZ + offset) * Math.cos(a)]
  }
  const strip = (low: number, high: number, offset: number, tint: string) => {
    for (let i = 0; i < 8; i++)
      sheet(
        k,
        corner(i, low, offset),
        corner(i + 1, low, offset),
        corner(i + 1, high, offset),
        corner(i, high, offset),
        tint
      )
  }
  for (let i = 0; i < 8; i++)
    k.tri([x, 0.258, doorZ], corner(i, 0.258, 0), corner(i + 1, 0.258, 0), 'honedStone:#ffefd7')
  strip(-0.064, sill, 0, mint)
  strip(0.076, 0.11, 0.018, trim)
  strip(sill - 0.03, sill + 0.03, 0.025, mint)
  strip(sill, fascia, 0, glass)
  for (const y of [fan, fascia]) strip(y - 0.031, y + 0.031, 0.015, mint)
  // Place the gold lettering tangent to the curved pane.
  k.at(x + s * 0.34, 0, 0.055, s * 0.472, () => lettering(k))
}

// A fine diagonal mesh covers clear plate, with occasional coloured lights.
function harlequin(k: Kit, x: number, w: number) {
  const h = 1.856,
    lo = 0.734,
    dx = w / 7,
    dy = h / 13
  panel(k, x, lo + h / 2, 0, w, h, glass)
  for (const s of [-1, 1]) {
    const u = (i: number) => x + s * (i * dx - w / 2)
    for (let i = -12; i < 7; i++) {
      const a = Math.max(0, -i),
        b = Math.min(13, 7 - i)
      stroke(k, u(i + a), lo + dy * a, u(i + b), lo + dy * b, 0.004, 0.006, '#b8ad92')
    }
  }
  const tints = ['#234168', '#87302a', '#37735e', '#c78c38']
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 3; i++) {
      const u = x + (i * 2 - 2 + (j % 2)) * dx,
        y = lo + (12 - j * 2) * dy
      sheet(
        k,
        [u - dx / 2, y, 0.002],
        [u, y - dy / 2, 0.002],
        [u + dx / 2, y, 0.002],
        [u, y + dy / 2, 0.002],
        tints[(j + i * 3) % 4]
      )
    }
}

function doorway(k: Kit, l: number, r: number) {
  const x = (l + r) / 2,
    w = r - l
  for (const s of [-1, 1]) {
    const a = x + (s * w) / 4
    harlequin(k, a, w / 2 - 0.084)
    for (const edge of [-1, 1]) k.box(a + edge * (w / 4 - 0.023), 1.471, 0, 0.049, 2.42, 0.064, mint)
    k.box(a, 0.5, 0, w / 2, 0.481, 0.06, mint)
    k.box(a, 0.517, 0.034, w / 2 - 0.17, 0.236, 0.014, trim)
    k.box(a, 0.517, 0.042, w / 2 - 0.205, 0.201, 0.014, mint)
    k.box(a, 0.335, 0.035, w / 2 - 0.016, 0.143, 0.024, brass)
    k.box(a, 2.632, 0, w / 2, 0.093, 0.063, mint)
    if (s > 0) k.box(a, 0.683, 0.04, 0.261, 0.061, 0.025, brass)
    const pull = x + s * 0.082
    k.box(pull, 1.347, 0, 0.147, 0.477, 0.047, brass)
    for (const side of [-1, 1]) {
      k.cyl(pull, 1.347, side * 0.086, 0.013, 0.013, 0.441, brass, 8)
      for (const y of [1.144, 1.55]) k.box(pull, y, side * 0.05, 0.027, 0.03, 0.076, brass)
    }
  }
  fanlight(k, l, r, 0.021, 4)
  for (const u of [-0.472, 0, 0.472]) k.cyl(x + u, 3.196, 0.323, 0.029, 0.029, 0.025, '!#ffe2a8', 8)
}

// The sign over the menu faces up and down Trinity Street.
function menu(k: Kit, x: number) {
  k.box(x, 1.366, 0.223, 0.406, 0.721, 0.119, iron)
  for (const y of [1.22, 1.502]) {
    panel(k, x, y, 0.286, 0.311, 0.245, '#eee0c7')
    for (let i = 0; i < 5; i++) panel(k, x, y + 0.061 - i * 0.032, 0.288, i ? 0.205 : 0.12, 0.006, '#65554d')
  }
  k.box(x, 3.535, 0.565, 0.04, 0.038, 0.96, iron)
  for (const z of [0.407, 0.913]) k.box(x, 3.424, z, 0.026, 0.206, 0.026, iron)
  k.box(x, 3.054, 0.661, 0.067, 0.551, 0.765, trim)
  for (const s of [-1, 1]) {
    k.at(x + s * 0.039, 1.53, 0.661, (s * Math.PI) / 2, () => lettering(k))
  }
}

function steps(k: Kit, x: number) {
  k.box(x, 0.032, -0.139, 2.476, 0.176, 0.696, 'honedStone:#342e30')
  k.box(x, 0.189, -0.242, 2.178, 0.138, 0.496, 'honedStone:#3c3739')
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 12; i++) {
      const u = x + (i - 5.5 + (j % 2) * 0.5) * 0.144,
        z = -0.339 + j * 0.12
      sheet(k, [u - 0.072, 0.261, z], [u, 0.261, z + 0.06], [u + 0.072, 0.261, z], [u, 0.261, z - 0.06], white)
    }
}

export function trinity16(k: Kit, w: number, top: number) {
  upper(k, w, top)
  const l = 0.446,
    r = w - 0.541,
    a = 3.12,
    b = 6.31,
    middle = (a + b) / 2
  windowBay(k, l, 1.783)
  windowBay(k, 1.783, a)
  windowBay(k, b, r)
  k.at((l + 1.783) / 2, 0, 0.134, 0, () => lettering(k))
  curvedReturn(k, a, 1)
  curvedReturn(k, b, -1)
  k.at(0, 0, doorZ, 0, () => doorway(k, a + bend, b - bend))
  for (const x of [l, 1.783, a, b, r]) k.box(x, 1.943, 0.14, 0.047, 2.519, 0.056, mint)
  for (const x of [a + bend, b - bend]) k.box(x, 1.728, doorZ, 0.053, 2.971, 0.066, trim)
  menu(k, (r + w) / 2)
  steps(k, middle)
  k.box(middle, 3.262, -0.212, b - a, 0.115, 0.694, trim)
  brasserie(k)
  for (const [x, width] of [
    [l / 2, l],
    [(r + w) / 2, w - r],
  ]) {
    k.box(x, 2.064, 0.074, width, 4.274, 0.169, mint)
    panel(k, x, 1.671, 0.162, width - 0.124, 2.994, trim)
    k.box(x, 1.674, 0.166, width - 0.161, 2.95, 0.017, mint)
    // Scalloped shoulder below the fluted console.
    for (let i = 0; i < 10; i++) {
      const point = (t: number) =>
        [x + (width - 0.048) * (t - 0.5), 3.399 - 0.157 * Math.sin(Math.PI * t)] as const
      const [u, y] = point(i / 10),
        [v, h] = point((i + 1) / 10)
      stroke(k, u, y - 0.022, v, h - 0.022, 0.163, 0.034, trim)
      stroke(k, u, y, v, h, 0.179, 0.032, '#c3dcc6')
    }
    k.box(x, 0.069, 0.086, width, 0.158, 0.201, '#716c65')
    k.box(x, 3.784, 0.223, 0.218, 0.689, 0.192, mint, 0.176)
    for (let i = -2; i <= 2; i++) k.box(x + i * 0.038, 3.794, 0.326, 0.011, 0.527, 0.013, trim, 0.176)
    k.box(x, 3.434, 0.208, 0.236, 0.066, 0.221, trim)
    k.box(x, 4.189, 0.173, 0.273, 0.195, 0.417, mint)
  }
  k.box((l + r) / 2, 3.715, 0.064, r - l, 1.019, 0.173, mint)
  for (const h of [3.246, 3.336, 3.953, 4.04]) k.box((l + r) / 2, h, 0.151, r - l, 0.038, 0.101, trim)
  for (let u = l + 0.036; u < r; u += 0.092) k.box(u, 4.004, 0.164, 0.051, 0.08, 0.058, mint)
  k.box(w / 2, 4.129, 0.125, w, 0.13, 0.277, mint)
  k.box(w / 2, 4.211, 0.138, w, 0.064, 0.317, 'metal:#524d4a')
  for (const [i, text] of ['THE IVY', 'BRASSERIE'].entries())
    k.sign(
      w / 2 + (i ? 0.822 : -0.827),
      3.627,
      0.163,
      1.556,
      i ? 0.223 : 0.301,
      text,
      'transparent',
      '#ddb574',
      0,
      {
        font: i ? 'Georgia' : 'Arial',
        weight: i ? 500 : 700,
        tracking: 0.24,
        height: 0.87,
        border: false,
        raised: true,
      }
    )
}
