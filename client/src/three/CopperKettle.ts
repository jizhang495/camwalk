import type { Kit } from './kit'
import { cafeFittings } from './ParadeDisplays'
import { coat, flat } from './regional/homeFinish'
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
  k.box(x, 1.239, 0.038, 0.89, 1.721, 0.009, 'plateGlass:#9eaead')
  for (const side of [-1, 1]) k.box(x + side * 0.477, 1.246, 0.048, 0.079, 1.981, 0.072, navy)
  k.box(x, 0.253, 0.031, 1.02, 0.279, 0.071, navy)
  k.box(x, 2.163, 0.045, 1.02, 0.134, 0.083, navy)
  k.rod(x + 0.37, 0.965, -0.085, x + 0.37, 1.169, -0.085, 0.016, brass, 6)
  for (const y of [0.973, 1.161]) k.box(x + 0.37, y, 0.035, 0.027, 0.027, 0.245, brass)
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

function cup(k: Kit, x: number, y: number) {
  k.cyl(x, y + 0.007, 0.118, 0.065, 0.065, 0.014, ivory, 8)
  k.cyl(x, y + 0.052, 0.118, 0.046, 0.046, 0.08, '#f3ecdc', 8)
  k.cyl(x, y + 0.093, 0.118, 0.038, 0.038, 0.004, '#542d16', 8)
  k.box(x + 0.071, y + 0.051, 0.118, 0.009, 0.044, 0.012, ivory)
  for (const dy of [0.034, 0.069]) k.box(x + 0.056, y + dy, 0.118, 0.028, 0.009, 0.012, ivory)
}

function sugar(k: Kit, x: number, y: number) {
  k.box(x, y + 0.038, 0.12, 0.111, 0.076, 0.092, '#6d4d39')
  for (const s of [-1, 1])
    k.box(x + 0.024 * s, y + 0.089, 0.12, 0.042, 0.052, 0.023, s < 0 ? ivory : '#ca8955', 0, 0, -s * 0.15)
}

