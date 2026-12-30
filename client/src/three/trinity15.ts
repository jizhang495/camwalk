import { masonry, opening, panel, sheet, stroke, type Point } from './blocks/botolphMasonry'
import type { Kit } from './kit'
import { limestone } from './limestone'
import { bistro, lining } from './blocks/displayJoinery'

// No. 15, east side. Magnus Manske, 15 and 16–16A Trinity Street, 27 August
// 2016 (Commons). Retain the building and joinery, with the restaurant name
// and menu from Hobbsons Cambridge. The current sign and fit-out are estimates.
const red = 'mixedStock:#f3ae9b:#a5917e:0.62'
const white = '#eeeae6'
const joinery = '#292329'
const edge = '#433a3c'
const lead = 'metal:#727780'
const brass = 'metal:#ceb081'
const stone = limestone('#bcafa0', 0.26)

// Rubbed brick heads. The joints radiate outwards above the window jambs.
function head(k: Kit, x: number, y: number, w: number, h: number) {
  const shades = ['#a34c35', '#a85e47', '#b46750', '#b45c42', '#b76446']
  const point = (i: number, top: number, z = 0.118): Point => [
    x + (i / 19 - 0.5) * (w + top * 0.39),
    y + top * h,
    z,
  ]
  sheet(k, point(0, 0, 0.114), point(19, 0, 0.114), point(19, 1, 0.114), point(0, 1, 0.114), '#a3755b')
  for (let i = 0; i < 19; i++) {
    const inset = i + 0.033
    sheet(k, point(inset, 0), point(i + 0.967, 0), point(i + 0.967, 1), point(inset, 1), shades[i % 5], 0.76, 1)
  }
  k.box(x, y - 0.011, 0.088, w, 0.023, 0.058, '#56372c')
}

function sash(k: Kit, x: number, sill: number, lintel: number, w: number, bay: number) {
  const y = (sill + lintel) / 2
  const h = lintel - sill
  const inner = w - 0.25
  const half = h / 2 - 0.121
  const high = sill > 8
  const tint = high ? ['#b4bfd0', '#b4bdc9', '#aab6c9'][bay] : ['#584842', '#594040', '#474349'][bay]
  for (const s of [-1, 1]) {
    const z = s > 0 ? 0.061 : 0.038
    const v = y + (s * half) / 2
    const l = x - inner / 2,
      r = x + inner / 2
    const curtain = high ? (bay === 2 ? 0.054 : 0) : [0.11, 0.164, 0.202][bay]
    const cloth = (u: number, length: number, colour: string) => {
      for (let i = 0; i < 4; i++) {
        const a = u + (length * i) / 4,
          b = a + length / 4
        const fold = i % 2 === 0 ? colour : bay === 2 ? '#ada99d' : '#9d7340'
        panel(k, (a + b) / 2, v, z - 0.009, b - a, half, fold, 0.83, 0.46)
      }
    }
    const a = l + (bay === 2 ? 0 : curtain),
      b = r - (bay === 2 ? curtain : bay === 1 ? curtain * 0.43 : 0)
    // Above the display, the full street probe reflects open sky right
    // across the sashes. Use the thin outer glass as on the No. 16 return.
    panel(k, (a + b) / 2, v, z - 0.009, b - a, half, tint, 1.06, high ? 0.81 : 0.53)
    if (a > l) cloth(l, a - l, '#bc955f')
    if (b < r) cloth(b, r - b, bay === 2 ? '#c9c4b9' : '#ad875f')
    panel(k, x, v, z - 0.003, inner, half, 'plateGlass:#8c98a9')
    k.box(x + (s * (w - 0.075)) / 2, y, 0.057, 0.076, h, 0.082, white)
    k.box(x, y + (s * (h - 0.068)) / 2, 0.059, w - 0.15, 0.069, 0.081, white)
    k.box(x + (s * (inner + 0.05)) / 2, y, 0.05, 0.051, h - 0.136, 0.062, '#dbd8d5')
    k.box(x, y + s * (half + 0.027), 0.048, inner, 0.054, 0.062, white)
    for (const d of [-1, 1]) k.box(x + (d * inner) / 6, v, z + 0.012, 0.029, half, 0.026, white)
    k.box(x, v, z + 0.015, inner, 0.028, 0.026, white)
  }
  k.box(x, y, 0.061, inner, 0.061, 0.072, white)
  k.box(x, sill - 0.066, 0.096, w + 0.171, 0.113, 0.204, '#e5e1df')
  k.box(x, sill - 0.015, 0.131, w + 0.202, 0.032, 0.16, white)
  k.box(x, sill - 0.139, 0.114, w + 0.085, 0.034, 0.095, '#82746e')
}

