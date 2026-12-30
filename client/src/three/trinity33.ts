import { chimneyPot, masonry, opening, panel, sheet, stroke, type Opening } from './blocks/botolphMasonry'
import type { Kit } from './kit'

// 33–34 Trinity Street, w1288738595. From the street, +X towards No. 32.
// https://commons.wikimedia.org/wiki/File:33_And_34,_Trinity_Street.jpg (27 August 2016)
// https://commons.wikimedia.org/wiki/File:1331913_II_35-37,_TRINITY_STREET_Cambridge_20260523_0003.jpg
// The 23 May 2026 edge shows the 34 disc, red fascia and white bracket.
// The adjoining elevations already own both rainwater pipes.
const white = '#dcd7d1',
  ivory = '#eeeae5',
  lead = '#444346',
  iron = 'enamel:#29282a',
  brick = 'brick:#f0d2cc:#b59980:0.92',
  glass = 'plateGlass:#9ba8ad',
  head = 4.51,
  transom = 3.02,
  sill = 0.64

// Gauged flat heads. Keep the face and the fanning joints in the same
// local plane above the reveal. The first-floor heads are deeper.
function lintel(k: Kit, x: number, y: number, w: number, h: number) {
  const a = w / 2,
    b = a + 0.44 * h
  sheet(
    k,
    [x - a, y, 0.006],
    [x + a, y, 0.006],
    [x + b, y + h, 0.006],
    [x - b, y + h, 0.006],
    '#ad6345',
    0.85,
    1
  )
  for (let i = -9; i <= 9; i++) {
    const t = i / 9
    stroke(k, x + t * a, y, x + t * b, y + h, 0.012, 0.011, '#c59e81')
  }
}

// Pale putty beads against the shadow of each sash. Across this narrow
// street the first floor looks into darker rooms and the upper lights
// pick up the sky. Each sash has a thin pane for the moving reflection.
function light(k: Kit, { x, w, sill, head, depth }: Opening, bay: number) {
  const attic = bay >= 6,
    h = head - sill,
    y = (head + sill) / 2,
    z = -depth,
    clear = w - 0.19
  const room = ['#382f2c', '#2b2421', '#6b706c', '#9ca9b9', '#a8b0b6', '#909fae', '#8796a4']
  panel(k, x, y, z, w, h, room[Math.min(6, bay)], 1, 0.61)
  if (bay < 2 || bay === 3) {
    // Warm side curtains below. A dark gathered edge is visible in the
    // bottom right pane of the upper south window.
    const u = x - clear / 2
    if (bay === 3) {
      k.tri(
        [u + clear - 0.224, sill, z + 0.004],
        [u + clear, sill, z + 0.004],
        [u + clear, sill + 0.61, z + 0.004],
        '#484748'
      )
    } else {
      const fold = bay === 0 ? 0.054 : 0.037
      for (let i = 0; i < 5; i++)
        panel(
          k,
          u + (i + 0.5) * fold,
          y,
          z + (i % 2 ? 0.003 : 0.007),
          fold,
          h - 0.08,
          i % 2 ? '#6a5344' : '#af9071',
          0.79,
          0.4
        )
    }
  }
  if (bay === 2 || bay === 4) {
    const length = h * (bay === 2 ? 0.48 : 0.51)
    panel(
      k,
      x,
      sill + length / 2,
      z + (bay === 2 ? 0.007 : 0.004),
      clear,
      length,
      bay === 2 ? '#82877c' : '#c2c8ca',
      0.99,
      0.67
    )
  }
  const foot = sill + (bay === 1 ? 0.19 : 0.04)
  if (bay === 1) panel(k, x, sill + 0.095, z + 0.011, clear, 0.19, '#17151a')
  const meet = attic ? y - h * 0.14 : y + 0.026
  panel(k, x, (foot + meet) / 2, z + 0.011, clear, meet - foot, glass)
  panel(k, x, (meet + head) / 2, z + 0.021, clear, head - meet, glass)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.05), y, z + 0.032, 0.101, h, 0.061, white)
    panel(k, x + s * (w / 2 - 0.079), y, z + 0.064, 0.025, h, ivory)
    k.box(x, s < 0 ? foot : head - 0.04, z + 0.034, clear, 0.08, 0.054, white)
    const u = x + (s * clear) / 6
    const barHeight = head - foot - 0.084
    panel(k, u, foot + 0.03 + barHeight / 2, z + 0.023, 0.052, barHeight, lead)
    panel(k, u, foot + 0.03 + barHeight / 2, z + 0.027, 0.031, barHeight, ivory)
    if (s > 0 || !attic) {
      const bar = (meet + (s > 0 ? head - 0.066 : foot + 0.034)) / 2
      k.box(x, bar, z + 0.027, clear, 0.032, 0.029, ivory)
    }
  }
  k.box(x, meet, z + 0.041, clear, 0.059, 0.063, ivory)
  if (!attic) k.box(x, sill - 0.043, 0.002, w + 0.145, 0.089, 0.179, white)
}

