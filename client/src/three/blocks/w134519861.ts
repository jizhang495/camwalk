import type { Kit } from '../kit'
import { paradeJoinery } from '../ParadeShops'
import { coat, face, flat, panel as brick, soldiers, type Coat } from '../regional/homeFinish'
import { bar, paintWall, type Hole } from '../regional/homeFronts'
import { bevel, ellipse, panel, quad, strip } from '../regional/millPanels'
import { length, yawOf } from '../streetPlan'
import { windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// Whn64, 30 September 2023, parade-photo/7.jpg. No. 6 also shows the
// south capital, end of the display and shared chimney from an angle.
const black = '#302e32',
  iron = 'metal:#494448',
  brass = 'metal:#e2b46c',
  gold = '#fbdb85',
  white = '#faf9f6'
const fasciaTop = 3.91

function glazing(k: Kit, { x, low, top, w, lights, deep }: Hole, seed: number) {
  const z = 0.14 - deep,
    y = (low + top) / 2,
    h = top - low
  const sash = lights === 3
  if (lights === 4) {
    // The side lights have curtains. The inner panes face the warm stone
    // across the Parade, with the brightest reflection above the transom.
    for (const s of [-1, 1]) {
      const light = x + s * w * 0.1495
      const curtain = x + s * w * 0.3995
      const full = seed === 6
      windowGlass(k, curtain, y, z, w * 0.201, h, seed, false, full ? 'glass:#f3f6fc' : 'glass:#8f939e')
      for (let j = -2; j <= 2; j++) {
        const fold = curtain + j * 0.052
        strip(k, fold - s * 0.022, low, fold, top, z + 0.006, 0.017, full ? 'glass:#bcc4d2' : 'glass:#7e818b')
      }
      const panes = s < 0 ? ['#7e6048', '#a88967', '#b8bdc6'] : ['#9b866f', '#93795e', '#cbdae4']
      for (const [j, bottom] of [0, 0.35, 0.72].entries()) {
        const upper = [0.35, 0.72, 1][j]
        const mid = low + ((bottom + upper) * h) / 2
        k.at(light, mid, z - 0.006, (j - 1) * 0.02 * s, () =>
          windowGlass(k, 0, 0, 0, w * 0.299, (upper - bottom) * h, seed, j < 2, 'glass:' + panes[j])
        )
      }
      // A narrow return of the curtains inside the large lower lights.
      const edge = light + s * 0.195
      strip(k, edge - s * 0.042, low, edge, low + 0.72 * h, z + 0.003, 0.041, 'glass:#a6a198')
      strip(k, edge - s * 0.072, low, edge - s * 0.023, low + 0.72 * h, z + 0.005, 0.021, 'glass:#706659')
    }
    for (const u of [-0.299, 0, 0.299]) bar(k, x + u * w, y, z + 0.047, 0.094, h, 0.098, white)
    bar(k, x, y + h * 0.22, z + 0.057, w, 0.101, 0.091, white)
    bar(k, x, y - h * 0.15, z + 0.027, w, 0.026, 0.043, white)
    bar(k, x, y + h * 0.22 - 0.043, z + 0.106, w, 0.015, 0.017, '#c4c0b7')
  } else {
    for (const s of [-1, 1]) {
      const level = y + (s * h) / 4,
        face = z + (sash && s > 0 ? 0.023 : 0)
      const span = w / lights
      const tints = seed === 3 ? ['#7792ae', '#8c9bb3', '#a4aec0'] : ['#e0edff', '#edf3fa', '#bfd2e9']
      for (let i = 0; i < lights; i++) {
        const u = x - w / 2 + (i + 0.5) * span
        const index = (i + (s < 0 ? 2 : 0)) % 3
        // Separate panes catch slightly different parts of the sky. Keep
        // the meeting rail and all the narrow bars above the glazing.
        const tilt = ((i - (lights - 1) / 2) * 0.036 + 0.009) * s
        k.at(u, level, face, tilt, () => {
          const rows = sash ? 2 : 1
          for (let row = 0; row < rows; row++) {
            const middle = ((row - (rows - 1) / 2) * h) / (2 * rows)
            const tint = 'glass:' + tints[(index + row) % 3]
            windowGlass(k, 0, middle, 0, span, h / (2 * rows), seed, s < 0, tint)
          }
        })
      }
      if (sash) {
        bar(k, x, level, face + 0.016, w, 0.024, 0.024, white)
        for (const side of [-1, 1]) bar(k, x + (side * w) / 6, level, face + 0.018, 0.025, h / 2, 0.027, white)
      }
    }
    if (!sash) {
      bar(k, x, y, z + 0.04, 0.09, h, 0.085, white)
      if (seed === 3) {
        // A pale net curtain shows in the left light. The opposite pair
        // has only a small pale sticker in the bottom pane.
        for (let j = 0; j < 3; j++) {
          const edge = x - w * 0.41 + j * 0.047
          strip(k, edge, low, edge - 0.053, top, z + 0.012, 0.033, 'glass:#c1c7ce')
        }
      } else ellipse(k, x - w * 0.217, y - h * 0.096, z + 0.013, 0.046, 0.024, '#edeace', 6)
    }
    bar(k, x, y, z + 0.037, w, sash ? 0.059 : 0.044, 0.064, white)
    if (sash) bar(k, x, y - 0.029, z + 0.051, w, 0.019, 0.058, '#473e35')
  }
  const frame = sash ? 0.054 : 0.072
  for (const s of [-1, 1]) {
    bar(k, x + (s * (w - frame)) / 2, y, z + 0.043, frame, h, 0.092, white)
    bar(k, x, y + (s * (h - frame)) / 2, z + 0.043, w - 2 * frame, frame, 0.092, white)
  }
  bar(k, x, top - 0.014, z + 0.026, w, 0.029, 0.134, '#675848')
}

// Rain darkens the brick under the blocked opening much more than it
// does under either sash. Keep the brick courses running through the stain.
function runoff(k: Kit, holes: Hole[], x: number, buff: Coat) {
  const top = 6.745,
    low = 6.118
  holes.push({ x, w: 1.48, low, top, deep: 0, kind: 'passage', lights: 0 })
  const edges = [x - 0.74, x - 0.534, x - 0.221, x + 0.086, x + 0.474, x + 0.74]
  const gain = [1, 0.51, 0.266, 0.214, 0.474, 1]
  for (let i = 1; i < edges.length; i++) {
    const a = edges[i - 1],
      b = edges[i]
    face(
      k,
      [
        [a, low, 0.14],
        [b, low, 0.14],
        [b, top, 0.14],
        [a, top, 0.14],
      ],
      buff,
      [
        [a, low],
        [b, low],
        [b, top],
        [a, top],
      ],
      [1, 1, gain[i], gain[i - 1]]
    )
  }
}

function upper(k: Kit, w: number, top: number) {
  const holes: Hole[] = []
  const buff = coat('gault:#b9a68f:#ebdbc8:0.91')
  runoff(k, holes, 0.489 * w, buff)
  // The two blocked windows retain their own sills and splayed brick heads.
  for (const [lights, span, low, head, rise] of [
    [4, 1.748, fasciaTop, 5.84, 0.259],
    [3, 1.018, 6.745, 8.382, 0.191],
    [2, 0.972, 9.222, 10.302, 0.122],
  ]) {
    for (const u of [0.265, 0.489, 0.713]) {
      const blind = u === 0.489
      if (blind && lights === 4) continue
      const x = u * w,
        a = x - span / 2,
        b = x + span / 2
      const hole: Hole = { x, w: span, low, top: head, deep: 0.103, kind: 'window', lights }
      holes.push(hole)
      if (blind) brick(k, a, b, low, head, 0.037, buff, 0.18, 0.96, 0.75)
      else glazing(k, hole, x < w / 2 ? 3 : 6)
      if (lights !== 4) {
        k.box(x, low - 0.035, 0.134, span + 0.168, 0.077, 0.234, 'stone:#c1b3a2')
        k.box(x, low - 0.009, 0.234, span + 0.176, 0.024, 0.067, '#bcaa92')
      }
      const flare = lights === 4 ? 0.235 : 0.096
      soldiers(
        k,
        [
          [a, head, 0.148],
          [b, head, 0.148],
          [b + flare, head + rise, 0.148],
          [a - flare, head + rise, 0.148],
        ],
        coat(lights === 4 ? 'gault:#cabba7:#e9ded1:0.86' : 'gault:#98836a:#dfceb9:0.96'),
        rise,
        a,
        b
      )
    }
  }
  k.at(0, 0, 0.14, 0, () =>
    paintWall(k, {
      w,
      base: fasciaTop,
      tops: [
        [0, top],
        [w, top],
      ],
      holes,
      paint: () => buff,
      sills: 'street',
    })
  )
  for (const x of [0.012, w - 0.012])
    k.box(x, (top + fasciaTop) / 2, 0.065, 0.024, top - fasciaTop, 0.142, '#a18d75')
  k.box(w / 2, top - 0.356, 0.136, w, 0.088, 0.243, 'stone:#d0c0ae')
  k.box(w / 2, top - 0.302, 0.162, w, 0.041, 0.237, '#d2c4b9')
  k.box(w / 2, top - 0.165, 0.136, w, 0.297, 0.207, 'render:#dfd5c4')
  k.box(w / 2, top, 0.115, w, 0.055, 0.289, 'stone:#908577')
  // Whn64's two views separate the tall dark stack with its vented cowl
  // from a lower buff flue with an open clay pot. Setbacks are estimated.
  for (const tall of [true, false]) {
    const x = w - (tall ? 0.831 : 0.277)
    const rise = tall ? 2.466 : 2.243
    const tint = tall ? 'stock:#b5b6b7:#e5d8c7:0.98' : 'stock:#f7e6d7:#e9d2b3:0.88'
    k.box(x, top + rise / 2 - 0.02, -0.828, 0.481, rise + 0.04, 0.672, tint)
    const cap = top + rise
    k.box(x, cap + 0.035, -0.828, 0.525, 0.094, 0.72, 'stock:#e2d1bb')
    k.box(x, cap + 0.104, -0.828, 0.506, 0.054, 0.714, 'stone:#b3a896')
    if (tall) {
      k.cyl(x, cap + 0.222, -0.683, 0.127, 0.152, 0.201, '#b79978', 9)
      for (const s of [-1, 1]) {
        k.box(x + s * 0.093, cap + 0.418, -0.683, 0.051, 0.221, 0.223, '#d9c3a1', 0, 0, s * 0.077)
        k.box(x + s * 0.047, cap + 0.545, -0.683, 0.143, 0.049, 0.227, '#c4af8e', 0, 0, -s * 0.455)
      }
    } else {
      k.cyl(x, cap + 0.317, -0.692, 0.117, 0.141, 0.39, '#bf8c70', 10)
      k.cyl(x, cap + 0.494, -0.692, 0.138, 0.138, 0.06, '#ca9679', 10)
      k.cyl(x, cap + 0.526, -0.692, 0.101, 0.101, 0.009, '#59453c', 10)
    }
  }
}

// The black and gold roundels on the bracket and in the door's fanlight.
function roundel(k: Kit, r: number) {
  ellipse(k, 0, 0, 0, r, r, gold, 20)
  ellipse(k, 0, 0, 0.005, r * 0.876, r * 0.876, black, 20)
  ellipse(k, 0, 0, 0.009, r * 0.798, r * 0.798, '#d8ac56', 20)
  // A mortarboard and tassel in silhouette.
  panel(k, 0, -0.071 * r, 0.012, 0.59 * r, 0.35 * r, black)
  ellipse(k, 0, 0.135 * r, 0.015, 0.556 * r, 0.241 * r, black, 4)
  strip(k, 0.418 * r, 0.14 * r, 0.512 * r, -0.293 * r, 0.017, 0.061 * r, black)
  strip(k, -0.378 * r, -0.45 * r, 0.378 * r, -0.357 * r, 0.017, 0.078 * r, black)
}

function entrance(k: Kit, w: number) {
  const x = w * 0.509
  // The shared entrance supplies the two treads, pull, jambs and transom.
  const glass = 'plateGlass:#9faeb7'
  k.box(w * 0.5855, 1.51, 0.136, w * 0.023, 3.02, 0.276, black)
  k.box(x, 0.55, 0.038, 1.075, 0.701, 0.062, black)
  k.box(x, 2.486, 0.038, 1.075, 0.218, 0.062, black)
  k.box(x, 2.996, 0.038, 1.075, 0.049, 0.078, black)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.453, 1.64, 0.038, 0.179, 1.492, 0.062, black)
    k.box(x + s * 0.498, 2.787, 0.038, 0.095, 0.405, 0.083, black)
  }
  k.box(x, 2.787, 0.078, 0.912, 0.38, 0.008, glass)
  k.at(x, 2.779, 0.092, 0, () => roundel(k, 0.152))
  k.box(x, 1.642, 0.063, 0.734, 1.487, 0.008, glass)
  k.box(x - 0.391, 1.068, -0.05, 0.029, 0.233, 0.028, brass)
  for (const y of [0.962, 1.173]) k.box(x - 0.391, y, -0.02, 0.026, 0.026, 0.063, brass)
  bevel(k, x, 1.642, 0.105, 0.793, 1.541, 0.03, 0.032, '#383337')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.122, 1.642, 0.088, 0.026, 1.489, 0.031, '#928875')
    k.box(x, 1.642 + s * 0.247, 0.089, 0.736, 0.024, 0.034, '#928875')
    const u = x + s * 0.245
    panel(k, u, 1.004, 0.082, 0.106, 0.151, s > 0 ? '#e6464c' : '#3b659c')
    ellipse(k, u, 1.027, 0.086, 0.029, 0.029, white, 4)
    panel(k, u, 0.964, 0.086, 0.088, 0.017, white)
  }
  panel(k, x, 1.55, 0.085, 0.171, 0.215, white)
  for (const y of [1.51, 1.576]) panel(k, x, y, 0.092, 0.14, 0.026, '#b92c33')
  panel(k, x, 2.078, 0.085, 0.181, 0.242, '#637768')
  panel(k, x, 2.176, 0.091, 0.192, 0.041, white)
  ellipse(k, x, 2.068, 0.092, 0.039, 0.053, white, 6)
  ellipse(k, x + 0.232, 2.024, 0.084, 0.054, 0.054, '#bd387c', 10)
  panel(k, x + 0.232, 2.024, 0.091, 0.077, 0.013, white)
  bevel(k, x, 0.47, 0.103, 0.794, 0.284, 0.036, 0.035, '#343034')
  k.box(x, 0.769, 0.085, 0.307, 0.095, 0.042, 'metal:#716153')
  panel(k, x, 0.768, 0.109, 0.247, 0.031, '#181818')
  k.box(x, 0.235, 0.136, 1.015, 0.029, 0.134, 'metal:#a6997a')
}