function upper(k: Kit, w: number, top: number) {
  const doors = [opening(0.835 - w / 2, 1.29, 0.8, 3.93, 0.084), opening(w * 0.105, w * 0.57, 0.8, 4.06, 0.084)]
  k.at(w / 2, 0, 0.108, 0, () => masonry(k, w, 0.8, 4.59, red, doors, '#794a3c'))
  for (const [start, sill, lintel, span, end] of [
    [4.59, 5.45, 7.54, 1.31, 8.23],
    [8.23, 9.09, 10.94, 1.29, top],
  ]) {
    const axes = [0.212, 0.499, 0.789].map((t) => w * t)
    const holes = axes.map((x) => opening(x - w / 2, span, sill, lintel, 0.083))
    k.at(w / 2, 0, 0.108, 0, () => {
      masonry(k, w, sill, end, red, holes, '#794a3c')
      // Dark sheltered courses below each sill with paler streaks between.
      // Keep the existing bond, UV origin and normal across each transition.
      let left = -w / 2
      let low = 0.8,
        high = 0.64
      function strip(right: number, base: number, shade: number) {
        k.tri([left, start, 0], [right, start, 0], [right, sill, 0], red, undefined, [low, base, shade])
        k.tri([left, start, 0], [right, sill, 0], [left, sill, 0], red, undefined, [low, shade, high])
        left = right
        low = base
        high = shade
      }
      for (const hole of holes) {
        const dark = sill < 6 ? 0.35 : 0.64
        strip(hole.x - 0.82, dark + 0.25, 0.64)
        strip(hole.x - 0.6, dark + 0.09, dark * 0.78)
        strip(hole.x + 0.51, dark, dark * 0.56)
        strip(hole.x + 0.8, dark + 0.24, 0.64)
      }
      strip(w / 2, 0.65, 0.64)
    })
    for (const [i, x] of axes.entries()) {
      sash(k, x, sill, lintel, span, i)
      head(k, x, lintel, span, sill < 6 ? 0.388 : 0.297)
    }
  }
  for (const y of [4.59, 8.23, top - 0.61]) {
    k.box(w / 2, y, 0.123, w, 0.162, 0.094, 'brick:#dfb3a9')
    k.box(w / 2, y + 0.094, 0.142, w, 0.029, 0.138, lead)
    k.box(w / 2, y - 0.086, 0.136, w, 0.026, 0.095, '#64362a')
  }
  for (let i = 0; i < 34; i++) k.box(((i + 0.5) * w) / 34, top - 0.764, 0.137, 0.105, 0.119, 0.09, '#974b37')
  k.box(w / 2, top - 0.019, 0.02, w, 0.065, 0.311, lead)
  // Conduit drops from the service box between the first two windows.
  const box = 0.352 * w
  k.box(box, 5.776, 0.15, 0.103, 0.264, 0.085, 'enamel:#375576')
  k.box(box, 5.902, 0.161, 0.112, 0.043, 0.103, '#d8c8a5')
  stroke(k, box, 5.71, box - 0.083, 4.711, 0.125, 0.019, edge)
  for (const [u, v] of [
    [0.056, box - 0.083],
    [box - 0.083, w - 0.196],
  ]) {
    const centre = (u + v) / 2
    stroke(k, u, 4.757, centre, 4.718, 0.191, 0.021, edge)
    stroke(k, centre, 4.718, v, 4.757, 0.191, 0.021, edge)
  }
  k.box(w - 0.196, 4.847, 0.152, 0.182, 0.215, 0.102, 'enamel:#4f5154')
}

