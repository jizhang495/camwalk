import type { Vec2 } from '../../geo'
import { buildingLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { masonry, opening, panel, sash, sheet, stroke, type Opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Whn64, 30 September 2023, client/public/trinity/bar.jpg.
// https://commons.wikimedia.org/wiki/File:Cambridge_-_Junior_Parlour_Trinity_College_-_20230930081745.jpg
// https://clarendonfineart.com/collections/cambridge
const id = 'w1288648586'
const a: Vec2 = [44.88, -351.49],
  b: Vec2 = [46.82, -344.85]
const width = length(a, b),
  mid = width / 2
const joinery = '#605750',
  edge = '#776d64',
  ebony = '#382f2c'
const chalk = '#f9f7ed',
  stone = 'portland:#f7f1e4',
  lead = 'metal:#869197'
const red = 'mixedStock:#bd8d7f:#e1d6c8:0.81'
const pane = 'plateGlass:#bbc3c2'
const fan = 3.066,
  crown = 3.933,
  eave = 10.309

// The fan of rubbed brick terminates at a pale mask. Each row of four
// has slightly different brows and mouths, visible from the opposite gate.
function head(k: Kit, o: Opening, i: number) {
  const { x, head: y, w } = o,
    r = w / 2,
    h = y + 0.275
  sheet(
    k,
    [x - r, y, 0.009],
    [x + r, y, 0.009],
    [x + r + 0.093, h, 0.009],
    [x - r - 0.093, h, 0.009],
    '#b95f42',
    0.78,
    1
  )
  for (let j = -6; j <= 6; j++) {
    if (!j) continue
    stroke(k, x + (j * r) / 7, y, x + (j * (r + 0.093)) / 7, h, 0.014, 0.008, '#d79e7d')
  }
  k.box(x, h - 0.134, 0.047, 0.162, 0.271, 0.087, stone)
  k.box(x, h - 0.023, 0.075, 0.187, 0.05, 0.102, stone)
  k.box(x, y + 0.139, 0.105, 0.032, 0.081, 0.051, stone, 0.23)
  k.box(x, y + 0.029, 0.087, 0.109, 0.046, 0.047, chalk)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.036, y + 0.197, 0.097, 0.073, 0.029, 0.035, chalk, -s * 0.24)
    stroke(k, x + s * 0.061, y + 0.178, x + s * 0.018, y + 0.165, 0.096, 0.022, '#74614c')
    stroke(k, x + s * 0.047, y + 0.053 + (i % 2) * 0.017, x, y + 0.086, 0.095, 0.019, '#6d5949')
  }
}

// Two three-light dormers with flat lead caps, set into the tile slope.
// The street cornice sits below the 11.8 m survey edge. Keep the measured
// roof behind, closing the apron on both ends at the party walls.
function attic(k: Kit, h: number) {
  const tiles = 'agedClay:#5b5447'
  const low = eave + 0.049
  const back = h + 0.012
  const left: Point = [0, low, 0.508],
    right: Point = [width, low, 0.508]
  const l: Point = [0, back, -0.024],
    r: Point = [width, back, -0.024]
  const run = Math.hypot(back - low, 0.532)
  k.tri(left, right, r, tiles, [
    [0, 0],
    [width, 0],
    [width, run],
  ])
  k.tri(left, r, l, tiles, [
    [0, 0],
    [width, run],
    [0, run],
  ])
  k.tri(left, l, [0, low, -0.024], red)
  k.tri(right, [width, low, -0.024], r, red)
  for (const [j, x] of [1.953, 4.924].entries()) {
    const w = 1.491,
      y = eave + 0.793
    k.box(x, y, 0.161, w, 1.053, 0.637, chalk)
    for (const s of [-1, 0, 1]) {
      const u = x + s * 0.453
      panel(k, u, y, 0.483, 0.413, 0.937, j ? 'glass:#bac1c4' : 'glass:#c8e0fc')
      if (j || s !== 0) {
        const curtain = u + (j ? 0 : s * 0.107)
        panel(k, curtain, y, 0.49, j ? 0.406 : 0.192, 0.934, '#f2f5f5', 1, 0.64)
        for (const d of j ? [-3, -1, 1, 3] : [-1, 1])
          panel(k, curtain + d * 0.047, y, 0.497, 0.024, 0.933, '#c7c6bf', 1, 0.65)
      }
      panel(k, u, y, 0.505, 0.021, 0.948, chalk)
      for (const d of [-1, 1]) panel(k, u, y + d * 0.156, 0.508, 0.428, 0.023, chalk)
    }
    for (const d of [-1, 1]) {
      k.box(x + d * 0.226, y, 0.492, 0.066, 0.982, 0.063, chalk)
      k.box(x, y + d * 0.524, 0.154, w + 0.067, 0.079, 0.763, chalk)
    }
    k.box(x, y + 0.577, 0.145, w + 0.102, 0.037, 0.832, lead)
  }
}

