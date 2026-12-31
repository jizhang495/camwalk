import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pubBar, pubSnug } from '../regional/kiteTaprooms'
import { pitched, sheet } from '../regional/placeParts'
import { deck, flush, fronted, lattice, wall } from '../regional/regentShopParts'
import { opening, panel, stroke, type Opening, type Point } from './botolphMasonry'
import { bistro } from './displayJoinery'
import { pendant } from './millRoadTaprooms'
import type { BuildingDetail } from './types'

// Heartwood Inns, opening photographs published in December 2026.
// https://meadowlarktrumpington.com/ (exteriors-001, key-004, key-008, key-010).
// The east wall faces Church Lane. The 1 m surface returns predate the refit
// but still show both parallel ridges and the lower dining wing behind them.
const brick = 'paintedStock:#f6ecdd'
const slate = 'slate:#717987'
const paint = '#b7b38b'
const plaster = 'render:#f3ead9'
const iron = 'enamel:#292523'
const walnut = '#482f23'
const brass = 'metal:#c49c60'
const olive = '#74743e'
const quarter = Math.PI / 2

function dormer(k: Kit) {
  k.box(0, 3.5, -0.73, 1.052, 1.247, 1.46, plaster)
  k.at(0, 0, -0.73, quarter, () =>
    pitched(k, {
      w: 0.73,
      d: 0.536,
      eaves: 4.12,
      ridge: 4.668,
      wall: plaster,
      finish: slate,
      over: 0.07,
      verge: 0.055,
    })
  )
  k.at(0, 0, 0.038, 0, () => {
    lattice(k, opening(0, 0.95, 3.1, 4.064, 0.016), 4, 3, paint, 'glass:#716a59')
    k.box(0, 3.58, 0.033, 0.056, 0.942, 0.073, paint)
    k.box(0, 3.075, 0.018, 1.09, 0.045, 0.17, 'metal:#88847c')
  })
}

function roofs(k: Kit, ring: Vec2[]) {
  deck(k, ring, 2.515, 'matte:#69655f')
  // The south end steps in sharply behind the front room. The rear pitch
  // turns in to meet the shorter return instead of overhanging the yard.
  const a: Point = [1.68, 2.495, 0.108],
    b: Point = [12.652, 2.495, 0.108],
    c: Point = [12.652, 2.495, -6.76],
    d: Point = [3.81, 2.495, -6.76],
    e: Point = [-0.546, 2.495, -4.61],
    f: Point = [-0.083, 2.495, 0.108],
    l: Point = [0.896, 6.31, -3.32],
    r: Point = [12.652, 6.51, -3.32]
  for (const face of [
    [a, b, r, l],
    [c, d, l, r],
    [d, e, l],
    [e, f, l],
    [f, a, l],
  ])
    sheet(k, face, slate)
  k.rod(...l, ...r, 0.07, 'metal:#6f6557', 6)
  k.box(6.34, 2.465, 0.112, 12.85, 0.077, 0.093, iron)
  k.at(12.602, 0, -3.32, quarter, () => {
    sheet(
      k,
      [
        [-3.426, 2.492, 0],
        [3.44, 2.492, 0],
        [0, 6.512, 0],
      ],
      plaster
    )
    lattice(k, opening(-0.57, 0.49, 2.89, 3.69, -0.012), 2, 3, '#d9d4b6')
    // Open scallops under the two white verge boards.
    for (const s of [-1, 1]) {
      const point = (t: number, drop: number): Vec2 => [s * t * 3.44, 6.49 - t * 4.008 - drop]
      stroke(k, ...point(0, 0), ...point(1, 0), 0.061, 0.165, plaster)
      for (let i = 0; i < 35; i++) {
        const curve = (n: number) => point(n / 35, 0.16 + 0.239 * Math.sin((Math.PI * n) / 5) ** 2)
        stroke(k, ...curve(i), ...curve(i + 1), 0.056, 0.087, '#fcf3df')
      }
    }
  })
  for (const x of [2.83, 6.47, 9.91]) k.at(x, 0, -0.401, 0, () => dormer(k))
  for (const [x, z, y, top] of [
    [12.95, -1.26, 2.72, 6.967],
    [4.56, -3.25, 5.49, 6.933],
  ]) {
    k.box(x, (top + y) / 2, z, 0.742, top - y, 0.728, brick)
    k.box(x, top - 0.137, z, 0.803, 0.213, 0.781, brick)
  }
  k.box(12.95, 4.44, -1.26, 0.77, 0.065, 0.757, brick)
  k.at(8.92, 0, -9.498, 0, () =>
    pitched(k, {
      w: 5.06,
      d: 2.608,
      eaves: 2.65,
      ridge: 5.232,
      wall: brick,
      finish: 'pantile:#64594d',
      over: 0.11,
      verge: 0.09,
    })
  )
  k.at(8.45, 0, -16.933, 0, () =>
    pitched(k, {
      w: 5.19,
      d: 4.322,
      eaves: 2.56,
      ridge: 3.96,
      hips: [3.74, 3.74],
      wall: brick,
      finish: slate,
      over: 0.095,
    })
  )
  // Low brick parapet around the bike parking corner.
  k.box(12.88, 2.642, -0.125, 2.73, 0.262, 0.255, brick)
  k.box(12.88, 2.805, -0.108, 2.83, 0.078, 0.322, 'stone:#c2b8a5')
  k.box(11.56, 2.642, -0.294, 0.105, 0.281, 0.577, brick)
  deck(k, [[11.57, 0], ring[3], [14.06, -6.71], [11.57, -6.71]], 2.701, 'metal:#8e867a')
}