// The white rim is visible over the parapet in both 2016 views. Colin
// Smith's 2021 oblique view (Geograph 6888542) separates the four pots
// on this stack from the grey group beyond the gables of No. 14.
function roofline(k: Kit, w: number, top: number) {
  const x = w * 0.48
  const span = w * 0.52
  // A low roof light. Only the rim and its pale fascia are conspicuous
  // from the street. Keep the estimated cheeks below the surveyed ridge.
  k.box(x, top + 0.608, -1.026, span, 1.266, 1.212, 'metal:#52505a')
  panel(k, x, top + 0.606, -0.408, span - 0.112, 0.913, 'glass:#454954')
  for (const s of [-1, 1]) {
    k.box(x + (s * span) / 6, top + 0.606, -0.403, 0.039, 0.913, 0.044, lead)
    k.box(x + s * (span / 2 - 0.028), top + 0.606, -0.409, 0.056, 0.913, 0.029, lead)
  }
  k.box(x, top + 1.147, -0.346, span + 0.068, 0.179, 0.213, '#eee8dc')
  k.box(x, top + 1.265, -0.93, span + 0.107, 0.059, 1.44, 'metal:#514f55')
  k.box(x, top + 1.305, -0.923, 0.038, 0.032, 1.399, lead)

  const stack = w - 0.644
  const middle = -1.062
  const brick = 'stock:#d4c1a4:#958672:0.75'
  // Turn each cheek so the metre-scaled brick courses run along the
  // depth of the stack as well as across its narrow street face.
  for (let i = 0; i < 4; i++) {
    const along = i % 2 === 0
    k.at(stack, top, middle, (i * Math.PI) / 2, () => {
      panel(k, 0, 1.498, along ? 0.738 : 0.303, along ? 0.606 : 1.476, 3.056, brick, 0.88, 0.61)
    })
  }
  k.box(stack, top + 3.055, middle, 0.651, 0.083, 1.528, '#817464')
  k.box(stack, top + 3.136, middle, 0.697, 0.091, 1.559, '#72695e')
  for (let i = 0; i < 4; i++) {
    const z = middle + (1.5 - i) * 0.344
    const clay = ['#a5634d', '#8c5d48', '#a76a56', '#9c654d'][i]
    k.cyl(stack, top + 3.391, z, 0.137, 0.137, 0.426, clay, 10)
    k.cyl(stack, top + 3.589, z, 0.154, 0.154, 0.053, clay, 10)
    k.cyl(stack, top + 3.617, z, 0.116, 0.116, 0.012, '#382f29', 10)
  }
}

// Four pointed lights spring from each semicircle. The centre pair of
// glazing bars cross the neighbouring curves beneath the timber rim.
function fan(k: Kit, x: number, y: number, z: number, r: number, h: number) {
  const on = (i: number, out: number, depth: number): Point => {
    const a = (Math.PI * i) / 18
    return [x + (r + out) * Math.cos(a), y + (h + out) * Math.sin(a), z + depth]
  }
  for (let i = 0; i < 18; i++) {
    k.tri([x, y, z], on(i, 0, 0), on(i + 1, 0, 0), 'glass:#60554d')
    sheet(k, on(i, 0, 0), on(i, 0.006, 0.048), on(i + 1, 0.006, 0.048), on(i + 1, 0, 0), edge)
    sheet(
      k,
      on(i, 0.006, 0.048),
      on(i, 0.054, 0.048),
      on(i + 1, 0.054, 0.048),
      on(i + 1, 0.006, 0.048),
      joinery
    )
  }
  for (const start of [-0.5, 0, 0.5]) {
    for (const s of [-1, 1]) {
      const end = Math.max(-0.78, Math.min(0.78, start + 0.5 * s))
      const curve = (t: number): [number, number] => [
        x + r * (start + (end - start) * t * t),
        y + h * Math.sqrt(1 - end * end) * t,
      ]
      for (let i = 0; i < 7; i++) stroke(k, ...curve(i / 7), ...curve((i + 1) / 7), z + 0.028, 0.031, '#221f24')
    }
  }
}

