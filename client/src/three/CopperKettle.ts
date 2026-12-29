import type { Kit } from './kit'
import { coat, face, flat, panel as wall } from './regional/homeFinish'
import { bar, paintWall, type Hole } from './regional/homeFronts'
import { bevel, ellipse, panel, quad, strip } from './regional/millPanels'
import { windowGlass } from './wallPanel'

// Whn64, 30 September 2023, parade-photo/3.jpg. Only the white building
// on w134519859. The café door marked 4 is beside the separate No. 3.
const white = '#fbfaf7',
  ivory = '#eee8de',
  moulding = '#ded6c8',
  iron = '#23262b',
  navy = '#17212c',
  brass = '#e5b978'
const base = 3.76

// The lower grille is taller, with a second row of quatrefoils. On the
// next floor the bracket legs project well below the shallow stone sill.
function balcony(k: Kit, x: number, y: number, lower: boolean) {
  const h = lower ? 0.742 : 0.308,
    span = lower ? 1.49 : 1.434,
    z = lower ? 0.498 : 0.415
  k.box(x, y - 0.039, z / 2, span + 0.038, 0.081, z + 0.016, ivory)
  k.box(x, y + 0.009, z - 0.03, span + 0.056, 0.03, 0.092, iron)
  for (const s of [-1, 1]) {
    const u = x + (s * span) / 2
    k.box(u, y + h, (z + 0.14) / 2, 0.023, 0.024, z - 0.14, iron)
    k.box(u, y + h / 2, 0.157, 0.022, h, 0.023, iron)
    k.box(u, y + h / 2, (z + 0.14) / 2, 0.017, h, 0.017, iron)
    k.box(u - s * 0.163, y - 0.147, 0.207, 0.162, 0.194, 0.138, white)
    k.box(u - s * 0.163, y - 0.103, 0.21, 0.205, 0.057, 0.18, moulding)
  }
  for (const dy of [0.052, h]) k.box(x, y + dy, z, span + 0.04, 0.019, 0.025, iron)
  for (let i = 0; i <= 10; i++) {
    const u = x + (i / 10 - 0.5) * span
    k.box(u, y + h / 2, z, 0.015, h, 0.019, iron)
    ellipse(k, u, y + h - 0.069, z + 0.012, 0.037, 0.035, iron, 4)
    if (lower) {
      ellipse(k, u, y + 0.343, z + 0.013, 0.034, 0.108, iron, 4)
      ellipse(k, u, y + 0.579, z + 0.015, 0.029, 0.026, iron, 6)
    }
    for (const s of [-1, 1]) {
      const tip = u + s * 0.047
      strip(k, u, y + 0.055, tip, y + 0.114, z + 0.012, 0.014, iron)
      strip(k, tip, y + 0.114, u, y + (lower ? 0.223 : 0.182), z + 0.012, 0.013, iron)
      if (lower) ellipse(k, tip, y + 0.131, z + 0.013, 0.019, 0.029, iron, 4)
    }
    if (!lower && i % 5 === 0) k.rod(u, y, z, u, y - 0.298, 0.157, 0.009, iron, 6)
  }
}

// A stepped console ending in the little fan-shaped plaster ornament.
function consoleBracket(k: Kit, x: number, y: number, z: number, size: number) {
  k.box(x, y - 0.101 * size, z - 0.034, size * 0.183, size * 0.202, 0.153, ivory)
  k.box(x, y - 0.019 * size, z - 0.011, size * 0.218, size * 0.06, 0.182, white)
  k.box(x, y - 0.26 * size, z - 0.061, size * 0.119, size * 0.197, 0.116, moulding, 0.29)
  for (const s of [-1, 0, 1])
    strip(k, x, y - size * 0.18, x + s * size * 0.066, y - size * 0.064, z + 0.049, 0.026, moulding)
  ellipse(k, x, y - size * 0.369, z - 0.017, 0.065 * size, 0.058 * size, white, 8)
}