function fittings(k: Kit, w: number) {
  // The roundel stands slightly across the sightline from No. 6.
  const post = w * 0.467
  k.box(post, 5.641, 0.164, 0.076, 0.863, 0.089, iron)
  k.at(post, 0, 0.166, -0.168, () => {
    k.rod(0, 5.98, 0, 0, 6.206, 1.096, 0.027, iron)
    k.rod(0, 5.669, 0, 0, 6.142, 0.81, 0.02, iron)
    for (const z of [0.34, 0.814]) k.rod(0, 5.98 + z * 0.206, z, 0, 5.839, z, 0.012, iron)
    k.at(0, 5.517, 0.577, Math.PI / 2, () => {
      k.cyl(0, 0, 0, 0.442, 0.442, 0.06, iron, 20, Math.PI / 2)
      for (const s of [-1, 1]) k.at(0, 0, s * 0.033, s < 0 ? Math.PI : 0, () => roundel(k, 0.41))
    })
  })
  k.box(0.423 * w, 4.222, 0.21, 0.195, 0.355, 0.143, '#e9e4d9')
  k.box(0.423 * w, 4.127, 0.285, 0.178, 0.046, 0.014, '#b4a28a')
  k.box(w - 0.073, 7.217, 0.148, 0.019, 6.536, 0.018, '#cec09e')
  // Two cranked rails over the lettering and the folded chains by the capitals.
  for (const [a, b] of [
    [0.023, 0.417],
    [0.432, 0.976],
  ]) {
    k.box(((a + b) * w) / 2, 3.812, 0.366, (b - a) * w, 0.029, 0.036, '#595352')
    for (const x of [a * w, b * w]) {
      k.box(x, 3.806, 0.317, 0.046, 0.052, 0.137, iron)
      k.rod(x, 3.813, 0.369, x, 3.753, 0.425, 0.018, iron)
      k.rod(x, 3.753, 0.425, x, 3.439, 0.425, 0.017, iron)
      for (const s of [-1, 1]) strip(k, x + s * 0.04, 3.706, x, 2.544, 0.414, 0.011, '#94785c')
    }
  }
}

