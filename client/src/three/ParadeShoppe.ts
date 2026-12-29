import { sashWindow } from './blocks/sashWindow'
import type { Kit } from './kit'
import { bar, bevel, ellipse, panel, quad, strip } from './regional/millPanels'

// 12 King's Parade. Whn64, 30 Sep 2023 (parade-photo/13.jpg). Local x runs
// from Campkins to the party wall with the Fudge Kitchen. The door to the
// flats occupies the first fifth of this section, under the same fascia.
const cream = '#f2efe6',
  black = 'enamel:#252429',
  scarlet = '#b81934',
  brass = 'metal:#b28b57',
  iron = 'metal:#373439'

function upper(k: Kit, w: number) {
  // Continue the render, sash levels and eaves of 12A across the split.
  const x = 0.586 * w,
    span = 1.081,
    l = x - span / 2,
    r = x + span / 2
  const render = (a: number, b: number, low: number, high: number) =>
    bar(k, (a + b) / 2, (low + high) / 2, 0.138, b - a, high - low, 0.146, '#eae3da')
  render(0, l, 3.8, 10.8)
  render(r, w, 3.8, 10.8)
  render(l, r, 3.8, 4.41)
  render(l, r, 6.66, 8.08)
  render(l, r, 10.36, 10.8)
  for (const [a, b] of [
    [4.41, 6.66],
    [8.08, 10.36],
  ]) {
    sashWindow(k, x, (a + b) / 2, 0.029, span, b - a, 4, cream)
    for (const side of [-1, 1])
      k.box(x + side * (span / 2 + 0.021), (a + b) / 2, 0.131, 0.052, b - a, 0.076, cream)
    k.box(x, a - 0.039, 0.142, span + 0.124, 0.078, 0.18, cream)
    k.box(x, b + 0.039, 0.134, span + 0.106, 0.078, 0.077, cream)
    k.box(x, b + 0.089, 0.132, span + 0.142, 0.036, 0.118, '#505158')
  }
  // Pale curtains at the edges of the lower bay. Retain the glass shader
  // across the folds and leave the upper blind to the shared sash shader.
  for (const [y, z] of [
    [4.998, 0.05],
    [6.072, 0.072],
  ])
    for (const side of [-1, 1]) {
      panel(k, x + side * 0.446, y, z, 0.086, 1.065, 'glass:#c1bcaf')
      panel(k, x + side * 0.429, y, z + 0.003, 0.019, 1.065, 'glass:#8f8e87')
    }
  k.box(w / 2, 10.713, 0.112, w, 0.175, 0.235, cream)
  k.box(w / 2, 10.81, 0.176, w, 0.061, 0.244, iron)

  const pipe = w * 0.25
  k.rod(pipe, 5.27, 0.198, pipe, 10.38, 0.198, 0.043, cream)
  k.rod(pipe, 5.27, 0.198, 0.201, 4.295, 0.198, 0.043, cream)
  k.rod(0.201, 4.295, 0.198, 0.201, 3.86, 0.198, 0.043, cream)
  for (const y of [5.33, 6.97, 8.8, 9.41, 9.95]) k.cyl(pipe, y, 0.198, 0.056, 0.056, 0.057, '#ded5c6', 8)
  for (const t of [0.103, 0.512, 0.87]) {
    const u = pipe + t * (0.201 - pipe),
      y = 5.27 - t * 0.975
    k.rod(u, y, 0.198, u - 0.028, y - 0.032, 0.198, 0.055, '#ded5c6')
  }
  bar(k, pipe, 10.479, 0.29, 0.239, 0.204, 0.16, cream)
  bar(k, pipe, 10.579, 0.306, 0.273, 0.031, 0.182, cream)
  const alarm = x + 0.801
  bar(k, alarm, 5.19, 0.268, 0.24, 0.271, 0.141, '#dfd5bb')
  bar(k, alarm, 5.043, 0.246, 0.201, 0.032, 0.119, '#65594c')
  k.tri([alarm - 0.131, 5.324, 0.268], [alarm + 0.131, 5.324, 0.268], [alarm, 5.426, 0.268], '#dfd5bb')
  ellipse(k, alarm - 0.049, 5.263, 0.273, 0.024, 0.024, '#9b3226', 8)
}