function pediment(k: Kit, x: number, head: number) {
  const cornice = head + 0.32
  k.box(x, head + 0.143, 0.161, 1.302, 0.29, 0.097, ivory)
  for (const dy of [0.071, 0.109, 0.245]) k.box(x, head + dy, 0.195, 1.354, 0.024, 0.106, white)
  k.box(x, cornice, 0.188, 1.741, 0.114, 0.241, white)
  k.tri([x - 0.82, cornice, 0.175], [x + 0.82, cornice, 0.175], [x, cornice + 0.356, 0.175], ivory)
  for (const s of [-1, 1]) {
    consoleBracket(k, x + s * 0.713, cornice - 0.062, 0.231, 0.965)
    k.box(x + s * 0.418, cornice + 0.203, 0.197, 0.956, 0.089, 0.237, white, 0, 0, -s * 0.398)
    k.box(x + s * 0.418, cornice + 0.266, 0.21, 0.974, 0.034, 0.26, moulding, 0, 0, -s * 0.398)
    k.box(x + s * 0.289, cornice + 0.152, 0.19, 0.621, 0.043, 0.116, moulding, 0, 0, -s * 0.398)
  }
}

function curvedHead(k: Kit, x: number, head: number) {
  // No. 3 has a straight sash beneath a segmental recess. Sweep the
  // soffit and two stepped plaster fillets over the same shallow curve.
  const height = (u: number) => head + 0.139 - 0.123 * u * u
  for (let i = -6; i < 6; i++) {
    const l = i / 6,
      r = (i + 1) / 6
    const a = x + 0.656 * l,
      b = x + 0.656 * r
    const y = height(l),
      v = height(r)
    function band(bottom: number, back: number, top: number, front: number, paint: string) {
      quad(k, [a, y + bottom, back], [b, v + bottom, back], [b, v + top, front], [a, y + top, front], paint)
    }
    quad(k, [a, head, 0.147], [b, head, 0.147], [b, v, 0.147], [a, y, 0.147], '#bba992')
    band(0, 0.147, 0.008, 0.207, '#a89782')
    band(0.008, 0.207, 0.077, 0.207, white)
    band(0.077, 0.207, 0.084, 0.233, '#b4a795')
    band(0.084, 0.233, 0.109, 0.233, ivory)
    band(0.109, 0.233, 0.117, 0.261, '#a99f91')
    band(0.117, 0.261, 0.144, 0.261, white)
    band(0.144, 0.261, 0.144, 0.14, ivory)
  }
  // Little projecting ears at the springing on either side of every head.
  for (const s of [-1, 1]) {
    const u = x + s * 0.587
    k.box(u, head + 0.03, 0.179, 0.149, 0.112, 0.066, white)
    k.box(u + s * 0.066, head - 0.021, 0.186, 0.069, 0.043, 0.086, '#c9bdac')
    const edge = x + s * 0.656,
      end = height(s)
    for (const [bottom, top, z] of [
      [0, 0.077, 0.207],
      [0.077, 0.109, 0.233],
      [0.109, 0.144, 0.261],
    ]) {
      const a = end + (s < 0 ? bottom : top),
        b = end + (s < 0 ? top : bottom)
      quad(k, [edge, a, 0.14], [edge, a, z], [edge, b, z], [edge, b, 0.14], ivory)
    }
  }
}