function fascia(k: Kit, w: number) {
  k.box(w / 2, 3.463, 0.141, w, 0.895, 0.308, '#3f3b3d')
  k.box(w / 2, 3.197, 0.29, w, 0.218, 0.06, '#393638')
  k.box(w / 2, 3.035, 0.298, w, 0.071, 0.126, iron)
  k.box(w / 2, 3.314, 0.297, w, 0.047, 0.081, '#17171a')
  k.box(w / 2, 3.668, 0.314, w, 0.049, 0.094, 'metal:#b3ac9e')
  k.box(w / 2, 3.691, 0.34, w, 0.016, 0.057, '#988f87')
  k.box(w / 2, fasciaTop, 0.19, w, 0.096, 0.409, iron)
  const lettering = { border: false, raised: true, font: 'Arial,sans-serif', height: 0.95 }
  k.sign(w * 0.211, 3.497, 0.305, 2.835, 0.217, 'INDELIBLY CAMBRIDGE', 'transparent', gold, 0, lettering)
  k.sign(w * 0.915, 3.497, 0.305, 0.419, 0.23, '7-8', 'transparent', gold, 0, lettering)
  // Three reeded pilasters with gilded leaves curling out under the fascia.
  for (const [u, span] of [
    [0.014, 0.028],
    [0.4245, 0.039],
    [0.976, 0.048],
  ]) {
    const x = w * u,
      d = w * span
    k.box(x, 1.51, 0.158, d, 3.02, 0.32, black)
    k.box(x, 0.084, 0.189, d, 0.168, 0.36, '#302f32')
    k.box(x, 3.119, 0.318, d - 0.018, 0.324, 0.093, black)
    for (const y of [2.96, 3.28]) k.box(x, y, 0.336, d - 0.014, 0.017, 0.076, brass)
    for (const s of [-1, 1]) {
      const a = x + s * d * 0.264
      k.box(a, 1.55, 0.329, 0.029, 2.778, 0.042, '#343133')
      ellipse(k, a, 3.215, 0.37, 0.15 * d, 0.044, brass)
      ellipse(k, a, 3.215, 0.374, 0.083 * d, 0.025, black)
      strip(k, x, 2.984, a, 3.214, 0.377, 0.018, brass)
      ellipse(k, a, 3.077, 0.373, d * 0.125, 0.061, brass, 4)
    }
    ellipse(k, x, 3.168, 0.378, 0.03, 0.093, gold, 4)
    k.box(x, 1.55, 0.324, 0.019, 2.778, 0.034, '#121215')
  }
}

