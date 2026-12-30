import type { Vec2 } from '../geo'
import { masonry, opening, panel, sheet, stroke, type Opening, type Point } from './blocks/botolphMasonry'
import { counter } from './blocks/displayJoinery'
import { collegeGlazing } from './blocks/collegeGlazing'
import { wallFooting } from './foundations'
import type { Kit } from './kit'
import { length, yawOf } from './streetPlan'

// 47 and 48 Sidney Street. John Sutton's 1 September 2021 view from
// Sidney Sussex and Magnus Manske's front view in sidney-north/credits.html.
// Ian Rob's earlier return view confirms the piers and upper openings.
// https://www.geograph.org.uk/photo/519036
type Wall = [Vec2, Vec2]
const cream = 'paintedStock:#fff4bf',
  reveal = '#d0c4a8',
  trim = '#faf5e5',
  lead = 'metal:#afb8c0',
  iron = 'metal:#343337',
  frame = '#241e20',
  polished = '#51302a',
  fascia = '#701725',
  gilt = '#e7d4ab',
  glass = 'plateGlass:#adb9bc',
  slate = 'slate:#fff6eb'
const face = 0.173,
  radius = 1.21,
  eave = 10.465,
  ridge = 12.162,
  run = 0.642,
  // About ten visible courses up the slope in the 2021 view.
  slateScale = 0.56,
  crown = 4.024

// The wider pair on No. 48 has sidelights. The corner and return have
// four panes across each sash. Keep the meeting rail proud of the grid.
function window(k: Kit, hole: Opening, seed: number, wide = false, halfBlind = false) {
  const { x, w, sill, head, depth } = hole
  const y = (sill + head) / 2,
    h = head - sill,
    z = -depth
  collegeGlazing(k, x, y, z, w, h, { style: 'sash', seed, curtain: 'none' })
  if (halfBlind) panel(k, x, y + h / 4, z + 0.005, w, h / 2, '#d6d2c6', 1, 0.73)
  const n = wide ? 5 : 4
  for (let i = 1; i < n; i++) {
    const mullion = wide && (i === 1 || i === n - 1)
    panel(k, x + (i / n - 0.5) * (w - 0.091), y, z + 0.015, mullion ? 0.084 : 0.029, h, trim)
  }
  for (const s of [-1, 1]) {
    panel(k, x, y + s * h * 0.235, z + 0.021, w - 0.082, 0.027, trim)
    k.box(x + s * (w / 2 - 0.032), y, z + 0.028, 0.064, h, 0.069, trim)
    panel(k, x, y + s * (h / 2 - 0.034), z + 0.037, w - 0.103, 0.068, trim)
  }
  k.box(x, y, z + 0.035, w - 0.119, 0.06, 0.065, trim)
  k.box(x, sill - 0.027, 0.019, w + 0.124, 0.064, depth * 2 + 0.055, trim)
}

function mansard(k: Kit, start: number, end: number, offset: number) {
  const width = end - start,
    mid = (start + end) / 2,
    rise = ridge - eave,
    slope = Math.hypot(rise, run)
  const a: Point = [start, eave, 0],
    b: Point = [end, eave, 0],
    c: Point = [end, ridge, -run],
    d: Point = [start, ridge, -run]
  const l = offset * slateScale,
    r = (offset + width) * slateScale,
    top = slope * slateScale
  k.tri(a, b, c, slate, [
    [l, 0],
    [r, 0],
    [r, top],
  ])
  k.tri(a, c, d, slate, [
    [l, 0],
    [r, top],
    [l, top],
  ])
  k.box(mid, ridge, -run, width, 0.089, 0.136, lead)
  k.box(mid, eave - 0.079, -0.014, width, 0.171, 0.264, trim)
  k.box(mid, eave - 0.195, -0.008, width, 0.079, 0.164, reveal)
  // Closing cheeks at the end of the pitched section.
  for (const x of [start, end]) {
    const foot: Point = [x, eave, -run]
    if (x === start)
      k.tri(a, d, foot, lead, [
        [0, 0],
        [run, rise],
        [run, 0],
      ])
    else
      k.tri(b, foot, c, lead, [
        [0, 0],
        [run, 0],
        [run, rise],
      ])
    k.box(x, (ridge + eave) / 2, 0.015 - run / 2, 0.162, slope, 0.038, lead, -Math.atan2(run, rise))
  }
}