// Five pots recede in a line behind the south dormer in both 33.jpg
// and 32.jpg. The 1 m EA return at [44.683, -277.083] puts the front
// of this stack on the 33–34 side of the Aesop party wall.
function southStack(k: Kit, top: number) {
  const x = 1.32,
    z = -3.29,
    cap = top + 2.59
  k.box(x, top + 1.13, z, 0.61, 2.72, 2.26, brick)
  k.box(x, top + 1.13, z + 1.157, 0.105, 2.72, 0.085, brick)
  k.box(x, cap - 0.336, z, 0.682, 0.086, 2.328, brick)
  k.box(x, cap - 0.108, z, 0.719, 0.119, 2.373, brick)
  k.box(x, cap - 0.024, z, 0.763, 0.054, 2.42, '#574239')
  for (let i = -2; i <= 2; i++) chimneyPot(k, x, cap, z + 0.443 * i)
}

function upper(k: Kit, w: number, top: number) {
  southStack(k, top)
  const centres = [0.243, 0.552, 0.855].map((t) => (t - 0.5) * w)
  const windows = [
    ...centres.map((x) => opening(x, 1.53, 5.38, 7.91, 0.078)),
    ...centres.map((x) => opening(x, 1.52, 9.62, 11.94, 0.078)),
  ]
  k.at(w / 2, 0, 0.096, 0, () => {
    masonry(k, w, head, top - 0.49, brick, windows, '#975e47')
    for (const [i, o] of windows.entries()) {
      light(k, o, i)
      lintel(k, o.x, o.head, o.w, i < 3 ? 0.43 : 0.34)
    }
    k.box(0, 4.794, 0.014, w, 0.032, 0.029, lead)
    // Pale moulded cornice with a dark throat beneath the projecting cap.
    k.box(0, top - 0.46, 0.021, w, 0.132, 0.142, white)
    k.box(0, top - 0.292, 0.019, w, 0.215, 0.132, '#c4bbb0')
    k.box(0, top - 0.211, 0.039, w, 0.058, 0.125, ivory)
    k.box(0, top - 0.132, 0.027, w, 0.115, 0.139, white)
    k.box(0, top - 0.041, 0.023, w, 0.088, 0.19, ivory)
    k.box(0, top + 0.017, -0.079, w, 0.034, 0.409, lead)
    // Three short, flat-capped dormers seen again in 32.jpg. Set the
    // dark cheeks into the existing pitched roof, below its 15.4 m ridge.
    for (const x of centres) {
      k.at(x, top, 0.01, 0, () => {
        k.box(0, 0.625, -1.009, 1.37, 1.324, 1.838, 'slate:#524e51')
        k.box(0, 0.649, -0.062, 1.37, 1.262, 0.067, white)
        light(k, opening(0, 1.175, 0.13, 1.206, 0.014), 6)
        k.box(0, 1.279, -0.017, 1.427, 0.078, 0.208, ivory)
        k.box(0, 1.351, -0.925, 1.519, 0.08, 2.078, lead)
      })
    }
  })
}