function flats(k: Kit, w: number) {
  const x = w / 2
  bar(k, x, 1.52, 0.102, w, 3.04, 0.117, cream)
  for (const side of [-1, 1]) {
    bar(k, x + side * (x - 0.025), 1.52, 0.211, 0.05, 3.04, 0.155, cream)
    for (const [y, h] of [
      [0.592, 0.939],
      [2.051, 0.816],
    ]) {
      const u = x + side * 0.187
      bevel(k, u, y, 0.129, 0.265, h, 0.031, 0.027, '#d9d4cc')
      panel(k, u, y, 0.104, 0.203, h - 0.062, '#efece6')
    }
  }
  bevel(k, x, 1.331, 0.135, 0.635, 0.239, 0.027, 0.033, '#d9d4cc')
  bar(k, x, 1.539, 0.124, 0.297, 0.096, 0.026, brass)
  panel(k, x, 1.539, 0.128, 0.245, 0.039, '#554136')
  bar(k, x, 1.894, 0.151, 0.111, 0.439, 0.052, brass)
  for (let i = 0; i < 4; i++) ellipse(k, x, 1.752 + 0.074 * i, 0.157, 0.019, 0.015, cream, 8)
  k.ball(w - 0.089, 1.168, 0.144, 0.037, 0.037, 0.052, brass)
  k.sign(x, 2.522, 0.141, 0.15, 0.117, '12', 'transparent', '#252329', 0, { height: 1 })

  // A diamond and two inward-facing half circles across the fanlight.
  bar(k, x, 2.836, 0.143, w - 0.091, 0.314, 0.053, 'glass:#282732')
  for (const y of [2.625, 3.011]) bar(k, x, y, 0.213, w - 0.088, 0.089, 0.123, cream)
  for (const side of [-1, 1]) {
    const u = x + side * 0.127,
      end = x + side * (x - 0.067)
    for (const dy of [-0.16, 0.16]) k.rod(x, 2.836 + dy, 0.171, u, 2.836, 0.171, 0.017, cream, 6)
    bar(k, (u + end - side * 0.103) / 2, 2.836, 0.182, Math.abs(end - u) - 0.101, 0.031, 0.036, cream)
    const px = (a: number) => end - side * 0.103 * Math.cos(a)
    const py = (a: number) => 2.836 + 0.162 * Math.sin(a)
    for (let i = -4; i < 4; i++) {
      const a = (i * Math.PI) / 8,
        b = ((i + 1) * Math.PI) / 8
      strip(k, px(a), py(a), px(b), py(b), 0.181, 0.034, cream)
    }
  }
}

// Souvenirs on the left of the original case. Keep the flag stripes and
// printed details on the same sheet of opaque triangles as the cards.
function flag(k: Kit, x: number, y: number, z: number, angle: number) {
  const c = Math.cos(angle),
    s = Math.sin(angle)
  const point = (u: number, v: number, d = 0): [number, number, number] => [
    x + u * c - v * s,
    y + u * s + v * c,
    z + d,
  ]
  const band = (w: number, h: number, d: number, tint: string) =>
    quad(k, point(-w, -h, d), point(w, -h, d), point(w, h, d), point(-w, h, d), tint)
  const tip = point(0.18, 0.118)
  k.rod(x - 0.113, 1.384, z, tip[0], tip[1], z, 0.006, '#c2a477', 6)
  band(0.18, 0.108, 0, '#24395b')
  for (const side of [-1, 1]) {
    const [a, b] = point(-0.172, -side * 0.098),
      [u, v] = point(0.172, side * 0.098)
    strip(k, a, b, u, v, z + 0.002, 0.026, cream)
    strip(k, a, b, u, v, z + 0.004, 0.013, scarlet)
  }
  for (const [d, width, colour] of [
    [0.006, 0.051, cream],
    [0.008, 0.031, scarlet],
  ] as const) {
    band(width / 2, 0.108, d, colour)
    band(0.18, width / 2, d, colour)
  }
}

// Packs of landscape cards, with the same skyline on the returns inside.
function postcards(k: Kit, x: number, y: number, z: number, i: number, tint: string) {
  bar(k, x, y + 0.086, z, 0.228, 0.172, 0.068, cream)
  panel(k, x, y + 0.086, z + 0.003, 0.209, 0.153, i % 2 ? '#b1c3c6' : '#e7c4a1')
  panel(k, x, y + 0.041, z + 0.006, 0.209, 0.063, tint)
  for (const dx of [-0.042, 0.053]) panel(k, x + dx, y + 0.088, z + 0.008, 0.023, 0.052, tint)
}

