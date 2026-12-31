import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'
import { masonry, opening, panel, stroke, type Opening } from './botolphMasonry'
import { collegeGlazing } from './collegeGlazing'
import { lights, run, stack } from './grantchesterCottages'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// King’s Cottage, Grantchester. The cross wing reaches the pavement.
// Sandy Gerrard, 3 April 2023, https://www.geograph.org.uk/photo/7512552
// John Sutton, 22 March 2022, https://www.geograph.org.uk/photo/7125292
const plaster = 'render:#e8d6bd'
const tiles = 'agedClay:#815842'
const timber = '#f5eee1'
const iron = 'metal:#433831'
const plinth = 'paintedStock:#373537'
const red = 'brick:#cdad99'
const eaves = 4.313
const high = 7.529
const centre = -3.139

function casement(k: Kit, o: Opening, cols: number, seed: number, rows = 3) {
  const { x, w, head, sill, depth } = o
  const y = (head + sill) / 2,
    h = head - sill,
    z = -depth
  collegeGlazing(k, x, y, z, w, h, {
    style: 'sash',
    seed,
    rail: 1 / rows,
    curtain: seed % 2 ? 'parted' : 'open',
    curtainTint: 'glass:#c6b9a2',
  })
  for (const side of [-1, 1]) {
    k.box(x + side * (w / 2 - 0.027), y, z + 0.032, 0.054, h, 0.073, timber)
    k.box(x, y + side * (h / 2 - 0.026), z + 0.037, w, 0.051, 0.073, timber)
  }
  for (let col = 1; col < cols; col++) {
    const u = x + w * (col / cols - 0.5)
    if (col * 2 === cols) k.box(u, y, z + 0.043, 0.049, h, 0.063, timber)
    else panel(k, u, y, z + 0.024, 0.023, h, timber)
  }
  for (let row = 1; row < rows; row++) panel(k, x, sill + (h * row) / rows, z + 0.031, w, 0.026, timber)
  k.box(x, sill - 0.025, -depth / 2 + 0.034, w + 0.123, 0.052, depth + 0.081, timber)
}

function ties(k: Kit, x: number) {
  const y = 3.016
  k.cyl(x, y, 0.016, 0.089, 0.089, 0.042, '#c4ad90', 14, Math.PI / 2)
  for (let i = 0; i < 14; i++) {
    const a = (i * Math.PI) / 7,
      c = Math.cos(a),
      s = Math.sin(a)
    stroke(k, x + c * 0.049, y + s * 0.049, x + c * 0.144, y + s * 0.144, 0.044, 0.021, '#d2bc9d')
  }
  k.cyl(x, y, 0.048, 0.045, 0.045, 0.032, '#ead6ba', 10, Math.PI / 2)
}

function pipe(k: Kit, x: number, y: number) {
  k.cyl(x, y / 2 - 0.283, 0.083, 0.037, 0.037, y + 0.508, iron, 8)
  k.rod(x, y - 0.087, 0.08, x, y + 0.024, 0.167, 0.043, iron, 8)
  for (const level of [1.17, y - 0.221]) k.cyl(x, level, 0.081, 0.061, 0.061, 0.045, iron, 8)
}

function front(k: Kit, w: number) {
  const holes = [
    opening(1.983, 0.94, 1.276, 2.272, 0.118),
    opening(3.109, 0.871, 1.307, 2.234, 0.11),
    opening(8.202, 1.003, 1.225, 2.158, 0.094),
    opening(2.488, 1.909, 3.281, 4.195, 0.088),
    opening(8.211, 0.967, 3.296, 4.135, 0.106),
  ]
  k.at(w / 2, 0, 0, 0, () =>
    masonry(
      k,
      w,
      0.313,
      eaves + 0.128,
      plaster,
      holes.map((o) => ({ ...o, x: o.x - w / 2 })),
      '#d5bf9e'
    )
  )
  k.box(w / 2, -0.129, -0.073, w + 0.024, 0.886, 0.178, plinth)
  for (const [i, o] of holes.entries()) casement(k, o, i === 3 ? 6 : 4, i + 2, i === 2 ? 2 : 3)
  for (const x of [4.426, 6.362]) ties(k, x)
  k.box(3.96, 3.994, 0.074, 0.223, 0.215, 0.126, '#d5c7b1')
  k.cyl(3.96, 3.958, 0.138, 0.039, 0.039, 0.019, '#9d6443', 8, Math.PI / 2)
  pipe(k, w - 0.159, eaves - 0.067)
}