function windowBay(k: Kit, opening: Hole, bay: number, storey: number) {
  const { x, w, low, top } = opening
  const y = (low + top) / 2,
    h = top - low,
    attic = storey === 2
  // Cool grey-blue across the whole row. Only the foot of the right-hand
  // sash has a warm patch. A few degrees of variation between lights
  // keep the brightest patch of the probe off the full north stack.
  const tints = [
    ['#82909e', '#9baab7', '#a9b8c4', '#93a0b1'],
    ['#788aa0', '#92a0b3', '#849aaf', '#6f849f'],
    ['#526683', '#70829b'],
  ][storey]
  for (const s of [-1, 1]) {
    const z = s < 0 ? 0.034 : 0.056,
      level = y + (s * h) / 4
    for (let i = 0; i < 2; i++) {
      const row = attic ? (s > 0 ? 1 : 0) : i + (s > 0 ? 2 : 0)
      const u = attic ? x + ((i - 0.5) * w) / 2 : x,
        v = attic ? level : level + ((i - 0.5) * h) / 4
      const tilt = [0.052, 0.008, -0.014][bay] + (i ? -0.008 : 0.004) * s
      k.at(u, v, z, tilt, () =>
        windowGlass(k, 0, 0, 0, attic ? w / 2 : w, attic ? h / 2 : h / 4, 4, s < 0, 'glass:' + tints[row])
      )
    }
    if (!attic) bar(k, x, level, z + 0.022, w, 0.028, 0.038, white)
    const edge = x + (s * w) / 2
    bar(k, edge - s * 0.032, y, 0.081, 0.066, h, 0.092, white)
    bar(k, edge + s * 0.077, y, 0.153, 0.155, h + 0.058, 0.075, ivory)
    bar(k, edge + s * 0.127, y, 0.191, 0.026, h + 0.064, 0.042, white)
    if (!storey && (bay === 1 || (bay === 0) === s < 0)) {
      const u = edge - s * 0.12
      for (const side of [-1, 1]) {
        const front = side < 0 ? 0.066 : 0.086,
          centre = y + side * h * 0.25
        panel(k, u, centre, front, 0.116, h / 2, 'glass:#e6e4e0')
        panel(k, u - s * 0.021, centre, front + 0.003, 0.017, h / 2, 'glass:#b3b0b2')
        bar(k, u, centre, front + 0.006, 0.12, 0.028, 0.021, white)
      }
    }
  }
  if (!storey && bay === 1) {
    for (let i = -5; i <= 5; i++) panel(k, x + 0.057 * i, y - h / 4, 0.054, 0.016, h / 2, 'glass:#8a929c')
    bar(k, x, top - 0.184, 0.076, w - 0.249, 0.043, 0.043, moulding)
  }
  if (!storey && bay === 2) {
    for (let i = 0; i < 3; i++) {
      const u = x - 0.361 + i * 0.092
      strip(k, u + 0.067, low, u, y, 0.054, 0.083, i === 1 ? 'glass:#b99871' : 'glass:#816c54')
    }
  }
  bar(k, x, top - 0.039, 0.083, w, 0.079, 0.086, white)
  bar(k, x, low + 0.034, 0.083, w, 0.069, 0.086, white)
  bar(k, x, y, 0.089, w, 0.054, 0.079, white)
  if (attic) {
    bar(k, x, y, 0.081, 0.093, h, 0.084, white)
    k.box(x, top + 0.046, 0.149, w + 0.342, 0.115, 0.107, ivory)
    k.box(x, top + 0.114, 0.192, w + 0.431, 0.034, 0.084, white)
    if (bay === 2) panel(k, x, top - 0.166, 0.075, w - 0.094, 0.169, 'glass:#efece4')
  } else {
    bar(k, x, y - 0.034, 0.081, w - 0.115, 0.016, 0.052, '#484342')
    if (storey === 0) pediment(k, x, top)
    else curvedHead(k, x, top)
    balcony(k, x, low - 0.018, storey === 0)
  }
}