function upper(k: Kit, h: number) {
  k.at(mid, 0, 0, 0, () => {
    const holes: Opening[] = []
    for (const u of [1.173, 2.747, 4.296, 5.792]) {
      holes.push(opening(u - mid, 0.872, 4.121, 6.386, 0.147), opening(u - mid, 0.859, 7.417, 9.501, 0.138))
    }
    masonry(k, width, crown, eave, red, holes, '#87594a')
    const glass = ['#797a65', '#b7d6fb', '#707968', '#c0defd', '#706b5b', '#d6e8fc', '#736e5d', '#c8dbef']
    for (const [i, o] of holes.entries()) {
      const { x, w, sill, head: y } = o
      head(k, o, Math.floor(i / 2))
      sash(k, o, glass[i])
      // Lower roller blinds end exactly on the first glazing bar.
      if (i % 2 === 0) {
        const drop = (y - sill - 0.1) / 4 + 0.05
        panel(k, x, y - drop / 2, -o.depth + 0.012, w - 0.145, drop, '#f7fbff', 1, 0.77)
      } else if (i !== 1) {
        const u = x + (i === 3 ? 0.288 : 0.253)
        panel(
          k,
          u,
          (sill + y) / 2,
          -o.depth + 0.012,
          i === 3 ? 0.102 : 0.164,
          y - sill - 0.103,
          '#e5e6e3',
          0.68,
          1
        )
        for (const d of [-1, 1])
          panel(k, u + d * 0.027, (sill + y) / 2, -o.depth + 0.018, 0.014, y - sill - 0.103, '#bbbebe')
      }
      k.box(x, y - 0.027, -0.032, w + 0.074, 0.056, 0.156, chalk)
      k.box(x, sill - 0.058, 0.081, w + 0.097, 0.054, 0.174, chalk)
      for (const d of [-1, 1])
        k.box(x + d * (w / 2 - 0.027), (sill + y) * 0.5, -0.041, 0.052, y - sill, 0.103, chalk)
    }
  })
  // Alternating short and long white quoins, interrupted by the storey band.
  for (const side of [-1, 1]) {
    for (const [start, stop] of [
      [crown + 0.04, 6.687],
      [6.886, 9.845],
    ]) {
      const step = (stop - start) / 12
      for (let j = 0; j < 12; j++) {
        const w = j % 2 ? 0.227 : 0.376
        k.box(mid + side * (mid - w / 2), start + step * (j + 0.5), 0.027, w, step - 0.021, 0.097, chalk)
      }
    }
  }
  k.box(mid, 6.784, 0.027, width, 0.2, 0.126, chalk)
  k.box(mid, 9.847, 0.058, width, 0.098, 0.217, stone)
  for (let i = 0; i < 26; i++) {
    const u = ((i + 0.5) * width) / 26
    k.box(u, 9.979, 0.126, 0.095, 0.181, 0.293, stone)
    k.box(u, 9.976, 0.246, 0.07, 0.102, 0.117, chalk, 0.27)
  }
  k.box(mid, 10.094, 0.128, width, 0.099, 0.422, chalk)
  k.box(mid, 10.224, 0.206, width, 0.178, 0.491, 'metal:#bcc8ce')
  k.box(mid, 10.331, 0.209, width, 0.067, 0.612, 'metal:#afb8ba')
  attic(k, h)
}

// Original unlabelled display arrangements. The photographs establish
// positions and sizes only. Gallery stock and dates change frequently.
type Piece = 'mosaic' | 'rose' | 'blue' | 'fold' | 'sun'