function table(k: Kit, x: number, z: number, yaw: number, paired = true) {
  k.at(x, 0, z, yaw, () => {
    k.box(0, 0.168, 0, 0.471, 0.036, 0.412, iron)
    k.box(0, 0.502, 0, 0.088, 0.651, 0.088, iron)
    k.box(0, 0.827, 0, 0.774, 0.039, 0.706, '#66432d')
    k.box(0, 0.864, 0, 0.794, 0.037, 0.721, 'weatheredOak:#c7a27f')
    cup(k, 0.138, 0.883)
    sugar(k, -0.139, 0.883)
    for (const side of paired ? [-1, 1] : [1]) {
      k.at(0, 0, 0.504 * side, side > 0 ? 0.089 : Math.PI - 0.117, () => {
        const stain = side > 0 ? '#c8894a' : '#a56432'
        for (const post of [-0.171, 0.171]) {
          k.box(post, 0.621, 0.151, 0.034, 0.966, 0.039, stain, -0.073)
          k.box(post, 0.355, -0.162, 0.036, 0.43, 0.035, stain)
        }
        k.box(0, 0.55, 0, 0.395, 0.058, 0.37, stain)
        k.box(0, 0.599, 0, 0.386, 0.055, 0.361, '#382f2c')
        for (let j = 0; j < 4; j++) {
          const v = 1.071 - 0.103 * j
          for (const s of [-1, 1])
            k.box(s * 0.088, v, 0.183 - j * 0.008, 0.181, 0.055, 0.024, stain, 0, 0, s * 0.135)
        }
      })
    }
  })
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

// The framed prints are the clearest landmark behind the reflections in
// the white building. Keep the banquette and pictures on the far wall.
function pictures(k: Kit, w: number) {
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
}

// Same floor level in both bays. Set out the skew party wall in local
// coordinates from the surveyed edge between [9.51,-7.5] and [20.5,-9.83].
const floor = 0.14
const depth = 5.7

function dado(k: Kit, w: number) {
  k.box(0, 1.614, 0, w, 2.95, 0.068, 'render:#cbb798')
  k.box(0, 0.642, 0.054, w, 1.001, 0.049, '#b8b5a3')
  k.box(0, 1.153, 0.062, w, 0.041, 0.084, '#ece1c8')
  for (let x = 0.071 - w / 2; x < w / 2; x += 0.132) panel(k, x, 0.644, 0.081, 0.008, 0.986, '#948977')
}

function shell(k: Kit, w: number, north: boolean) {
  const party = north ? w : 0
  const slope = north ? 0.313703 : 0.263292
  const left = north ? 0.342 : party
  const right = north ? party : 5.562
  const end = party - depth * slope
  const rearLeft = north ? left : end
  const rearRight = north ? end : 4.806
  for (const [y, tint] of [
    [floor, 'weatheredOak:#855f44'],
    [3.047, '#dfd2b9'],
  ] as const)
    quad(k, [left, y, 0], [right, y, 0], [rearRight, y, -depth], [rearLeft, y, -depth], tint)
  k.at((rearLeft + rearRight) / 2, 0, -depth, 0, () => dado(k, rearRight - rearLeft))
  const dx = north ? 0 : right - rearRight
  k.at(
    north ? left : right - dx / 2,
    0,
    -depth / 2,
    north ? Math.PI / 2 : -Math.PI / 2 + Math.atan2(dx, depth),
    () => {
      dado(k, Math.hypot(dx, depth))
      k.at(-3.361, 0, 0.011, 0, () => fittings(k, 7))
    }
  )
  // Line the masonry around the opening between the two dining rooms.
  k.at(party, 0, 0, Math.atan2(1, -slope), () => {
    const total = Math.hypot(depth, depth * slope)
    const y = north ? Math.PI : 0
    const side = north ? -1 : 1
    for (const [a, b] of [
      [0, 1.24],
      [4.37, total],
    ])
      k.at((a + b) / 2, 0, 0.241 * side, y, () => dado(k, b - a))
    k.box(2.802, 2.736, 0.222 * side, 3.21, 0.664, 0.088, '#d6c7ae')
    if (!north) {
      for (const x of [1.239, 4.37]) k.box(x, 1.295, 0, 0.102, 2.38, 0.553, '#986d4b')
      k.box(2.802, 2.4, 0, 3.232, 0.137, 0.558, '#684230')
    }
  })
}

function pendant(k: Kit, x: number, z: number) {
  k.rod(x, 2.294, z, x, 3.055, z, 0.01, iron, 5)
  k.cyl(x, 2.26, z, 0.052, 0.146, 0.149, 'metal:#d09865', 9)
  k.cyl(x, 2.184, z, 0.136, 0.131, 0.014, 'light:#ffe5ad', 9)
}

export function kettleDining(k: Kit, w: number) {
  shell(k, w, true)
  cafeFittings(k, w)
  k.box(1.76, 1.673, -5.578, 1.588, 1.375, 0.053, '#624536')
  k.box(1.913, 0.59, -4.126, 2.85, 0.898, 0.684, 'weatheredOak:#815231')
  k.box(1.913, 1.064, -4.126, 2.936, 0.06, 0.772, 'stone:#deceb1')
  // Coffee machine, drip tray and cups at the serving end.
  k.box(2.465, 1.371, -4.11, 0.714, 0.53, 0.394, 'metal:#555654')
  k.box(2.465, 1.469, -3.871, 0.756, 0.191, 0.153, 'metal:#cfbfaa')
  k.box(2.465, 1.129, -3.87, 0.756, 0.043, 0.222, iron)
  k.at(2.465, 0, -3.957, 0, () => {
    for (const x of [-0.144, 0.144]) cup(k, x, 1.15)
  })
  for (const [x, z] of [
    [1.69, -1.014],
    [5.398, -0.962],
    [7.121, -0.996],
    [5.023, -3.597],
    [1.837, -4.13],
  ]) {
    if (z > -4) table(k, x, z, Math.PI / 2)
    pendant(k, x, z)
  }
  k.at(-1.05, 0, -5.64, 0, () => fittings(k, w))
}

function diningRoom(k: Kit, w: number) {
  shell(k, w, false)
  k.at(-0.881, 0, -depth + 0.037, 0, () => pictures(k, w))
  k.box(1.497, 0.68, -5.466, 2.149, 1.068, 0.228, '#703d31')
  k.box(1.497, 0.379, -5.168, 2.14, 0.473, 0.481, '#865140')
  for (let i = 0; i < 12; i++) k.box(0.542 + i * 0.174, 0.932, -5.332, 0.157, 0.571, 0.068, '#8b5342')
  for (const [x, z] of [
    [2.465, -1.012],
    [4.354, -1.068],
    [1.039, -4.511],
    [2.164, -4.511],
    [3.963, -3.952],
  ]) {
    table(k, x, z, 0, z > -4.45)
    pendant(k, x, z)
  }
  const l = 0.247 * w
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
  for (const [a, b, low] of [
    [0, 0.072, 0],
    [0.072, 0.219, 2.87],
    [0.219, 0.247, 0],
    [0.247, 0.784, 2.656],
    [0.784, 0.8, 0],
  ])
    k.box((w * (a + b)) / 2, (base + low) / 2, 0.009, (b - a) * w, base - low, 0.018, navy)
  k.box(w * 0.5155, 0.209, 0.027, w * 0.537, 0.494, 0.083, navy)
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