// The wheel remains beside the same print in both views, so the bicycle
// is treated as window dressing below the shelf. Its depth is uncertain.
function bicycle(k: Kit) {
  for (const x of [-0.738, 0.404]) {
    const r = 0.358
    for (let i = 0; i < 20; i++) {
      const a = (i * Math.PI) / 10,
        b = a + Math.PI / 10
      const u = x + r * Math.cos(a),
        v = 0.834 + r * Math.sin(a)
      strip(k, u, v, x + r * Math.cos(b), 0.834 + r * Math.sin(b), 0.141, 0.032, '#575350')
      if (i % 2 === 0) strip(k, x, 0.834, u, v, 0.139, 0.006, '#888582')
    }
    ellipse(k, x, 0.834, 0.161, 0.025, 0.025, '#b9b8ac')
  }
  for (const [a, b, c, d] of [
    [-0.738, 0.834, -0.29, 0.784],
    [-0.738, 0.834, -0.462, 1.181],
    [-0.29, 0.784, -0.493, 1.254],
    [-0.29, 0.784, 0.241, 1.117],
    [-0.462, 1.181, 0.209, 1.181],
    [0.404, 0.834, 0.182, 1.264],
  ])
    strip(k, a, b, c, d, 0.152, 0.029, '#73888a')
  ellipse(k, -0.29, 0.784, 0.164, 0.087, 0.087, '#aaa597', 12)
  ellipse(k, -0.29, 0.784, 0.167, 0.064, 0.064, '#282626', 12)
  strip(k, -0.36, 0.831, -0.167, 0.702, 0.173, 0.016, '#c2b9a9')
  k.box(-0.508, 1.253, 0.148, 0.195, 0.038, 0.085, '#663827')
  k.box(0.239, 1.26, 0.151, 0.142, 0.024, 0.134, '#a39d8d')
}