function relief(k: Kit, x: number, y: number, z: number, w: number, h: number, piece: Piece) {
  const trim = piece === 'mosaic' ? '#b39660' : piece === 'blue' ? '#ddd8c5' : '#494943'
  k.box(x, y, z, w, h, 0.057, trim)
  panel(k, x, y, z + 0.032, w - 0.047, h - 0.047, '#fffdf6', 0.89, 1)
  const line = (u: number, v: number, a: number, b: number, depth: number, size: number, tint: string) =>
    stroke(k, x + w * u, y + h * v, x + w * a, y + h * b, z + depth, h * size, tint)
  const disc = (u: number, v: number, r: number, tint: string) =>
    k.cyl(x + w * u, y + h * v, z + 0.052, h * r, h * r, 0.011, tint, 12, Math.PI / 2)
  if (piece === 'mosaic') {
    const glass = ['#468a73', '#b4533f', '#84a5af', '#dfb752', '#356572']
    panel(k, x, y, z + 0.039, w * 0.817, h * 0.73, '#494844')
    for (let i = 0; i < 7; i++) {
      const u = (i - 3) * 0.112
      const v = (((i * 3) % 5) - 2) * 0.075
      line(u, -0.33, u, v, 0.046, 0.129, glass[i % 5])
      line(u, v + 0.026, u, 0.33, 0.046, 0.129, glass[(i + 2) % 5])
    }
    line(-0.343, 0.196, 0.302, -0.098, 0.055, 0.034, '#fff5c7')
  } else if (piece === 'rose') {
    panel(k, x, y, z + 0.039, w * 0.78, h * 0.734, '#b9d2cb')
    disc(-0.1, -0.094, 0.185, '#e58fa7')
    disc(0.07, 0.126, 0.113, '#ddbd7c')
    disc(0.228, -0.073, 0.086, '#7b546d')
    line(-0.298, 0.047, 0.256, 0.246, 0.063, 0.025, '#2d6258')
  } else if (piece === 'blue') {
    panel(k, x, y, z + 0.039, w * 0.75, h * 0.746, '#254c61')
    for (let i = 0; i < 4; i++)
      line(
        -0.345,
        -0.282 + i * 0.109,
        0.345,
        0.261 - i * 0.119,
        0.044 + i * 0.005,
        0.081,
        i % 2 ? '#67afb6' : '#efe2ce'
      )
  } else if (piece === 'fold') {
    line(-0.281, 0.232, 0.116, -0.265, 0.04, 0.108, '#485573')
    line(0.223, 0.312, -0.179, -0.232, 0.048, 0.071, '#b45b49')
    line(-0.303, 0.04, 0.289, 0.197, 0.056, 0.035, '#a4ada6')
  } else {
    panel(k, x, y, z + 0.039, w * 0.75, h * 0.694, '#7fa0a1')
    disc(0.087, 0.101, 0.179, '#dec87a')
    line(-0.337, -0.244, 0.302, -0.102, 0.061, 0.101, '#4f7163')
  }
}

function easel(k: Kit, x: number, y: number, z: number, w: number, piece: Piece) {
  const wood = '#ad814d'
  for (const s of [-1, 1])
    k.rod(x + s * w * 0.329, y, z + 0.034, x + s * 0.044, y + 1.084, z - 0.103, 0.019, wood, 6)
  k.rod(x, y, z - 0.208, x, y + 1.031, z - 0.106, 0.022, wood, 6)
  k.box(x, y + 0.224, z + 0.042, w + 0.052, 0.043, 0.134, wood)
  relief(k, x, y + 0.589, z + 0.031, w, 0.693, piece)
}

function fanlight(k: Kit, l: number, r: number, z: number) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, 2.874, z, w, 0.396, 0.008, 'plateGlass:#a9b1a3')
  const count = Math.round(w / 0.09)
  for (let i = 1; i < count; i++) k.box(l + (i * w) / count, 2.874, z, 0.011, 0.367, 0.017, 'metal:#a5a396')
  k.box(x, 2.875, z, w, 0.012, 0.024, 'metal:#a5a396')
  k.box(x, 3.051, z, w, 0.047, 0.116, edge)
  k.box(x, 2.664, z + 0.018, w, 0.087, 0.112, edge)
}

