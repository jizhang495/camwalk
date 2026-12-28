import type { Kit } from '../kit'
import { coat, soldiers, type Point } from '../regional/homeFinish'
import { panel, windowGlass } from '../wallPanel'
import { masonry, opening } from './botolphMasonry'
import type { BuildingDetail } from './types'

// T. G. Jackson's Downing Street range, Tennis Court Road corner and old court entrance.
// https://maa.cam.ac.uk/files/media/maa_photo_a_lorey_3.jpg
// https://www.artfund.org/explore/museums-and-galleries/university-museum-of-archaeology-and-anthropology
// https://whichmuseum.co.uk/museum/museum-of-archaeology-and-anthropology-cambridge-4224
// https://historicengland.org.uk/listing/the-list/list-entry/1120793
const brick = 'mixedStock:#efd4c6:#bea884:0.69',
  red = 'brick:#efa995',
  stone = 'portland:#ecd7b7',
  trim = '#ceba9b',
  shade = '#82715d'
const iron = 'metal:#3d3834',
  glass = 'glass:#52626d',
  sides = [-1, 1]

function light(k: Kit, x: number, lo: number, hi: number, w: number, n = 2) {
  const y = (lo + hi) / 2,
    h = hi - lo
  k.box(x, y, 0.045, w, h, 0.08, glass)
  for (let i = 0; i <= 2 * n; i++) {
    const u = x + w * (i / (2 * n) - 0.5)
    if (i % 2) k.box(u, y, 0.106, 0.026, h, 0.037, iron)
    else k.box(u, y, 0.113, 0.135, h + 0.14, 0.204, stone)
  }
  const rows = Math.round(h / 0.446)
  for (let i = 1; i < rows; i++) k.box(x, lo + (h * i) / rows, 0.112, w, 0.027, 0.042, iron)
  k.box(x, lo + h * 0.58, 0.129, w, 0.119, 0.206, trim)
  k.box(x, hi + 0.074, 0.107, w + 0.34, 0.169, 0.232, stone)
  k.box(x, lo - 0.072, 0.128, w + 0.31, 0.143, 0.308, trim)
}

function arch(k: Kit, x: number, y: number, r: number, fill: string) {
  for (let i = 0; i < 13; i++) {
    const a = ((i + 0.5) * Math.PI) / 13
    const point = (v: number): [number, number, number] => [x + r * Math.cos(v), y + r * Math.sin(v), 0.116]
    k.tri([x, y, 0.116], point((i * Math.PI) / 13), point(((i + 1) * Math.PI) / 13), fill)
    const key = i % 3 === 0
    k.box(
      x + (r + 0.124) * Math.cos(a),
      y + (r + 0.124) * Math.sin(a),
      0.126,
      key ? 0.374 : 0.275,
      (r + 0.13) * 0.244,
      key ? 0.366 : 0.257,
      key ? stone : red,
      0,
      0,
      a
    )
    if (i % 2 === 0 && fill.startsWith('glass:'))
      k.rod(x, y, 0.138, x + r * 0.99 * Math.cos(a), y + r * 0.99 * Math.sin(a), 0.138, 0.019, iron)
  }
}

function roundWindow(k: Kit, x: number, y: number, r: number) {
  for (const [s, z, color] of [
    [1.29, 0.123, shade],
    [1.19, 0.18, stone],
    [1, 0.241, glass],
    [0.47, 0.275, iron],
  ] as const)
    k.cyl(x, y, z, r * s, r * s, 0.087, color, 32, Math.PI / 2)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6,
      c = Math.cos(a),
      s = Math.sin(a)
    k.rod(x, y, 0.295, x + r * c, y + r * s, 0.295, 0.024, iron)
    k.ball(x + r * 1.19 * c, y + r * 1.19 * s, 0.24, 0.094, 0.094, 0.081, trim)
  }
}

