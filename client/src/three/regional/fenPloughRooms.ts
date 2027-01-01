import { panel, stroke } from '../blocks/botolphMasonry'
import { bistro } from '../blocks/displayJoinery'
import { run } from '../blocks/grantchesterCottages'
import { terrain, type Kit } from '../kit'
import { bench, counter, endTable, glassTables, tables, tiledPier } from './fenPloughPlan'
import { kiteGlass } from './kiteJoinery'
import { pubBar } from './kiteTaprooms'
import { tableForTwo } from './millBarnabasFittings'

// Operator gallery, images 1–4. The public rooms are linked by the
// openings visible in the photographs. Back-of-house layout is inferred.
// https://www.theploughfenditton.co.uk/aboutus
const blue = '#254e65'
const tile = '#186271'
const brass = 'metal:#c6a360'
const frame = '#223839'
const oak = '#613923'
const cream = '#efe7d7'
const glow = 'light:#ffd19c'
const turn = Math.PI / 2
type Grade = (x: number, z: number) => number

function floors(k: Kit) {
  terrain(k, () => {
    function floor(l: number, r: number, b: number, f: number, paint: string) {
      k.convexGround(
        [
          [l, f],
          [r, f],
          [r, b],
          [l, b],
        ],
        0.035,
        paint
      )
    }
    const stone = 'flags:#f1e4ca'
    floor(0.014, 12.21, -6.14, -0.016, stone)
    floor(-4.14, 0.014, -7.03, -4.8, stone)
    floor(-4.14, 0.014, -13.44, -7.03, 'weatheredOak:#cd9663')
    floor(0.014, 1.629, -13.44, -6.14, 'weatheredOak:#cd9663')
    // Narrow, staggered boards rather than scaling a single timber grain
    // across the whole floor. Follow the ground just like the flagstones.
    const boards = ['#ac7650', '#b77c50', '#ad784d', '#b77f57', '#b47a51']
    for (let j = 0; j < 54; j++) {
      const f = -6.14 - j * 0.209
      let from = 1.629
      for (let i = 0; from < 12.21; i++) {
        const to = Math.min(12.21, from + (i ? 3.629 : 1.447 + (j % 3) * 1.01))
        floor(from, to, f - 0.209, f, boards[(i + j * 2) % boards.length])
        from = to
      }
    }
    floor(12.21, 18.97, -10.44, -6.69, stone)
    floor(-9.42, -4.14, -13.547, -7.1, 'flags:#aaa9a1')
  })
}

function ceilings(k: Kit) {
  k.box(4.245, 3.046, -3.07, 8.418, 0.216, 6.103, cream)
  k.box(10.327, 3.532, -3.07, 3.757, 0.21, 6.14, cream)
  k.box(8.471, 3.171, -3.07, 0.078, 0.544, 6.134, cream)
  k.box(-2.064, 2.326, -5.471, 4.151, 0.139, 1.394, cream)
  k.box(-1.115, 2.986, -9.753, 6.06, 0.121, 7.315, cream)
  k.box(6.884, 3.471, -11.813, 10.636, 0.129, 11.364, cream)
  k.box(15.539, 4.045, -8.581, 6.865, 0.113, 3.914, cream)
  // The rear structure has a higher ceiling and painted cross beams.
  k.box(6.082, 3.129, -6.09, 12.231, 0.6, 0.244, tile)
  k.box(6.112, 2.845, -6.088, 12.24, 0.08, 0.281, '#3e777a')
  k.box(1.826, 3.146, -9.834, 0.208, 0.626, 7.475, tile)
  k.box(10.015, 3.181, -11.856, 0.247, 0.47, 11.049, tile)
  k.box(6.448, 3.21, -12.118, 11.521, 0.406, 0.222, tile)
  k.box(12.126, 3.67, -8.537, 0.194, 0.777, 3.897, tile)
  for (const [x, w] of [
    [3.005, 1.41],
    [7.97, 0.7],
  ]) {
    k.box(x, 1.366, -6.09, w, 3.118, 0.21, tile)
    k.box(x, 1.096, -6.09, w + 0.067, 0.064, 0.253, '#205858')
  }
}