// The photographed cubbies are freestanding. Leave their backs open to the shop.
const fabric = ['#734159', '#335474', '#dfc491', '#6f8b83', '#b73a47', '#d1d3ca']
function satchel(k: Kit, x: number, y: number, tint: string) {
  k.box(x, y + 0.125, 0.021, 0.344, 0.25, 0.154, tint)
  for (const side of [-1, 1]) {
    const u = x + side * 0.071
    stroke(k, u, y + 0.222, u, y + 0.327, 0.063, 0.019, tint)
    panel(k, x + side * 0.108, y + 0.115, 0.108, 0.022, 0.101, lead)
    panel(k, x + side * 0.108, y + 0.087, 0.11, 0.039, 0.026, 'metal:#cdb380')
  }
  panel(k, x, y + 0.328, 0.063, 0.16, 0.022, tint)
  panel(k, x, y + 0.192, 0.101, 0.353, 0.121, '!' + tint, 0.41, 0.87)
}

function cabinet(k: Kit, x: number, north: boolean) {
  const step = 0.538,
    base = sill + 0.032
  const timber = north ? '#e5d8bf' : '#c6c4b7'
  for (let i = 0; i <= 3; i++) {
    k.box(x + (i - 1.5) * step, base + 0.588, 0.002, 0.032, 1.175, 0.316, timber)
    k.box(x, base + 0.392 * i, 0.002, 3 * step, 0.031, 0.321, timber)
  }
  for (let i = 0; i < 9; i++) {
    const u = x + ((i % 3) - 1) * step
    const y = base + Math.floor(i / 3) * 0.392 + 0.016
    const kind = (i + (north ? 3 : 0)) % 5
    if (kind === 0 || kind === 2) {
      satchel(k, u, y, fabric[(i + (north ? 2 : 0)) % fabric.length])
    } else if (kind === 1) {
      // Folded scarves on the lower shelf.
      for (let j = 0; j < 4; j++)
        k.box(
          u + (j % 2) * 0.015,
          y + 0.033 + j * 0.066,
          0.007,
          0.394 - 0.012 * j,
          0.064,
          0.203,
          fabric[(i + j) % 6]
        )
    } else if (kind === 3) {
      for (let j = 0; j < 3; j++) {
        const a = u + (j - 1) * 0.151
        k.cyl(a, y + 0.087, 0.071, 0.046, 0.04, 0.174, ivory, 9)
        k.cyl(a, y + 0.108, 0.071, 0.046, 0.045, 0.068, fabric[(i + j) % 6], 9)
        k.box(a + 0.058, y + 0.092, 0.068, 0.038, 0.076, 0.02, ivory)
      }
    } else {
      // Unequal spines with gilt bands.
      for (let j = 0; j < 6; j++) {
        const a = u + (j - 2.5) * 0.067,
          h = 0.21 + 0.023 * ((i + j * 3) % 5)
        k.box(a, y + h / 2, 0.006, 0.063, h, 0.202, fabric[(j + i) % 6])
        panel(k, a, y + h - 0.06, 0.109, 0.045, 0.018, '#edc996')
      }
    }
  }
  const shelf = base + 1.192
  satchel(k, x + (north ? 0.46 : -0.36), shelf, north ? '#7f3236' : '#587267')
  // The upper shelf has a crate and prints propped behind the gifts.
  const side = north ? -1 : 1
  k.box(x + side * 0.144, shelf + 0.115, 0.065, 0.524, 0.23, 0.084, north ? '#90734f' : '#4c796e')
  panel(k, x + side * 0.144, shelf + 0.17, 0.111, 0.154, 0.039, '#3e3631')
  for (let i = 0; i < 3; i++) {
    const u = x + side * (0.48 + 0.07 * i)
    k.box(u, shelf + 0.136, 0.041 + i * 0.019, 0.256, 0.292, 0.015, ivory, 0, 0, side * (0.16 - i * 0.115))
    panel(k, u, shelf + 0.15, 0.051 + i * 0.019, 0.186, 0.204, fabric[i + 1])
  }
}