// Two square display cases flank a much deeper pair of doorways.
function display(k: Kit, left: number, right: number, north: boolean) {
  const x = (left + right) / 2,
    w = right - left
  k.box(x, 0.203, -0.366, w, 0.316, 0.993, joinery)
  k.box(x, 0.369, -0.459, w + 0.039, 0.067, 1.257, edge)
  k.box(x, 0.199, -0.966, w, 0.284, 0.241, joinery)
  k.box(x, 0.206, 0.132, w - 0.182, 0.212, 0.037, edge)
  panel(k, x, 0.206, 0.154, w - 0.228, 0.157, joinery)
  relief(k, x, north ? 1.921 : 1.991, -0.727, w * 0.762, north ? 0.696 : 0.862, north ? 'mosaic' : 'blue')
  easel(k, x, 0.402, -0.266, w * 0.684, north ? 'rose' : 'fold')
  for (const side of [-1, 1]) {
    const u = x + side * (w / 2 - 0.022)
    k.box(u, 1.522, 0.112, 0.047, 2.295, 0.067, edge)
    // The hanging frame leaves a view around its edges into the gallery.
    k.rod(x + side * w * 0.28, 2.18, -0.733, x + side * w * 0.28, 2.652, -0.733, 0.005, ebony, 4)
  }
  const corner = north ? right - 0.022 : left + 0.022
  k.box(corner, 1.513, -0.483, 0.009, 2.218, 1.173, pane)
  k.box(corner, 2.874, -0.483, 0.039, 0.396, 1.173, joinery)
  k.box(x, 1.513, 0.108, w - 0.057, 2.218, 0.009, pane)
  fanlight(k, left, right, 0.111)
  k.box(x, 2.668, -0.492, w, 0.091, 1.183, edge)
  k.box(x, 2.609, -0.417, w - 0.181, 0.025, 0.06, '!#f8e9bf')
  for (const s of [-1, 1]) {
    k.cyl(x + s * w * 0.281, 2.556, -0.465, 0.039, 0.039, 0.105, ebony, 8)
    k.cyl(x + s * w * 0.281, 2.497, -0.465, 0.034, 0.034, 0.014, '!#ffe5b5', 8)
  }
}

function entrance(k: Kit, l: number, r: number, isGallery: boolean) {
  const x = (l + r) / 2,
    w = r - l
  // Step faces end behind the mapped street line. Access is exterior only.
  for (let i = 0; i < 3; i++)
    k.box(x, 0.088 + 0.071 * i, -0.67 - i * 0.121, w, 0.077, 0.837 - i * 0.242, 'portland:#d4c6ad')
  const door = x + (isGallery ? 0.222 : 0.184)
  const side = door - l - 0.455
  const jamb = r - door - 0.455
  k.box(l + 0.025, 1.449, -1.08, 0.05, 2.383, 0.09, joinery)
  k.box(l + side / 2, 0.34, -1.08, side, 0.162, 0.092, joinery)
  k.box(l + (side + 0.048) / 2, 1.51, -1.08, side - 0.04, 2.204, 0.009, pane)
  k.box(r - jamb / 2, 1.449, -1.08, jamb, 2.383, 0.09, joinery)
  k.box(x, 2.574, -1.08, w, 0.105, 0.09, joinery)
  k.box(door, 0.439, -1.08, 0.913, 0.337, 0.088, joinery)
  k.box(door, 1.566, -1.08, 0.794, 1.928, 0.009, pane)
  for (const s of [-1, 1]) {
    k.box(door + s * 0.424, 1.465, -1.061, 0.063, 2.333, 0.072, edge)
    for (const y of [1.213, 1.836]) k.box(door + s * 0.219, y, -1.064, 0.428, 0.029, 0.037, edge)
    k.box(door + s * 0.111, 1.566, -1.067, 0.022, 1.947, 0.039, edge)
  }
  k.box(door, 0.46, -1.035, 0.79, 0.256, 0.018, edge)
  k.box(door, 0.458, -1.014, 0.213, 0.064, 0.028, 'metal:#dddacb')
  k.cyl(door - 0.327, 1.267, -0.985, 0.016, 0.016, 0.534, 'metal:#dccba5', 8)
  for (const y of [1.036, 1.498])
    k.rod(door - 0.327, y, -0.985, door - 0.392, y, -1.052, 0.012, 'metal:#dccba5', 6)
  if (isGallery) easel(k, l + side / 2 + 0.165, 0.269, -0.79, side * 0.94, 'sun')
  fanlight(k, l, r, -1.057)
  k.box(x, 3.047, -0.542, w, 0.047, 1.207, edge)
  k.box(x, 3.008, -0.743, w * 0.573, 0.024, 0.061, '!#ffdda4')
}