function door(k: Kit) {
  const x = 0.835
  // A worn stone nosing over each riser. Keep the original projection.
  for (const [w, z, base, top] of [
    [1.407, 0.248, -0.081, 0.225],
    [1.324, 0.162, 0.225, 0.448],
  ]) {
    const l = x - w / 2,
      r = x + w / 2
    const toe = z - 0.014,
      lip = top - 0.021
    panel(k, x, (lip + base) / 2, toe, w, lip - base, stone, 0.38, 0.91)
    sheet(k, [l, lip, toe], [r, lip, toe], [r, top, z], [l, top, z], stone)
    sheet(k, [l, top, z], [r, top, z], [r, top, 0], [l, top, 0], stone, 1, 0.64)
    for (const u of [l, r]) {
      sheet(k, [u, base, 0], [u, base, toe], [u, lip, toe], [u, top, 0], stone, 0.45, 0.81)
      k.tri([u, lip, toe], [u, top, z], [u, top, 0], stone)
    }
  }
  panel(k, x, 0.747, 0.036, 1.29, 0.606, joinery)
  panel(k, x, 3.057, 0.036, 1.29, 0.186, joinery)
  for (const s of [-1, 1]) k.box(x + s * 0.496, 2.008, 0.036, 0.101, 1.922, 0.041, joinery)
  panel(k, x, 2.008, 0.048, 0.906, 1.916, 'plateGlass:#b1c5c6')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.589, 1.805, 0.088, 0.146, 2.718, 0.147, joinery)
    k.box(x + s * 0.58, 1.85, 0.17, 0.063, 2.222, 0.024, edge)
    k.box(x + s * 0.147, 2.01, 0.067, 0.021, 1.917, 0.021, joinery)
    for (const y of [0.568, 3.015, 3.72]) k.box(x + s * 0.595, y, 0.104, 0.19, 0.118, 0.179, edge)
    k.box(x + s * 0.594, 3.549, 0.134, 0.115, 0.32, 0.153, joinery)
    k.cyl(x + s * 0.594, 3.595, 0.212, 0.071, 0.071, 0.119, edge, 10, 0, 0, Math.PI / 2)
  }
  for (const y of [1.52, 2.01, 2.49]) panel(k, x, y, 0.084, 0.917, 0.022, joinery)
  k.box(x + 0.091, 0.796, 0.065, 0.295, 0.113, 0.033, brass)
  panel(k, x + 0.091, 0.812, 0.085, 0.238, 0.022, joinery)
  k.box(x - 0.341, 1.156, 0.099, 0.122, 0.043, 0.078, brass)
  k.sign(x, 0.926, 0.065, 0.142, 0.105, '15', 'transparent', '#dfc59a', 0, { border: false })
  panel(k, x, 3.49, 0.063, 1.316, 0.794, joinery)
  fan(k, x, 3.173, 0.089, 0.49, 0.477)
  k.box(x, 3.115, 0.107, 1.375, 0.115, 0.184, joinery)
  k.box(x, 3.165, 0.173, 1.396, 0.033, 0.071, edge)
  // Lead-clad pediment, with stepped flashing where it meets the brick.
  k.box(x, 3.826, 0.114, 1.364, 0.088, 0.174, joinery)
  k.box(x, 3.814, 0.179, 1.391, 0.027, 0.092, edge)
  k.tri([x - 0.694, 3.847, 0.17], [x + 0.694, 3.847, 0.17], [x, 4.21, 0.17], joinery)
  for (const s of [-1, 1]) {
    const angle = -s * Math.atan2(0.348, 0.686)
    k.box(x + s * 0.343, 4.047, 0.183, 0.774, 0.103, 0.231, joinery, 0, 0, angle)
    k.box(x + s * 0.343, 4.014, 0.283, 0.774, 0.022, 0.046, edge, 0, 0, angle)
    k.cyl(x + s * 0.593, 3.493, 0.179, 0.056, 0.056, 0.117, edge, 8, 0, 0, Math.PI / 2)
    k.box(x + s * 0.593, 3.325, 0.153, 0.135, 0.051, 0.161, edge)
    k.box(x + s * 0.343, 4.102, 0.193, 0.793, 0.028, 0.249, lead, 0, 0, angle)
    for (let i = 0; i < 5; i++)
      panel(k, x + s * (0.078 + i * 0.136), 4.255 - i * 0.07, 0.117, 0.136, 0.12, lead)
  }
}

