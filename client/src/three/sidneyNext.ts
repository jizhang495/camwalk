import type { Kit } from './kit'
import { masonry, opening, panel, stroke } from './blocks/botolphMasonry'
import { dressForm } from './blocks/displayForms'
import { counter, lining, shelves } from './blocks/displayJoinery'
import { nextShop } from './sidneyShopPlan'
import { windowGlass } from './wallPanel'

// 13–15 Sidney Street, w1047150807. From itsu towards M&S, local +Z faces
// the footway. The door and gable share the off-centre axis of the old store.
// Hugh Venables, https://www.geograph.org.uk/photo/4630971, shows the crest
// and the two-plus-five pairs. The similar taller bay on the left is itsu.
const brick = 'brick:#d8b3b6:#a48a78:0.79',
  stone = 'portland:#f1eee9',
  shade = 'stone:#c4bfb5',
  iron = 'enamel:#36383a',
  trim = 'enamel:#393938',
  frame = '#f2f0eb',
  face = 0.178,
  sill = 4.685,
  head = 7.177

// White casements behind the stone transom. Thin rectangular leads are
// shared across each light, with the slightly taller row below.
function casement(k: Kit, x: number, w: number, seed: number) {
  const glass = ['#adbdba', '#b8beb9', '#a9b9bb', '#a9c0bd'][seed % 4]
  const transom = sill + 1.385
  for (const [low, high, rows] of [
    [sill, transom, 5],
    [transom, head, 4],
  ]) {
    const y = (low + high) / 2,
      h = high - low
    const tint = low === transom && seed < 2 ? '#c7bda8' : glass
    windowGlass(k, x, y, -0.101, w, h, 0, false, 'glass:' + tint)
    for (const s of [-1, 1]) {
      panel(k, x + s * (w / 2 - 0.025), y, -0.068, 0.051, h, frame)
      panel(k, x, y + s * (h / 2 - 0.027), -0.062, w - 0.062, 0.055, frame)
      panel(k, x + (s * w) / 6, y, -0.09, 0.012, h - 0.08, '#807f74')
    }
    for (let j = 1; j < rows; j++) panel(k, x, low + (h * j) / rows, -0.085, w - 0.08, 0.013, '#777970')
  }
  k.box(x, transom, -0.039, w, 0.108, 0.161, stone)
}

// A three-light canted bay. Each side carries the same shallow dentilled
// hood around the change of plane. Depth is estimated from Ballard's view.
function oriel(k: Kit, mid: number) {
  const corners = [
    [-1.606, 0],
    [-0.569, 0.342],
    [0.569, 0.342],
    [1.606, 0],
  ]
  for (let i = 0; i < 3; i++) {
    const [a, z] = corners[i],
      [b, d] = corners[i + 1]
    const w = Math.hypot(b - a, d - z)
    k.at(mid + (a + b) / 2, 0, (z + d) / 2, Math.atan2(z - d, b - a), () => {
      casement(k, 0, w - 0.12, i + 4)
      for (const s of [-1, 1])
        k.box(s * (w / 2 - 0.028), (head + sill) / 2, -0.021, 0.089, head - sill, 0.194, stone)
      k.box(0, 4.559, -0.018, w + 0.05, 0.255, 0.296, stone)
      k.box(0, 7.285, -0.026, w + 0.04, 0.222, 0.268, stone)
      for (let j = -2; j <= 2; j++) k.box((j * w) / 5, 7.403, 0.143, 0.105, 0.112, 0.132, shade)
      k.box(0, 7.497, 0.028, w + 0.078, 0.091, 0.434, stone)
      k.box(0, 7.776, 0.013, w + 0.054, 0.473, 0.318, stone)
      k.box(0, 8.051, 0.021, w + 0.096, 0.103, 0.449, stone)
      k.box(0, 8.118, 0.013, w + 0.104, 0.046, 0.481, 'metal:#706a5e')
    })
  }
}