function counterPanel(k: Kit, x: number, w: number, reverse: number) {
  panel(k, x, 0.456, 0.357, w, 0.664, '#e5d2ba', 0.77, 1)
  for (const s of [-1, 1]) {
    panel(k, x + s * w * 0.5, 0.456, 0.368, 0.042, 0.726, oak)
    panel(k, x, 0.456 + s * 0.332, 0.367, w, 0.032, oak)
    const u = x + s * w * 0.28
    stroke(k, x, 0.129, u, 0.701, 0.362, 0.009, '#9b774f')
    for (let i = 0; i < 3; i++) {
      const a = x + s * w * (0.066 + 0.058 * i),
        y = 0.274 + i * 0.119
      k.tri([a, y, 0.364], [a + s * 0.063, y + 0.112, 0.364], [a + s * 0.104, y + 0.099, 0.364], '#787e51')
      k.tri([a, y, 0.364], [a - s * 0.076, y + 0.04, 0.364], [a - s * 0.056, y - 0.004, 0.364], '#b87146')
    }
  }
  // Small paired wings and tails repeat across the printed inset panels.
  k.tri(
    [x + 0.118 * reverse, 0.474, 0.366],
    [x - 0.089 * reverse, 0.529, 0.366],
    [x + 0.104 * reverse, 0.367, 0.366],
    '#507787'
  )
  k.tri(
    [x + 0.027 * reverse, 0.432, 0.367],
    [x - 0.138 * reverse, 0.298, 0.367],
    [x - 0.069 * reverse, 0.446, 0.367],
    '#396172'
  )
}

function counterRun(k: Kit, length: number, returning: boolean) {
  const w = length - 0.021
  if (returning) {
    k.box(0, 0.494, 0, w, 1, 0.679, oak)
    for (const x of [-0.812, 0.875]) {
      k.cyl(x, 1.253, 0.119, 0.042, 0.058, 0.389, 'metal:#9d988e', 8)
      for (const s of [-1, 1]) {
        k.cyl(x + s * 0.093, 1.442, 0.166, 0.098, 0.098, 0.071, 'metal:#ded9c4', 10, turn)
        k.cyl(x + s * 0.093, 1.442, 0.207, 0.079, 0.079, 0.014, s > 0 ? '#752631' : '#304b6b', 10, turn)
        panel(k, x + s * 0.093, 1.442, 0.218, 0.096, 0.025, cream)
      }
    }
  } else {
    pubBar(k, w, oak, 4)
    for (let i = 0; i <= 4; i++) {
      const x = (i / 4 - 0.5) * w
      k.box(x, 1.628, -1.123, 0.064, 1.297, 0.257, frame)
    }
    for (const y of [1.068, 1.578, 2.229]) {
      k.box(0, y, -1.019, w, 0.062, 0.051, frame)
      k.box(0, y - 0.037, -1.041, w - 0.068, 0.025, 0.039, glow)
    }
  }
  k.box(0, -0.093, 0, w, 0.235, 0.668, oak)
  k.box(0, 1.005, 0, w + 0.04, 0.149, 0.802, 'honedStone:#ecdfcf')
  k.box(0, 0.927, 0.389, w, 0.023, 0.018, glow)
  k.box(0, 2.334, -0.499, w, 0.181, 2.074, cream)
  k.box(0, 2.337, 0.549, w, 0.067, 0.079, '#d3cabd')
  const n = Math.round(w / 0.753)
  for (let i = 0; i < n; i++)
    counterPanel(k, ((i + 0.5) / n - 0.5) * (w - 0.169), (w - 0.169) / n, i % 2 ? 1 : -1)
  for (const x of [-w * 0.31, 0, w * 0.31]) {
    k.cyl(x, 2.192, 0.247, 0.011, 0.011, 0.128, brass, 6)
    k.cyl(x, 2.031, 0.247, 0.073, 0.073, 0.247, glow, 10)
    for (const s of [-1, 1]) k.cyl(x, 2.031 + s * 0.128, 0.247, 0.078, 0.078, 0.021, brass, 10)
  }
  // Card terminal on a short tilted stand.
  const till = returning ? -0.275 : -1.275
  k.box(till, 1.184, 0.032, 0.111, 0.222, 0.104, '#2b2929')
  k.box(till, 1.357, 0.045, 0.346, 0.258, 0.06, '#26262a', 0.29)
  k.box(till, 1.352, 0.079, 0.287, 0.172, 0.011, 'glass:#45484c', 0.29)
}