function bear(k: Kit, x: number, y: number, jersey: string) {
  const fur = '#bc8f68'
  k.box(x, y + 0.069, 0.157, 0.105, 0.103, 0.09, jersey)
  k.ball(x, y + 0.151, 0.159, 0.066, 0.058, 0.059, fur)
  for (const s of [-1, 1]) {
    ellipse(k, x + s * 0.053, y + 0.192, 0.164, 0.023, 0.025, fur, 8)
    ellipse(k, x + s * 0.026, y + 0.162, 0.218, 0.007, 0.008, black, 6)
    ellipse(k, x + s * 0.055, y + 0.031, 0.211, 0.035, 0.031, fur, 8)
    strip(k, x + s * 0.046, y + 0.104, x + s * 0.081, y + 0.069, 0.175, 0.035, fur)
  }
  ellipse(k, x, y + 0.131, 0.22, 0.031, 0.019, '#edd5b3', 8)
  ellipse(k, x, y + 0.138, 0.223, 0.012, 0.008, black, 6)
}

function shirt(k: Kit, x: number, tint: string, ink: string, long: boolean) {
  const shoulder = long ? (x > 0 ? 1.943 : 1.852) : 1.805
  k.box(x, 2.382, 0.118, 0.009, 1.121, 0.009, iron)
  k.box(x, (shoulder + 1.314) / 2, 0.121, 0.326, shoulder - 1.314, 0.074, tint)
  for (const s of [-1, 1]) {
    strip(k, x, shoulder + 0.087, x + s * 0.194, shoulder - 0.011, 0.127, 0.019, '#b79059')
    const len = long ? shoulder - 1.295 : 0.18
    const pitch = s * (long ? 0.127 : 0.59)
    k.box(x + s * 0.192, shoulder - len / 2 - 0.008, 0.128, 0.086, len, 0.074, tint, 0, 0, pitch)
    strip(k, x + s * 0.158, shoulder - 0.065, x + s * 0.238, shoulder - 0.116, 0.172, 0.016, ink)
    // A broad fold on either side leaves the centre clear for the print.
    const hem = x + s * 0.123
    k.tri([hem - 0.04, 1.34, 0.16], [hem - 0.009, 1.34, 0.192], [hem, shoulder, 0.16], tint)
    k.tri([hem - 0.009, 1.34, 0.192], [hem + 0.04, 1.34, 0.16], [hem, shoulder, 0.16], tint)
    if (!long) strip(k, x, shoulder - 0.116, x + s * 0.124, shoulder - 0.149, 0.174, 0.023, ink)
  }
  ellipse(k, x, shoulder, 0.171, 0.075, 0.039, '#393539')
  panel(k, x, shoulder - 0.177, 0.176, 0.117, 0.011, ink)
  panel(k, x, 1.334, 0.17, 0.334, 0.019, '#b2a69a')
  if (!long) return
  k.sign(x, shoulder - 0.123, 0.186, 0.303, 0.07, 'CAMBRIDGE', 'transparent', '#351d32', 0, {
    border: false,
    height: 1,
    pixelsPerMetre: 710,
  })
  // Baseball cap on the neck form, with a projecting peak.
  k.box(x, shoulder + 0.061, 0.124, 0.106, 0.145, 0.118, '#e0c8a4')
  k.ball(x, shoulder + 0.128, 0.126, 0.096, 0.083, 0.086, x < 0 ? '#e695a3' : '#f8c8cc')
  k.box(x, shoulder + 0.097, 0.203, 0.149, 0.02, 0.104, x < 0 ? '#cf8190' : '#ebbbcf', 0.37)
  panel(k, x, shoulder + 0.144, 0.214, 0.047, 0.031, '#f1e1c7')
  if (x > 0) {
    panel(k, x, shoulder - 0.25, 0.167, 0.091, 0.096, '#733d3c')
    panel(k, x, shoulder - 0.25, 0.169, 0.016, 0.095, white)
    panel(k, x, shoulder - 0.247, 0.171, 0.091, 0.016, white)
  }
}

function tote(k: Kit, x: number, z: number, fabric: string) {
  k.box(x, 0.574, z, 0.263, 0.222, 0.067, fabric)
  for (const s of [-1, 1]) {
    strip(k, x + s * 0.081, 0.655, x + s * 0.048, 0.785, z + 0.038, 0.019, fabric)
    ellipse(k, x + s * 0.049, 0.558, z + 0.038, 0.036, 0.036, '#503632', 10)
    ellipse(k, x + s * 0.049, 0.558, z + 0.041, 0.026, 0.026, fabric, 10)
    strip(k, x + s * 0.049, 0.558, x + s * 0.022, 0.606, z + 0.045, 0.01, '#503632')
  }
  panel(k, x, 0.783, z + 0.038, 0.105, 0.018, fabric)
  panel(k, x, 0.591, z + 0.043, 0.065, 0.014, '#503632')
}