// Keep the gable cheeks and measured spring from the original model.
function gable(k: Kit, mid: number, width: number) {
  const half = width / 2,
    spring = 8.527,
    rise = 3.171,
    peak = spring + rise
  k.tri([mid - half, spring, 0], [mid + half, spring, 0], [mid, peak, 0], brick)
  for (const s of [-1, 1]) {
    const x = mid + (s * half) / 2,
      y = spring + rise / 2
    const length = Math.hypot(half, rise),
      angle = -s * Math.atan2(rise, half)
    k.box(x, y, -1.109, length, 0.139, 2.33, 'plainClay:#855c47', 0, 0, angle)
    k.box(x, y, 0.059, length + 0.16, 0.141, 0.216, stone, 0, 0, angle)
    for (let j = 0; j < 13; j++) {
      const edge = mid + s * half,
        span = j % 2 ? 0.219 : 0.355
      k.box(edge - (s * span) / 2, 4.675 + j * 0.303, 0.017, span, 0.298, 0.072, stone)
    }
  }
  k.box(mid, peak + 0.026, -0.036, 0.558, 0.492, 0.45, stone)
  k.box(mid, peak + 0.306, -0.036, 0.735, 0.097, 0.551, stone)
  k.ball(mid, peak + 0.552, -0.036, 0.215, 0.221, 0.215, shade)

  // Stepped stone surround, curled supports and a shield with a sloping
  // band. The small carving is indistinct, so leave the field unlettered.
  for (let i = 0; i < 4; i++) k.box(mid, 8.373 + i * 0.378, 0.061, 2.805 - i * 0.688, 0.382, 0.173, stone)
  for (const s of [-1, 1]) {
    k.box(mid + s * 0.732, 8.783, 0.189, 0.114, 0.921, 0.171, shade, 0, 0, -s * 0.31)
    k.cyl(mid + s * 0.956, 8.475, 0.176, 0.126, 0.126, 0.154, shade, 8, Math.PI / 2)
    k.box(mid + s * 0.274, 8.501, 0.226, 0.663, 0.089, 0.172, shade, 0, 0, s * 0.508)
    k.box(mid + s * 0.543, 9.041, 0.226, 0.083, 0.849, 0.172, shade)
  }
  panel(k, mid, 9.003, 0.257, 1.065, 0.832, stone)
  k.tri([mid - 0.537, 8.596, 0.257], [mid, 8.319, 0.257], [mid + 0.537, 8.596, 0.257], stone)
  k.box(mid, 8.936, 0.283, 1.129, 0.147, 0.07, shade, 0, 0, -0.65)
  k.box(mid, 9.435, 0.221, 1.149, 0.085, 0.19, shade)
}

function upper(k: Kit, width: number, mid: number) {
  const centres = [0.078, 0.205, 0.588, 0.677, 0.766, 0.855, 0.944]
  const pairs = centres.map((u) => opening((u - 0.5) * width, 1.602, sill, head, 0.102))
  k.at(width / 2, 0, face, 0, () => {
    const axis = mid - width / 2
    masonry(k, width, 4.477, 8.527, brick, [...pairs, opening(axis, 3.212, 4.56, 8.044, 0.116)], '#cdc7b9')
    pairs.forEach(({ x, w }, i) => {
      for (const s of [-1, 1]) {
        casement(k, x + (s * w) / 4, w / 2 - 0.041, i)
        k.box(x + s * (w / 2 + 0.058), (head + sill) / 2, 0.014, 0.119, head - sill, 0.089, stone)
      }
      k.box(x, (head + sill) / 2, -0.028, 0.109, head - sill, 0.176, stone)
      k.box(x, head + 0.121, 0.016, w + 0.286, 0.245, 0.1, stone)
      k.box(x, sill - 0.078, -0.015, w + 0.293, 0.162, 0.248, shade)
    })
    oriel(k, axis)
    gable(k, axis, width * 0.28)
    for (const [a, b] of [
      [0, 0.286],
      [0.566, 1],
    ]) {
      const x = width * ((a + b) / 2 - 0.5)
      k.box(x, 8.563, -0.004, width * (b - a), 0.099, 0.2, shade)
      k.box(x, 8.477, 0.054, width * (b - a), 0.084, 0.131, iron)
    }
    for (const f of [0.017, 0.264, 0.991]) {
      const x = width * (f - 0.5)
      k.cyl(x, 6.488, 0.084, 0.046, 0.046, 4.012, iron, 8)
      for (const y of [5.17, 7.73]) k.box(x, y, 0.082, 0.124, 0.051, 0.123, iron)
    }
    // The domed wall lamp sits just above the first pair south of the bay.
    const lamp = 0.093 * width
    k.box(lamp, 7.724, 0.082, 0.107, 0.215, 0.145, iron)
    k.rod(lamp, 7.748, 0.119, lamp, 7.974, 0.776, 0.031, iron)
    k.ball(lamp, 7.946, 0.803, 0.228, 0.136, 0.228, '#aaa99e')
    k.cyl(lamp, 7.905, 0.803, 0.235, 0.231, 0.044, iron, 12)
  })
}