function gable(k: Kit, x: number, h: number, w: number) {
  const steps = [
    [0.5, 0],
    [0.44, 0.63],
    [0.29, 1.33],
    [0.25, 1.86],
    [0.24, 2.09],
    [0.17, 2.19],
    [0.12, 2.73],
    [0.067, 3.09],
    [0, 3.24],
  ]
  for (const s of sides)
    for (let i = 1; i < steps.length; i++) {
      const [a, b] = steps[i - 1],
        [c, d] = steps[i]
      k.tri([x, h, 0.047], [x + s * w * a, h + b, 0.047], [x + s * w * c, h + d, 0.047], brick)
      k.box(
        x + (s * w * (a + c)) / 2,
        h + (b + d) / 2,
        -0.072,
        Math.hypot(w * (a - c), d - b) + 0.085,
        0.164,
        0.516,
        trim,
        0,
        0,
        Math.atan2(d - b, s * w * (c - a))
      )
    }
  k.box(x, h + 1.3, 0.112, 0.157, 0.97, 0.138, red)
  k.ball(x, h + 3.33, 0, 0.159, 0.186, 0.159, stone)
  k.rod(x, h + 3.33, 0, x, h + 4.09, 0, 0.027, iron)
  k.box(x + 0.194, h + 3.92, 0, 0.417, 0.176, 0.046, iron)
}

function corner(k: Kit, h: number) {
  for (const s of sides) {
    for (const lo of [5.79, 10.37]) light(k, s * 5.292, lo, lo + 2.94, 0.776, 1)
    for (let i = 0; i < 17; i++)
      k.box(s * 6.12, 4.76 + i * 0.572, 0.044, i % 2 ? 0.403 : 0.574, 0.565, 0.131, stone)
    k.tri([s * 6.3, h, 0.02], [0, h, 0.02], [0, h + 4.58, 0.02], brick)
    k.box(s * 3.15, h + 2.29, 0, 7.853, 0.152, 0.362, trim, 0, 0, -s * 0.629)
  }
  for (const i of [-1, 0, 1]) {
    const x = i * 2.79
    k.box(x, 2.092, 0.061, 1.716, 2.24, 0.106, 'glass:#919599')
    arch(k, x, 3.21, 0.858, 'glass:#919599')
    for (const j of [-1, 0, 1]) k.box(x + j * 0.424, 2.094, 0.14, 0.034, 2.235, 0.055, iron)
    for (let j = 1; j <= 4; j++) k.box(x, 0.97 + j * 0.56, 0.141, 1.702, 0.038, 0.057, iron)
    k.box(x, 0.887, 0.094, 1.928, 0.186, 0.342, trim)
    for (const lo of [5.49, 10.37]) {
      light(k, x, lo, lo + 3.43, 1.958)
      for (let j = -2; j <= 2; j++) {
        const u = x + j * 0.373
        k.cyl(u, lo - 0.432, 0.216, 0.066, 0.066, 0.627, trim, 8)
        k.ball(u, lo - 0.497, 0.216, 0.114, 0.155, 0.111, stone)
      }
      k.box(x, lo - 0.779, 0.163, 2.79, 0.172, 0.435, trim)
    }
    light(k, x, 14.729, 16.42, 1.791, 3)
    arch(k, x, 16.53, 0.432, glass)
  }
  for (const j of [-1.5, -0.5, 0.5, 1.5]) {
    const x = j * 2.79
    k.box(x, 2.23, 0.142, 0.822, 4.46, 0.41, red)
    for (const y of [1.41, 2.71, 3.69]) k.box(x, y, 0.153, 0.835, 0.232, 0.421, shade)
    k.box(x, 9.47, 0.21, 0.517, 9.99, 0.577, stone)
    k.cyl(x, 16.06, 0.247, 0.205, 0.205, 2.929, stone)
    for (const y of [4.48, 9.41, 9.67, 14.26, 14.59, 17.45]) k.box(x, y, 0.251, 0.783, 0.183, 0.674, trim)
  }
  k.box(0, 17.56, 0.087, 9.246, 0.314, 0.54, stone)
  k.box(0, 16.071, -0.12, 8.81, 2.958, 0.289, brick)
  k.tri([-1.686, 19.628, 0.048], [0, 20.294, 0.048], [1.686, 19.628, 0.048], stone)
  k.box(0, 18.635, -0.077, 3.34, 2.061, 0.328, stone)
  roundWindow(k, 0, 18.67, 0.719)
  for (const s of sides) {
    k.box(s * 1.475, 18.69, 0.132, 0.32, 2.162, 0.442, stone)
    k.box(s * 0.797, 19.952, 0.074, 1.785, 0.19, 0.497, trim, 0, 0, -s * 0.346)
  }
  k.cyl(0, 20.674, 0.061, 0.034, 0.192, 1.09, stone, 8)
}