function display(k: Kit, left: number, right: number) {
  const x = (right + left) / 2,
    w = right - left
  for (const side of [-1, 1]) bar(k, x + side * (w / 2 - 0.023), 1.429, 0.205, 0.046, 1.84, 0.169, '#342c29')
  bar(k, x, 0.271, 0.305, w, 0.542, 0.32, black)
  bar(k, x, 0.554, 0.342, w, 0.058, 0.118, iron)
  bar(k, x, 2.686, 0.291, w, 0.724, 0.305, black)
  bar(k, x, 2.673, 0.301, w - 0.089, 0.528, 0.018, '#e1dfca')
  // Use two opaque cream strips so mip filtering also preserves the thin
  // strokes of the serif letters when the complete block is in view.
  for (const [y, copy] of [
    [2.805, 'SOUVENIRS · GUIDE BOOKS'],
    [2.541, 'POSTCARDS'],
  ] as const)
    k.sign(x, y, 0.308, w - 0.089, 0.264, copy, '#dedfca', '#132a23', 0, { height: 0.605, border: false })

  // Only parts of the shelves are visible past the temporary 2023 ads.
  // Estimate the stock behind them from the two lines on the transom.
  const paper = ['#b16447', '#66858c', '#9d4743', '#798e74', '#c49857']
  bar(k, left + 0.551, 1.657, 0.186, 0.028, 1.358, 0.144, '#695544')
  for (const [j, shelf] of [0.592, 1.019, 1.448, 1.899].entries()) {
    const start = j > 1 ? left + 0.54 : left + 0.03,
      count = j > 1 ? 5 : 7,
      step = (right - 0.036 - start) / count
    bar(k, (start + right) / 2, shelf - 0.021, 0.248, right - start, 0.042, 0.215, '#695544')
    bar(k, (start + right) / 2, shelf - 0.01, 0.253, right - start, 0.011, 0.012, '#ceb994')
    for (let i = 0; i < count; i++) {
      const u = start + step * (i + 0.5),
        tint = paper[(i + 2 * j) % paper.length]
      if (j === 1 && i < 3) {
        k.cyl(u, shelf + 0.076, 0.151, 0.079, 0.07, 0.152, cream, 8)
        k.cyl(u, shelf + 0.153, 0.151, 0.068, 0.068, 0.006, '#827163', 8)
        ellipse(k, u, shelf + 0.078, 0.228, 0.034, 0.034, tint, 8)
      } else if (j === 2) {
        postcards(k, u, shelf, 0.214, i, tint)
      } else {
        const h = (i + j) % 3 ? 0.277 : 0.318
        bar(k, u, shelf + h / 2, 0.226, 0.203, h, 0.114, tint)
        panel(k, u, shelf + h - 0.049, 0.229, 0.168, 0.032, cream)
        panel(k, u, shelf + 0.103, 0.229, 0.139, 0.117, i % 2 ? '#394951' : '#c9b79b')
      }
    }
  }
  flag(k, left + 0.221, 2.093, 0.121, 0.756)
  flag(k, left + 0.296, 1.965, 0.171, 1.167)
  flag(k, left + 0.237, 1.831, 0.208, 0.973)
  bar(k, left + 0.151, 1.265, 0.251, 0.302, 0.035, 0.219, '#695544')
  bar(k, left + 0.153, 1.372, 0.251, 0.222, 0.184, 0.219, '#344653')
  bar(k, left + 0.153, 1.463, 0.256, 0.239, 0.019, 0.206, '#9a896d')
  bar(k, x, 1.443, 0.293, w, 1.783, 0.008, 'plateGlass:#abc1c6')
  bar(k, x, 2.337, 0.331, w, 0.043, 0.081, iron)
}

