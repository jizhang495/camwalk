import { panel, stroke } from './blocks/botolphMasonry'
import { helliarRoom } from './helliarRoom'
import type { Kit } from './kit'
import { limestone } from './limestone'
import { archRing, ashlarFace, block, plate, reveal, type Pt } from './regional/bodleyMasonry'
import { windowGlass } from './wallPanel'

// No. 9 runs from the Chop House to the Eagle. Set out from the photograph
// by Smb1001 (17 September 2022), with local +Z out towards Bene’t Street.
const face = 0.166
const paint = '#efefea'
const shaded = '#c6c8c5'
const iron = 'metal:#28292b'
const bath = limestone('#bba584', 0.07)
const drip = limestone('#a08c72', 0.25)

function rect(x: number, w: number, low: number, high: number): Pt[] {
  const l = x - w / 2,
    r = x + w / 2
  return [
    [l, low],
    [r, low],
    [r, high],
    [l, high],
  ]
}

// Weather the limestone itself. The seam between this band and the main
// plate shares the same metre coordinates, including on the smaller drips.
function runoff(k: Kit, x: number, w: number, low: number, high: number, deep: boolean): Pt[] {
  const colour = deep ? limestone('#ae8c61', 0.14) : bath
  const n = Math.ceil(w / (deep ? 0.074 : 0.157))
  const edge = (i: number) => {
    const u = x - w / 2 + (w * i) / n
    const wave = Math.sin(27.9 * u + high) * Math.cos(9.53 * u)
    const run = (0.42 + wave * 0.29) * (high - low)
    const fade = deep ? 0.75 : 0.69
    return [
      [u, low, 1],
      [u, high - run, fade + 0.24 + wave * 0.085],
      [u, high, fade - wave * 0.29],
    ]
  }
  function tri([u, v, s]: number[], [l, m, t]: number[], [p, q, r]: number[]) {
    ashlarFace(
      k,
      [u, v, face],
      [l, m, face],
      [p, q, face],
      colour,
      [
        [u, v],
        [l, m],
        [p, q],
      ],
      [s, t, r]
    )
  }
  let a = edge(0)
  for (let i = 1; i <= n; i++) {
    const b = edge(i)
    for (let j = 0; j < 2; j++) {
      tri(a[j], b[j], b[j + 1])
      tri(a[j], b[j + 1], a[j + 1])
    }
    a = b
  }
  return rect(x, w, low, high)
}