// The relieving arches spring above the continuous stone string. Rotate
// the shared brick courses through the fan to keep the joints radial.
function relievingArch(k: Kit, x: number, w: number) {
  const bond = coat('gault:#a77e5b:#bfa580:0.75')
  const point = (i: number, outer: number): Point => {
    const t = i / 4 - 1
    return [x + t * (w / 2 + 0.06 * outer), 4.24 + 0.19 * (1 - t * t) + 0.21 * outer, 0.013]
  }
  for (let i = 0; i < 8; i++)
    soldiers(
      k,
      [point(i, 0), point(i + 1, 0), point(i + 1, 1), point(i, 1)],
      bond,
      0.21,
      (i * w) / 8,
      ((i + 1) * w) / 8
    )
}

// Jewell, Downing Street, May 2014. The opening next to the public
// entrance has two lights. A separate small window sits beyond its drain.
function gallery(k: Kit, door: number, w: number) {
  const left = -w / 2 + 0.04,
    right = door - 1.29,
    mid = (left + right) / 2,
    span = right - left
  const recess = 0.18
  const bays = [
    { x: door - 2.91, n: 2 },
    { x: door - 4.93, n: 1 },
  ]
  for (let i = 1; i <= 3; i++) for (const s of sides) bays.push({ x: door - i * 7.59 + (s - 1) * 1.944, n: 3 })

  const holes = bays.map(({ x, n }) =>
    opening(x - mid, 0.718 * n - 0.103, n === 1 ? 1.98 : 1.25, n === 1 ? 2.98 : 3.945, 0.163)
  )
  k.at(mid, 0, recess, 0, () => {
    masonry(k, span, 0.44, 4.17, brick, holes, '#a18e70')
    k.box(-span / 2, 2.3, -recess / 2, 0.052, 3.74, recess - 0.012, brick)
    for (const [i, { x, w, sill, head, depth }] of holes.entries()) {
      const h = head - sill,
        y = (sill + head) / 2,
        n = bays[i].n,
        rail = n === 1 ? y : sill + h * 0.575
      // Four lower panes, three upper. Pale reflections run down only
      // some lights, leaving the bars legible in the darker ones too.
      for (let j = 0; j < n; j++) {
        const u = x + (j - (n - 1) / 2) * 0.718
        const reflected = n > 1 && (i + j) % 3 === 0
        windowGlass(
          k,
          u,
          (sill + rail) / 2,
          -depth,
          0.615,
          rail - sill,
          0,
          true,
          reflected ? 'glass:#8e9898' : 'glass:#655f55'
        )
        windowGlass(
          k,
          u,
          (rail + head) / 2,
          -depth,
          0.615,
          head - rail,
          0,
          false,
          reflected ? 'glass:#909ea2' : 'glass:#495154'
        )
        k.box(u, y, -0.126, 0.031, h, 0.036, iron)
        for (const s of sides) panel(k, u + s * 0.29, y, -0.147, 0.034, h, iron)
        // Each projecting, weathered ledge stops at the stone mullion.
        if (n > 1) {
          k.box(u, rail - 0.014, -0.054, 0.603, 0.092, 0.212, stone)
          k.box(u, rail + 0.035, -0.033, 0.608, 0.045, 0.235, '#dcc496', 0.119)
        }
      }
      if (n === 1) panel(k, x, y, -0.116, w, 0.035, iron)
      else
        for (const [lo, hi, count] of [
          [sill, rail, 4],
          [rail, head, 3],
        ])
          for (let j = 1; j < count; j++) panel(k, x, lo + ((hi - lo) * j) / count, -0.116, w, 0.029, iron)
      for (let j = 0; j <= n; j++) {
        const u = x + (j - n / 2) * 0.718
        k.box(u, y, -0.08, 0.123, h, 0.18, 'portland:#e6cba7')
        k.box(u, y, 0.016, 0.079, h, 0.037, '#ddc496')
      }
      if (n > 1)
        for (const s of sides) panel(k, x + s * (w / 2 + 0.336), rail, 0.009, 0.514, 0.287, 'portland:#bfa37e')
      k.box(x, head + 0.084, -0.066, w + 0.363, 0.168, 0.195, 'portland:#bda480')
      k.box(x, sill - 0.083, -0.072, w + 0.37, 0.166, 0.21, stone)
      k.box(x, sill - 0.012, -0.038, w + 0.129, 0.05, 0.181, '#ddc496', 0.145)
    }
  })
  for (const { x, n } of bays) if (n > 1) relievingArch(k, x, n * 0.718 + 0.25)
  k.box(mid, 4.174, 0.128, span, 0.126, 0.318, stone)
  k.box(mid, 0.206, 0.114, span, 0.559, 0.259, 'mixedStock:#e8decb:#c7b38f:0.7')
  k.box(mid, 0.491, 0.128, span, 0.129, 0.335, 'portland:#bfaa87')
  for (const [i, { x, n }] of bays.entries()) {
    if (n === 1) continue
    const vent = x - 0.16
    panel(k, vent, 0.32, 0.251, 0.283, 0.145, '#ad6849')
    for (const s of sides) panel(k, vent + s * 0.06, 0.32, 0.26, 0.077, 0.1, '#312a24')
    if (n === 3) {
      // One grille just below the sill, the next above the arch.
      const low = i % 2 === 0
      const u = low ? x : x - 0.68,
        y = low ? 0.814 : 5.287,
        z = low ? recess + 0.011 : 0.011
      panel(k, u, y, z, 0.436, 0.306, '#342f28')
      for (let j = -2; j <= 2; j++) {
        panel(k, u, y + j * 0.056, z + 0.009, 0.427, 0.017, '#655342')
        panel(k, u + j * 0.081, y, z + 0.014, 0.012, 0.296, '#766550')
      }
    }
  }
}