// Splayed brick heads under the same paint as the jambs, visible above
// the lower sash in the close Sidney Street view. Keep the joints narrow.
function gaugedHead(k: Kit, hole: Opening) {
  const { x, w, head } = hole
  const n = 19,
    h = 0.268
  for (let i = 0; i <= n; i++) {
    const u = i / n - 0.5
    stroke(k, x + u * w, head, x + u * (w + 0.252), head + h, 0.009, 0.011, '#dbcea8')
  }
  panel(k, x, head + 0.014, 0.014, w + 0.033, 0.028, '#c1ae86')
}

function upper(k: Kit, w: number, returnOffset = 0) {
  const side = returnOffset > 0
  // The wall frames meet the curved brickwork at each tangent.
  k.at(w / 2, 0, face, 0, () => {
    const light = (x: number, width: number, bottom: number, top: number) =>
      opening(x - w / 2, width, bottom, top, 0.118)
    const lights = side
      ? [
          light(2.867, 1.52, 4.094, 6.167),
          light(2.867, 1.514, 7.41, 9.44),
          light(6.785, 1.498, 4.094, 6.167),
          light(9.69, 1.305, 4.151, 6.128),
          light(12.56, 1.257, 4.151, 6.128),
        ]
      : [
          light(2.875, 1.966, 4.062, 5.954),
          light(2.875, 1.955, 7.056, 8.642),
          light(6.69, 1.368, 4.059, 6.132),
          light(6.69, 1.368, 7.414, 9.253),
        ]
    masonry(k, w, crown, eave - 0.066, cream, lights, reveal)
    lights.forEach((o, i) => window(k, o, i + 3, !side && i < 2, side && i === 1))
    gaugedHead(k, lights[side ? 0 : 2])
  })
  k.at(0, 0, face, 0, () => {
    if (side) {
      // The top recess over the second shop pane is blocked. The small
      // iron guard belongs only to the first upper sash.
      k.box(6.785, 8.317, 0.014, 1.526, 1.934, 0.04, reveal)
      panel(k, 6.785, 8.333, 0.044, 1.446, 1.862, '#ece0bb', 1, 0.85)
      k.box(6.785, 7.34, 0.041, 1.564, 0.062, 0.134, trim)
      k.box(2.867, 7.386, 0.112, 1.668, 0.072, 0.262, trim)
      k.box(2.867, 7.711, 0.213, 1.647, 0.033, 0.03, trim)
      for (let i = -7; i <= 7; i++) panel(k, 2.867 + i * 0.111, 7.553, 0.212, 0.021, 0.314, trim)
      k.cyl(4.919, 7.128, 0.071, 0.052, 0.052, 6.21, iron, 10)
      k.box(4.919, 10.111, 0.102, 0.236, 0.202, 0.26, iron)
      for (const y of [5.553, 8.502]) {
        k.box(4.919, y, 0.062, 0.174, 0.055, 0.17, iron)
        k.box(4.421, y, 0.018, 0.286, 0.326, 0.051, iron)
        k.box(4.421, y, 0.057, 0.077, 0.063, 0.053, lead)
      }
      k.sign(0.908, 4.531, 0.046, 1.259, 0.187, 'GREEN STREET', '#f2e3be', '#312b21', 0, { height: 0.82 })
      mansard(k, 0, 9.006, returnOffset)
      k.box((w + 9.006) / 2, eave - 0.069, 0, w - 9.006, 0.145, 0.22, trim)
      return
    }
    const division = 4.463
    k.box(division / 2, 9.644, 0.029, division, 0.998, 0.072, '#eddeb9')
    k.box(division / 2, 10.249, 0.045, division, 0.239, 0.209, trim)
    k.box(division / 2, 10.393, 0.009, division, 0.055, 0.207, lead)
    k.box(division, 7.195, 0.026, 0.118, 6.337, 0.084, '#ede1c2')
    k.cyl(0.072, 7.157, 0.083, 0.045, 0.045, 6.298, iron, 10)
    mansard(k, division, w, division - w)
    k.box(6.522, 11.198, -0.264, 1.538, 1.338, 0.517, lead)
    k.box(6.522, 11.839, -0.234, 1.695, 0.077, 0.702, lead)
    k.at(6.522, 0, 0.042, 0, () => window(k, opening(0, 1.39, 10.567, 11.763, 0.028), 6))
  })
}