function cornices(k: Kit, w: number) {
  function band(y: number, h: number, z: number, tint = ivory) {
    k.box(w / 2, y, z / 2 + 0.046, w, h, z, tint)
  }
  // The middle cornice carries a row of large brackets and a second,
  // much finer row of dentils. The two end consoles reach further down.
  band(8.978, 0.144, 0.186)
  band(9.074, 0.041, 0.246, white)
  band(9.17, 0.154, 0.234)
  band(9.285, 0.049, 0.288, white)
  band(9.452, 0.294, 0.226, moulding)
  band(9.607, 0.073, 0.37, white)
  band(9.717, 0.158, 0.421)
  band(9.803, 0.044, 0.465, white)
  for (let i = 0; i < 57; i++) k.box((w * (i + 0.5)) / 57, 9.17, 0.288, 0.072, 0.106, 0.092, white)
  for (let i = 0; i < 17; i++) {
    const x = (w * (i + 1)) / 18
    k.box(x, 9.48, 0.314, 0.155, 0.213, 0.181, white)
    k.box(x, 9.538, 0.354, 0.184, 0.049, 0.174, ivory)
    ellipse(k, x, 9.436, 0.412, 0.041, 0.054, moulding, 6)
  }
  for (const x of [0.181, w - 0.181]) consoleBracket(k, x, 9.627, 0.38, 1.63)
  const rail = 10.096
  for (const y of [9.893, rail]) k.box(w / 2, y, 0.474, w, 0.019, 0.022, iron)
  const cells = 76
  for (let i = 0; i < cells; i++) {
    const a = (w * i) / cells,
      b = (w * (i + 1)) / cells
    strip(k, a, 9.884, b, rail, 0.474, 0.009, iron)
    strip(k, a, rail, b, 9.884, 0.478, 0.009, iron)
  }
  for (let i = 0; i <= 12; i++) k.box(0.018 + ((w - 0.036) * i) / 12, 9.963, 0.474, 0.017, 0.287, 0.022, iron)
  band(11.286, 0.14, 0.157)
  band(11.411, 0.106, 0.231)
  band(11.486, 0.039, 0.308, white)
  band(11.557, 0.097, 0.358)
  band(12.1, 0.061, 0.224, 'stone:#baa98f')
  for (let i = 0; i < 4; i++) {
    const x = 0.169 + ((w - 0.338) * i) / 3
    k.box(x, 11.816, 0.158, 0.271, 0.478, 0.089, ivory)
    k.box(x, 12.012, 0.181, 0.324, 0.087, 0.132, white)
    if (i < 3) bevel(k, x + (w - 0.338) / 6, 11.821, 0.185, 1.61, 0.224, 0.038, 0.047, moulding)
  }
}

function rooms(k: Kit, w: number) {
  const holes: Hole[] = []
  for (const [bay, u] of [0.202, 0.505, 0.802].entries()) {
    for (const [storey, [low, top, span]] of [
      [3.81, 5.612, 1.026],
      [6.726, 8.246, 0.987],
      [9.808, 10.681, 0.916],
    ].entries()) {
      const hole: Hole = { x: u * w, w: span, low, top, deep: 0.106, kind: 'window', lights: 2 }
      holes.push(hole)
      windowBay(k, hole, bay, storey)
    }
  }
  // The thick white finish almost conceals the courses in the No. 3
  // view. Use the fine plaster relief so the raised trim stays legible.
  const paint = coat('render:#eeedef')
  k.at(0, 0, 0.14, 0, () =>
    paintWall(k, {
      w,
      base,
      tops: [
        [0, 12.1],
        [w, 12.1],
      ],
      holes,
      paint: () => paint,
      reveal: flat('#e0d7c9'),
      sills: 'plain',
    })
  )
  cornices(k, w)
  for (const x of [0.016, w - 0.016]) k.box(x, 7.93, 0.066, 0.032, 8.34, 0.143, ivory)
  for (const u of [0.063, 0.94]) {
    k.box(w * u, 4.697, 0.193, 0.174, 0.234, 0.122, ivory)
    panel(k, w * u, 4.757, 0.259, 0.123, 0.037, navy)
  }
}

// The oval is a glazing bar, with four short bars tying it to the frame.
function privateDoor(k: Kit, x: number) {
  const green = '#079486'
  k.box(x, 1.128, 0.041, 0.977, 1.956, 0.032, green)
  for (const s of [-1, 1]) {
    const u = x + s * 0.224
    for (const [y, h] of [
      [0.574, 0.48],
      [1.517, 1.012],
    ]) {
      bevel(k, u, y, 0.092, 0.358, h, 0.049, 0.035, '#14a497')
      panel(k, u, y, 0.058, 0.261, h - 0.097, '#028779')
    }
    k.box(x + s * 0.521, 1.539, 0.089, 0.081, 2.74, 0.136, ivory)
    k.box(x + s * 0.388, 2.491, 0.099, 0.164, 0.025, 0.035, white)
    k.box(x, 2.491 + s * 0.275, 0.099, 0.029, 0.112, 0.035, white)
  }
  k.box(x, 2.869, 0.118, 1.11, 0.083, 0.18, ivory)
  windowGlass(k, x, 2.491, 0.054, 0.969, 0.684, 3, false, 'glass:#6d5d49')
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12,
      b = ((i + 1) * Math.PI) / 12
    const u = (t: number) => x + 0.324 * Math.cos(t),
      v = (t: number) => 2.491 + 0.236 * Math.sin(t)
    strip(k, u(a), v(a), u(b), v(b), 0.121, 0.028, white)
  }
  k.sign(x, 2.491, 0.079, 0.309, 0.157, 'Nº 3', 'transparent', '#ffde8c', 0, { border: false, height: 0.86 })
}