function rainwaterPipe(k: Kit, x: number, upper = x) {
  const pipe = 'enamel:#824938'
  // Keep the upper pipe in the pier above the offset entrance bay.
  k.cyl(upper, 10.068, 0.311, 0.068, 0.068, 8.884, pipe, 8)
  k.rod(upper, 5.638, 0.311, x, 5.01, 0.311, 0.068, pipe)
  k.cyl(x, 2.859, 0.311, 0.068, 0.068, 4.362, pipe, 8)
  k.rod(x, 0.695, 0.311, x, 0.499, 0.422, 0.068, pipe, 8)
  k.cyl(x, 0.244, 0.422, 0.068, 0.068, 0.524, pipe, 8)
  for (const y of [0.727, 2.166, 3.631, 6.568, 9.498, 12.428]) {
    const u = y < 5 ? x : upper
    k.box(u, y, 0.173, 0.231, 0.037, 0.305, pipe)
    k.cyl(u, y, 0.311, 0.089, 0.089, 0.071, 'enamel:#915742', 8)
  }
}

// A light metal directory and a small original ceramic motif. The
// exhibition poster photographed in 2014 was temporary.
function directory(k: Kit) {
  const paper = '#f7f4ec',
    ink = '#3c3840',
    style = { border: false, weight: 600, pixelsPerMetre: 540 }
  k.box(0, 1.079, 0, 1.036, 2.158, 0.189, 'metal:#b7aca0')
  for (const y of [0.32, 0.758]) k.box(0, y, 0.096, 0.986, 0.428, 0.015, '#e0cfb3')
  k.box(0, 1.333, 0.097, 0.986, 0.694, 0.019, paper)
  k.box(0, 1.921, 0.097, 0.986, 0.446, 0.019, paper)
  // Full-width opaque strips preserve the thin strokes in lower mip levels.
  k.sign(0, 2.045, 0.114, 0.986, 0.198, 'maa', paper, ink, 0, style)
  k.sign(0, 1.884, 0.114, 0.986, 0.124, 'Museum of Archaeology', paper, ink, 0, style)
  k.sign(0, 1.76, 0.114, 0.986, 0.124, 'and Anthropology', paper, ink, 0, style)
  panel(k, -0.19, 1.333, 0.115, 0.51, 0.592, ink)
  const clay = '#bf6040'
  panel(k, -0.19, 1.509, 0.122, 0.199, 0.035, clay)
  for (const s of sides) {
    const edge: Point = [-0.19 + s * 0.17, 1.374, 0.122]
    const foot: Point = [-0.19, 1.122, 0.122]
    k.tri(s < 0 ? edge : foot, s < 0 ? foot : edge, [-0.19, 1.527, 0.122], clay)
    panel(k, 0.232, 1.333 + s * 0.06, 0.116, 0.266, 0.017, '#897e73')
  }
  panel(k, -0.19, 1.356, 0.129, 0.305, 0.028, '#efd598')
}