function plinth(k: Kit, w: number) {
  // Two diamond grilles set into separate stone openings.
  const left = 0.32 * w
  const right = 0.811 * w
  const span = 0.182 * w
  const foot = limestone('#a89985', 0.51)
  for (const [l, r, damp] of [
    [0, 0.19, 0.17],
    [1.48, left, 0.146],
    [left + span, right - span, 0.078],
    [right, w - 0.48, 0.16],
    [w - 0.48, w, 0.253],
  ]) {
    const u = (l + r) / 2
    sheet(k, [l, -0.102, 0.13], [r, -0.102, 0.13], [r, damp, 0.13], [l, damp - 0.043, 0.13], foot, 0.19, 0.81)
    sheet(k, [l, damp - 0.043, 0.13], [r, damp, 0.13], [r, 0.261, 0.13], [l, 0.261, 0.13], stone, 0.63, 0.87)
    panel(k, u, 0.379, 0.13, r - l, 0.236, stone, 0.94, 1)
    panel(k, u, 0.263, 0.134, r - l, 0.01, '#827263')
    panel(k, r - 0.006, 0.245, 0.136, 0.011, 0.503, '#766961')
  }
  panel(k, 0.095, 0.649, 0.13, 0.19, 0.304, stone)
  for (const [l, r] of [
    [1.48, left],
    [left, left + span],
    [left + span, right - span],
    [right - span, right],
    [right, w],
  ]) {
    panel(k, (l + r) / 2, 0.649, 0.13, r - l, 0.304, stone, 1, 0.48)
    panel(k, l + 0.005, 0.649, 0.135, 0.01, 0.304, '#766961')
  }
  for (const u of [left, right - span]) {
    const x = u + span / 2
    const iron = 'enamel:#51494d'
    sheet(
      k,
      [u, 0.497, 0.13],
      [u + span, 0.497, 0.13],
      [u + span, 0.497, 0.031],
      [u, 0.497, 0.031],
      stone,
      0.53,
      0.22
    )
    panel(k, x, 0.218, 0.03, span, 0.558, '#292831', 0.84, 0.41)
    for (const s of [-1, 1]) {
      const jamb = x + (s * span) / 2
      sheet(
        k,
        [jamb, -0.06, 0.13],
        [jamb, 0.497, 0.13],
        [jamb, 0.497, 0.031],
        [jamb, -0.06, 0.031],
        stone,
        0.73,
        0.29
      )
      k.box(x + s * (span / 2 - 0.014), 0.238, 0.087, 0.028, 0.511, 0.058, iron)
      for (let i = 0; i < 2; i++) {
        const start = u + (i * span) / 2
        stroke(
          k,
          start,
          0.245 + s * 0.168,
          start + span / 2,
          0.245 - s * 0.168,
          0.095 + 0.006 * s,
          0.021,
          '#5c565b'
        )
      }
    }
    for (const y of [0.073, 0.246, 0.416]) panel(k, x, y, 0.105, span, 0.017, '#514a51')
    for (const y of [0.023, 0.473]) k.box(x, y, 0.085, span, 0.027, 0.055, iron)
    k.box(x, 0.122, 0.083, 0.019, 0.187, 0.048, iron)
  }
  k.box((w + 1.48) / 2, 0.806, 0.086, w - 1.48, 0.055, 0.149, '#b2a494')
}

// Keep tableware within the narrow reveal. A flared cup, saucer and
// small loop handle read separately through the glass.
function tea(k: Kit, x: number, y: number) {
  const china = '#e8d9c1'
  k.box(x, y + 0.008, 0.077, 0.147, 0.016, 0.074, china)
  k.cyl(x, y + 0.053, 0.077, 0.042, 0.028, 0.077, china, 8)
  for (const i of [-1, 1])
    stroke(k, x + 0.033, y + 0.053 + i * 0.024, x + 0.065, y + 0.059 + i * 0.012, 0.083, 0.01, china)
  panel(k, x + 0.065, y + 0.059, 0.083, 0.009, 0.029, china)
}