// Sweaters on stands and a rail of scarves. Keep the sleeves, collars
// and folded stock separate from the glazing at the front of the case.
function pullover(k: Kit, x: number, y: number, textile: string, stripe: string) {
  k.box(x, y - 0.311, 0.208, 0.476, 0.637, 0.162, textile)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.277, y - 0.319, 0.2, 0.134, 0.626, 0.145, textile, 0, 0, 0.221 * s)
    k.box(x + s * 0.343, y - 0.609, 0.2, 0.127, 0.056, 0.15, stripe, 0, 0, 0.221 * s)
  }
  k.cyl(x, y + 0.022, 0.203, 0.104, 0.104, 0.079, stripe, 10)
  panel(k, x, y - 0.59, 0.295, 0.46, 0.042, stripe)
  for (const dy of [0.132, 0.168, 0.272]) panel(k, x, y - dy, 0.295, 0.472, 0.015, stripe)
  k.box(x, (y - 0.125) / 2, 0.211, 0.041, y - 1.114, 0.039, iron)
  k.box(x, 0.525, 0.192, 0.316, 0.039, 0.227, iron)
}

function folded(k: Kit, x: number, variant: number) {
  const colours = ['#a42b36', '#ce7e91', '#d8b89c', '#508b8c', '#62748f', '#e3d9c8']
  const y = variant % 2 ? 1.106 : 0.82
  k.box(x, (y + 0.5) / 2, 0.166, 0.48, y - 0.5, 0.224, '#e1d6ba')
  for (let i = 0; i < 5; i++) {
    const tint = colours[(i + variant) % colours.length]
    k.box(x + 0.016 * Math.sin(i * 3.589), y + 0.035 + i * 0.067, 0.207, 0.542, 0.066, 0.206, tint)
    panel(k, x, y + 0.046 + i * 0.067, 0.315, 0.511, 0.014, '#efca9b')
  }
}

// A souvenir display behind the left-hand pullover, from the front
// photograph. The small cards on the stand sit inside the closed doors.
function souvenirs(k: Kit, x: number) {
  k.box(x, 1.5, -0.088, 1.829, 1.728, 0.043, '#293143')
  for (const [tint, line] of [
    [trim, 0.099],
    [fascia, 0.051],
  ] as const) {
    const z = tint === trim ? -0.061 : -0.056
    for (const side of [-1, 1])
      stroke(k, x - 0.872, 1.6 - side * 0.409, x + 0.872, 1.6 + side * 0.409, z, line, tint)
    panel(k, x, 1.6, z + 0.001, 1.792, line * 2.63, tint)
    panel(k, x, 1.6, z + 0.002, line * 2.63, 0.927, tint)
  }
  for (let i = 0; i < 9; i++) {
    const u = x + (i - 4) * 0.189
    const y = 2.307 - 0.088 * Math.cos(i * 0.724 - 2.896)
    k.tri(
      [u, y - 0.176, -0.041],
      [u + 0.083, y, -0.041],
      [u - 0.083, y, -0.041],
      [trim, fascia, '#667894'][i % 3]
    )
  }
  k.at(x + 1.289, 0.112, -0.517, -0.288, () => {
    k.cyl(0, 0.038, 0, 0.231, 0.274, 0.076, iron, 8)
    k.box(0, 0.881, 0, 0.028, 1.753, 0.028, iron)
    for (const side of [-1, 1]) {
      k.at(0, 0, 0, 0.572 * side, () => {
        for (let row = 0; row < 8; row++) {
          const y = 0.527 + row * 0.161
          k.box(0, y, 0.135, 0.181, 0.14, 0.061, trim)
          panel(
            k,
            0,
            y + 0.011,
            0.168,
            0.167,
            0.098,
            ['#a2bbcc', '#577086', '#756158', '#8b9b6d'][(row + side + 1) % 4]
          )
          panel(k, 0, y - 0.051, 0.169, 0.191, 0.014, iron)
        }
      })
    }
  })
}