function cafeDoor(k: Kit, x: number) {
  // A pale strip of the return wall shows through the left-hand panes.
  for (let i = -1; i <= 1; i++) {
    const u = x + i * 0.295
    windowGlass(k, u, 1.239, 0.038, 0.295, 1.721, 4, false, i < 0 ? 'glass:#ad936c' : 'glass:#514639')
    strip(k, u - 0.104, 0.407, u + 0.047, 2.054, 0.043, 0.046, i > 0 ? 'glass:#8b7962' : 'glass:#685a45')
    if (i < 1) panel(k, u, 0.683, 0.046, 0.278, 0.556, 'glass:#736c60')
    else {
      for (let j = 0; j < 4; j++) panel(k, u + j * 0.057 - 0.088, 1.83, 0.046, 0.015, 0.495, 'glass:#b39370')
    }
  }
  // Individual decals with dark frames, the no-smoking disc and green
  // roundel. Reproduce the shapes without inventing tiny inscriptions.
  for (const [u, y, tint] of [
    [-0.295, 1.367, '#b34841'],
    [0, 1.355, '#4d9091'],
    [-0.295, 1.103, '#967747'],
    [0, 1.109, '#4483a2'],
    [0, 0.837, '#538ca9'],
  ] as const) {
    const cx = x + u,
      h = y > 1.36 ? 0.193 : 0.111
    panel(k, cx, y, 0.063, 0.148, h, white)
    ellipse(k, cx, y + (h > 0.19 ? 0.024 : 0), 0.066, 0.043, 0.044, tint, 8)
    if (h > 0.19) {
      ellipse(k, cx, y + 0.024, 0.07, 0.033, 0.032, white, 8)
      strip(k, cx - 0.028, y + 0.053, cx + 0.028, y - 0.004, 0.073, 0.011, tint)
      for (const v of [-0.067, -0.044]) panel(k, cx, y + v, 0.068, 0.109, 0.011, iron)
    }
  }
  ellipse(k, x - 0.294, 0.802, 0.067, 0.074, 0.074, '#369155', 12)
  strip(k, x - 0.34, 0.794, x - 0.309, 0.769, 0.072, 0.016, ivory)
  strip(k, x - 0.309, 0.769, x - 0.264, 0.837, 0.072, 0.016, ivory)
  ellipse(k, x + 0.295, 1.08, 0.068, 0.057, 0.057, '#ae3f78', 10)
  panel(k, x + 0.295, 1.08, 0.072, 0.095, 0.016, white)
  panel(k, x + 0.295, 1.379, 0.069, 0.144, 0.178, navy)
  ellipse(k, x + 0.295, 1.406, 0.073, 0.029, 0.05, brass, 8)
  panel(k, x + 0.295, 1.319, 0.073, 0.122, 0.015, ivory)
  for (let i = 0; i <= 3; i++) bar(k, x + 0.295 * (i - 1.5), 1.235, 0.086, 0.034, 1.721, 0.038, navy)
  for (let i = 0; i <= 6; i++) bar(k, x, 0.394 + i * 0.284, 0.087, 0.91, 0.033, 0.041, navy)
  for (const v of [0.512, 1.045, 1.923]) k.box(x - 0.446, v, 0.122, 0.037, 0.096, 0.034, '#9e7c4d')
  k.box(x + 0.37, 1.065, 0.109, 0.057, 0.315, 0.021, '#a17e50')
  for (const v of [0.968, 1.171]) ellipse(k, x + 0.37, v, 0.123, 0.031, 0.033, brass, 8)
  k.box(x + 0.37, 1.064, 0.166, 0.021, 0.205, 0.017, '#e5b980')
  windowGlass(k, x, 2.547, 0.056, 0.954, 0.664, 4, true, 'glass:#b29977')
  strip(k, x - 0.329, 2.254, x - 0.248, 2.876, 0.059, 0.077, 'glass:#7b613e')
  strip(k, x + 0.136, 2.254, x + 0.212, 2.876, 0.059, 0.051, 'glass:#997956')
  panel(k, x, 2.742, 0.065, 0.865, 0.162, '#dbc6a1')
  k.sign(x, 2.742, 0.078, 0.112, 0.162, '4', 'transparent', navy, 0, { border: false, height: 1 })
  for (let i = 0; i < 15; i++) {
    const u = x + 0.044 * (i - 7)
    for (const y of [2.125, 2.148]) panel(k, u, y, 0.299, i % 3 ? 0.024 : 0.038, 0.015, ivory)
  }
  for (const s of [-1, 1]) k.box(x + s * 0.462, 2.545, 0.124, 0.055, 0.675, 0.114, ivory)
  k.box(x, 2.903, 0.119, 0.967, 0.064, 0.161, ivory)
  k.box(x, 3.103, 0.14, 0.891, 0.126, 0.156, moulding)
}