// Individual golden pastry cases on stepped trays. Only the front edge of
// the crimped rim and the domed top need to project towards the window.
function pie(k: Kit, x: number, y: number, w: number, crust: string) {
  const l = x - w / 2,
    r = x + w / 2
  sheet(
    k,
    [l + 0.019, y, 0.098],
    [r - 0.019, y, 0.098],
    [r, y + 0.071, 0.116],
    [l, y + 0.071, 0.116],
    crust,
    0.43,
    0.98
  )
  k.box(x, y + 0.071, 0.085, w + 0.009, 0.011, 0.078, '#e6ac56')
  sheet(
    k,
    [l, y + 0.076, 0.115],
    [r, y + 0.076, 0.115],
    [r - 0.032, y + 0.1, 0.087],
    [l + 0.032, y + 0.1, 0.087],
    crust,
    0.98,
    1.27
  )
  for (const s of [-1, 1])
    stroke(k, x + s * 0.024, y + 0.079, x + s * 0.015, y + 0.094, 0.116, 0.007, '#804026')
}

function display(k: Kit, x: number, w: number) {
  const l = x - w / 2,
    r = x + w / 2
  const oak = '#886144'
  const frame = '#433431'
  // Recess the pendant lights, tea table and pie dresser behind the
  // sill. The floor under the raised bay steps down to the dining room.
  k.box(x, 0.596, -0.598, w, 0.304, 1.218, '#785137')
  for (const [u, y] of [
    [l + 0.734, 2.626],
    [x + 0.246, 2.731],
    [r - 0.538, 2.573],
  ]) {
    panel(k, u, (3.12 + y) / 2, 0.044, 0.014, 3.12 - y, joinery)
    k.box(u, y + 0.013, 0.068, 0.074, 0.093, 0.042, brass)
    sheet(
      k,
      [u - 0.136, y - 0.142, 0.103],
      [u + 0.136, y - 0.142, 0.103],
      [u + 0.046, y, 0.064],
      [u - 0.046, y, 0.064],
      '#b28450',
      1.04,
      0.42
    )
    k.box(u, y - 0.143, 0.069, 0.281, 0.016, 0.075, brass)
    k.box(u, y - 0.159, 0.069, 0.219, 0.019, 0.052, '!#ffdeaa')
  }
  const table = l + 0.89
  k.at(table, 0.75, -0.618, 0, () => bistro(k, oak, '#466157'))
  k.at(0, 0, -0.694, 0, () => {
    tea(k, table - 0.221, 1.5)
    k.box(table - 0.03, 1.674, 0.073, 0.016, 0.352, 0.023, brass)
    for (const [y, n] of [
      [1.568, 3],
      [1.719, 2],
    ]) {
      k.box(table - 0.03, y, 0.076, n * 0.092, 0.018, 0.086, '#ddcfb2')
      for (let i = 0; i < n; i++)
        k.cyl(table - 0.03 + (i - (n - 1) / 2) * 0.082, y + 0.034, 0.077, 0.036, 0.036, 0.051, '#dba264', 8)
    }
  })
  k.at(0, 0, -0.301, 0, () => {
    const counter = r - 0.965
    k.box(counter, 1.126, -0.231, 1.824, 0.751, 0.597, '#41564f')
    k.box(counter, 1.506, -0.235, 1.849, 0.071, 0.624, oak)
    for (const s of [-1, 1]) k.box(counter + s * 0.716, 1.969, 0.051, 0.037, 0.904, 0.043, frame)
    for (const y of [1.912, 2.354]) k.box(counter, y, 0.065, 1.498, 0.042, 0.079, oak)
    for (const [offset, h, colour] of [
      [-0.589, 0.204, '#406366'],
      [-0.456, 0.242, '#926247'],
      [-0.261, 0.163, '#345647'],
      [0.568, 0.226, '#75462a'],
    ] as const) {
      const a = counter + offset
      k.cyl(a, 1.933 + h / 2, 0.079, 0.039, 0.039, h, colour, 8)
      k.cyl(a, 1.953 + h, 0.079, 0.039, 0.039, 0.042, brass, 8)
      panel(k, a, 1.931 + h * 0.53, 0.121, 0.053, 0.071, '#e3cfa7')
    }
    for (const [u, n] of [
      [counter + 0.069, 4],
      [counter + 0.317, 2],
    ]) {
      for (let i = 0; i < n; i++) {
        k.box(u, 1.949 + i * 0.032, 0.078, 0.154, 0.032, 0.061, '#aaa69a')
        panel(k, u, 1.957 + i * 0.032, 0.112, 0.172, 0.014, '#e9d6bf')
      }
      tea(k, u, 1.933 + n * 0.032)
    }
    panel(k, counter, 1.204, 0.074, 1.824, 0.64, '#41564f', 0.36, 0.91)
    for (const s of [-1, 1]) {
      const u = counter + s * 0.444
      panel(k, u, 1.184, 0.082, 0.743, 0.446, '#2d433d', 0.87, 0.45)
      panel(k, u, 1.411, 0.086, 0.75, 0.013, '#8e9070')
    }
    for (const [u, y, n] of [
      [counter - 0.451, 1.553, 3],
      [counter + 0.351, 1.661, 2],
    ]) {
      if (y > 1.6) k.box(u, 1.596, 0.072, 0.32, 0.109, 0.072, frame)
      k.box(u, y, 0.076, n * 0.224, 0.023, 0.085, '#c2b7a0')
      for (let i = 0; i < n; i++)
        pie(k, u + (i - (n - 1) / 2) * 0.216, y + 0.012, 0.16 + 0.021 * (i % 2), i % 2 ? '#bc6b31' : '#da8b43')
    }
    for (const [u, y] of [
      [counter - 0.059, 1.552],
      [counter + 0.701, 1.574],
    ]) {
      k.box(u, (1.541 + y) / 2, 0.104, 0.083, y - 1.541, 0.042, brass)
      panel(k, u, y + 0.039, 0.123, 0.132, 0.089, '#d6bf91')
      for (const v of [0.028, 0.055]) panel(k, u, y + v, 0.126, 0.078, 0.007, frame)
    }
  })
  panel(k, x, 1.988, 0.131, w, 2.305, 'plateGlass:#b4c3cd')
}