// Small bordered views in the rack and on the back wall. Stack the
// prints in shallow pockets so only the top edge of the next card shows.
function postcards(k: Kit, x: number, y: number, cols: number, rows: number) {
  for (let i = 0; i < cols; i++) {
    const u = x + (i - (cols - 1) / 2) * 0.228
    for (let j = 0; j < rows; j++) {
      const v = y + j * 0.155,
        z = 0.036 - j * 0.0008
      panel(k, u, v, z, 0.217, 0.169, '#dbcfb7', 0.54, 0.77)
      panel(k, u, v + 0.008, z + 0.004, 0.192, 0.12, fabric[(i + 3 * j) % 6], 0.53, 1)
      panel(k, u, v - 0.028, z + 0.007, 0.192, 0.04, '#785343')
      panel(k, u + (j % 2 ? 0.032 : -0.04), v - 0.004, z + 0.009, 0.033, 0.081, '#cbb28a')
    }
  }
  for (let j = 0; j < rows; j++) panel(k, x, y + j * 0.155 - 0.072, 0.049, cols * 0.228, 0.014, lead)
}

function shirts(k: Kit, x: number, north: boolean) {
  k.box(x, 2.416, 0.056, 0.918, 0.024, 0.042, 'metal:#948679')
  for (const s of [-1, 1]) {
    const u = x + s * 0.194
    const hem = north ? (s < 0 ? 1.45 : 1.59) : s < 0 ? 1.52 : 1.7
    const cloth = north ? (s < 0 ? '#c3bca8' : '#4e4353') : s < 0 ? '#344358' : '#8b3947'
    panel(k, u, 2.362, 0.062, 0.013, 0.091, '#cca872')
    k.tri([u - 0.176, 2.254, 0.061], [u + 0.176, 2.254, 0.061], [u, 2.327, 0.061], '#987950')
    const d = 0.066 + s * 0.011
    k.box(u, (2.284 + hem) / 2, d, 0.316, 2.284 - hem, 0.031, cloth)
    for (const side of [-1, 1]) {
      k.box(u + side * 0.167, 2.102, d, 0.095, 0.361, 0.026, cloth, 0, 0, side * 0.227)
      panel(k, u + side * 0.112, (hem + 1.995) / 2, d + 0.018, 0.022, 1.995 - hem, cloth, 0.43, 0.94)
    }
    if (s < 0) {
      for (const y of [2.06, 2.121]) panel(k, u, y, d + 0.019, 0.315, 0.028, north ? '#674a61' : ivory)
    } else {
      panel(k, u, 2.096, d + 0.019, 0.136, 0.067, '#c39b63')
      k.tri([u - 0.068, 2.063, d + 0.019], [u, 2.009, d + 0.019], [u + 0.068, 2.063, d + 0.019], '#c39b63')
      panel(k, u, 2.092, d + 0.021, 0.019, 0.073, lead)
    }
    panel(k, u, 2.261, 0.093, 0.135, 0.049, lead)
  }
  // Folded scarves and a canvas shopper below the hanging garments.
  const side = north ? 1 : -1
  for (let j = 0; j < (north ? 9 : 6); j++) {
    const u = x - side * 0.183 + Math.sin(j * 2.139) * 0.032
    k.box(u, sill + 0.044 + j * 0.088, 0.084, 0.416, 0.088, 0.073, fabric[(j * 5 + 1) % 6])
    panel(k, u - 0.127, sill + 0.044 + j * 0.088, 0.123, 0.031, 0.088, '#cfac79')
  }
  const tote = x + side * 0.236
  for (const s of [-1, 1]) stroke(k, tote + s * 0.123, 1.165, tote, 1.634, 0.104, 0.023, '#c1a87d')
  k.box(tote, 0.955, 0.088, 0.365, 0.513, 0.061, north ? '#993261' : '#bdb390')
  panel(k, tote, 0.919, 0.121, 0.284, 0.29, '#496271')
  for (const s of [-1, 1]) panel(k, tote + 0.059 * s, 0.969, 0.123, 0.03, 0.16, '#ddd8cd')
  panel(k, tote, 0.894, 0.124, 0.178, 0.085, '#ddd8cd')
}