// Two tapered bronze arcs cross above the stone plinth.
function sculpture(k: Kit) {
  k.box(0, 0.042, 0, 0.493, 0.084, 0.493, ebony)
  k.box(0, 0.542, 0, 0.567, 0.935, 0.567, 'honedStone:#f5f2e7')
  k.box(0, 1.034, 0, 0.396, 0.049, 0.334, 'metal:#433329')
  for (const s of [-1, 1]) {
    const bronze = s < 0 ? 'metal:#b47e45' : 'metal:#50877b'
    const point = (t: number): Point => [
      s * (0.26 * Math.sin(t * 4.13) + 0.056),
      1.058 + t * (0.927 + s * 0.139),
      s * (0.106 - 0.192 * t),
    ]
    for (let i = 0; i < 8; i++) {
      const radius = 0.052 - i * 0.005
      k.rod(...point(i / 8), ...point((i + 1) / 8), radius, bronze, 6)
    }
  }
}

// Layered river landscape facing the right-hand door.
function river(k: Kit) {
  k.box(0, 0, 0, 2.176, 1.283, 0.071, ebony)
  panel(k, 0, 0, 0.038, 2.112, 1.215, '#f8efda')
  panel(k, 0, 0, 0.041, 1.955, 1.055, '#eb9573', 0.61, 1)
  k.cyl(0.351, 0.157, 0.049, 0.173, 0.173, 0.012, '#f9d996', 18, Math.PI / 2)
  sheet(k, [-0.98, -0.53, 0.059], [0.98, -0.53, 0.059], [0.98, 0.112, 0.059], [-0.98, -0.144, 0.059], '#567384')
  sheet(k, [-0.98, -0.53, 0.063], [0.98, -0.53, 0.063], [0.98, -0.267, 0.063], [-0.98, 0.061, 0.063], '#304053')
  sheet(
    k,
    [-0.71, -0.53, 0.067],
    [0.061, -0.53, 0.067],
    [0.645, -0.155, 0.067],
    [0.574, -0.155, 0.067],
    '#f5c880'
  )
  for (let i = 0; i < 6; i++) {
    const y = -0.21 - i * 0.05
    panel(k, 0.492 - i * 0.15, y, 0.071, 0.365 + i * 0.081, 0.018, i % 2 ? '#67495d' : '#b96857')
  }
}

function gallery(k: Kit) {
  const paper = 'render:#faf7ee'
  // The narrow Heffers-side door is separate. The other bays share one
  // floor, level with the third step, and clear views around the displays.
  k.box(3.068, 0.163, -5.379, 5.81, 0.212, 8.598, 'weatheredOak:#ccaa84')
  k.box(3.068, 3.093, -4.847, 5.81, 0.116, 9.68, paper)
  k.box(3.068, 1.627, -9.612, 5.81, 2.843, 0.132, paper)
  k.box(3.068, 0.334, -9.535, 5.74, 0.129, 0.039, chalk)
  const positions = [-2.137, -4.184, -6.231, -8.278]
  for (const s of [-1, 1]) {
    const wall = 3.068 + s * 2.836
    k.box(wall, 1.627, -5.207, 0.118, 2.843, 8.86, paper)
    k.box(wall - s * 0.069, 0.334, -5.207, 0.037, 0.129, 8.86, chalk)
    k.at(wall - s * 0.09, 0, 0, (-s * Math.PI) / 2, () => {
      const works: Piece[] = s < 0 ? ['blue', 'sun', 'fold', 'rose'] : ['mosaic', 'rose', 'blue', 'fold']
      for (const [i, piece] of works.entries()) {
        const x = s * positions[i]
        relief(k, x, 1.821, 0, i % 2 ? 1.194 : 1.541, i % 2 ? 1.297 : 1.088, piece)
        k.box(x, 1.051, -0.021, 0.136, 0.074, 0.015, '#ddd6c5')
      }
    })
    const rail = 3.068 + s * 1.396
    k.box(rail, 3.01, -5.183, 0.045, 0.058, 8.08, ebony)
    for (const z of positions) {
      k.rod(rail, 3.006, z, rail, 2.927, z, 0.016, ebony)
      k.rod(rail, 2.937, z, rail + s * 0.13, 2.813, z, 0.063, '#554b42')
    }
  }
  k.at(4.157, 1.869, -9.507, 0, () => river(k))
  relief(k, 1.522, 1.851, -9.507, 1.78, 1.479, 'mosaic')
  k.at(1.561, 0.269, -3.891, 0.32, () => sculpture(k))
  // Low upholstered viewing bench between the two recessed door axes.
  for (const x of [2.741, 3.476]) k.box(x, 0.437, -6.35, 0.084, 0.335, 0.453, ebony)
  k.box(3.108, 0.617, -6.35, 1.278, 0.076, 0.533, ebony)
  k.box(3.108, 0.715, -6.35, 1.302, 0.124, 0.544, '#7a5040')
}