function mainStack(k: Kit, x: number) {
  const z = centre + 0.103
  k.box(x, 7.514, z, 1.345, 1.417, 0.894, red)
  k.box(x, 7.082, z, 1.536, 0.189, 1.057, 'metal:#b1ada9')
  k.box(x, 8.175, z, 1.477, 0.118, 1.012, 'brick:#ce9e7e')
  // Three shafts laid on the diagonal. Each head has a stepped collar
  // and a short pot, seen end-on over the ridge from the High Street.
  for (let i = -1; i <= 1; i++) {
    const u = x + i * 0.449
    k.at(u, 8.219, z, Math.PI / 4, () => {
      k.box(0, 0.466, 0, 0.433, 0.937, 0.433, red)
      k.box(0, 0.824, 0, 0.511, 0.08, 0.511, 'brick:#c99574')
      k.box(0, 0.918, 0, 0.485, 0.116, 0.485, 'stock:#d1b18e')
      k.cyl(0, 1.058, 0, 0.129, 0.146, 0.181, '#b57e56', 8)
      k.cyl(0, 1.152, 0, 0.151, 0.151, 0.054, '#c08c67', 8)
      k.cyl(0, 1.183, 0, 0.102, 0.102, 0.025, '#453834', 8)
    })
  }
}

function longRoof(k: Kit, w: number) {
  const l = -0.69,
    r = w + 0.145
  sheet(
    k,
    [
      [l, eaves, 0.218],
      [r, eaves, 0.218],
      [r, high, centre],
      [l, high, centre],
    ],
    tiles
  )
  sheet(
    k,
    [
      [r, 2.583, -8.785],
      [l, 2.583, -8.785],
      [l, high, centre],
      [r, high, centre],
    ],
    'agedClay:#805840'
  )
  k.box((l + r) / 2, eaves - 0.05, 0.139, r - l, 0.107, 0.182, iron)
  k.box((l + r) / 2, high + 0.029, centre, r - l, 0.103, 0.157, '#9a6850')
  for (const x of [0, w]) {
    const end: P3[] = [
      [x, 2.582, 0],
      [x, 2.582, -8.738],
      [x, high, centre],
      [x, 4.507, 0],
    ]
    sheet(k, x === 0 ? end.reverse() : end, plaster)
  }
  mainStack(k, 4.509)
}

// The lower wing is built across the direction of the main roof.
function gable(k: Kit, w: number) {
  const h = 2.58
  const window = opening(0.054, 1.365, 1.031, 1.964, 0.111)
  k.at(w / 2, 0, 0, 0, () => {
    k.box(0, -0.046, -0.067, w + 0.013, 1.01, 0.156, plinth)
    masonry(k, w, 0.455, h + 0.087, plaster, [window], '#ccb99f')
    casement(k, window, 6, 7, 2)
    k.tri([-w / 2, h + 0.074, 0], [w / 2, h + 0.074, 0], [0, 5.265, 0], plaster)
    lights(k, 0, 4.134, 1.02, 1.022)
    pipe(k, w / 2 - 0.073, h)
  })
  const left = -0.131,
    right = w + 0.125
  const top: P3 = [w / 2, 5.28, 0.115],
    back: P3 = [w / 2, 5.28, -11.068]
  sheet(k, [[left, h, -11.068], [left, h, 0.115], top, back], 'agedClay:#825441')
  sheet(k, [[right, h, 0.115], [right, h, -11.068], back, top], 'agedClay:#8c5941')
  k.box(w / 2, 5.28, -5.474, 0.16, 0.129, 11.199, '#8c6a4e')
  for (const x of [left, right]) k.box(x, h - 0.022, -5.474, 0.123, 0.087, 11.199, iron)
  stack(k, w / 2, -3.567, 5.97, 0, 'stock:#aa9477')
}

function secondary(k: Kit, w: number, h: number, n: number) {
  k.box(w / 2, (h - 0.61) / 2, -0.091, w + 0.011, h + 0.61, 0.182, plaster)
  k.box(w / 2, -0.138, 0.004, w + 0.014, 0.881, 0.037, plinth)
  for (let i = 0; i < n; i++) plainSash(k, (w * (i + 0.5)) / n, 1.51, 0.024, 0.99, 0.975)
}

export default {
  id: 'w179316414',
  name: 'King’s Cottage',
  view: [-1646.15, 2600.95, -1634.14, 2596.52, 3.82],
  wall: plaster,
  roof: tiles,
  eaves,
  roofRise: high - eaves,
  mass(k, b) {
    const p = b.points
    run(k, p[1], p[2], (w) => {
      front(k, w)
      longRoof(k, w)
    })
    run(k, p[5], p[0], (w) => gable(k, w))
    run(k, p[0], p[1], (w) => secondary(k, w, 2.727, 0))
    run(k, p[2], p[3], (w) => {
      secondary(k, w, 2.753, 0)
      lights(k, 2.265, 4.208, 1.048, 1.07)
    })
    run(k, p[3], p[4], (w) => {
      secondary(k, w, 2.717, 4)
      k.tri([w - 5.291, 2.716, 0], [w, 2.716, 0], [w - 2.644, 5.262, 0], plaster)
    })
    run(k, p[4], p[5], (w) => secondary(k, w, 2.684, 2))
    return true
  },
} satisfies BuildingDetail