function street(k: Kit, w: number, h: number) {
  const door = w / 2 - 14.2
  k.at(w / 2 - 6.355, 0, 0, 0, () => corner(k, h))
  for (let i = 0; i < 4; i++) {
    const x = door - 1.944 - 7.59 * i
    if (i < 3) gable(k, x, h, 7.4)
    for (const s of sides) {
      const u = x + s * 1.944
      light(k, x + s * 1.001, 11.041, 14.1, 1.768)
      light(k, u, 5.845, 9.13, 1.892)
    }
    rainwaterPipe(k, i === 0 ? door - 4.125 : x - 3.651, x - 3.651)
    for (const y of [9.906, 14.492]) k.box(x, y, 0.061, 7.589, 0.124, 0.243, trim)
  }
  gallery(k, door, w)
  // n1958632378, main Downing Street doors, shown closed.
  k.box(door, 1.952, 0.049, 2.194, 3.904, 0.071, '#734527')
  for (const s of sides) {
    const u = door + s * 1.245
    k.box(u, 2.034, 0.174, 0.346, 4.068, 0.459, '#f5dfb8')
    k.box(u, 0.31, 0.203, 0.409, 0.624, 0.483, '#e0cfae')
    k.box(u, 0.643, 0.339, 0.396, 0.058, 0.206, '#e3ccab', 0.183)
    k.box(u, 3.657, 0.336, 0.37, 0.069, 0.237, '#f0dcba')
    k.box(u, 3.787, 0.4, 0.344, 0.251, 0.126, '#ebdab9', 0.446)
    k.box(u, 3.915, 0.376, 0.383, 0.099, 0.293, '#f5dfb8')
    k.box(door + s * 1.074, 1.931, 0.133, 0.095, 3.862, 0.2, '#bfaa8c')
    for (let j = 0; j < 4; j++) {
      const x = door + s * 0.525,
        y = 0.531 + j * 0.947
      k.box(x, y, 0.096, 0.879, 0.812, 0.043, '#ab6941')
      panel(k, x, y, 0.126, 0.79, 0.729, '#9d5c2a')
    }
    k.box(door + s * 0.087, 1.15, 0.141, 0.047, 0.238, 0.059, 'metal:#c9ac71')
  }
  k.box(door, 4.094, 0.183, 2.868, 0.413, 0.465, '#f5dfb8')
  k.box(door, 4.377, 0.221, 3.156, 0.163, 0.578, '#d8c8ae')
  k.at(door - 2.88, 0, 2.14, 0, () => directory(k))
  k.box(door + 8.18, 0.246, 2.42, 11.896, 0.476, 0.414, brick)
  k.box(door + 8.18, 0.497, 2.42, 11.969, 0.11, 0.493, shade)
  for (const s of sides) k.box(door + 3.19, 0.237, 1.419 + s * 0.704, 0.42, 0.427, 0.099, '#d8d3c5')
  for (let i = -3; i <= 3; i++) k.box(door + 3.19 + i * 0.066, 0.48, 1.419, 0.06, 0.077, 1.681, '#814328')
  for (const s of sides) k.box(door + 11.99 + s * 0.954, 0.568, 2.79, 0.12, 1.136, 0.118, shade)
  k.sign(door + 11.99, 1.019, 2.876, 2.738, 0.326, 'TENNIS COURT ROAD', '#efe9d9', '#493939')
}