function chair(k: Kit, x: number, y: number, z: number, stain: string, turn: number) {
  const post = (y - 0.462) / 2
  for (const s of [-1, 1]) {
    const u = x + s * 0.178,
      d = z + s * turn
    k.box(u, y - post, d, 0.037, post * 2, 0.035, stain, 0, 0, -s * 0.084)
    k.box(u + s * 0.019, y - 0.015, d, 0.039, 0.026, 0.038, '#dca363')
  }
  for (let i = 0; i < 4; i++) {
    const v = y - i * 0.103 - 0.062
    for (const s of [-1, 1]) {
      const u = x + s * 0.087
      k.box(u, v, z + (s * turn) / 2, 0.18, 0.052, 0.027, stain, 0, -turn / 0.178, s * 0.153)
      k.box(
        u,
        v + 0.019,
        z + (s * turn) / 2 + 0.013,
        0.177,
        0.009,
        0.007,
        '#edb478',
        0,
        -turn / 0.178,
        s * 0.153
      )
    }
  }
  k.box(x, 0.553, z, 0.345, 0.056, 0.075, '#352e32')
}

// Whn64's adjoining view (4.jpg) shows a trailing plant, shelves and
// brass wall lights in the same café. Their exact positions here are estimates.
function trail(k: Kit, x: number, y: number, side: number) {
  for (let i = 0; i < 14; i++) {
    const u = x + side * (0.068 * Math.sin(i * 0.51) + i * 0.032),
      v = y - i * 0.036,
      d = 0.164 + 0.013 * Math.sin(i)
    strip(k, u - side * 0.06, v + 0.04, u, v, d, 0.012, '#404328')
    const leaf = ['#576135', '#384a2a', '#81904b'][i % 3]
    ellipse(k, u + (i % 2 ? 0.041 : -0.041), v, d + 0.004, 0.046, 0.032, leaf, 6)
  }
}