function bar(k: Kit) {
  for (let i = 1; i <= 2; i++) {
    run(k, counter[i], counter[i - 1], (w) => k.at(w / 2, 0.531, -0.352, 0, () => counterRun(k, w, i === 2)))
  }
  // The moulding on the projecting soffit needs a corner block at the bend.
  k.at(counter[1][0], 0.531, counter[1][1], -0.208, () => {
    k.box(0, 2.334, -0.101, 0.224, 0.188, 0.294, cream)
    k.box(0, 2.337, -0.205, 0.235, 0.077, 0.096, '#d3cabd')
  })
  k.box(9.405, 1.012, -2.381, 1.274, 1.066, 0.669, oak)
  k.box(9.439, 1.53, -2.381, 1.265, 0.148, 0.827, 'honedStone:#e0d4c8')
  k.box(1.888, 0.593, -1.806, 0.115, 1.622, 3.217, frame)
  k.box(9.979, 1.61, -1.426, 0.121, 3.65, 2.513, frame)
  k.at(8.031, 0, -1.295, Math.PI, () => {
    k.box(0, 1.442, -0.233, 3.84, 2.914, 0.443, frame)
    panel(k, 0, 2.097, 0, 3.699, 1.357, '#c4ae8d')
    const bottles = ['#82502c', '#40523b', '#ad6c2d', '#664633', '#475453']
    for (let row = 0; row < 3; row++) {
      const y = 1.493 + row * 0.439
      k.box(0, y, 0.146, 3.824, 0.055, 0.328, frame)
      k.box(0, y - 0.029, 0.295, 3.79, 0.017, 0.03, glow)
      for (let i = 0; i < 16; i++) {
        const x = (i - 7.5) * 0.224,
          h = 0.198 + ((i + row) % 3) * 0.033,
          tint = bottles[(i + 2 * row) % 5]
        k.cyl(x, y + 0.028 + h / 2, 0.175, 0.051, 0.061, h, tint, 6)
        k.cyl(x, y + h + 0.076, 0.175, 0.021, 0.031, 0.099, tint, 6)
        panel(k, x, y + 0.139, 0.237, 0.083, 0.097, (i + row) % 3 ? cream : '#9e4139')
      }
    }
    for (let i = -2; i <= 2; i++) k.box(i * 0.898, 2.113, 0.172, 0.059, 1.377, 0.33, frame)
  })
  // Gilt-framed landscape beside the bay.
  k.at(0.236, 1.803, -5.295, turn, () => {
    k.box(0, 0, 0, 1.465, 1.011, 0.036, brass)
    panel(k, 0, 0, 0.021, 1.413, 0.959, '#dfb782')
    panel(k, 0, -0.253, 0.023, 1.414, 0.458, '#996d3d')
    for (const s of [-1, 1])
      k.tri([s * 0.694, -0.23, 0.027], [s * 0.547, 0.063, 0.027], [-s * 0.149, -0.116, 0.027], '#8f5540')
    for (const u of [-0.321, -0.098, 0.297])
      k.tri([u - 0.162, -0.251, 0.03], [u, 0.217, 0.03], [u + 0.148, -0.242, 0.03], '#623c2a')
  })
  for (const x of [2.767, 3.231, 7.97]) {
    k.at(x, 1.934, -5.964, 0, () => {
      k.box(0, 0, 0, 0.43, 0.606, 0.041, brass)
      panel(k, 0, 0, 0.023, 0.388, 0.555, '#dad0ac')
      panel(k, 0, -0.118, 0.025, 0.388, 0.166, '#798360')
      k.tri([-0.194, -0.114, 0.026], [0.111, 0.085, 0.026], [0.194, -0.063, 0.026], '#a3784c')
    })
  }
}