// Folded stock and a hanging rail in the gap between the two dress forms.
// Keep the back of the entrance shallow so the closed doors still read
// correctly from either direction on the footway.
function rail(k: Kit, x: number, width: number, index: number, depth: number) {
  const cloth = ['#706452', '#d9c3a4', '#505e6b', '#b46a53', '#d6cebd', '#35404a']
  k.box(x, 1.989, depth, width, 0.032, 0.037, 'metal:#ab9067')
  for (const s of [-1, 1]) k.box(x + s * (width / 2 - 0.019), 1.154, depth, 0.036, 1.669, 0.046, trim)
  for (let j = 0; j < 7; j++) {
    const u = x + ((j - 3) * width) / 8
    const h = 0.781 + 0.087 * ((j + index) % 4)
    panel(k, u, 1.919, depth, 0.017, 0.139, '#b09770')
    const tone = cloth[(j + index) % cloth.length]
    const hem = 1.863 - h
    k.box(u, hem + h / 2, depth, width * 0.111, h, 0.069, tone)
    k.tri([u - 0.091, 1.858, depth + 0.032], [u + 0.091, 1.858, depth + 0.032], [u, 1.943, depth + 0.032], tone)
    panel(k, u + 0.026, 1.677, depth + 0.041, 0.031, 0.082, '#e3d6b8')
  }
  k.box(x, 0.535, depth, width, 0.034, 0.093, '#b18a64')
  for (let i = 0; i < 4; i++)
    k.box(x + (i % 2) * 0.035, 0.586 + i * 0.071, depth + 0.007, width * 0.614, 0.067, 0.116, cloth[i + 1])
}

// Mix the low accessory stands seen at the north end with the taller
// shelving visible through the south panes. The front ledges catch the light.
function accessories(k: Kit, x: number, high: boolean) {
  const top = high ? 1.446 : 0.912
  k.box(x, (top + 0.234) / 2, 0.22, 0.698, top - 0.234, 0.293, '#bda38a')
  const n = high ? 3 : 2
  for (let row = 0; row < n; row++) {
    const step = (top - 0.249) / n,
      low = 0.249 + row * step
    panel(k, x, low + step / 2, 0.375, 0.614, step - 0.042, '#67523e')
    for (let i = 0; i < 3; i++)
      panel(
        k,
        x - 0.022 + i * 0.018,
        low + 0.065 + i * 0.062,
        0.396,
        0.471 - i * 0.022,
        0.056,
        ['#6a7885', '#d9b597', '#ede5d0'][(i + row) % 3]
      )
    k.box(x, low + step, 0.375, 0.682, 0.031, 0.144, frame)
    panel(k, x, low + step - 0.025, 0.427, 0.594, 0.019, '!#ffe6b1')
  }
  const leather = high ? '#865b38' : '#354551'
  k.box(x, top + 0.172, 0.284, 0.458, 0.313, 0.189, leather)
  k.box(x, top + 0.269, 0.389, 0.475, 0.116, 0.039, leather)
  panel(k, x, top + 0.208, 0.418, 0.053, 0.036, '#ddba72')
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 8,
      b = ((i + 1) * Math.PI) / 8
    stroke(
      k,
      x + 0.128 * Math.cos(a),
      top + 0.317 + 0.142 * Math.sin(a),
      x + 0.128 * Math.cos(b),
      top + 0.317 + 0.142 * Math.sin(b),
      0.31,
      0.026,
      leather
    )
  }
}