function fittings(k: Kit, w: number) {
  const mid = w * 0.515,
    lamp = w * 0.658
  k.box(mid, 2.335, 0.099, 1.019, 0.046, 0.158, '#664529')
  for (const s of [-1, 1]) {
    const u = mid + s * 0.405
    strip(k, u, 2.33, u - s * 0.149, 2.52, 0.157, 0.019, iron)
    k.box(u - s * 0.149, 2.433, 0.123, 0.014, 0.176, 0.069, iron)
    trail(k, u, 2.467, s)
  }
  for (let i = 0; i < 4; i++) {
    const u = mid + (i - 1.5) * 0.177
    k.cyl(u, 2.428, 0.113, 0.057, 0.057, 0.142, i % 2 ? '#9b5530' : '#9a6b44', 8)
    k.cyl(u, 2.504, 0.113, 0.062, 0.062, 0.022, brass, 8)
    panel(k, u, 2.436, 0.172, 0.074, 0.043, '#e4c190')
  }
  ellipse(k, lamp, 2.065, 0.036, 0.084, 0.102, '#715137', 10)
  k.rod(lamp, 2.065, 0.035, lamp, 2.156, 0.171, 0.017, 'metal:#daac6e', 8)
  k.cyl(lamp, 2.213, 0.174, 0.069, 0.1, 0.132, '#ffe5ac', 8)
  k.cyl(lamp, 2.145, 0.174, 0.105, 0.105, 0.016, '#b87c42', 8)
  k.box(w * 0.739, 1.795, 0.091, 0.286, 0.036, 0.149, '#724629')
  for (const i of [-1, 0, 1]) {
    const x = w * 0.739 + 0.078 * i,
      h = i ? 0.165 : 0.21
    k.cyl(x, 1.812 + h / 2, 0.104, 0.034, 0.034, h, i ? '#614021' : '#77604b', 8)
    k.cyl(x, 1.846 + h, 0.104, 0.015, 0.015, 0.071, '#523622', 8)
    panel(k, x, 1.889, 0.14, 0.044, 0.08, '#efdaae')
  }
}

// What is visible through the reflections is a row of framed prints,
// a padded bench to the left, panelling and two groups of wooden chairs.
// Keep this shallow enough to fit in front of the surveyed wall.
function diningRoom(k: Kit, w: number) {
  const l = 0.247 * w,
    r = 0.784 * w,
    bench = w * 0.459,
    corner = w * 0.565
  // Dark central recess with returns either side, taper the illumination
  // off towards the outside edges and the underside of the lintel.
  wall(k, bench, corner, 0.46, 2.665, 0.025, flat('#4a3930'), 0, 0.264, 0.805)
  for (const [a, b, start, end] of [
    [l, l + 0.545, 0.28, 0.866],
    [l + 0.545, bench, 0.866, 0.171],
    [corner, corner + 0.793, 0.19, 1.02],
    [corner + 0.793, r, 1.02, 0.504],
  ]) {
    const tint = coat(a < bench ? 'render:#c49369' : 'render:#d2b794')
    for (const [lo, hi, bottom, top] of [
      [1.117, 1.782, 0.847, 1],
      [1.782, 2.665, 1, 0.221],
    ]) {
      const points: [number, number][] = [
        [a, lo],
        [b, lo],
        [b, hi],
        [a, hi],
      ]
      face(
        k,
        points.map(([x, y]) => [x, y, 0.027]),
        tint,
        points,
        [start * bottom, end * bottom, end * top, start * top]
      )
    }
  }
  for (const x of [bench, corner]) {
    k.box(x, 1.563, 0.059, 0.073, 2.216, 0.073, '#4b3227')
    k.box(x, 1.562, 0.099, 0.027, 2.212, 0.012, '#805638')
  }
  wall(k, corner, r, 0.46, 1.118, 0.026, flat('#aaa495'), 0, 0.213, 0.925)
  k.box((corner + r) / 2, 1.123, 0.048, r - corner, 0.042, 0.059, '#d5c9ad')
  for (let x = corner; x < r; x += 0.117) panel(k, x, 0.791, 0.03, 0.009, 0.634, '#64594c')
  k.box((bench + l) / 2, 0.819, 0.057, bench - l, 0.806, 0.058, '#623328')
  for (let x = l + 0.05; x < bench; x += 0.16) ellipse(k, x, 1.125, 0.089, 0.057, 0.085, '#8a5040', 6)
  fittings(k, w)
  for (const [i, [u, y, width, h]] of [
    [0.278, 1.846, 0.241, 0.347],
    [0.316, 1.633, 0.201, 0.171],
    [0.325, 1.879, 0.213, 0.254],
    [0.313, 1.388, 0.225, 0.219],
    [0.344, 1.401, 0.149, 0.183],
    [0.371, 1.502, 0.163, 0.208],
    [0.397, 1.419, 0.156, 0.164],
    [0.426, 1.459, 0.172, 0.187],
    [0.349, 1.649, 0.161, 0.178],
    [0.39, 1.694, 0.201, 0.157],
    [0.437, 1.642, 0.149, 0.126],
    [0.423, 1.797, 0.136, 0.156],
    [0.387, 1.934, 0.247, 0.22],
    [0.657, 1.649, 0.274, 0.398],
    [0.752, 1.548, 0.185, 0.372],
  ].entries()) {
    const x = u * w
    k.box(x, y, 0.042, width, h, 0.029, i % 4 ? '#30241f' : brass)
    panel(k, x, y, 0.058, width - 0.031, h - 0.03, '#f2dcb8')
    panel(k, x, y, 0.06, width - 0.054, h - 0.059, ['#783c32', '#afa289', '#44362c'][i % 3])
    ellipse(k, x, y + h * 0.092, 0.062, width * 0.132, h * 0.116, i % 3 ? '#594431' : '#dcac6f', 7)
    ellipse(k, x, y - h * 0.121, 0.064, width * 0.212, h * 0.112, i % 2 ? '#453b30' : '#8a623d', 6)
  }
  chair(k, w * 0.292, 1.007, 0.244, '#bb783d', -0.018)
  chair(k, w * 0.41, 1.061, 0.239, '#d4934b', 0.013)
  chair(k, w * 0.496, 1.152, 0.095, '#985d32', -0.017)
  chair(k, w * 0.601, 1.152, 0.066, '#a96a37', 0.012)
  chair(k, w * 0.715, 1.106, 0.066, '#b27842', -0.012)
  chair(k, w * 0.631, 1.036, 0.244, '#d18f49', -0.014)
  chair(k, w * 0.732, 1.014, 0.242, '#c48143', 0.011)
  // Small menu cards sit on the glass at the left edge.
  for (const [x, y, width, h] of [
    [l + 0.17, 0.911, 0.248, 0.203],
    [l + 0.48, 0.916, 0.34, 0.292],
    [l + 0.5, 1.339, 0.194, 0.288],
  ]) {
    panel(k, x, y, 0.278, width, h, ivory)
    panel(k, x, y + h * 0.334, 0.281, width * 0.627, 0.021, '#55463d')
    for (let j = 0; j < 5; j++) panel(k, x, y + h * (0.149 - j * 0.104), 0.281, width * 0.766, 0.008, '#968c81')
  }
}