// The original court doorway lies across the diagonal cut between the wings.
function courtDoor(k: Kit) {
  k.box(0, 1.065, 0.098, 1.456, 2.13, 0.142, '#6c452a')
  arch(k, 0, 2.13, 0.728, '#6c452a')
  for (const s of sides) {
    k.cyl(s * 0.905, 1.572, 0.236, 0.122, 0.122, 2.389, stone)
    k.box(s * 0.905, 0.215, 0.221, 0.375, 0.43, 0.423, stone)
    k.box(s * 0.905, 2.79, 0.222, 0.353, 0.19, 0.399, trim)
    for (const y of [0.546, 1.918]) k.box(s * 0.452, y, 0.183, 0.552, 0.049, 0.036, iron)
    k.ball(s * 0.093, 1.238, 0.218, 0.057, 0.057, 0.047, iron)
  }
  k.box(0, 3.339, 0.137, 2.215, 0.891, 0.436, stone)
  for (const y of [2.943, 3.355, 3.793]) k.box(0, y, 0.21, 2.318, 0.092, 0.479, trim)
  k.sign(0, 3.151, 0.37, 1.651, 0.274, 'M U S E U M', '#bea889', '#67513f')
  k.sign(0, 3.56, 0.37, 2.032, 0.312, 'ARCHAEOLOGY AND ANTHROPOLOGY', '#d9cdb6', '#67513f')
}

export default {
  id: 'w28343062',
  name: 'Museum of Archaeology and Anthropology',
  view: [208.8, 125.7, 229.6, 131.7, 10.45],
  wall: brick,
  roof: 'slate:#d7b7ad',
  facade(k, { w, h, x, z }) {
    if (w > 40) street(k, w, h)
    else if (x < 241 && w < 2) {
      courtDoor(k)
      for (const lo of [7.264, 11.038]) light(k, 0, lo, lo + 2.781, 1.463)
    } else if (x > 254 && z > 125) {
      if (w > 5) {
        gable(k, 0, h, w)
        for (const s of sides)
          for (const lo of [1.053, 5.519, 10.765]) light(k, s * 1.132, lo, lo + 3.093, 1.437)
      } else {
        for (const lo of [1.685, 6.358, 10.915]) light(k, 0, lo, lo + 2.566, Math.min(w - 0.433, 1.963))
      }
      for (const y of [4.43, 9.852, h - 0.179]) k.box(0, y, 0.042, w, 0.169, 0.235, stone)
    } else if (x < 250 && z < 160 && w > 4) {
      const n = Math.floor(w / 3.56)
      for (let i = 0; i < n; i++) {
        const u = w * ((i + 0.5) / n - 0.5)
        if (w > 35 && i > 0 && i < 4) {
          k.box(u, 1.644, 0.056, 2.274, 2.751, 0.092, '#544438')
          arch(k, u, 3.018, 1.137, '#544438')
          roundWindow(k, u, 8.112, 1.23)
          k.box(u, 10.071, 0.169, 2.996, 0.172, 0.379, stone)
        } else {
          light(k, u, 1.04, 3.985, 1.884)
          for (const lo of [5.82, 10.69]) light(k, u, lo, lo + 3.071, 1.865)
        }
      }
      for (const y of [4.43, 9.852, h - 0.179]) k.box(0, y, 0.052, w, 0.162, 0.265, trim)
    }
    return true
  },
  extra(k, _, h) {
    // Lead-clad stair turret at the inside corner of the court.
    k.cyl(240.115, h - 0.036, 138.962, 2.25, 2.25, 0.415, trim, 8)
    k.cyl(240.115, h + 1.792, 138.962, 0.052, 2.372, 3.49, 'metal:#858990', 8)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      k.rod(
        240.115,
        h + 3.551,
        138.962,
        240.115 + 2.376 * Math.cos(a),
        h + 0.059,
        138.962 + 2.376 * Math.sin(a),
        0.036,
        iron
      )
    }
    k.ball(240.115, h + 3.613, 138.962, 0.114, 0.163, 0.114, iron)
  },
} satisfies BuildingDetail