// The 2026 view still shows a small Union flag inside the south display.
// Keep the flags in the case, distinct from the temporary street pennants.
function flags(k: Kit, x: number, span: number) {
  const blue = '#24355d',
    red = '#b32435'
  const cord = (t: number) => 2.969 - 0.418 * t * (1 - t)
  for (let i = 0; i < 6; i++) {
    const u = x + (i / 6 - 0.5) * span
    stroke(k, u, cord(i / 6), u + span / 6, cord((i + 1) / 6), 0.085, 0.008, '#cdc2ad')
    k.at(u + span / 12, cord((i + 0.5) / 6) - 0.117, 0.092, 0, () => {
      panel(k, 0, 0, 0, 0.267, 0.232, blue)
      for (const s of [-1, 1]) {
        stroke(k, -0.123, 0.107 * s, 0.123, -0.107 * s, 0.003, 0.037, ivory)
        stroke(k, -0.125, 0.108 * s, 0.125, -0.108 * s, 0.005, 0.014, red)
      }
      panel(k, 0, 0, 0.007, 0.267, 0.071, ivory)
      panel(k, 0, 0, 0.008, 0.069, 0.232, ivory)
      panel(k, 0, 0, 0.01, 0.267, 0.038, red)
      panel(k, 0, 0, 0.011, 0.038, 0.232, red)
    })
  }
}

function windowCase(k: Kit, left: number, right: number, north: boolean) {
  const w = right - left,
    x = (left + right) / 2
  const plinth = '#263133'
  k.box(x, 0.216, 0.049, w, 0.772, 0.151, plinth)
  // Fine joints in the two courses of dark glazed stall risers.
  for (let i = 1; i < 8; i++) panel(k, left + (i * w) / 8, 0.293, 0.127, 0.009, 0.604, '#777d78')
  panel(k, x, 0.295, 0.128, w, 0.009, '#777d78')
  k.box(x, 0.598, 0.116, w, 0.084, 0.113, white)
  k.box(x, 0.56, 0.107, w, 0.021, 0.166, ivory)
  const mid = (sill + transom) / 2
  const side = north ? 1 : -1
  k.box(x, 0.389, -0.434, w, 0.493, 1.003, plinth)
  k.at(0, 0, -0.434, 0, () => {
    cabinet(k, x + side * 0.485, north)
    const hanging = x - side * 0.866
    shirts(k, hanging, north)
    for (const s of [-1, 1]) k.box(hanging + s * 0.399, 2.72, 0.056, 0.012, 0.619, 0.014, lead)
  })
  flags(k, x, w)
  k.box(x, mid, 0.13, w, transom - sill, 0.008, glass)
  for (const u of [left, right]) k.box(u, 2.112, 0.076, 0.046, 2.944, 0.144, white)
  // Muted green transom with a lamp behind each central light.
  panel(k, x, 3.333, 0.02, w, 0.625, '#8e9584', 0.97, 0.54)
  panel(k, x, 3.333, 0.029, w * 0.506, 0.625, '#a0a593', 1.04, 0.68)
  panel(k, x, 3.529, 0.038, 0.026, 0.169, '#756e5f')
  sheet(
    k,
    [x - 0.152, 3.246, 0.044],
    [x + 0.152, 3.246, 0.044],
    [x + 0.103, 3.481, 0.044],
    [x - 0.103, 3.481, 0.044],
    '!#eeebc6',
    0.96,
    0.45
  )
  panel(k, x, 3.333, 0.086, w, 0.625, glass)
  for (const s of [-1, 1]) k.box(x + s * w * 0.253, 3.333, 0.119, 0.042, 0.621, 0.064, white)
  k.box(x, transom, 0.092, w, 0.056, 0.138, ivory)
}

const doorZ = -0.82
const blue = '#293955'
const red = '#a72632'
const pine = 'weatheredOak:#bf9567'