// The centre dress flares out below the waist. The shorter tops on
// either side have dark trousers contrasting with the pale display.
function outfit(k: Kit, x: number, y: number, fabric: string, accent: string, dress = false) {
  k.box(x, y - 0.21, 0.193, 0.39, 0.43, 0.151, fabric)
  k.cyl(x, y + 0.035, 0.192, 0.091, 0.086, 0.101, '#d8c6a7', 8)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.209, y - 0.117, 0.185, 0.137, 0.246, 0.139, fabric, 0, 0, s * 0.307)
    stroke(k, x, y - 0.145, x + s * 0.099, y, 0.276, 0.018, accent)
    if (!dress) k.box(x + s * 0.102, y - 0.814, 0.19, 0.181, 0.81, 0.127, '#222936')
  }
  panel(k, x, y - 0.396, 0.278, 0.395, 0.038, accent)
  const hem = y - (dress ? 1.141 : 1.21)
  k.box(x, (hem + 0.508) / 2, 0.184, 0.041, hem - 0.508, 0.036, iron)
  if (!dress) return
  const edge = (u: number, height: number, width: number, d: number): Point => [x + u * width, height, d]
  for (let i = -3; i <= 3; i++) {
    const z = i % 2 ? 0.23 : 0.269
    const l = i - 0.5,
      r = i + 0.5
    sheet(
      k,
      edge(l, hem, 0.079, z),
      edge(r, hem, 0.079, 0.499 - z),
      edge(r, y - 0.412, 0.054, 0.264),
      edge(l, y - 0.412, 0.054, 0.264),
      fabric,
      0.84
    )
  }
}

function casework(k: Kit, a: number, b: number, base: number, variant: number) {
  const w = b - a,
    x = (a + b) / 2
  const summer = variant === 2
  k.box(x, (base + 0.461) / 2, 0.177, w, 0.461 - base, 0.376, '#2c2927')
  k.box(x, 0.482, 0.189, w, 0.059, 0.402, polished)
  panel(k, x, 1.763, 0.371, w, 2.545, glass)
  k.box(x, 2.354, 0.248, w - 0.139, 0.041, 0.17, '!#dfc99e')
  k.box(x, 2.415, 0.259, w, 0.058, 0.256, frame)
  // The milky transoms have small cusps in all four corners.
  const n = summer ? 4 : Math.max(2, Math.round(w / 0.956))
  if (summer) k.box(x, 2.714, 0.334, w, 0.053, 0.06, frame)
  for (let i = 0; i < n; i++) {
    const u = a + ((i + 0.5) * w) / n
    panel(k, u, 2.731, 0.281, w / n, 0.578, summer ? '#d1c6b3' : '#ab9c7e', 1, 0.59)
    for (const s of [-1, 1]) {
      const edge = u + s * (w / n / 2 - 0.03)
      panel(k, edge, 2.731, 0.307, 0.056, 0.587, frame)
      for (const j of [-1, 1])
        stroke(k, edge, 2.731 + j * 0.126, edge - s * 0.127, 2.731 + j * 0.274, 0.318, 0.046, frame)
    }
  }
  if (summer) {
    // The pale vertical banner separates the left mannequin and dress.
    k.box(a + 1.605, 1.591, 0.096, 0.703, 1.531, 0.028, '#d5cdb8')
    k.sign(a + 1.605, 1.589, 0.124, 1.41, 0.281, 'HONOR MILLBURN', 'transparent', '#352d27', 0, {
      weight: 600,
      height: 0.87,
      vertical: true,
    })
    outfit(k, a + 0.613, 2.235, '#c16e6c', '#efc0a7')
    outfit(k, a + 2.932, 2.233, '#ad484a', '#de8e87', true)
    outfit(k, a + 4.684, 2.254, '#d5484c', '#9c394a')
    folded(k, a + 2.291, 2)
    folded(k, a + 3.658, 1)
  } else {
    const cloth = ['#c9b698', '#3a7295', '#8c5350', '#617265', '#6f5a78']
    pullover(k, a + 0.554, 2.064, cloth[variant], '#e4d2bd')
    folded(k, b - 0.481, variant + 2)
    if (variant < 2) {
      folded(k, a + 0.619, 4)
      k.box(x, 0.697, 0.257, 0.347, 0.393, 0.127, variant ? '#b52328' : '#3e4b60')
      for (const y of [0.659, 0.738]) panel(k, x, y, 0.327, 0.308, 0.036, '#f7e1c3')
    }
    if (w > 3) outfit(k, x + 0.263, 2.019, cloth[(variant + 1) % cloth.length], '#403544', variant === 3)
    if (variant === 0) {
      souvenirs(k, x)
      return
    }
    const u = w > 3 ? x - 0.614 : x
    for (const s of [-1, 1]) {
      k.box(u + s * 0.129, 1.658, 0.101, 0.232, 1.092, 0.046, s < 0 ? '#a33237' : '#3d5866')
      panel(k, u + s * 0.116, 1.658, 0.137, 0.038, 1.07, '#dec99d')
    }
    for (let i = 0; i < 5; i++) panel(k, u, 1.213 + i * 0.207, 0.143, 0.487, 0.027, '#dbcdb7')
  }
}