function shade(k: Kit, x: number, z: number, y: number) {
  k.cyl(x, (y + 3.421) / 2, z, 0.009, 0.009, 3.421 - y, frame, 5)
  k.cyl(x, y, z, 0.093, 0.153, 0.211, '#ecae70', 12)
  k.cyl(x, y - 0.112, z, 0.151, 0.108, 0.037, glow, 12)
  for (let i = 0; i < 14; i++) {
    const a = (i * Math.PI) / 7,
      c = Math.cos(a),
      s = Math.sin(a)
    k.rod(x + 0.094 * c, y + 0.102, z + 0.094 * s, x + 0.153 * c, y - 0.1, z + 0.153 * s, 0.006, '#996f42', 4)
  }
}

function setting(k: Kit, x: number) {
  k.cyl(x, 0.791, 0, 0.127, 0.106, 0.022, '#ede8da', 10)
  k.cyl(x, 0.847, 0.19, 0.007, 0.008, 0.145, '#d3c7b0', 5)
  k.cyl(x, 0.953, 0.19, 0.051, 0.031, 0.101, 'plateGlass:#edebd1', 8)
  k.box(x, 0.816, 0, 0.095, 0.029, 0.148, '#ebe6df', 0, x)
}

function banquette(k: Kit, grade: Grade) {
  k.at(2.771, grade(2.771, -16.887), -16.887, 0, () => {
    k.box(0, 0.216, 0, 2.051, 0.541, 0.651, blue)
    for (let i = -3; i <= 3; i++) k.box(i * 0.29, 0.711, -0.259, 0.283, 0.599, 0.193, blue, -0.113)
  })
  k.at(endTable[0], grade(...endTable), endTable[1], 0, () => {
    tableForTwo(k, '#81a29d', '#714636', cream)
    k.box(0, 0.751, 0, 0.776, 0.049, 0.817, '#815138')
    k.box(-0.059, 0.952, -0.291, 0.218, 0.347, 0.043, '#392d25')
    panel(k, -0.059, 0.952, -0.266, 0.165, 0.013, brass)
    k.cyl(0.079, 0.865, -0.175, 0.049, 0.061, 0.171, '#876447', 9)
    k.cyl(0.079, 0.957, -0.175, 0.047, 0.047, 0.017, glow, 9)
  })
  for (const [i, x] of bench.entries()) {
    const base = grade(x, -16.037)
    k.at(x, base, -16.045, 0, () => {
      k.box(0, 0.187, -0.909, 1.562, 0.539, 0.673, frame)
      k.box(0, 0.453, -0.909, 1.563, 0.108, 0.688, blue)
      for (let j = -2; j <= 2; j++) k.box(j * 0.31, 0.737, -1.137, 0.304, 0.578, 0.179, blue, -0.13)
      k.box(
        i % 2 ? 0.559 : -0.529,
        0.716,
        -0.936,
        0.411,
        0.381,
        0.136,
        i % 2 ? '#c49854' : '#d5c19f',
        -0.148,
        0.135,
        0.29
      )
      k.box(0, 0.751, 0, 1.054, 0.054, 0.726, 'weatheredOak:#8c6249')
      k.box(0, 0.373, 0, 0.236, 0.753, 0.226, frame)
      k.box(0, 0.049, 0, 0.667, 0.078, 0.464, frame)
      for (const s of [-1, 1]) {
        const u = s * 0.259
        setting(k, u)
        k.box(u, 0.443, 0.647, 0.442, 0.101, 0.414, '#6e9898')
        k.box(u, 0.701, 0.843, 0.438, 0.482, 0.086, '#7d9fa1', 0.129)
        for (const a of [-1, 1])
          for (const b of [-1, 1]) k.box(u + a * 0.171, 0.215, 0.652 + b * 0.16, 0.032, 0.439, 0.033, frame)
      }
      k.cyl(0, 0.861, 0.071, 0.028, 0.059, 0.182, 'plateGlass:#bdad84', 7)
      k.rod(0, 0.87, 0.076, 0.034, 1.068, 0.062, 0.006, '#5a7939', 5)
      k.ball(0.034, 1.075, 0.062, 0.042, 0.054, 0.04, cream)
      k.cyl(-0.046, 0.863, -0.15, 0.047, 0.061, 0.165, '#957648', 7)
      k.cyl(-0.046, 0.948, -0.15, 0.044, 0.047, 0.011, glow, 7)
    })
    shade(k, x, -15.643, 2.696 + i * 0.034)
  }
  // Glazed partition above the raised end of the seating.
  k.at(10.016, 0, -16.136, -turn, () => {
    k.box(0, 0.847, 0, 2.425, 1.604, 0.16, blue)
    panel(k, 0, 2.262, 0, 2.425, 1.465, kiteGlass)
    for (const x of [-1.179, -0.396, 0.396, 1.179]) k.box(x, 2.276, 0, 0.071, 1.438, 0.097, frame)
    for (const y of [1.591, 2.012, 2.812]) k.box(0, y, 0, 2.421, 0.069, 0.085, frame)
  })
}