function entrance(k: Kit, x: number) {
  // The side panes turn toward the recessed door. The short upper
  // return ends against the ceiling above the entrance.
  const a = 0.619,
    b = 0.998,
    run = 0.13 - doorZ,
    length = Math.hypot(b - a, run)
  k.box(x, 3.315, 0.084, b * 2, 0.595, 0.079, white)
  k.box(x, 3.319, 0.13, 0.945, 0.524, 0.022, blue)
  for (const side of [-1, 1])
    stroke(k, x - 0.459, 3.319 + side * 0.242, x + 0.459, 3.319 - side * 0.242, 0.147, 0.057, ivory)
  k.box(x, 3.319, 0.152, 0.084, 0.533, 0.022, red)
  k.box(x, 3.319, 0.153, 0.948, 0.084, 0.022, red)
  k.box(x, 0.014, -0.331, b * 2, 0.298, 1.002, '#313438')
  k.box(x, 0.164, -0.331, b * 2, 0.034, 1.01, 'honedStone:#555453')
  k.box(x, 1.594, doorZ, a * 2, 2.825, 0.008, glass)
  for (const s of [-1, 1]) {
    k.at(x + (s * (a + b)) / 2, 0, (0.13 + doorZ) / 2, -s * Math.atan2(run, b - a), () => {
      k.box(0, 0.407, -0.027, length, 0.465, 0.058, '#263133')
      panel(k, 0, 0.295, 0.004, length, 0.009, '#777d78')
      k.box(0, 1.832, 0, length, 2.384, 0.008, glass)
      k.box(0, 0.597, 0.002, length, 0.086, 0.074, white)
      k.box(0, transom, 0, length, 0.056, 0.041, ivory)
    })
    k.box(x + s * a, 1.594, doorZ, 0.089, 2.825, 0.093, white)
    k.box(x + s * 0.527, 1.544, doorZ, 0.057, 2.646, 0.064, lead)
    k.cyl(x + 0.429, 1.274, doorZ + s * 0.078, 0.018, 0.018, 0.572, 'metal:#ad945e', 8)
  }
  for (const y of [1.027, 1.521]) k.box(x + 0.429, y, doorZ, 0.029, 0.027, 0.159, 'metal:#ad945e')
  for (const y of [0.253, 1.298, 2.872]) k.box(x, y, doorZ, 1.14, 0.081, 0.067, lead)
  k.box(x, 2.958, doorZ, a * 2, 0.109, 0.095, white)
}

function cardRack(k: Kit, x: number, z: number) {
  // A narrow display spinner glimpsed inside the doorway.
  k.cyl(x, 0.211, z, 0.296, 0.316, 0.065, lead, 8)
  k.cyl(x, 1.153, z, 0.023, 0.023, 1.86, lead, 6)
  k.box(x, 1.335, z, 0.46, 1.464, 0.452, ivory)
  for (let i = 0; i < 4; i++)
    k.at(x, 0, z, (i * Math.PI) / 2, () => {
      k.at(0, 0, 0.199, 0, () => postcards(k, 0, 0.696, 2, 9))
    })
}

function giftWall(k: Kit, north: boolean) {
  // College colours run along the folded sweatshirts and rugby scarves.
  for (const side of [-1, 1]) k.box(side * 1.037, 1.32, 0, 0.054, 2.279, 0.4, ivory)
  for (let i = 0; i < 4; i++) {
    const y = 0.44 + i * 0.52
    k.box(0, y, 0, 2.078, 0.053, 0.461, pine)
    for (let j = 0; j < 4; j++) {
      const x = (j - 1.5) * 0.506
      const shade = fabric[(i + j + (north ? 2 : 0)) % fabric.length]
      for (let t = 0; t < 2 + ((j + i) % 2); t++) {
        k.box(x + 0.017 * t, y + 0.087 + t * 0.122, 0.029, 0.411, 0.115, 0.333, shade)
        panel(k, x - 0.083, y + 0.087 + t * 0.122, 0.197, 0.039, 0.112, ivory)
      }
    }
  }
}