function shopDoor(k: Kit, l: number, r: number) {
  const x = (l + r) / 2,
    w = r - l
  bar(k, x, 0.606, 0.098, w, 1.212, 0.107, black)
  bar(k, x, 2.713, 0.098, w, 0.654, 0.107, black)
  for (const u of [l + 0.061, r - 0.061]) bar(k, u, 1.799, 0.098, 0.122, 1.174, 0.107, black)
  for (const u of [l + 0.029, r - 0.029]) bar(k, u, 1.52, 0.263, 0.058, 3.04, 0.194, black)
  bar(k, x, 1.799, 0.088, w - 0.24, 1.174, 0.008, 'plateGlass:#abc1c6')
  bar(k, l + 0.084, 1.497, 0.006, 0.067, 0.357, 0.058, brass)
  bevel(k, x, 1.801, 0.124, w - 0.204, 1.202, 0.021, 0.029, 'metal:#625d55')
  bevel(k, x, 0.626, 0.135, w - 0.222, 0.894, 0.031, 0.037, 'metal:#736d5e')
  panel(k, x, 0.626, 0.105, w - 0.283, 0.832, '#403839')
  bar(k, l + 0.084, 1.497, 0.154, 0.067, 0.357, 0.058, 'metal:#d4ac6b')
  k.cyl(l + 0.086, 1.754, 0.141, 0.023, 0.023, 0.087, brass, 8, Math.PI / 2)
  bar(k, x, 2.766, 0.245, w - 0.104, 0.557, 0.158, black)
  for (const y of [2.531, 2.974]) bar(k, x, y, 0.263, w - 0.101, 0.029, 0.046, iron)
  k.sign(x, 2.752, 0.252, w - 0.134, 0.324, 'VAPES', '#1b1a1e', '#ed415c', 0, {
    font: 'Rockwell,Georgia,serif',
    weight: 900,
    height: 0.96,
    border: false,
  })
}

function pilaster(k: Kit, x: number, w: number) {
  bar(k, x, 1.52, 0.285, w, 3.04, 0.295, black)
  bar(k, x, 0.188, 0.344, w, 0.376, 0.163, iron)
  for (const y of [0.382, 2.355]) bar(k, x, y, 0.359, w - 0.014, 0.059, 0.091, black)
  // The worn gilt relief survives between the shop door and No. 11.
  const inset = '#775439',
    gilt = '#c49861'
  bar(k, x, 1.261, 0.299, 0.239, 1.698, 0.025, inset)
  ellipse(k, x, 2.104, 0.301, 0.119, 0.168, inset, 16)
  for (const side of [-1, 1]) bar(k, x + side * 0.116, 1.259, 0.319, 0.016, 1.693, 0.033, brass)
  for (let i = 0; i < 5; i++) {
    const level = 0.602 + i * 0.365
    ellipse(k, x, level, 0.304, 0.114, 0.192, gilt, 16)
    ellipse(k, x, level, 0.307, 0.091, 0.169, inset, 16)
    ellipse(k, x, level, 0.311, 0.073, 0.129, gilt, 4)
    ellipse(k, x, level, 0.314, 0.048, 0.092, inset, 4)
    k.cyl(x, level, 0.317, 0.032, 0.032, 0.037, brass, 8, Math.PI / 2)
  }
  bar(k, x, 2.661, 0.315, 0.224, 0.479, 0.046, inset)
  bevel(k, x, 2.635, 0.337, 0.221, 0.39, 0.02, 0.022, brass)
  ellipse(k, x, 2.865, 0.323, 0.116, 0.119, gilt, 16)
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3
    ellipse(k, x + Math.cos(a) * 0.063, 2.865 + Math.sin(a) * 0.063, 0.327, 0.031, 0.031, inset, 8)
  }
}