function pilaster(k: Kit, x: number, foot: number, bracket = true) {
  const top = bracket ? 3.99 : 3.043
  k.box(x, (top + foot) / 2, 0.225, 0.178, top - foot, 0.402, frame)
  k.box(x, 1.445, 0.436, 0.103, 1.932, 0.048, polished)
  for (const y of [0.427, 2.441, 3.039]) k.box(x, y, 0.34, 0.261, 0.103, 0.277, frame)
  k.box(x, 2.751, 0.398, 0.143, 0.488, 0.106, polished)
  if (!bracket) return
  k.box(x, 3.857, 0.34, 0.261, 0.103, 0.277, frame)
  k.box(x, 3.486, 0.4, 0.219, 0.769, 0.239, frame, 0.124)
}

function shopSign(k: Kit, a: number, b: number) {
  const w = b - a,
    x = (a + b) / 2
  k.box(x, 3.526, 0.184, w, 0.981, 0.281, frame)
  k.box(x, 3.471, 0.306, w - 0.181, 0.633, 0.107, fascia)
  for (const y of [3.189, 3.751]) panel(k, x, y, 0.379, w - 0.261, 0.022, gilt)
  k.sign(
    x,
    3.469,
    0.392,
    Math.min(5.994, w - 0.433),
    0.451,
    'The Edinburgh Woollen Mill',
    'transparent',
    '#fff7df',
    0,
    {
      font: '"Times New Roman",serif',
      weight: 500,
      height: 0.92,
      raised: true,
      pixelsPerMetre: 274,
    }
  )
  k.box(x, 3.055, 0.243, w, 0.106, 0.368, frame)
  k.box(x, 3.932, 0.238, w, 0.116, 0.465, frame)
}

function doorway(k: Kit, left: number, right: number, foot: number) {
  const x = (left + right) / 2,
    w = right - left
  panel(k, x, 2.735, 0.139, w, 0.611, glass)
  k.box(x, foot / 2, 0.207, w, 0.082 - foot, 0.429, '#968578')
  for (const s of [-1, 1]) {
    const u = x + s * w * 0.391
    panel(k, u, 1.242, 0.192, w * 0.21, 2.437, glass)
    k.box(x + s * w * 0.289, 1.246, 0.178, 0.066, 2.448, 0.25, polished)
    k.box(x + s * w * 0.238, 1.282, 0.188, 0.038, 0.402, 0.049, 'metal:#bb9757')
  }
  panel(k, x, 1.206, 0.139, w * 0.554, 2.33, glass)
  k.box(x, 1.206, 0.135, 0.034, 2.353, 0.077, frame)
  k.box(x, 2.412, 0.266, w, 0.072, 0.218, polished)
  const arc = (i: number): Point => {
    const a = Math.PI * (i / 20 - 0.5)
    return [x + (w / 2 - 0.063) * Math.sin(a), 2.437 + 0.495 * Math.cos(a), 0.371]
  }
  for (let i = 0; i < 20; i++) {
    const a = arc(i),
      b = arc(i + 1)
    sheet(k, a, b, [b[0], 3.039, b[2]], [a[0], 3.039, a[2]], polished)
    stroke(k, a[0], a[1], b[0], b[1], 0.392, 0.055, frame)
  }
}