function shopFloor(k: Kit) {
  // Narrow the left wall toward the rear, following the Aesop party line.
  const plaster = 'render:#ddcbb1'
  k.box(0.123, 0.087, -4.07, 7.029, 0.188, 6.514, 'weatheredOak:#97704f')
  k.box(0.123, 3.079, -4.07, 7.029, 0.128, 6.514, plaster)
  k.box(0, 3.076, -0.365, 7.784, 0.124, 1.031, plaster)
  k.box(0.103, 1.51, -7.265, 7.07, 3.03, 0.126, red)
  for (const side of [-1, 1]) {
    const x = side < 0 ? -3.361 : 3.602
    k.box(x, 1.559, -4.049, 0.11, 2.987, 6.562, plaster)
    const outer = side * 3.878
    k.box(outer, 1.538, -0.365, 0.108, 2.973, 1.035, ivory)
    k.box((outer + x) / 2, 1.548, -0.864, Math.abs(outer - x), 2.98, 0.102, plaster)
    k.at(x - side * 0.318, 0, -2.245, (-side * Math.PI) / 2, () => giftWall(k, side > 0))
    k.at(x - side * 0.318, 0, -4.902, (-side * Math.PI) / 2, () => {
      k.box(0, 0.42, 0, 2.134, 0.479, 0.468, pine)
      for (const s of [-1, 1]) shirts(k, s * 0.48, s > 0)
      k.box(0, 2.419, -0.086, 2.119, 0.053, 0.319, pine)
    })
    // Low island displays leave the centre aisle clear.
    k.at(side * 1.747, -0.451, -3.875, side * 0.146, () => {
      k.box(0, 0.563, 0, 1.697, 0.222, 0.633, blue)
      cabinet(k, 0, side > 0)
    })
    for (const z of [-1.33, -3.812, -6.278]) {
      k.cyl(side * 1.588, 2.854, z, 0.012, 0.012, 0.361, iron, 5)
      k.cyl(side * 1.588, 2.639, z, 0.107, 0.174, 0.158, side < 0 ? red : blue, 10)
      k.cyl(side * 1.588, 2.56, z, 0.145, 0.145, 0.012, '!#ffe3af', 10)
    }
  }
  cardRack(k, -1.185, -1.67)
  k.box(0.102, 0.602, -5.917, 2.532, 0.847, 0.73, blue)
  k.box(0.102, 1.042, -5.917, 2.621, 0.063, 0.793, pine)
  k.box(0.68, 1.149, -5.939, 0.343, 0.161, 0.273, lead)
  k.box(0.68, 1.322, -5.952, 0.388, 0.216, 0.081, '#28282e', 0.147)
  k.sign(0.12, 2.198, -7.191, 2.128, 0.243, 'JACKS ON TRINITY', 'transparent', ivory, 0, {
    font: 'Arial',
    tracking: 0.118,
    border: false,
  })
  for (const side of [-1, 1])
    k.at(2.151 * side, 0, -7.019, 0, () => {
      k.box(0, 1.439, -0.062, 1.306, 1.531, 0.184, blue)
      postcards(k, 0, 0.831, 5, 9)
    })
}

