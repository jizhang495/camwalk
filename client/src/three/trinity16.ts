import { masonry, opening, panel, sheet, stroke, type Opening, type Point } from './blocks/botolphMasonry'
import type { Kit } from './kit'
import { shadedReveal } from './trinityReveal'

// 16 and 16A Trinity Street, w1288648581. Magnus Manske, Commons
// 16_And_16A,_Trinity_Street.jpg, 27 August 2016. The photograph predates
// The Ivy. The later refit and colours are discussed in the site record.
const brick = 'stock:#e3d3ba:#b8aa91:0.88',
  stone = 'honedStone:#d6c0a1',
  reveal = 'portland:#b3997e',
  white = '#efece4',
  iron = 'metal:#302e2b',
  brass = 'metal:#dbb56e',
  mint = '#acc9b3',
  trim = '#72987e',
  base = '#193932',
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

const fan = 2.676,
  fascia = 3.195,
  sill = 0.685
// A continuous reflected elevation across the fixed lights and door.
// Use the approximate width of the lane and keep the camera free to move.
function reflection(k: Kit, l: number, r: number, y: number, top: number, z: number) {
  const a: [number, number] = [l - 0.75, 6.36],
    b: [number, number] = [r - 0.75, 6.36],
    tint = 'streetWindow:#82644b'
  k.tri([l, y, z], [r, y, z], [r, top, z], tint, [a, b, b], [0.41, 0.66, 0.92])
  k.tri([l, y, z], [r, top, z], [l, top, z], tint, [a, b, a], [0.41, 0.92, 0.71])
}

function fanlight(k: Kit, l: number, r: number, z: number, count: number) {
  const y = (fan + fascia) / 2,
    step = (r - l) / count
  reflection(k, l, r, fan, fascia, z - 0.024)
  for (const h of [fan, fascia]) k.box((l + r) / 2, h, z, r - l, 0.062, 0.042, mint)
  for (let i = 0; i < count; i++) {
    const u = l + (i + 0.5) * step
    const radius = Math.min(0.243, step / 2)
    roundel(k, u, y, z + 0.007, radius, 0.034, mint)
    roundel(k, u, y, z + 0.01, radius - 0.028, 0.007, trim)
  }
}

// Small framed studies of oars in the rooms behind the banquettes.
// The launch review mentions local rowing artwork and coloured leather.
function prints(k: Kit, x: number, index: number) {
  const u = x + (index === 2 ? 0.26 : -0.26),
    y = index === 1 ? 1.844 : 1.736
  k.box(u, y, 0.026, 0.56, 0.778, 0.022, brass)
  panel(k, u, y, 0.039, 0.522, 0.734, '!#c4ad77', 0.31, 0.76)
  panel(k, u, y, 0.041, 0.444, 0.647, ['!#254343', '!#824631', '!#344559'][index], 0.54, 0.93)
  for (const side of [-1, 1]) {
    const t = u + side * 0.105
    stroke(k, u - side * 0.139, y - 0.26, t, y + 0.156, 0.043, 0.015, '!#b8a574')
    stroke(
      k,
      t - side * 0.023,
      y + 0.108,
      t + side * 0.059,
      y + 0.253,
      0.045,
      0.081,
      side > 0 ? '!#bb7545' : '!#cfb06a'
    )
  }
}

// Compress furnishings into the 128 mm between the solid wall and glass.
function table(k: Kit, x: number, index: number) {
  const seat = ['#44867a', '#ad773a', '#426680'][index]
  k.box(x, 0.937, 0.041, 1.203, 0.464, 0.044, '#223d36')
  for (let i = -3; i <= 3; i++) panel(k, x + i * 0.167, 0.93, 0.065, 0.157, 0.419, seat, 0.43, 1.41)
  k.box(x, 1.155, 0.053, 1.217, 0.026, 0.041, brass)
  const u = x + (index === 1 ? 0.078 : -0.046)
  k.box(u, 0.812, 0.079, 0.854, 0.133, 0.085, '#d6c8b1')
  k.box(u, 0.882, 0.079, 0.869, 0.022, 0.086, '#fff2d4')
  for (let i = -3; i <= 3; i++) panel(k, u + 0.111 * i, 0.809, 0.122, 0.031, 0.124, '#bcaa8f', 0.65, 1.03)
  for (const s of [-1, 1]) {
    const v = u + s * 0.302
    k.cyl(v, 0.95, 0.089, 0.004, 0.004, 0.111, '#ddd8c2', 6)
    k.cyl(v, 1.025, 0.089, 0.028, 0.028, 0.065, 'glass:#90867a', 8)
    k.box(v, 0.902, 0.087, 0.19, 0.015, 0.059, white)
    k.tri([v - 0.092, 0.91, 0.112], [v + 0.03, 0.91, 0.112], [v - 0.03, 1.027, 0.112], '#f2e8cb')
  }
  k.cyl(u, 1.067, 0.081, 0.012, 0.012, 0.347, brass, 8)
  k.box(u, 0.905, 0.081, 0.127, 0.024, 0.059, brass)
  const fold = (i: number, y: number, r: number): Point => [u + (i / 6 - 1) * r, y, 0.105 + (i % 2) * 0.012]
  for (let i = 0; i < 12; i++)
    sheet(
      k,
      fold(i, 1.178, 0.142),
      fold(i + 1, 1.178, 0.142),
      fold(i + 1, 1.356, 0.093),
      fold(i, 1.356, 0.093),
      i % 2 ? '!#ffdf9f' : '!#edb866',
      1.29,
      0.58
    )
  k.box(u, 1.176, 0.113, 0.288, 0.009, 0.016, brass)
  const lamp = x + (index === 2 ? -0.253 : 0.258)
  k.box(lamp, 2.41, 0.058, 0.015, 0.523, 0.022, brass)
  for (const [y, width] of [
    [2.251, 0.129],
    [2.197, 0.181],
    [2.048, 0.124],
  ])
    k.box(lamp, y, 0.067, width, 0.033, 0.091, brass)
  k.ball(lamp, 2.126, 0.066, 0.119, 0.14, 0.05, '!#f6d78e')
  panel(k, lamp, 2.107, 0.117, 0.224, 0.013, '#9b683a')
}