function shop(k: Kit, base: number) {
  gallery(k)
  k.box(mid, (0.057 + base) / 2, -0.574, width, 0.057 - base, 1.357, 'portland:#c7bda6')
  k.box(mid, (fan + crown) / 2, -0.582, width, crown - fan, 1.326, joinery)
  for (const [x, w] of [
    [0.119, 0.238],
    [3.118, 0.228],
    [6.024, 0.203],
    [width - 0.092, 0.184],
  ]) {
    k.box(x, 1.698, -0.548, w, 3.237, 1.376, joinery)
    k.box(x, 1.724, 0.139, w * 0.84, 2.634, 0.087, edge)
    const room = Math.min(x, width - x) * 2
    k.box(x, 0.226, 0.056, Math.min(room, w + 0.015), 0.401, 0.239, stone)
    for (const y of [0.444, 3.133, 3.688]) k.box(x, y, 0.108, Math.min(room, w + 0.023), 0.071, 0.181, edge)
  }
  display(k, 0.224, 1.535, true)
  display(k, 4.943, 5.929, false)
  entrance(k, 1.535, 3.017, false)
  entrance(k, 3.214, 4.943, true)
  // A narrow panelled door beside the Heffers party wall.
  k.box(6.432, 1.588, -0.056, 0.637, 3.062, 0.178, joinery)
  panel(k, 6.432, 1.727, 0.043, 0.42, 1.43, 'glass:#748177')
  for (const y of [1.318, 1.716, 2.116]) panel(k, 6.432, y, 0.051, 0.434, 0.043, edge)
  panel(k, 6.432, 1.727, 0.057, 0.036, 1.43, edge)
  k.box(6.432, 0.579, 0.042, 0.487, 0.618, 0.047, edge)
  k.box(6.432, 2.67, 0.063, 0.614, 0.074, 0.082, edge)
  panel(k, 6.432, 2.878, 0.046, 0.472, 0.29, '#c69761', 1, 0.56)
  for (const [y, d, h, tint] of [
    [3.129, 0.203, 0.058, edge],
    [3.592, 0.153, 0.043, ebony],
    [3.635, 0.187, 0.047, edge],
    [3.774, 0.227, 0.037, ebony],
    [3.862, 0.264, 0.097, edge],
    [3.936, 0.316, 0.059, lead],
  ] as const)
    k.box(mid, y, d / 2 - 0.021, width, h, d, tint)
  for (const x of [1.661, 4.579]) {
    k.sign(x, 3.419, 0.102, 1.856, 0.291, 'CLARENDON', 'transparent', chalk, 0, {
      font: 'Georgia',
      border: false,
      tracking: 0.148,
      weight: 600,
      height: 0.885,
      raised: true,
      pixelsPerMetre: 464,
    })
    k.sign(x + 0.231, 3.237, 0.103, 0.785, 0.111, 'FINE ART', 'transparent', chalk, 0, {
      font: 'Arial',
      border: false,
      tracking: 0.356,
      weight: 700,
      height: 0.841,
      raised: true,
      pixelsPerMetre: 628,
    })
  }
}

export default {
  id,
  name: 'Clarendon Fine Art',
  aliases: ['23–24 Trinity Street', '23 Trinity Street', '24 Trinity Street', 'Clarendon Cambridge'],
  // Match trinityApproaches, including its 0.14 rad pitch.
  view: [41.84, -345.49, 46.26, -346.78, 2.32886],
  roof: 'agedClay:#84614c',
  facade(_k, { x, yaw }) {
    return x < 47 && Math.sin(yaw) < -0.92
  },
  extra(k, _site, h) {
    const base = k.scope === 'district' ? wallFooting(a, b, buildingLevel(id), -0.16) : 0
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      shop(k, base)
      upper(k, h)
    })
  },
} satisfies BuildingDetail