function display(k: Kit, w: number, index: number) {
  // Sebastian Ballard, https://www.geograph.org.uk/photo/703666. The
  // long south window has its own track lights and a shelving unit.
  // An illuminated cove sits above the recessed display. The merchandise
  // still takes street shadows. Keep all highlights inside the cases.
  // The luminous surround above the window is deeper than the
  // accessory rail. Keep the view of the sales floor underneath.
  k.box(0, 2.431, 0.136, w - 0.069, 0.097, 0.219, '#c6ae89')
  k.box(0, 2.784, -0.378, w - 0.082, 0.622, 0.077, '#f6dfae')
  panel(k, 0, 2.778, -0.333, w - 0.105, 0.604, '#ffdfa4', 2.06, 1.32)
  k.box(0, 2.451, -0.136, w - 0.089, 0.026, 0.453, 'light:#ffebaf')
  k.box(0, 2.39, 0.241, w - 0.21, 0.041, 0.031, '!#fff1c9')
  k.box(0, 0.26, 0.302, w, 0.061, 0.506, '#d0b991')
  panel(k, 0, 0.262, 0.558, w - 0.103, 0.031, '!#ffe5aa')
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.023), 1.84, 0.287, 0.046, 3.275, 0.55, '#d4c3a8')
    k.box((s * w) / 6, 1.874, 0.54, 0.024, 3.223, 0.061, trim)
    k.box(s * w * 0.241, 0.314, 0.356, 0.893, 0.145, 0.369, '#ded8c7')
    k.box(s * w * 0.241, 0.357, 0.529, 0.872, 0.019, 0.029, '!#fff0ca')
    if (index < 2 || s < 0) accessories(k, s * (w / 2 - 0.55), index === 0 ? s > 0 : s < 0)
  }
  rail(k, 0, w * 0.267, index * 2, 0.172)
  k.box(0, 2.042, 0.187, w * 0.295, 0.044, 0.204, '#d6c4af')
  panel(k, 0, 2.019, 0.267, w * 0.272, 0.033, '!#ffebb1')
  if (index === 2) {
    // Low padded stool and a folded throw in front of the homewares.
    k.box(0, 0.437, 0.391, 1.22, 0.316, 0.279, '#67533d')
    k.box(0, 0.653, 0.396, 1.293, 0.146, 0.285, '#e6dcc9')
    k.box(-0.188, 0.748, 0.388, 0.57, 0.069, 0.293, '#b18157')
    panel(k, -0.188, 0.552, 0.549, 0.57, 0.434, '#bf956c')
    for (const y of [0.454, 0.496]) panel(k, -0.188, y, 0.554, 0.57, 0.023, '#e4decc')
    const x = w / 2 - 0.49
    for (const side of [-1, 1]) k.box(x + side * 0.375, 1.192, 0.194, 0.046, 1.886, 0.228, frame)
    for (let i = 0; i < 4; i++) {
      const y = 0.419 + i * 0.498
      k.box(x, y, 0.195, 0.739, 0.046, 0.226, frame)
      panel(k, x, y - 0.03, 0.307, 0.698, 0.02, '!#ffedcb')
      for (const side of [-1, 1])
        k.cyl(
          x + side * 0.165,
          y + 0.161,
          0.203,
          0.085,
          0.126,
          0.289,
          ['#d6c69f', '#80947b', '#9c6548', '#5d6260'][(i + side + 1) % 4],
          8
        )
    }
  }
  k.at(0, 0.387, 0.145, 0, () => {
    dressForm(k, -w * 0.241, 0, index === 0 ? '#3a4b63' : '#9c5f52', index === 1 ? 'breton' : 'jacket')
    dressForm(k, w * 0.241, 0, index === 2 ? '#a4835a' : '#5a736a', 'skirt')
  })
  k.box(0, 0.192, 0.285, w, 0.135, 0.438, trim)
  k.box(0, 3.35, 0.285, w, 0.054, 0.177, trim)
  const lights = index === 1 ? 5 : 4
  for (let i = 0; i < lights; i++) {
    const x = w * ((i + 0.5) / lights - 0.5)
    const tilt = i % 2 ? 0.271 : -0.206
    k.box(x, 3.277, 0.286, 0.061, 0.137, 0.061, trim)
    k.cyl(x, 3.139, 0.329, 0.072, 0.089, 0.226, trim, 8, -0.532, 0, tilt)
    k.cyl(x + 0.114 * Math.sin(tilt), 3.041, 0.387, 0.078, 0.078, 0.021, '!#fff6cd', 8, -0.532, 0, tilt)
    k.box(x, 2.914, 0.077, 0.176, 0.038, 0.068, '!#fff6d2')
  }
  panel(k, 0, 1.871, 0.565, w, 3.23, 'plateGlass:#a7b2b6')
}