function sash(k: Kit, x: number, bay: number, floor: number, w: number, low: number, high: number) {
  const y = (low + high) / 2,
    h = high - low
  const shop = floor === 0
  const guard = floor === 2 && bay < 2
  const rail = shop ? 2.15 : y
  // The two leaves sit on different tracks. The upper windows on the
  // west and middle bays have lost their small panes but retain guards.
  for (const upper of [false, true]) {
    const b = upper ? rail : low,
      t = upper ? high : rail
    const z = upper ? 0.054 : 0.035
    if (floor === 2) {
      // A cool inner face and a separate outer pane keep the sky glint
      // from washing out the thin bars when viewed from across the street.
      const room = ['#415164', '#556477', '#40536b'][bay]
      panel(k, x, (b + t) / 2, z - 0.016, w, t - b, room, upper ? 0.68 : 0.87, upper ? 0.95 : 1.15)
      panel(k, x, (b + t) / 2, z, w, t - b, 'plateGlass:#a4b4c4')
    } else if (shop) k.box(x, (b + t) / 2, z, w - 0.08, t - b, 0.006, 'plateGlass:#91a1ac')
    else windowGlass(k, x, (b + t) / 2, z, w, t - b, 2 + bay, false, 'glass:#273238')
    if (floor === 1) {
      for (const s of [-1, 1]) {
        const folds = (s < 0 ? [5, 4, 3] : [4, 3, 5])[bay]
        for (let i = 0; i < folds; i++) {
          const u = x + s * (w / 2 - 0.087 - i * 0.057)
          const head = upper ? t - 0.23 - 0.026 * Math.sin(2 * i + bay + s) : t
          const cloth = bay === 1 || s > 0 ? '#bec0a9' : '#c5bcaa'
          panel(k, u, (b + head) / 2, z + 0.005, 0.057, head - b, cloth, 0.78, upper ? 0.94 : 1.1)
          panel(k, u + 0.021, (b + head) / 2, z + 0.009, 0.015, head - b, '#686b60')
        }
      }
    }
    if (!shop) {
      for (const offset of guard ? [0] : [-w / 6, w / 6])
        panel(k, x + offset, (b + t) / 2, z + 0.015, 0.027, t - b, paint)
      if (!guard) panel(k, x, (b + t) / 2, z + 0.018, w - 0.08, 0.024, paint)
    }
  }
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.028), y, 0.071, 0.056, h, 0.085, paint)
    panel(k, x + s * (w / 2 - 0.067), y, 0.082, 0.022, h, shaded)
  }
  k.box(x, rail, 0.079, w - 0.11, 0.046, 0.063, paint)
  k.box(x, low + 0.046, 0.072, w - 0.11, 0.092, 0.087, paint)
  k.box(x, high - 0.064, 0.06, w, 0.128, 0.068, '#70695f')
  k.box(x, high - 0.113, 0.097, w - 0.081, 0.024, 0.049, shaded)
  panel(k, x, high - 0.036, 0.099, w, 0.043, '#3b352c')
  block(k, x, low - 0.097, low + 0.006, w + 0.13, 0.016, 0.244, drip, true)
  block(k, x, low - 0.117, low - 0.094, w + 0.11, 0.157, 0.228, limestone('#74604b', 0.28))
  if (guard) {
    for (const s of [-1, 1]) k.rod(x + s * 0.53, low, 0.24, x + s * 0.53, low + 0.41, 0.24, 0.012, iron, 5)
    for (const row of [0.14, 0.27, 0.41]) {
      k.box(x, low + row, 0.24, 1.073, 0.016, 0.016, iron)
      for (const s of [-1, 1]) k.box(x + s * 0.53, low + row, 0.161, 0.016, 0.016, 0.161, iron)
    }
  } else if (shop && bay === 2) {
    // Suspended notice sleeve behind the east sash. Copy is illegible.
    const u = x - 0.22
    for (const s of [-1, 1])
      k.box(u + s * 0.175, (low + rail) / 2, -0.055, 0.008, rail - low, 0.008, 'metal:#8d918f')
    k.box(u, 1.68, -0.05, 0.36, 0.43, 0.009, 'metal:#969b9e')
    panel(k, u, 1.68, -0.042, 0.336, 0.403, 'glass:#56616a', 0.6, 1.05)
  }
}

function basement(k: Kit, x: number) {
  const bars = 'metal:#676461'
  panel(k, x, 0.225, 0.023, 1.18, 0.39, '#272724')
  for (const y of [0.073, 0.37]) k.box(x, y, 0.127, 1.18, 0.023, 0.042, bars)
  for (const s of [-1, 1]) {
    for (const u of [0.18, 0.416, 0.495, 0.56]) k.box(x + s * u, 0.225, 0.118, 0.018, 0.385, 0.032, bars)
    stroke(k, x - 0.182, 0.218 + s * 0.11, x + 0.182, 0.218 - s * 0.11, 0.11, 0.016, bars)
    for (const t of [-1, 1]) {
      stroke(k, x + s * 0.18, 0.218, x + s * 0.41, 0.218 + t * 0.14, 0.11, 0.015, bars)
    }
  }
  k.box(x, 0.22, 0.124, 0.022, 0.37, 0.041, bars)
  k.box(x, -0.024, 0.231, 1.18, 0.076, 0.168, iron)
  for (let i = -9; i <= 9; i++) k.box(x + i * 0.06, 0.018, 0.231, 0.022, 0.013, 0.164, bars)
}