function tiledColumn(k: Kit) {
  k.at(tiledPier[0], 0, tiledPier[1], -turn, () => {
    k.box(0, 1.646, 0, 1.08, 3.537, 0.42, tile)
    for (let i = 0; i <= 11; i++) panel(k, (i - 5.5) * 0.097, 1.843, 0.211, 0.0034, 3.186, '#94b8b4')
    for (let i = 0; i < 13; i++) panel(k, 0, 0.339 + i * 0.241, 0.212, 1.073, 0.004, '#8bb7b8')
    k.box(0, 1.967, 0.234, 0.89, 1.237, 0.044, brass)
    panel(k, 0, 1.967, 0.259, 0.855, 1.202, '#23414a')
    // A bright flower study on the tiled pier, built from overlapping
    // faceted petals so the coloured silhouette carries down the room.
    stroke(k, 0.129, 1.365, 0, 1.989, 0.261, 0.037, '#899d7f')
    for (let i = -6; i <= 6; i++) {
      const a = i * 0.258,
        x = Math.sin(a),
        y = Math.cos(a)
      k.tri(
        [0, 1.886, 0.262],
        [x * 0.397, 1.91 + y * 0.581, 0.263],
        [x * 0.261 + y * 0.162, 1.896 + y * 0.241, 0.264],
        ['#ed9967', '#ecc9a5', '#bf583e'][(i + 6) % 3]
      )
    }
    k.tri([0, 1.508, 0.266], [-0.345, 1.763, 0.266], [-0.067, 1.692, 0.266], '#689585')
  })
}

export function publicRooms(k: Kit, grade: Grade) {
  floors(k)
  ceilings(k)
  bar(k)
  banquette(k, grade)
  tiledColumn(k)
  for (const [i, [x, z]] of tables.entries()) {
    k.at(x, grade(x, z), z, 0, () => {
      if (i < 2) bistro(k, oak, i ? '#4c626d' : '#c38033')
      else tableForTwo(k, i % 2 ? '#516f77' : '#806646', '#77513c', cream)
    })
  }
  for (const [x, z] of glassTables)
    k.at(x, grade(x, z), z, 0, () => {
      tableForTwo(k, '#454746', '#cac4b9', '#ebe8de')
      k.box(0, 0.751, 0, 0.742, 0.051, 0.813, 'honedStone:#e9e7dd')
      k.box(0, 0.917, -0.036, 0.173, 0.284, 0.042, '#332d29')
      panel(k, 0, 0.941, -0.012, 0.096, 0.021, brass)
      k.cyl(0, 0.848, 0.091, 0.041, 0.053, 0.138, '#665849', 8)
      k.cyl(0, 0.923, 0.091, 0.041, 0.041, 0.014, glow, 8)
      for (const s of [-1, 1]) {
        k.box(s * 0.74, 0.924, 0, 0.062, 0.061, 0.464, frame)
        for (let i = -4; i <= 4; i++) k.box(s * 0.763, 0.681, i * 0.047, 0.019, 0.449, 0.014, '#242625')
      }
    })
}