function entrance(k: Kit, mid: number, half: number) {
  k.box(mid, 0.119, 0.205, half * 2, 0.117, 0.416, 'stone:#b3a593')
  for (const side of [-1, 1]) {
    k.box(mid + side * 0.864, 1.434, 0.076, 0.074, 2.386, 0.062, '#846041')
    k.box(mid + side * 0.838, 1.572, 0.114, 0.026, 2.084, 0.016, '!#ffe899')
    k.box(mid + side * 1.549, 2.381, 0.079, 1.309, 0.053, 0.068, '!#fff1b3')
    panel(k, mid + (side * half) / 2, 1.43, 0.129, half, 2.362, 'plateGlass:#a19b8d')
    for (const u of [0.012, 0.517, 0.985]) k.box(mid + side * half * u, 1.423, 0.156, 0.062, 2.384, 0.098, trim)
    k.cyl(mid + side * 0.171, 1.275, 0.245, 0.026, 0.026, 0.955, 'metal:#d6c7a7', 8)
    for (const y of [0.91, 1.64]) k.box(mid + side * 0.171, y, 0.189, 0.045, 0.05, 0.147, trim)
    k.box(mid + side * (half - 0.041), 2.856, 0.18, 0.077, 0.482, 0.152, trim)
  }
  k.box(mid, 2.882, 0.144, 0.053, 0.453, 0.094, trim)
  for (const y of [0.253, 2.62]) k.box(mid, y, 0.143, 2 * half, 0.092, 0.081, trim)
  panel(k, mid, 2.882, 0.124, half * 2, 0.448, 'plateGlass:#c7b692')
}

// One level showroom spans all three display cases and the lower entrance.
// Stop inside the skewed M&S party wall at the south end.
function salesFloor(k: Kit, w: number) {
  const { cases, door } = nextShop(w)
  const left = cases[0].left,
    right = w - 0.85
  const oak = '#be946d',
    warm = '#eee1cd'
  k.at((left + right) / 2, 0.223, 0.075, 0, () => lining(k, right - left, 3.256, 9.2, warm, '#b39676'))
  k.box(right + 0.36, 1.848, -1.173, 0.75, 3.254, 0.055, warm)
  for (const y of [0.201, 3.5]) k.box(right + 0.36, y, -0.544, 0.722, 0.044, 1.241, warm)
  k.box(right + 0.72, 1.848, -0.544, 0.049, 3.254, 1.241, warm)
  k.box(door.x, 0.231, -0.764, door.width - 0.164, 0.016, 1.48, '#514c49')
  // Warm strips continue beyond the door head towards the pay desk.
  for (const z of [-0.389, -2.481, -4.573]) {
    k.box(door.x, 2.899, z, door.width - 0.254, 0.074, 0.191, 'light:#ffedc9')
    for (const s of [-1, 1]) k.box(door.x + s * door.width * 0.36, 3.206, z, 0.017, 0.548, 0.017, trim)
  }
  k.at(door.x, 0.223, -6.726, 0, () => counter(k, 3.273, oak, warm))
  for (const [i, bay] of cases.entries()) {
    k.at(bay.x, 0.223, -8.78, 0, () =>
      shelves(k, 3.76, oak, ['#bda890', '#706456', '#7a8f9f', '#d7c7b2', '#484649'])
    )
    for (const side of [-1, 1]) {
      const x = bay.x + side * 1.21 - (i === 2 ? 0.456 : 0)
      // Tie each rail into a broad foot and top light.
      k.box(x, 0.28, -4.65, 2.051, 0.114, 0.542, oak)
      rail(k, x, 2, i + side + 1, -4.65)
      k.box(x, 2.028, -4.65, 2.051, 0.058, 0.4, warm)
      panel(k, x, 2.028, -4.446, 1.926, 0.035, 'light:#ffedc9')
    }
    k.box(bay.x, 0.529, -1.815, 1.93, 0.616, 0.86, oak)
    k.box(bay.x, 0.87, -1.815, 2.02, 0.072, 0.94, warm)
    for (let j = -1; j <= 1; j++)
      for (let n = 0; n < 3 + ((i + j + 1) % 3); n++)
        k.box(
          bay.x + j * 0.615,
          0.941 + n * 0.07,
          -1.815,
          0.523,
          0.068,
          0.51,
          ['#69574d', '#c9af8a', '#789598', '#534d57'][(i + n + 1 + j) % 4]
        )
  }
}