function fascia(k: Kit, w: number) {
  const x = w / 2
  bar(k, x, 3.456, 0.303, w, 0.842, 0.314, black)
  bar(k, x, 3.076, 0.346, w, 0.068, 0.176, iron)
  bar(k, x, 3.086, 0.357, w, 0.028, 0.026, scarlet)
  bar(k, x, 3.734, 0.326, w, 0.129, 0.035, '#79152a')
  for (let i = 0; i < 32; i++) bar(k, ((i + 0.5) * w) / 32, 3.745, 0.341, 0.099, 0.107, 0.047, '#951c2d')
  bar(k, x, 3.872, 0.369, w, 0.157, 0.397, black)
  bar(k, x, 3.998, 0.375, w, 0.099, 0.431, iron)
  bar(k, x, 4.094, 0.262, w, 0.113, 0.147, black)
  k.sign(w * 0.457, 3.381, 0.313, w * 0.466, 0.391, 'The Parade Shoppe', 'transparent', '#f5d779', 0, {
    font: '"Brush Script MT",Georgia,serif',
    raised: true,
    height: 0.91,
    border: false,
    pixelsPerMetre: 366,
  })
  k.sign(w * 0.785, 3.293, 0.314, 0.118, 0.104, '12', 'transparent', '#f5d779', 0, { height: 1 })
  // Alarm box and the small camera over the flats' entrance.
  const alarm = w * 0.88
  k.cyl(alarm, 3.411, 0.334, 0.169, 0.169, 0.068, '#c19653', 6, Math.PI / 2)
  panel(k, alarm, 3.411, 0.371, 0.159, 0.124, '#263e67')
  bar(k, 0.164, 3.536, 0.343, 0.031, 0.274, 0.061, iron)
  k.rod(0.076, 3.398, 0.329, 0.278, 3.316, 0.329, 0.044, '#c2bfb6')
  k.rod(0.278, 3.316, 0.329, 0.296, 3.309, 0.329, 0.041, iron)
  const mid = w * 0.526,
    length = w * 0.88
  bar(k, mid, 4.271, 0.261, length, 0.252, 0.14, scarlet)
  for (const y of [4.136, 4.405]) bar(k, mid, y, 0.283, length + 0.056, 0.028, 0.158, iron)
  k.sign(mid, 4.271, 0.269, length, 0.252, 'NEWSAGENTS - SWEETS - DRINKS - SOUVENIRS', '#be2139', cream, 0, {
    font: 'Arial,sans-serif',
    height: 0.731,
  })
}

const wrappers = ['#b73833', '#437059', '#d49545', '#4a4f88', '#b85b42', '#397796']

// The stock follows the trades on the red fascia. Leave the right-hand
// aisle open from the glazed door to the cold cabinet at the back.
function coldCabinet(k: Kit) {
  k.box(0, 1.178, -0.234, 1.73, 2.194, 0.09, '#343e46')
  for (const side of [-1, 1]) k.box(side * 0.844, 1.178, 0, 0.056, 2.194, 0.566, cream)
  k.box(0, 0.22, 0, 1.73, 0.28, 0.566, iron)
  k.box(0, 2.189, 0, 1.73, 0.23, 0.566, scarlet)
  for (let row = 0; row < 5; row++) {
    const y = 0.378 + 0.35 * row
    k.box(0, y, 0.036, 1.63, 0.036, 0.45, cream)
    for (let i = 0; i < 12; i++) {
      const x = (i - 5.5) * 0.132
      const tint = wrappers[(Math.floor(i / 3) + row * 2) % wrappers.length]
      const h = row % 2 ? 0.149 : 0.208
      k.cyl(x, y + 0.018 + h / 2, 0.156, 0.049, 0.049, h, tint, 6)
      if (!(row % 2)) k.cyl(x, y + h + 0.044, 0.156, 0.021, 0.049, 0.055, tint, 6)
      panel(k, x, y + 0.117, 0.207, 0.067, 0.042, cream)
    }
  }
  for (const side of [-1, 1]) {
    k.box(side * 0.407, 1.216, 0.27, 0.809, 1.707, 0.009, 'plateGlass:#b4c6c2')
    k.box(side * 0.024, 1.216, 0.277, 0.044, 1.707, 0.042, iron)
    k.box(side * 0.056, 1.225, 0.317, 0.032, 0.491, 0.044, cream)
  }
}

function periodicals(k: Kit) {
  k.box(0, 1.043, -0.022, 1.57, 1.947, 0.063, '#615749')
  for (let j = 0; j < 4; j++) {
    const y = 0.366 + 0.416 * j
    k.box(0, y, 0.126, 1.57, 0.042, 0.276, '#b4a189')
    for (let i = 0; i < 6; i++) {
      const u = (i - 2.5) * 0.252
      const tint = j < 2 ? '#36373b' : wrappers[(2 * i + j) % wrappers.length]
      bar(k, u, y + 0.185, 0.193, 0.23, 0.328, 0.113, '#e6decb')
      panel(k, u, y + 0.296, 0.196, 0.212, 0.061, tint)
      panel(k, u, y + 0.18, 0.196, 0.196, 0.135, wrappers[(i + j) % wrappers.length])
      panel(k, u, y + 0.065, 0.196, 0.204, 0.012, '#49443d')
    }
    k.box(0, y + 0.05, 0.253, 1.57, 0.075, 0.022, iron)
  }
}