function restaurant(k: Kit, w: number) {
  const x = w * 0.605
  const span = w * 0.57
  k.at(3.129, 0.448, 0, 0, () => {
    lining(k, 5.849, 2.698, 6.612, '#d4bea1', 'wood:#9e774e')
    for (const s of [-1, 1]) {
      k.box(s * 2.55, 0.237, -3.591, 0.594, 0.474, 4.238, '#4f6658')
      k.box(s * 2.768, 0.831, -3.591, 0.178, 0.719, 4.238, '#40564c')
      for (const z of [-2.155, -3.576, -4.997]) {
        const u = s * 1.932
        k.box(u, 0.371, z, 0.102, 0.742, 0.102, joinery)
        k.box(u, 0.757, z, 0.795, 0.061, 0.772, '#945d39')
        k.at(u, 0.788, z, 0, () => {
          tea(k, -0.197, 0)
          tea(k, 0.197, 0)
          pie(k, 0, 0, 0.161, '#c37e3f')
        })
        const seat = s * 1.289
        k.box(seat, 0.247, z, 0.354, 0.494, 0.408, '#6e4735')
        k.box(seat - s * 0.176, 0.698, z, 0.072, 0.43, 0.406, '#8e5440')
        k.box(u, 2.442, z, 0.013, 0.511, 0.013, brass)
        k.cyl(u, 2.107, z, 0.065, 0.151, 0.158, '#ae8351', 9)
        k.ball(u, 2.031, z, 0.091, 0.088, 0.091, '!#ffdfa7')
      }
    }
    // Panelled rear wall and matching brass-framed mirrors either side of the menu.
    k.box(0, 0.558, -6.515, 5.764, 1.116, 0.102, '#40564c')
    k.box(0, 1.131, -6.489, 5.764, 0.048, 0.154, 'wood:#805636')
    for (const s of [-1, 1]) {
      const u = s * 1.728
      k.box(u, 1.719, -6.516, 1.35, 1.085, 0.077, 'wood:#805636')
      panel(k, u, 1.719, -6.474, 1.267, 1.019, brass)
      panel(k, u, 1.719, -6.471, 1.207, 0.959, 'glass:#69766b')
      for (let j = 0; j < 3; j++) k.box(s * (0.905 + 0.807 * j), 0.557, -6.453, 0.054, 1.103, 0.034, '#567366')
    }
    k.box(0, 1.447, -6.421, 1.342, 1.509, 0.077, '#805636')
    k.box(0, 1.447, -6.373, 1.217, 1.394, 0.027, '#293a34')
    k.sign(0, 1.829, -6.354, 0.851, 0.184, 'PIES', 'transparent', white, 0, { border: false })
    for (let i = 0; i < 5; i++)
      k.box(0, 1.56 - 0.142 * i, -6.349, 0.774 - 0.115 * (i % 3), 0.016, 0.009, '#d9cbb4')
  })
  display(k, x, span)
  for (const s of [-1, 1]) k.box(x + (s * span) / 2, 2.416, 0.112, 0.084, 3.275, 0.126, joinery)
  k.box(x, 0.854, 0.107, span + 0.154, 0.102, 0.202, joinery)
  k.box(x, 0.907, 0.145, span + 0.091, 0.026, 0.083, edge)
  panel(k, x, 3.553, 0.063, span, 0.837, joinery)
  for (const i of [-1, 0, 1]) fan(k, x + (i * span) / 3, 3.146, 0.098, span / 6 - 0.079, 0.526)
  k.box(x, 3.115, 0.106, span, 0.066, 0.158, joinery)
  k.box(x, 3.144, 0.161, span, 0.022, 0.071, edge)
  k.box(x, 3.871, 0.102, span - 0.114, 0.138, 0.157, '#e6dcc9')
  k.box(x, 4.127, 0.127, span + 0.565, 0.383, 0.185, joinery)
  k.box(x, 4.337, 0.131, span + 0.631, 0.041, 0.23, lead)
  k.sign(
    x,
    3.871,
    0.185,
    3.457,
    0.132,
    'RESTAURANT   ·   PIE SHOP   ·   AFTERNOON TEA',
    'transparent',
    '#372c25',
    0,
    {
      font: 'Georgia',
      height: 0.746,
      tracking: 0.198,
    }
  )
  k.sign(x, 4.118, 0.225, 2.384, 0.319, 'HOBBSONS', 'transparent', '#ffe7bb', 0, {
    font: 'Georgia',
    weight: 600,
    height: 0.792,
    tracking: 0.19,
    raised: true,
  })
  // The wall-mounted menu case has its own shallow pitched hood.
  const board = (1.48 + 0.32 * w) / 2
  k.box(board, 1.869, 0.149, 0.483, 0.718, 0.112, joinery)
  panel(k, board, 1.863, 0.208, 0.368, 0.592, '#e4dccb')
  for (let i = 0; i < 10; i++)
    panel(k, board, 2.055 - i * 0.047, 0.211, i % 4 === 0 ? 0.145 : 0.262, 0.01, '#8a7562')
  k.tri([board - 0.278, 2.22, 0.206], [board + 0.278, 2.22, 0.206], [board, 2.44, 0.206], joinery)
  for (const s of [-1, 1]) k.box(board + s * 0.134, 2.332, 0.16, 0.36, 0.036, 0.15, edge, 0, 0, -s * 0.66)
}