function salon(k: Kit, x: number) {
  // Keep the tread and both jambs clear of the two independent plinths.
  block(k, x, -0.16, 0.118, 1.21, 0.01, 0.225, limestone('#978b7d', 0.24), true)
  // A single glazed door and a two-light overlight sit at the inner end
  // of the painted recess. The return carries the letterbox.
  const pane = 'plateGlass:#a9bac1'
  const brass = 'metal:#a3834d'
  k.box(x, 0.077, -0.382, 1.1, 0.09, 0.794, 'honedStone:#897561')
  k.box(x, 3.103, -0.37, 1.1, 0.151, 0.835, paint)
  k.box(x, 2.519, -0.352, 1.04, 0.087, 0.81, paint)
  k.box(x, 2.797, -0.72, 1, 0.478, 0.008, pane)
  k.box(x, 2.797, -0.72, 0.036, 0.478, 0.055, shaded)
  k.box(x, 1.721, -0.72, 0.79, 1.34, 0.008, pane)
  k.box(x, 2.404, -0.72, 0.94, 0.143, 0.07, paint)
  k.box(x, 0.601, -0.72, 0.94, 0.97, 0.07, paint)
  k.box(x - 0.47, 0.99, -0.293, 0.026, 0.079, 0.231, iron)
  for (const s of [-1, 1]) {
    const jamb = x + s * 0.541
    k.box(jamb, 1.65, 0.095, 0.129, 3.08, 0.163, shaded)
    k.box(jamb + s * 0.045, 1.641, 0.175, 0.039, 3.058, 0.039, paint)
    k.box(jamb - s * 0.047, 1.575, 0.158, 0.029, 2.925, 0.071, paint)
    k.box(jamb - s * 0.074, 1.309, 0.083, 0.024, 2.368, 0.115, '#686960')
    k.box(jamb - s * 0.076, 2.798, 0.096, 0.032, 0.48, 0.074, '#8d8d82')
    k.box(jamb, 0.252, 0.117, 0.158, 0.28, 0.168, shaded)
    k.box(x + s * 0.526, 1.58, -0.39, 0.103, 2.94, 0.824, paint)
    k.box(x + s * 0.433, 1.3, -0.72, 0.113, 2.37, 0.072, paint)
    const u = x + s * 0.201
    for (const side of [-1, 1]) {
      k.box(u, 0.59, -0.72 + side * 0.036, 0.331, 0.677, 0.009, shaded)
      k.box(u, 0.59, -0.72 + side * 0.041, 0.297, 0.646, 0.012, paint)
    }
  }
  for (const side of [-1, 1]) {
    k.cyl(x + 0.399, 0.982, -0.72 + side * 0.063, 0.024, 0.024, 0.067, brass, 8, Math.PI / 2)
    k.ball(x + 0.399, 0.982, -0.72 + side * 0.104, 0.037, 0.037, 0.037, brass)
  }
  // Frosted initials follow the view out photographed from the salon.
  k.sign(x, 1.92, -0.711, 0.303, 0.24, 'PH', 'transparent', paint, 0, {
    height: 0.86,
    font: 'Georgia',
    border: false,
  })
  for (let i = 0; i < 20; i++) {
    const a = (i * Math.PI) / 10,
      b = ((i + 1) * Math.PI) / 10
    stroke(
      k,
      x + 0.191 * Math.cos(a),
      1.92 + 0.191 * Math.sin(a),
      x + 0.191 * Math.cos(b),
      1.92 + 0.191 * Math.sin(b),
      -0.711,
      0.012,
      paint
    )
  }
  k.box(x, 2.525, 0.098, 0.985, 0.094, 0.142, paint)
  k.box(x, 3.107, 0.099, 1.21, 0.166, 0.155, shaded)
  for (const y of [2.558, 3.032]) k.box(x, y, 0.172, 0.957, 0.021, 0.043, paint)
  for (const y of [2.584, 3.007]) k.box(x, y, 0.111, 0.938, 0.036, 0.051, '#85867c')
  k.box(x, 3.156, 0.175, 1.235, 0.06, 0.087, '#9b9a8c')
  k.box(x, 3.131, 0.203, 1.203, 0.021, 0.055, shaded)
  for (const s of [-1, 1]) k.cyl(x + s * 0.297, 3.088, 0.181, 0.012, 0.012, 0.01, iron, 6, Math.PI / 2)
  k.sign(x, 3.078, 0.184, 0.072, 0.079, '9', 'transparent', '#46443e', 0, {
    weight: 600,
    height: 0.85,
    border: false,
  })

  const navy = '#20202c'
  const trim = 'metal:#89898a'
  for (const y of [3.585, 4.275]) {
    k.box(x, y, 0.198, 0.127, 0.143, 0.064, trim)
    k.box(x, y, 0.647, 0.078, 0.031, 0.882, trim)
  }
  k.box(x, 3.93, 0.724, 0.055, 0.668, 0.691, navy)
  k.box(x, 3.93, 1.072, 0.069, 0.674, 0.026, trim)
  for (const s of [-1, 1]) {
    k.at(x + s * 0.028, 3.93, 0.724, (s * Math.PI) / 2, () => {
      k.cyl(0, 0.081, 0.005, 0.145, 0.145, 0.009, paint, 20, Math.PI / 2)
      k.cyl(0, 0.081, 0.012, 0.133, 0.133, 0.009, navy, 20, Math.PI / 2)
      const style = { border: false, pixelsPerMetre: 760, height: 0.86, weight: 500 }
      k.sign(0, 0.081, 0.021, 0.225, 0.157, 'PH', 'transparent', paint, 0, style)
      k.sign(0, -0.145, 0.007, 0.513, 0.074, 'Philip Helliar', 'transparent', paint, 0, style)
    })
  }
}