function windowBay(k: Kit, l: number, r: number, index: number) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, 0.309, 0.061, w, 0.723, 0.147, base)
  for (const y of [0.085, 0.151, 0.591]) k.box(x, y, 0.137, w, 0.023, 0.035, '#343634')
  roundel(k, x, 0.371, 0.147, 0.178, 0.024, '#41423f')
  for (const s of [-1, 1]) {
    panel(k, x + s * (w / 4 + 0.081), 0.376, 0.137, w / 2 - 0.271, 0.318, '#161919')
    k.box(x + s * (w / 2 - 0.041), 1.686, 0.057, 0.076, 1.968, 0.062, '#5e4231')
  }
  k.box(x, sill, 0.089, w, 0.059, 0.165, mint)
  panel(k, x, (sill + fan) / 2, 0.013, w, fan - sill, '!#794b32', 0.106, 0.386)
  for (const y of [1.292, 2.347, 2.477, 2.593]) {
    k.box(x, y, 0.031, w, 0.067, 0.031, '#573324')
    panel(k, x, y - 0.034, 0.048, w, 0.011, '!#b98044')
  }
  for (const s of [-1, 1]) {
    const edge = x + s * (w / 2 - 0.072)
    panel(k, edge, 1.695, 0.089, 0.017, 1.944, '!#ba8b54', 0.31, 0.89)
    k.box(edge, 2.469, 0.087, 0.13, 0.157, 0.056, '#704a30')
  }
  for (let i = 0; i < 5; i++)
    panel(
      k,
      x + (index === 2 ? 1 : -1) * (w / 2 - 0.128 - 0.044 * i),
      1.909,
      0.034,
      0.046,
      1.487,
      i % 2 ? '#553431' : '#864e3c',
      0.44,
      0.92
    )
  prints(k, x, index)
  table(k, x, index)
  panel(k, x, (sill + fan) / 2, 0.128, w, fan - sill, glass)
  fanlight(k, l, r, 0.147, 3)
}

// A quarter-ellipse meets each door jamb. The same curve defines the
// foot, sill, plate and head so there is no daylight between separate bays.
function curvedReturn(k: Kit, x: number, s: number) {
  const corner = (i: number, h: number, offset: number): Point => {
    const a = ((s > 0 ? i : 7 - i) * Math.PI) / 14
    return [x + s * 0.421 * Math.sin(a), h, 0.049 + 0.079 * Math.cos(a) + offset]
  }
  const strip = (low: number, high: number, z: number, tint: string) => {
    for (let i = 0; i < 7; i++)
      sheet(k, corner(i, low, z), corner(i + 1, low, z), corner(i + 1, high, z), corner(i, high, z), tint)
  }
  panel(k, x + s * 0.211, 1.574, 0.016, 0.422, 3.242, '#443326', 0.23, 0.81)
  strip(-0.036, sill, 0.004, base)
  strip(sill - 0.03, sill + 0.03, 0.025, mint)
  strip(sill, fascia, 0, glass)
  strip(fan - 0.031, fan + 0.031, 0.015, mint)
  strip(fascia - 0.031, fascia + 0.031, 0.015, mint)
  // Brass edging and a narrow fluted return towards the door.
  for (let i = 1; i <= 4; i++) {
    const u = x + s * (0.038 + i * 0.065)
    panel(k, u, 1.688, 0.036, 0.04, 1.976, i % 2 ? '#643a21' : '#956033', 0.34, 0.91)
    panel(k, u, 1.688, 0.039, 0.006, 1.976, '!#dda35b', 0.42, 0.74)
  }
  for (const y of [sill + 0.032, fan - 0.04]) strip(y, y + 0.011, 0.021, brass)
}