export function trinity15(k: Kit, w: number, top: number) {
  upper(k, w, top)
  roofline(k, w, top)
  plinth(k, w)
  door(k)
  restaurant(k, w)
  // One cast pipe on the No. 16 joint, offset just inside No. 15.
  k.cyl(0.056, top / 2, 0.182, 0.044, 0.051, top, 'enamel:#58595d', 10)
  for (const y of [0.637, 2.909, 4.737, 6.618, 8.2, 10.378, 11.995])
    k.cyl(0.056, y, 0.182, 0.057, 0.057, 0.063, lead, 10)
  k.box(0.092, top - 0.059, 0.184, 0.179, 0.146, 0.167, 'enamel:#4b4d4f')
  k.box(0.102, top + 0.013, 0.186, 0.201, 0.036, 0.194, lead)
  k.rod(0.061, top - 0.43, 0.196, 0.359, top - 0.397, 0.196, 0.044, 'enamel:#525256', 10)
  k.rod(0.359, top - 0.397, 0.196, 0.359, top - 0.397, 0.09, 0.045, lead, 10)
  k.box(0.201, 4.933, 0.144, 0.228, 0.308, 0.092, '#d2c9b5')
  k.box(w * 0.362, 8.583, 0.129, 0.207, 0.203, 0.055, 'enamel:#37383d')
}