function clothing(k: Kit) {
  bicycle(k)
  shirt(k, -1.076, '#ffd6ec', '#59293e', true)
  shirt(k, -0.26, '#489995', white, false)
  // Hang the grey shirt slightly higher, clear of the outer mullion.
  k.at(0, 0.069, -0.028, 0, () => shirt(k, 0.694, '#ced2dc', '#89374b', false))
  shirt(k, 1.141, '#fffff7', '#213f3d', true)
  tote(k, 0.253, 0.218, '#fff5d9')
  k.box(-0.417, 0.513, 0.19, 0.299, 0.089, 0.062, '#94acbf', 0, 0, 0.091)
  panel(k, -0.417, 0.51, 0.225, 0.172, 0.023, '#e2e2de')
  for (const [i, tint] of ['#5e5162', white, '#873843', '#929095', white, '#304f63'].entries()) {
    const x = 0.183 + ((i % 3) - 1) * 0.015
    k.box(x, 1.342 + i * 0.056, 0.153, 0.31, 0.054, 0.176, tint)
    for (const dx of [-0.089, 0, 0.089])
      panel(k, x + dx, 1.342 + i * 0.056, 0.245, 0.074, 0.019, i % 2 ? black : white)
  }
  bear(k, 0.219, 1.65, white)
  bear(k, 0.449, 1.313, '#941c2b')
  k.ball(1.161, 0.605, 0.134, 0.125, 0.154, 0.082, '#79859a')
  panel(k, 1.161, 0.587, 0.225, 0.233, 0.063, '#445069')
  ellipse(k, 1.161, 0.635, 0.222, 0.026, 0.034, white, 4)
  k.box(1.105, 0.801, 0.121, 0.653, 0.031, 0.185, '#977351')
  k.at(1.014, 0.354, -0.012, 0, () => tote(k, 0, 0.151, '#ebb17e'))
  k.box(1.218, 0.943, 0.098, 0.113, 0.25, 0.073, '#963840')
  k.box(-0.736, 1.512, 0.123, 0.028, 0.405, 0.045, '#e2ba81')
  k.ball(-0.736, 1.72, 0.12, 0.103, 0.111, 0.069, '#cce2f4')
  panel(k, -0.736, 1.685, 0.19, 0.181, 0.041, '#803c3f')
  // Applied lettering on the plate. Leave a clear gap over the stock.
  const type = { border: false, height: 0.96, pixelsPerMetre: 440 }
  k.sign(-1.006, 2.198, 0.297, 0.532, 0.11, 'INDELIBLY', 'transparent', gold, 0, type)
  k.sign(0.872, 2.198, 0.297, 0.589, 0.11, 'CAMBRIDGE', 'transparent', gold, 0, type)
  for (const [i, word] of ['CAMBRIDGE', 'UNIVERSITY', 'OFFICIAL', 'MERCHANDISE'].entries())
    k.sign(0, [2.501, 2.406, 1.887, 1.792][i], 0.297, 0.791, 0.12, word, 'transparent', white, 0, type)
  panel(k, 0, 2.202, 0.296, 0.315, 0.28, '#dc2934')
  k.tri([-0.1575, 2.062, 0.296], [0, 1.969, 0.296], [0.1575, 2.062, 0.296], '#dc2934')
  panel(k, 0, 2.151, 0.299, 0.054, 0.356, white)
  panel(k, 0, 2.209, 0.299, 0.31, 0.052, white)
  for (const s of [-1, 1]) {
    strip(k, 0.1575 * s, 2.342, 0.1575 * s, 2.062, 0.303, 0.016, gold)
    strip(k, 0.1575 * s, 2.062, 0, 1.969, 0.303, 0.016, gold)
    for (const y of [2.103, 2.282]) {
      ellipse(k, 0.091 * s, y, 0.302, 0.035, 0.037, gold, 6)
      for (const dx of [-0.035, 0.035]) ellipse(k, 0.091 * s + dx, y, 0.301, 0.017, 0.045, gold, 4)
    }
  }
  panel(k, 0, 2.343, 0.303, 0.325, 0.016, gold)
  panel(k, 0, 2.211, 0.303, 0.051, 0.059, '#8f623f')
}

function bunting(k: Kit) {
  // The bunting hangs just inside the glass, in front of the upper shelf.
  const sag = (x: number) => (x < -0.13 ? 2.56 + 0.883 * (x + 0.78) ** 2 : 2.472 + 0.758 * (x - 0.65) ** 2)
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.26,
      l = x - 0.13,
      r = x + 0.13
    strip(k, l, sag(l), r, sag(r), 0.261, 0.009, white)
    const a = x - 0.086,
      b = x + 0.086,
      y = sag(a),
      v = sag(b)
    quad(k, [a, y - 0.192, 0.25], [b, v - 0.192, 0.25], [b, v, 0.25], [a, y, 0.25], '#23355c')
    for (const [j, tint] of [white, '#df2840'].entries()) {
      const z = 0.252 + j * 0.006
      strip(k, a, y - 0.192, b, v, z, j ? 0.009 : 0.025, tint)
      strip(k, a, y, b, v - 0.192, z, j ? 0.009 : 0.025, tint)
      strip(k, a, y - 0.096, b, v - 0.096, z + 0.002, j ? 0.021 : 0.039, tint)
      strip(k, x, sag(x), x, sag(x) - 0.192, z + 0.002, j ? 0.021 : 0.039, tint)
    }
  }
}