// Coloured diamonds are set in the street-reflecting clear glass.
function harlequin(k: Kit, x: number, w: number) {
  const a = w / 4,
    b = 0.247
  reflection(k, x - 2 * a, x + 2 * a, 0.606, 2.656, 0.027)
  for (let i = 0; i < 4; i++) {
    const y = 0.867 + 2 * b * i
    for (const s of [-1, 1]) {
      const u = x + s * a
      const corners: Point[] = [
        [u - a, y, 0.034],
        [u, y - b, 0.034],
        [u + a, y, 0.034],
        [u, y + b, 0.034],
      ]
      const tone = ['#6c845c', '#ae8146', '#3b7266', '#765443'][(i + s + 1) % 4]
      sheet(k, corners[0], corners[1], corners[2], corners[3], tone, 0.32, 0.78)
      for (let j = 0; j < 4; j++) {
        const p = corners[j],
          q = corners[(j + 1) % 4]
        stroke(k, p[0], p[1], q[0], q[1], 0.039, 0.016, iron)
      }
    }
  }
}

function doorway(k: Kit, l: number, r: number) {
  const x = (l + r) / 2,
    w = r - l
  shadedReveal(k, x, [w / 2 - 0.069, 0.012], [w / 2, 0.111], fascia, trim, 0.46)
  panel(k, x, (fascia + 0.221) / 2, 0.014, w - 0.128, fascia - 0.221, '#2d2421')
  for (const s of [-1, 1]) {
    const a = x + (s * (w - 0.138)) / 4
    harlequin(k, a, w / 2 - 0.142)
    const jamb = x + s * (w / 2 - 0.087)
    k.box(jamb, 1.466, 0.072, 0.069, 2.416, 0.077, trim)
    k.box(jamb, 1.466, 0.114, 0.032, 2.416, 0.014, mint)
    for (const y of [0.451, 2.483]) k.box(jamb, y, 0.097, 0.086, 0.123, 0.085, mint)
    k.box(x + s * 0.036, 1.456, 0.048, 0.071, 2.408, 0.049, trim)
    k.box(x + s * 0.039, 1.456, 0.079, 0.041, 2.394, 0.022, mint)
    k.box(a, 0.428, 0.048, w / 2 - 0.155, 0.286, 0.031, base)
    panel(k, a, 0.43, 0.066, w / 2 - 0.251, 0.193, trim, 0.39, 0.91)
    for (const y of [0.305, 0.581, 2.629]) k.box(a, y, 0.059, w / 2 - 0.128, 0.056, 0.049, mint)
    const pull = x + s * 0.123
    k.box(pull, 1.374, 0.045, 0.078, 0.702, 0.017, '#846334')
    k.cyl(pull, 1.374, 0.099, 0.015, 0.015, 0.59, brass, 8)
    panel(k, pull + 0.006, 1.374, 0.115, 0.006, 0.58, '!#e3b96f')
    for (const y of [1.107, 1.645]) k.box(pull, y, 0.065, 0.03, 0.03, 0.078, brass)
  }
  // The photographed steps are represented within the existing threshold.
  k.box(x, 0.039, 0.087, w + 0.393, 0.164, 0.195, 'honedStone:#615d59')
  k.box(x, 0.183, 0.055, w + 0.092, 0.124, 0.128, 'honedStone:#827870')
  k.box(x, 0.251, 0.072, w - 0.129, 0.014, 0.094, 'grate:#373534')
  k.box(x, 2.716, 0.092, w, 0.044, 0.081, trim)
  fanlight(k, l, r, 0.062, 4)
}

export function trinity16(k: Kit, w: number, top: number) {
  upper(k, w, top)
  const l = 0.446,
    r = w - 0.541,
    a = 3.379,
    b = 6.054
  windowBay(k, l, 1.908, 0)
  windowBay(k, 1.908, a, 1)
  windowBay(k, b, r, 2)
  curvedReturn(k, a, 1)
  curvedReturn(k, b, -1)
  doorway(k, a + 0.421, b - 0.421)
  for (const x of [l, 1.908, a, b, r]) k.box(x, 1.943, 0.14, 0.047, 2.519, 0.056, mint)
  for (const x of [a + 0.421, b - 0.421]) k.box(x, 1.664, 0.065, 0.053, 3.091, 0.05, mint)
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
  k.sign(w / 2, 3.657, 0.162, 3.354, 0.327, 'THE IVY BRASSERIE', 'transparent', '#926522', 0, {
    font: 'Georgia',
    weight: 600,
    tracking: 0.138,
    border: false,
    raised: true,
  })
}