export function sidneyNext(k: Kit, w: number) {
  const { door, cases } = nextShop(w)
  const mid = door.x
  upper(k, w, mid)
  salesFloor(k, w)
  k.box(w / 2, 0.021, 0.062, w, 0.407, 0.168, iron)
  for (const x of [0.045, w - 0.045]) k.box(x, 2.232, 0.134, 0.122, 4.469, 0.221, trim)
  k.box(w * 0.048, 1.705, 0.085, w * 0.095, 3.527, 0.105, 'enamel:#646f7c')
  k.box(w * 0.048, 1.12, 0.165, 0.048, 2.24, 0.097, trim)
  k.box(w * 0.048, 2.24, 0.165, w * 0.096, 0.07, 0.097, trim)
  for (const x of [0.024, 0.072]) {
    k.cyl(x * w, 1.329, 0.152, 0.103, 0.103, 0.024, frame, 10, Math.PI / 2)
    k.cyl(x * w, 1.329, 0.171, 0.085, 0.085, 0.021, '#3662a0', 10, Math.PI / 2)
  }
  for (const [x, width] of [
    [0.1, 0.012],
    [0.3235, 0.023],
    [0.5285, 0.023],
    [0.791, 0.01],
  ])
    k.box(w * x, 1.716, 0.22, w * width, 3.517, 0.44, brick)

  // Mr Ignavy, https://www.geograph.org.uk/photo/5293057. Keep the dark
  // fascia, pale projecting courses and white lowercase sign over the doors.
  k.box(w / 2, 4.478, 0.18, w, 0.103, 0.415, stone)
  k.box(w / 2, 4.344, 0.22, w, 0.178, 0.463, stone)
  k.box(w / 2, 4.22, 0.187, w, 0.093, 0.435, stone)
  k.box(w / 2, 4.172, 0.269, w, 0.042, 0.323, shade)
  for (const [a, b] of [
    [0, door.left],
    [door.right, w],
  ]) {
    k.box((a + b) / 2, 3.818, 0.21, b - a, 0.674, 0.157, 'enamel:#434b54')
    k.box((a + b) / 2, 3.482, 0.212, b - a, 0.055, 0.388, trim)
  }
  k.box(mid, 3.657, 0.219, door.width, 1.0, 0.161, trim)
  k.box(mid, 3.129, 0.226, door.width, 0.064, 0.393, trim)
  k.sign(mid, 3.664, 0.319, 3.54, 0.957, 'next', 'transparent', '#fff5d9', 0, {
    font: 'Arial',
    weight: 400,
    tracking: -0.06,
    height: 1.272,
    border: false,
    raised: true,
  })
  for (const [index, bay] of cases.entries()) k.at(bay.x, 0, 0, 0, () => display(k, bay.width, index))
  entrance(k, mid, door.width / 2)
}