function number48(k: Kit, foot: number) {
  // A separate stair door under a pierced grille on the south side.
  k.box(0.79, (4.04 + foot) / 2, 0.123, 1.58, 4.04 - foot, 0.242, '#192723')
  for (const s of [-1, 1])
    for (const y of [0.551, 1.469]) {
      k.box(0.79 + s * 0.26, y, 0.255, 0.456, 0.756, 0.056, '#35433b')
      panel(k, 0.79 + s * 0.26, y, 0.293, 0.367, 0.663, '#1c2722')
    }
  panel(k, 0.79, 2.591, 0.261, 1.024, 0.948, 'glass:#202523')
  for (let i = 0; i < 4; i++) {
    const u = 0.414 + i * 0.25
    for (const s of [-1, 1]) {
      stroke(k, u, 2.153, u + s * 0.131, 2.563, 0.293, 0.027, iron)
      stroke(k, u, 3.038, u + s * 0.131, 2.563, 0.293, 0.027, iron)
    }
  }
  k.sign(0.79, 1.971, 0.29, 0.26, 0.151, '48', 'transparent', trim)
  k.ball(1.157, 1.059, 0.314, 0.043, 0.041, 0.047, 'metal:#b69554')
}

// Sweep the same cross-section from the Sidney Street tangent to the
// Green Street tangent. At the surveyed chamfer the cream casing stays
// clear of the square backing. Carry the brick and slate UVs around it.
function bend(k: Kit, turn: number, foot: number) {
  const slices = 12
  function strip(y: number, z: number, top: number, out: number, finish: string) {
    const point = (a: number, h: number, d: number): Point => [
      (radius + d - face) * Math.sin(a),
      h,
      (radius + d - face) * Math.cos(a),
    ]
    const tile = finish === slate
    const scale = tile ? slateScale : 1
    const low = tile ? 0 : y,
      high = low + Math.hypot(top - y, out - z) * scale
    for (let i = 0; i < slices; i++) {
      const a = (turn * i) / slices,
        b = (turn * (i + 1)) / slices,
        l = radius * a * scale,
        r = radius * b * scale
      const p = point(a, y, z),
        q = point(b, y, z),
        s = point(b, top, out),
        t = point(a, top, out)
      k.tri(p, q, s, finish, [
        [l, low],
        [r, low],
        [r, high],
      ])
      k.tri(p, s, t, finish, [
        [l, low],
        [r, high],
        [l, high],
      ])
    }
  }
  strip(foot, 0.364, 0.451, 0.364, '#2c2927')
  strip(0.451, 0.394, 0.512, 0.394, polished)
  strip(0.512, 0.394, 0.512, 0.094, frame)
  strip(0.508, 0.371, 3.05, 0.371, glass)
  strip(2.387, 0.356, 2.449, 0.356, frame)
  strip(2.449, 0.321, 3.03, 0.321, '#b4a381')
  strip(3.014, 0.387, 3.102, 0.399, frame)
  strip(3.102, 0.374, 3.854, 0.407, fascia)
  strip(3.854, 0.411, 3.981, 0.463, frame)
  strip(3.981, 0.463, crown, face, lead)
  // The earlier view has lettering here. In the 2021 view the panel
  // above the logo is blank, with a thin moulding at its top and foot.
  strip(crown, face, 4.3, face, cream)
  strip(4.3, 0.207, 4.359, 0.207, reveal)
  strip(4.35, face, 6.039, face, '#fff5c7')
  strip(6.033, 0.218, 6.098, 0.218, reveal)
  strip(6.089, face, eave - 0.227, face, cream)
  strip(eave - 0.227, face, eave - 0.162, 0.251, reveal)
  strip(eave - 0.162, 0.251, eave, 0.288, trim)
  strip(eave, 0.288, eave, face, lead)
  strip(eave, face, ridge, face - run, slate)
  strip(ridge - 0.061, face - run + 0.068, ridge + 0.045, face - run + 0.068, lead)
  strip(ridge + 0.045, face - run + 0.068, ridge + 0.045, face - run - 0.068, lead)
  // Narrow turned mullions, a rail inside the curved display and the
  // landscape medallion on the fascia. No poster or people from the photo.
  for (const side of [-1, 1]) {
    k.at(0, 0, 0, turn * (0.5 + side * 0.25), () => {
      k.box(0, 1.759, radius + 0.214, 0.042, 2.542, 0.053, frame)
      k.box(0, 2.75, radius + 0.21, 0.068, 0.566, 0.064, frame)
    })
    k.at(0, 0, 0, turn * (0.5 + side * 0.344), () => {
      const fabric = side < 0 ? '#a3222c' : '#356074'
      k.box(0, 1.694, radius + 0.056, 0.38, 1.19, 0.072, fabric)
      for (const y of [1.377, 1.436, 1.935, 1.997]) panel(k, 0, y, radius + 0.103, 0.361, 0.022, '#f2ceaf')
      panel(k, -0.063, 1.694, radius + 0.109, 0.03, 1.19, '#c4a27d')
    })
  }
  k.at(0, 0, 0, turn / 2, () => {
    // The central light has two curved timber bars meeting in a point.
    for (const s of [-1, 1]) {
      k.rod(s * 0.382, 2.423, radius + 0.151, s * 0.273, 2.713, radius + 0.183, 0.025, frame, 6)
      k.rod(s * 0.273, 2.713, radius + 0.183, 0, 2.993, radius + 0.215, 0.025, frame, 6)
    }
    k.at(0, 0, radius - 0.19, 0, () => {
      pullover(k, -0.094, 2.134, '#2e4361', '#c6cfcd')
      folded(k, 0.056, 2)
      panel(k, 0.176, 1.821, 0.319, 0.107, 0.81, '#dd8c76')
    })
    k.ball(0, 3.485, radius + 0.254, 0.463, 0.164, 0.042, gilt)
    k.ball(-0.131, 3.459, radius + 0.276, 0.227, 0.087, 0.028, '#456049')
    k.ball(0.203, 3.477, radius + 0.277, 0.162, 0.074, 0.026, '#526a48')
    k.box(0, 3.446, radius + 0.304, 0.228, 0.083, 0.027, '#c98e5e')
    k.tri([-0.145, 3.488, radius + 0.325], [0.146, 3.488, radius + 0.325], [0, 3.556, radius + 0.325], frame)
  })
}