function newsagent(k: Kit, w: number) {
  // The party wall with No. 11 cuts diagonally into the sales floor.
  // Keep the flats behind the solid white door partitioned off from it.
  const left = 0.238 * w,
    right = 0.91 * w,
    depth = 6.2
  const inset = 0.135 * depth,
    angle = Math.atan2(inset, depth)
  k.box(left / 2, 1.52, -0.087, left, 3.04, 0.138, '#433f3d')
  k.box(left - 0.05, 1.52, -depth / 2, 0.1, 3.04, depth, 'plaster:#eee6d5')
  k.box(
    right - inset / 2,
    1.52,
    -depth / 2,
    0.108,
    3.04,
    Math.hypot(depth, inset) + 0.022,
    'plaster:#eee6d5',
    0,
    angle
  )
  k.box((left + right - inset) / 2, 1.52, -depth, right - inset - left, 3.04, 0.1, '#e1d2b9')
  quad(
    k,
    [left, 0.08, 0.042],
    [right, 0.08, 0.042],
    [right - inset, 0.08, -depth],
    [left, 0.08, -depth],
    '#a69680'
  )
  quad(k, [left, 3.02, 0], [left, 3.02, -depth], [right - inset, 3.02, -depth], [right, 3.02, 0], cream)
  for (const z of [-1.12, -3.19, -5.23]) {
    k.box(2.134, 2.984, z, 1.32, 0.079, 0.193, cream)
    k.box(2.134, 2.941, z, 1.252, 0.022, 0.12, '!#fdf4d7')
  }
  k.box(3.163, 0.085, -0.586, 0.872, 0.01, 1.103, '#4c4849')
  k.at(2.04, 0, -5.862, 0, () => coldCabinet(k))
  k.at(left + 0.05, 0, -1.03, Math.PI / 2, () => periodicals(k))

  // A shallow sloping party wall leaves room for postcard rails.
  k.at(right - 1.46 * 0.135 - 0.057, 0, -1.46, angle - Math.PI / 2, () => {
    for (const y of [1.125, 1.454, 1.783]) {
      k.box(0, y, 0.05, 1.549, 0.042, 0.113, '#805a3e')
      for (let i = 0; i < 6; i++) {
        postcards(k, (i - 2.5) * 0.25, y + 0.021, 0.078, i, i % 3 ? '#6a807a' : '#917564')
      }
    }
  })

  // Sweets in shallow trays across the face of the long till counter.
  k.at(left + 0.385, 0, -3.36, Math.PI / 2, () => {
    k.box(0, 0.551, 0.475, 2.46, 0.943, 0.519, '#6b493a')
    k.box(0, 1.052, 0.52, 2.52, 0.073, 0.634, '#c6b196')
    k.box(-0.84, 1.13, 0.52, 0.416, 0.108, 0.37, iron)
    k.box(-0.84, 1.309, 0.482, 0.371, 0.299, 0.066, black, -0.18)
    for (let j = 0; j < 3; j++) {
      const y = 0.274 + 0.227 * j
      k.box(0, y, 0.799, 2.45, 0.028, 0.167, '#ad855c')
      for (let i = 0; i < 14; i++) {
        const u = (i - 6.5) * 0.168
        bar(k, u, y + 0.088, 0.86, 0.154, 0.148, 0.109, wrappers[(Math.floor(i / 2) + 2 * j) % wrappers.length])
        panel(k, u, y + 0.118, 0.863, 0.111, 0.024, cream)
      }
    }
  })
}

export function paradeShoppe(k: Kit, w: number) {
  upper(k, w)
  k.box(w / 2, -0.069, 0.11, w, 0.188, 0.35, 'stone:#a2998b')
  newsagent(k, w)
  flats(k, w * 0.21)
  bar(k, w * 0.228, 1.52, 0.314, w * 0.036, 3.04, 0.328, black)
  display(k, w * 0.246, w * 0.69)
  shopDoor(k, w * 0.69, w * 0.9)
  pilaster(k, w * 0.95, w * 0.1)
  fascia(k, w)
}