export function copperKettle(k: Kit, w: number) {
  rooms(k, w)
  k.box(w * 0.4, base / 2, 0.009, 0.8 * w, base, 0.018, navy)
  k.box(w * 0.9, base / 2, 0.009, 0.2 * w, base, 0.018, ivory)
  privateDoor(k, 0.89 * w)
  cafeDoor(k, 0.1455 * w)
  diningRoom(k, w)
  const centre = 0.516 * w
  k.box(centre, 2.713, 0.132, 0.54 * w, 0.079, 0.262, ivory)
  k.box(centre, 3.064, 0.172, 0.54 * w, 0.67, 0.218, navy)
  k.box(w * 0.902, 3.216, 0.109, w * 0.178, 0.617, 0.178, ivory)
  for (const y of [2.966, 3.161, 3.543]) k.box(0.89 * w, y, 0.164, w * 0.181, 0.037, 0.125, white)
  k.box(w / 2, 3.717, 0.152, w, 0.089, 0.302, iron)
  k.sign(centre, 3.036, 0.285, 2.849, 0.32, 'THE COPPER KETTLE', 'transparent', brass, 0, {
    border: false,
    weight: 400,
    height: 0.938,
    pixelsPerMetre: 360,
    raised: true,
  })
  k.sign(centre + 1.634, 2.834, 0.285, 0.309, 0.094, 'Est.1929', 'transparent', brass, 0, {
    border: false,
    weight: 500,
    height: 0.9,
  })
}