function fittings(k: Kit, w: number) {
  // The square hopper belongs to the Chop House. The lamp hangs immediately
  // east of the shared pipe, distinct from the one further along the Eagle.
  k.cyl(0.051, 4.942, 0.213, 0.047, 0.047, 10.24, iron)
  for (const y of [0.44, 2.85, 5.63, 8.37, 9.927]) k.cyl(0.051, y, 0.213, 0.063, 0.063, 0.048, iron)
  const bronze = 'metal:#815941'
  k.cyl(0.287, 5.792, 0.382, 0.119, 0.119, 1.632, '#f5f2ec', 12)
  for (const s of [-1, 1]) {
    const y = 5.792 + s * 0.845
    k.box(0.287, y - s * 0.167, 0.192, 0.115, 0.234, 0.073, bronze)
    k.rod(0.287, y - s * 0.191, 0.212, 0.287, y, 0.382, 0.043, bronze, 8)
    k.cyl(0.287, y, 0.382, 0.15, 0.15, 0.107, bronze, 12)
    k.cyl(0.287, y + s * 0.05, 0.382, 0.171, 0.171, 0.028, bronze, 12)
  }
  k.box(w / 2, 4.334, 0.211, w, 0.025, 0.038, iron)
  const cable = [
    [0, 4.388],
    [1.96, 4.354],
    [4.62, 4.41],
    [6.25, 4.405],
    [7.29, 4.315],
    [w, 4.379],
  ]
  for (let i = 1; i < cable.length; i++) {
    const [u, y] = cable[i - 1],
      [v, t] = cable[i]
    stroke(k, u, y, v, t, 0.245, 0.016, iron)
  }
}

export function benetNine(k: Kit, w: number) {
  const mid = w / 2
  const bays = [1.58, mid, w - 1.58]
  const openings = [rect(mid, 1.21, 0.112, 3.19)]
  const vent = archRing({ x: mid + 0.796, w: 0.165, sill: 0.042, spring: 0.225, apex: 0.3075 }, 0, 0, 4)
  openings.push(vent)
  plate(k, vent, [], 0.018, '#201f1d')
  const stains: Pt[][] = [
    runoff(k, mid, w - 0.034, 3.824, 4.328, false),
    runoff(k, mid, w - 0.034, 9.293, 9.571, false),
  ]
  for (const [bay, x] of bays.entries()) {
    const rows = [
      [1.21, 1, 3.19],
      [1.18, 4.475, 6.29],
      [1.14, 7.32, 8.82],
    ]
    for (const [floor, [width, low, high]] of rows.entries()) {
      if (floor === 0 && bay === 1) continue
      openings.push(rect(x, width, low, high))
      sash(k, x, bay, floor, width, low, high)
    }
    if (bay !== 1) {
      openings.push(rect(x, 1.18, 0.03, 0.42))
      basement(k, x)
      const length = mid - 0.605
      const centre = bay === 0 ? length / 2 : w - length / 2
      block(k, centre, 0.425, 0.48, length, 0.152, 0.205, drip, true)
    }
    stains.push(runoff(k, x, 1.156, 6.32, 7.206, true))
  }
  plate(k, rect(mid, w, -0.26, 10.305), [...openings, ...stains], face, bath)
  for (const cut of openings) reveal(k, cut, cut, face, 0.155, drip, 0.48)
  for (const s of [-1, 1]) {
    k.at(mid + s * mid, 0, face / 2, (s * Math.PI) / 2, () => {
      panel(k, 0, 5.0225, 0, face, 10.565, bath)
    })
  }
  block(k, mid, 9.57, 9.664, w, 0.154, 0.249, drip, true)
  block(k, mid, 9.57, 9.592, w, 0.238, 0.257, limestone('#785e46'))
  block(k, mid, 10.276, 10.36, w, 0, 0.238, limestone('#967f64'), true)
  helliarRoom(k, w)
  salon(k, mid)
  fittings(k, w)
}