// One pane per face. Half-height gathered curtains sit just behind the glass.
function light(k: Kit, w: number, sill: number, head: number, n: number, curtain: boolean) {
  const y = (sill + head) / 2,
    h = head - sill
  panel(k, 0, y, 0, w, h, 'plateGlass:#a9afa1')
  for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * (w - 0.06), y, 0.028, 0.063, h, 0.079, paint)
  for (const at of [sill + 0.038, head - 0.038, curtain ? head - 0.446 : y])
    k.box(0, at, 0.039, w, 0.075, 0.081, paint)
  if (!curtain) return
  const ht = 1.154 - sill
  panel(k, 0, sill + ht / 2, -0.04, w - 0.06, ht, '#dfd3c2')
  for (let i = 1; i < w / 0.079 - 1; i++)
    panel(k, i * 0.079 - w / 2, sill + ht / 2, -0.034, 0.021, ht - 0.014, '#c7b8a6')
}

function bay(k: Kit, { x, w, sill, head }: Opening) {
  const half = w / 2,
    slant = 0.609,
    out = 0.299,
    width = w - 2 * slant
  const edges: Vec2[] = [
    [-half, 0],
    [-width / 2, out],
    [width / 2, out],
    [half, 0],
  ]
  k.at(x, 0, 0, 0, () => {
    for (let i = 0; i < 3; i++) {
      const [u, v] = edges[i],
        [a, b] = edges[i + 1],
        span = Math.hypot(a - u, b - v)
      k.at((a + u) / 2, 0, (v + b) / 2, Math.atan2(v - b, a - u), () => {
        light(k, span + 0.049, sill, head, i === 1 ? 2 : 1, true)
        k.box(0, sill / 2 - 0.05, -0.052, span + 0.051, sill + 0.1, 0.102, brick)
        k.box(0, sill - 0.031, 0.025, span + 0.117, 0.081, 0.173, paint)
        k.box(0, head + 0.041, 0.022, span + 0.131, 0.078, 0.153, paint)
        k.box(0, head + 0.112, 0.022, span + 0.14, 0.066, 0.158, 'metal:#665c53')
      })
    }
    deck(k, edges, head + 0.137, 'metal:#706964')
    deck(k, edges, sill, '#baa885')
  })
}

function door(k: Kit, { x, w }: Opening) {
  k.box(x, 0.392, -0.09, w, 0.774, 0.08, paint)
  for (const s of [-1, 1]) k.box(x + s * w * 0.211, 0.421, -0.041, 0.285, 0.533, 0.04, '#abad88')
  k.at(x, 0, -0.075, 0, () => light(k, w, 0.742, 2.051, 2, false))
  k.box(x + 0.316, 1.077, 0.006, 0.041, 0.241, 0.052, brass)
  k.box(x, 0.032, 0.042, w + 0.112, 0.079, 0.216, 'stone:#a79a86')
  k.box(x - 0.798, 1.541, 0.036, 0.283, 0.462, 0.063, iron)
  panel(k, x - 0.798, 1.541, 0.071, 0.229, 0.414, '#eadfca')
}