function fascia(k: Kit, w: number) {
  const x = w / 2,
    y = 3.886
  const red = '#941926',
    letters = '#f3ebdd'
  const type = { font: 'Arial,sans-serif', border: false, height: 0.88, tracking: 0.2, raised: true }
  k.box(x, 3.629, 0.092, w, 0.059, 0.135, white)
  k.box(x, y, 0.062, w, 0.482, 0.123, 'enamel:' + red)
  k.sign(x - 1.781, y, 0.139, 2.31, 0.409, 'JACKS', 'transparent', letters, 0, type)
  k.sign(x + 1.781, y, 0.139, 2.663, 0.395, 'TRINITY', 'transparent', '#ddd0bd', 0, { ...type, weight: 500 })
  for (const s of [-1, 1]) k.box(x + s * 0.487, y, 0.137, 0.194, 0.024, 0.028, letters)
  k.box(x, y, 0.131, 0.484, 0.471, 0.038, '#372737')
  for (const s of [-1, 1]) stroke(k, x - 0.225, y + s * 0.211, x + 0.225, y - s * 0.211, 0.154, 0.035, letters)
  panel(k, x, y, 0.157, 0.1, 0.468, letters)
  panel(k, x, y, 0.16, 0.055, 0.468, red)
  k.sign(x, y, 0.164, 0.444, 0.151, 'ON', '#231d25', letters, 0, { ...type, height: 0.98 })
  for (const u of [0.829, w - 0.829]) {
    k.cyl(u, y, 0.141, 0.112, 0.112, 0.022, lead, 16, Math.PI / 2)
    k.cyl(u, y, 0.155, 0.092, 0.092, 0.013, ivory, 16, Math.PI / 2)
    k.sign(u, y, 0.168, 0.152, 0.124, '34', 'transparent', '#29282a', 0, {
      font: 'Arial,sans-serif',
      height: 0.92,
    })
  }
  // Moulded timber shophead, pilasters with inset fillets and consoles.
  k.box(x, 4.268, 0.064, w, 0.302, 0.159, white)
  k.box(x, 4.131, 0.108, w, 0.051, 0.147, ivory)
  k.box(x, 4.395, 0.126, w, 0.071, 0.237, ivory)
  k.box(x, 4.465, 0.093, w, 0.077, 0.365, white)
  k.box(x, 4.51, 0.102, w, 0.031, 0.415, lead)
  for (const u of [0.193, w - 0.193]) {
    k.box(u, 1.404, 0.071, 0.356, 3.163, 0.143, white)
    panel(k, u, 1.805, 0.146, 0.237, 2.126, '#bcb5aa')
    k.box(u, 1.805, 0.15, 0.177, 2.064, 0.023, white)
    k.box(u, 3.031, 0.112, 0.381, 0.098, 0.156, ivory)
    k.box(u, 3.541, 0.076, 0.312, 1.012, 0.166, white)
    k.box(u, 4.038, 0.166, 0.276, 0.376, 0.139, white, -0.302)
    k.box(u, 4.359, 0.175, 0.323, 0.447, 0.27, ivory)
    panel(k, u, 4.356, 0.314, 0.217, 0.352, '#bdb7ab')
    panel(k, u, 4.356, 0.317, 0.165, 0.311, white)
    for (const s of [-1, 1]) k.box(u + s * 0.088, 4.603, 0.161, 0.196, 0.041, 0.32, white, 0, 0, -s * 0.325)
  }
  // Blade visible from both sides in 32.jpg and 33.jpg. The tenant's
  // lettering follows the 2016 view. The May 2026 photograph crops it.
  const post = w - 0.241
  k.box(post, 6.825, 0.121, 0.117, 0.248, 0.066, iron)
  k.rod(post, 6.825, 0.136, post, 6.825, 1.102, 0.026, iron)
  k.box(post, 6.111, 0.641, 0.046, 1.29, 0.752, '#48202b')
  for (const z of [0.345, 0.937]) k.box(post, 6.787, z, 0.024, 0.106, 0.029, iron)
  for (const s of [-1, 1])
    k.at(post, 6.111, 0.641, (s * Math.PI) / 2, () => {
      k.sign(0, 0.474, 0.028, 0.705, 0.232, 'JACKS', 'transparent', letters, 0, type)
      k.sign(0, -0.465, 0.028, 0.69, 0.176, 'TRINITY', 'transparent', letters, 0, type)
      for (const side of [-1, 1]) {
        panel(k, 0, side * 0.33, 0.027, 0.703, 0.012, letters)
        stroke(k, -0.319, side * 0.278, 0.319, -side * 0.278, 0.03, 0.042, letters)
      }
      panel(k, 0, 0, 0.033, 0.085, 0.581, letters)
      k.sign(0, 0, 0.039, 0.663, 0.169, 'ON', '#321c24', letters, 0, type)
    })
}

export function trinity33(k: Kit, w: number, top: number) {
  upper(k, w, top)
  windowCase(k, 0.372, w / 2 - 0.998, false)
  windowCase(k, w / 2 + 0.998, w - 0.372, true)
  entrance(k, w / 2)
  k.at(w / 2, 0, 0, 0, () => shopFloor(k))
  fascia(k, w)
}