// Use the Green Street tangent as the long axis. The party line runs
// through the Sidney Street doorway. A single shop extends behind it.
function knitwear(k: Kit) {
  const maple = '#bd9060',
    linen = '#eedfc1',
    yarn = ['#a43a40', '#b78c89', '#668887', '#444f66', '#dfb983', '#dfd2b7']
  for (const y of [0.085, 3.006]) {
    k.box(7.175, y, -3.772, 14.49, 0.054, 7.7, y < 1 ? '#99775b' : linen)
    // Cover the narrow wedge behind the Sidney Street displays,
    // stopping at the separate stair to No. 48.
    const a: Point = [-0.07, y, -0.018],
      b: Point = [-0.671, y, -0.631],
      c: Point = [-0.324, y, -7.622],
      d: Point = [-0.07, y, -7.622]
    if (y < 1) sheet(k, d, c, b, a, '#99775b')
    else sheet(k, a, b, c, d, linen)
  }
  k.box(7.064, 1.546, -7.596, 14.775, 2.941, 0.079, linen)
  k.box(14.391, 1.546, -3.774, 0.057, 2.941, 7.698, linen)
  for (const x of [1.121, 4.12, 7.119, 10.118, 13.117])
    k.box(x, 2.935, -3.661, 0.149, 0.092, 5.584, 'light:#fff1d0')
  // Short rails, interrupted by a pair of folded knitwear tables and the till.
  for (let i = 0; i < 4; i++) {
    const x = 1.524 + i * 3.389
    k.box(x, 1.946, -7.113, 2.926, 0.056, 0.575, maple)
    for (const s of [-1, 1]) k.box(x + s * 1.43, 1.016, -7.106, 0.055, 1.816, 0.529, maple)
    for (let j = 0; j < 9; j++) {
      const u = x + (j - 4) * 0.304
      k.box(u, 1.836, -7.075, 0.022, 0.172, 0.024, iron)
      k.box(u, 1.342, -7.075, 0.28, 0.84, 0.356, yarn[(i + Math.floor(j / 2)) % yarn.length])
      k.box(u, 1.619, -6.886, 0.064, 0.083, 0.017, linen)
    }
  }
  for (const x of [2.467, 7.138, 11.394]) {
    k.box(x, 0.472, -2.087, 2.118, 0.72, 0.895, maple)
    k.box(x, 0.858, -2.087, 2.216, 0.054, 0.947, linen)
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 3 + (i % 3); j++)
        k.box(
          x + (i - 1.5) * 0.514,
          0.924 + j * 0.077,
          -2.084,
          0.477,
          0.075,
          0.622,
          yarn[(i + Math.floor(x) + Math.floor(j / 2)) % yarn.length]
        )
  }
  // A short double-sided rack faces the long aisle from Sidney Street.
  k.at(7.675, 0.112, -4.575, -Math.PI / 2, () => {
    k.box(0, 0.073, 0, 2.268, 0.146, 0.629, maple)
    k.box(0, 1.717, 0, 2.183, 0.036, 0.034, iron)
    for (const s of [-1, 1]) k.box(s * 1.076, 0.91, 0, 0.036, 1.653, 0.036, iron)
    for (let j = 0; j < 12; j++) {
      const x = (j - 5.5) * 0.171
      k.box(x, 1.628, 0, 0.026, 0.162, 0.042, iron)
      k.box(x, 1.059, 0, 0.152, 0.931, 0.463, yarn[Math.floor(j / 2)])
      panel(k, x, 1.354, 0.236, 0.052, 0.077, linen)
    }
  })
  k.at(11.811, 0.112, -4.697, -Math.PI / 2, () => counter(k, 2.296, polished, maple))
}