function lantern(k: Kit, x: number, y: number) {
  k.box(x, y, 0.09, 0.162, 0.272, 0.171, iron)
  panel(k, x, y, 0.18, 0.114, 0.18, 'light:#f1b96d')
  k.box(x, y, 0.18, 0.017, 0.211, 0.019, iron)
  k.box(x, y + 0.151, 0.09, 0.211, 0.049, 0.21, iron)
}

function walls(k: Kit, ring: Vec2[], foot: number) {
  const small = [
    opening(0.97, 0.59, 0.76, 1.77),
    opening(2.68, 1.24, 0.76, 1.77),
    opening(4.52, 0.644, 0.76, 1.77),
  ]
  const bays = [opening(6.415, 2.692, 0.502, 2.175, 0.063), opening(11.89, 2.72, 0.48, 2.175, 0.063)]
  const entry = opening(8.978, 0.906, 0.045, 2.051, 0.094)
  const side = [opening(1.986, 1.998, 0.769, 2.095), opening(7.513, 1.986, 0.769, 2.095)]
  const porch = opening(10.462, 1.063, 0.045, 2.051, 0.094)
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    const holes = i === 2 ? [...small, ...bays, entry] : i === 3 ? [...side, porch] : []
    wall(k, a, b, [foot, 2.525], brick, {
      holes,
      trim(w) {
        const threshold = i === 2 ? entry : i === 3 ? porch : undefined
        const base = (l: number, r: number) =>
          k.box((l + r) / 2, (0.152 + foot) / 2, 0.012, r - l, 0.152 - foot, 0.045, iron)
        if (threshold) {
          base(0, threshold.x - threshold.w / 2)
          base(threshold.x + threshold.w / 2, w)
          door(k, threshold)
        } else base(0, w)
        if (i === 2) {
          for (const o of bays) bay(k, o)
          for (const o of small) {
            k.at(o.x, 0, -o.depth + 0.01, 0, () => light(k, o.w, o.sill, o.head, o.w > 1 ? 4 : 2, false))
            k.box(o.x, o.sill - 0.04, 0, o.w + 0.096, 0.078, 0.227, paint)
          }
          k.sign(3.638, 2.025, 0.024, 2.968, 0.34, 'THE MEADOW LARK', 'transparent', '#35281e', 0, {
            font: 'Arial,sans-serif',
            height: 0.88,
            weight: 500,
            border: false,
          })
          for (const x of [8.242, 9.759, 13.627]) lantern(k, x, 2.22)
          for (const x of [1.485, 13.397]) k.cyl(x, 1.221, 0.091, 0.042, 0.042, 2.52, iron, 7)
        } else if (i === 3) {
          for (const o of side) {
            k.at(o.x, 0, -0.091, 0, () => light(k, o.w, o.sill, o.head, 3, true))
            k.box(o.x, o.sill - 0.039, 0.015, o.w + 0.105, 0.08, 0.221, paint)
          }
          lantern(k, 4.27, 2.264)
          k.box(5.96, 2.641, -0.083, 11.92, 0.268, 0.171, brick)
          k.box(5.96, 2.812, -0.069, 11.99, 0.079, 0.244, 'stone:#c2b8a5')
          k.at(porch.x, 0, 0.51, quarter, () =>
            pitched(k, {
              w: 0.523,
              d: 0.853,
              eaves: 2.193,
              ridge: 2.918,
              wall: walnut,
              finish: slate,
              trim: iron,
              over: 0.081,
              verge: 0.03,
            })
          )
          for (const s of [-1, 1]) {
            k.box(porch.x + s * 0.801, 1.142, 0.902, 0.11, 2.304, 0.125, walnut)
            k.rod(porch.x + s * 0.801, 1.847, 0.902, porch.x + s * 0.412, 2.23, 0.902, 0.057, walnut, 4)
          }
        } else if (w > 4) {
          const n = Math.floor(w / 3.24)
          for (let j = 0; j < n; j++) flush(k, ((j + 0.5) * w) / n, 0.784, 1.24, 1.18, 3, 2, paint)
        }
      },
    })
  })
}