function souvenirs(k: Kit) {
  bunting(k)
  const colours = ['#dc8866', '#60a9bb', '#b44356', '#f0c87a', '#68859c', '#e2daca']
  for (const y of [0.876, 1.786]) k.box(0, y, 0.14, 3.034, 0.032, 0.212, '#936d52')
  for (const x of [-1.085, -0.67, 0.677]) {
    k.box(x, 2.111, 0.113, 0.014, 0.636, 0.014, iron)
    for (let i = 0; i < 3; i++) {
      const u = x + (i - 1) * 0.093
      const h = i === 1 ? 0.469 : 0.398
      k.box(u, 2.287 - h / 2, 0.139, 0.084, h, 0.052, colours[i + 1])
      for (const dy of [0.059, 0.099]) panel(k, u, 2.287 - h + dy, 0.167, 0.083, 0.018, white)
    }
  }
  // Boxes and mounted prints on the middle shelves.
  for (const y of [0.463, 0.892, 1.314]) {
    for (let i = 0; i < (y === 0.463 ? 9 : 13); i++) {
      if (y === 0.892 && i >= 6 && i <= 9) continue
      if (y === 1.314 && i >= 10) continue
      if (y === 0.463 && (i === 5 || i === 6)) continue
      const x = (i - 6) * 0.228,
        h = 0.168 + 0.036 * ((i * 5 + Math.round(y * 10)) % 4)
      const tint = colours[(i + Math.round(y * 8)) % colours.length]
      k.box(x, y + h / 2, 0.136, 0.197, h, 0.159, i % 3 ? tint : '#e9dfcd')
      if (i % 3) {
        panel(k, x, y + h * 0.78, 0.219, 0.165, 0.021, white)
        panel(k, x, y + h * 0.55, 0.219, 0.092, 0.011, '#3c3231')
      } else {
        panel(k, x, y + h * 0.57, 0.219, 0.158, h * 0.667, tint)
        ellipse(k, x, y + h * 0.63, 0.222, 0.042, 0.051, gold, 4)
      }
    }
  }
  // Two prints in broad cream mounts under the burgundy shirt.
  for (const s of [-1, 1]) {
    const x = 1.089 + s * 0.178
    const h = s < 0 ? 0.278 : 0.386
    k.box(x, 1.314 + h / 2, 0.116, 0.319, h, 0.052, '#eee7da')
    panel(k, x, 1.33 + h / 2, 0.147, 0.254, h * 0.66, '#afbfc9')
    for (let i = -2; i <= 2; i++) {
      const u = x + i * 0.044
      const height = i % 2 ? 0.088 : 0.133
      panel(k, u, 1.39 + height / 2, 0.151, 0.042, height, i % 2 ? '#68716e' : '#796e63')
      panel(k, u, 1.44, 0.155, 0.012, 0.039, '#e5d6b5')
    }
  }
  tote(k, -0.098, 0.157, '#d29972')
  // Low line of bright duck souvenirs under the scarves lettering.
  for (let i = 0; i < 6; i++) {
    const x = -0.044 + i * 0.151
    ellipse(k, x, 0.935, 0.18, 0.067, 0.044, i % 3 === 2 ? '#57acd9' : '#ffce23', 8)
    ellipse(k, x + 0.029, 0.986, 0.184, 0.034, 0.035, '#ffe657', 8)
    ellipse(k, x + 0.041, 0.993, 0.191, 0.007, 0.008, black, 6)
    ellipse(k, x + 0.064, 0.977, 0.189, 0.021, 0.009, '#f3833c', 6)
  }
  for (let i = 0; i < 4; i++) {
    bear(k, 0.803 + i * 0.184, 0.463, colours[i])
    bear(k, -0.224 + i * 0.212, 1.802, colours[i + 2])
  }
  k.at(0, 0.488, 0, 0, () => shirt(k, 1.076, '#72253c', white, false))
  const lettering = { border: false, font: 'Georgia,serif', height: 0.95 }
  k.sign(0.006, 1.207, 0.298, 0.719, 0.142, 'SCARVES', 'transparent', gold, 0, lettering)
  k.sign(1.025, 1.207, 0.298, 0.847, 0.141, 'TEDDY BEARS', 'transparent', gold, 0, lettering)
}

function cabinet(k: Kit, w: number) {
  // Open-backed cases. Keep the hanging rail and supports visible in
  // silhouette against the merchandise deeper in the shop.
  k.box(0, 0.333, -0.124, w, 0.228, 0.344, '#644431')
  k.box(0, 0.441, -0.036, w, 0.036, 0.499, '#b49876')
  for (const u of [-0.457, -0.224, 0.199, 0.445]) {
    k.box(u * w, 1.707, 0.048, 0.049, 2.51, 0.041, '#a67a4e')
    panel(k, u * w, 1.707, 0.072, 0.013, 2.51, '#c7a376')
  }
  k.box(0, 2.864, 0.074, w, 0.092, 0.095, '#998870')
  k.box(0, 2.768, 0.081, w, 0.019, 0.045, '#493d30')
  k.box(0, 2.421, 0.081, w, 0.026, 0.054, '#896846')
}