export function woollenMill(k: Kit, front: Wall, side: Wall, level: number) {
  const angle = yawOf(...front),
    turn = yawOf(...side) + 2 * Math.PI - angle,
    joint = yawOf(front[1], side[0]) - angle
  // Intersect the two straight runs behind the short OSM chamfer.
  // Set back equally from that intersection to locate the two tangents.
  const scale = length(front[1], side[0]) / Math.sin(turn)
  const setback = (radius - face) * Math.tan(turn / 2)
  const end = length(...front) + scale * Math.sin(turn - joint) - setback
  const start = setback - scale * Math.sin(joint)
  const foot = Math.min(wallFooting(...front, level, -0.16), wallFooting(...side, level, -0.16))
  k.at(front[0][0], level, front[0][1], angle, () => {
    upper(k, end)
    number48(k, foot)
    casework(k, 1.58, 3.642, foot, 0)
    doorway(k, 3.642, 5.88, foot)
    casework(k, 5.88, end, foot, 1)
    for (const x of [0.082, 1.58, end]) pilaster(k, x, foot)
    for (const x of [3.642, 5.88]) pilaster(k, x, foot, false)
    shopSign(k, 1.58, end)
    k.at(end, 0, face - radius, 0, () => bend(k, turn, foot))
  })
  k.at(side[0][0], level, side[0][1], angle + turn, () => {
    knitwear(k)
    const w = length(...side) - start
    k.at(start, 0, 0, 0, () => {
      upper(k, w, radius * turn)
      casework(k, 0, 5.424, foot, 2)
      casework(k, 5.424, 9.38, foot, 3)
      casework(k, 9.38, w, foot, 4)
      for (const x of [0, 5.424, w - 0.078]) pilaster(k, x, foot)
      pilaster(k, 9.38, foot, false)
      shopSign(k, 0, 5.424)
      shopSign(k, 5.424, w)
    })
  })
}