function rooms(k: Kit, ring: Vec2[]) {
  deck(k, ring, 0.037, 'matte:#976a45')
  deck(k, ring, 2.401, '#f3dec1')
  k.box(8.78, 1.214, -7.89, 10.04, 2.398, 0.114, '#77523b')
  k.box(3.017, 1.217, -3.554, 6.54, 2.396, 0.102, walnut)
  k.at(2.024, 0.046, -2.659, 0, () => pubSnug(k, olive))
  for (const x of [0.954, 1.787, 2.62, 3.45, 4.283, 5.116, 5.949]) {
    k.box(x, 1.775, -3.471, 0.681, 0.733, 0.116, '#704932')
    panel(k, x, 1.775, -3.403, 0.564, 0.62, '#af9469')
    panel(k, x, 1.775, -3.397, 0.509, 0.56, '#544537')
  }
  k.cyl(2.445, 0.903, -2.26, 0.014, 0.025, 0.281, brass, 6)
  k.cyl(2.445, 1.069, -2.26, 0.071, 0.124, 0.113, brass, 9)
  // Two bays either side of the door look into the timber bar and dining area.
  k.at(8.895, 0.043, -4.812, 0, () => pubBar(k, 4.61, walnut, 6))
  for (const x of [7.549, 8.469, 9.389, 10.309]) {
    k.box(x, 0.806, -3.886, 0.396, 0.072, 0.383, '#876047')
    for (const s of [-1, 1]) {
      k.box(x + s * 0.173, 0.409, -4.052, 0.043, 0.828, 0.04, walnut)
      k.box(x + s * 0.173, 0.684, -3.73, 0.043, 1.382, 0.04, walnut)
    }
    for (const h of [0.384, 1.154, 1.327]) k.box(x, h, -3.73, 0.38, 0.054, 0.064, walnut)
  }
  k.box(8.9, 2.193, -4.514, 4.46, 0.036, 0.393, brass)
  for (let i = 0; i < 14; i++) {
    const x = 6.894 + i * 0.31
    k.cyl(x, 2.134, -4.414, 0.014, 0.012, 0.101, brass, 4)
    k.cyl(x, 2.029, -4.414, 0.036, 0.061, 0.129, 'glass:#cbb997', 6)
  }
  for (const x of [6.856, 10.926]) {
    k.cyl(x, 2.271, -4.37, 0.031, 0.031, 0.263, brass, 6)
    k.ball(x, 2.076, -4.37, 0.089, 0.089, 0.089, 'light:#ffdda7')
  }
  for (const x of [6.39, 11.99]) {
    k.at(x, 0.046, -1.286, 0.12, () => bistro(k, walnut, olive))
    pendant(k, x, -0.948, 2.407, 'light:#eeb368', 0.511)
  }
  k.at(11.892, 0.046, -6.44, quarter, () => pubSnug(k, olive))
  // A second room seen through the side porch. The green banquette has
  // a scalloped back under a dark timber screen with two small sconces.
  k.at(8.582, 0.045, -10.714, quarter, () => {
    k.box(0, 1.165, -0.869, 5.51, 2.328, 0.134, walnut)
    pubSnug(k, olive)
    for (let i = -2; i <= 2; i++) k.cyl(i * 0.42, 1.117, -0.541, 0.209, 0.209, 0.064, olive, 10, quarter)
    for (const x of [-0.832, 0.832]) {
      k.box(x, 1.731, -0.765, 0.262, 0.443, 0.106, '#65432c')
      k.ball(x, 1.731, -0.639, 0.091, 0.117, 0.083, 'light:#ffe7b8')
    }
  })
}

const model: BuildingDetail = {
  id: 'w150907263',
  name: 'The Meadow Lark',
  aliases: ['22 Church Lane, Trumpington'],
  view: [-460.6, 3289.82, -470.94, 3289.02, 2.72],
  eaves: 2.525,
  roofRise: 4.025,
  wall: brick,
  roof: slate,
  mass(k, site) {
    if (site.points.length !== 6) return false
    fronted(k, site, 2, (ring, foot) => {
      walls(k, ring, foot)
      roofs(k, ring)
      rooms(k, ring)
    })
    return true
  },
}
export default model