// Whn64's door view looks down the middle of the shop. Continue the
// window's timber framing and stock along the walls, leaving that aisle clear.
function shopRoom(k: Kit) {
  const wood = 'weatheredOak:#936645'
  const dark = '#503c33'
  const ink = ['#8d3740', '#455366', '#6e8b88', '#ebd9c5', '#485861', '#976667']
  const rear = -6.75
  // The party wall on the right slopes inwards towards the back.
  for (const [y, tint] of [
    [0.228, 'weatheredOak:#987456'],
    [3.016, '#d9c9aa'],
  ] as const)
    quad(k, [0.18, y, 0.016], [7.96, y, 0.016], [7.43, y, rear], [0.18, y, rear], tint)
  k.box(3.81, 1.62, rear, 7.31, 2.81, 0.099, '#8d7961')
  for (const side of [-1, 1]) {
    const right = side > 0
    const yaw = right ? -Math.PI / 2 + Math.atan2(0.53, 6.75) : Math.PI / 2
    k.at(right ? 7.695 : 0.18, 0, -3.364, yaw, () => {
      k.box(0, 1.62, 0, 6.84, 2.81, 0.094, '#b19871')
      k.box(0, 0.471, 0.227, 6.22, 0.48, 0.4, dark)
      for (const h of [0.72, 1.128, 2.246]) k.box(0, h, 0.24, 6.22, 0.044, 0.442, wood)
      for (let i = -2; i <= 2; i++) {
        const u = i * 1.22
        k.box(u - 0.592, 1.53, 0.18, 0.062, 1.864, 0.318, wood)
        k.box(u, 2.066, 0.265, 1.19, 0.023, 0.024, brass)
        // Two piles of knitwear and a run of hanging college scarves.
        for (const s of [-1, 1])
          for (let n = 0; n < 4; n++)
            k.box(
              u + s * 0.241,
              0.784 + n * 0.079,
              0.254,
              0.403,
              0.076,
              0.298,
              ink[(i + 3 + n + s) % ink.length]
            )
        for (let j = 0; j < 5; j++) {
          const x = u + (j - 2) * 0.203,
            h = 0.61 + ((i + 3 + j) % 3) * 0.088
          k.box(x, 2.072 - h / 2, 0.259, 0.162, h, 0.083, ink[(2 * i + 6 + j) % ink.length])
          for (const dy of [0.067, 0.126]) k.box(x, 2.072 - h + dy, 0.302, 0.16, 0.027, 0.009, white)
        }
      }
    })
    for (const d of [1.43, 3.65, 5.76]) {
      const x = 3.91 + side * 1.61
      k.box(x, 2.961, -d, 1.327, 0.102, 0.128, iron)
      k.box(x, 2.903, -d, 1.244, 0.024, 0.101, 'light:#ffebbf')
    }
    // Low floor stands face the street on either side of the entrance.
    k.at(4.22 + side * 1.857, 0, -2.462, -side * 0.139, () => {
      k.box(0, 0.545, 0, 1.517, 0.65, 0.741, dark)
      k.box(0, 0.878, 0, 1.59, 0.06, 0.789, wood)
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.276
        k.box(x, 1.06, -0.114, 0.244, 0.306, 0.223, ink[i + 2])
        if (side < 0) bear(k, x, 0.909, ink[3 - i])
        else k.at(x, 0.45, 0, 0, () => tote(k, 0, 0.162, i % 2 ? '#d3956c' : '#e1d5be'))
      }
    })
  }
  k.at(3.81, 0, rear + 0.07, 0, () => {
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.769
      brick(k, x - 0.381, x + 0.381, 0.25, 2.91, 0.003, flat(i % 2 ? '#775742' : '#846349'), 0, 0.48, 1)
      shirt(k, x, ink[(i + 6) % ink.length], white, false)
    }
    k.box(0, 1.25, 0.163, 7.02, 0.089, 0.32, wood)
    k.box(0, 2.938, 0.112, 7.02, 0.102, 0.231, dark)
    k.sign(0, 2.558, 0.174, 2.49, 0.306, 'INDELIBLY CAMBRIDGE', black, gold, 0, { border: false })
    k.box(0, 0.657, 1.439, 3.021, 0.868, 0.613, wood)
    k.box(0, 1.107, 1.439, 3.128, 0.058, 0.72, dark)
    k.box(0.807, 1.238, 1.444, 0.066, 0.232, 0.082, iron)
    k.box(0.807, 1.42, 1.459, 0.42, 0.284, 0.068, black, -0.158)
    k.at(-0.816, 0.676, 1.447, 0, () => tote(k, 0, 0.041, '#efe2c7'))
  })
}

const model: BuildingDetail = {
  id: 'w134519861',
  shopOpenings: [{ from: [16, -34.93], to: [15.36, -26.66], head: 3.016, span: [0.028, 0.952] }],
  name: 'Indelibly Cambridge',
  aliases: ['indelibly', 'the lawson gallery', '7 kings parade', '8 kings parade'],
  view: [6, -29.6, 15.8, -30.6, 4.227],
  facade(_, { x, yaw }) {
    return x < 20 && Math.sin(yaw) < -0.69
  },
  extra(k, { points }, top) {
    const [b, a] = points
    const w = length(a, b)
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      upper(k, w, top)
      paradeJoinery(k, 7, w)
      entrance(k, w)
      shopRoom(k)
      fascia(k, w)
      fittings(k, w)
      k.at(w * 0.2165, 0, 0, 0, () => {
        cabinet(k, w * 0.377)
        souvenirs(k)
      })
      k.at(w * 0.7745, 0, 0, 0, () => {
        cabinet(k, w * 0.355)
        clothing(k)
      })
    })
  },
}
export default model
