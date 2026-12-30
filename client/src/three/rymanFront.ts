import type { Kit } from './kit'
import { panel, sheet } from './blocks/botolphMasonry'

// 53 Sidney Street, w1288648590. Hugh Venables, 25 January 2023,
// https://www.geograph.org.uk/photo/7393569 and N Chadwick, 6939610.
// The angled glazing returns and red uprights flank a recessed entrance.
// Shop coordinates run north along the frontage, negative Z into the shop.
const red = 'enamel:#d42b2c',
  alloy = 'metal:#bfbcb5',
  rack = 'enamel:#393537',
  glass = 'plateGlass:#afc6cb'
const ink = '#262326',
  paper = '#f6f2e7',
  floor = 0.115
const covers = ['#496a97', '#e7c188', '#bc4039', '#f2b53b', '#36878a', '#e2d9c9', '#a1658b', '#74a185']

// Horizontal paper packs with narrow coloured wrappers between the files.
function reams(k: Kit, x: number, y: number, width: number, seed: number) {
  const count = Math.max(1, Math.round(width / 0.326))
  const step = (width - 0.04) / count
  for (let i = 0; i < count; i++) {
    const centre = x + (i - (count - 1) / 2) * step
    for (let j = 0; j < 2 + ((i + seed) % 3); j++) {
      const u = centre + 0.009 * Math.sin(j + seed)
      const base = y + 0.049 + j * 0.064
      k.box(u, base, 0.146, step - 0.024, 0.061, 0.214, '#efe5ce')
      panel(k, u - 0.073 * step, base, 0.255, step * 0.66, 0.056, covers[(seed + i + j) % covers.length])
    }
  }
}

// Leave small gaps at the ends of each colour group. The label sits on the file spine.
function files(k: Kit, x: number, y: number, width: number, count: number, seed: number) {
  for (const s of [-1, 1]) k.box(x + s * (width / 2 - 0.017), y + 0.434, 0.146, 0.028, 0.891, 0.286, alloy)
  for (let row = 0; row < 3; row++) {
    const base = y + row * 0.293
    k.box(x, base, 0.147, width, 0.031, 0.294, alloy)
    if ((row + seed) % 3 === 0) {
      reams(k, x, base, width, row + seed)
      continue
    }
    const step = (width - 0.097) / count
    for (let i = 0; i < count; i++) {
      const index = seed + row * 5 + Math.floor(i / 2) * 3
      const centre = x + (i - (count - 1) / 2) * step
      const h = 0.236 + (index % 4) * 0.011
      k.box(centre, base + h / 2 + 0.015, 0.145, step - 0.009, h, 0.236, covers[index % covers.length])
      panel(k, centre, base + h - 0.045, 0.265, step * 0.58, 0.076, '#f0e6d7')
      panel(k, centre, base + h - 0.038, 0.267, step * 0.38, 0.007, '#8d8574')
    }
  }
  k.box(x, y + 0.879, 0.147, width, 0.028, 0.294, alloy)
  panel(k, x, y + 0.866, 0.296, width - 0.066, 0.014, 'light:#ffedc9')
}

// The low fronts leave a sightline along the central aisle to the print desk.
// A paper island is stepped back behind each of the two window displays.
function display(k: Kit, left: number, right: number, north: boolean) {
  const x = (left + right) / 2,
    width = right - left
  k.box(x, 0.057, 0.12, width, 0.344, 0.266, '#514a43')
  k.box(x, 0.244, 0.239, width, 0.041, 0.052, red)
  k.box(x, 1.419, 0.246, width, 2.31, 0.008, glass)
  const stand = x + (north ? -0.09 : 0.25)
  const w = north ? 1.34 : 1.86
  k.box(stand, 0.226, -0.39, w, 0.222, 0.48, rack)
  k.at(stand, 0.35, -0.52, 0, () => files(k, 0, 0, w, north ? 10 : 15, north ? 4 : 6))
  // A suspended yellow parcel poster in the café-side window. Keep the
  // pavement signs in the reference out of the walking line.
  if (!north) {
    const board = left + 0.561
    for (const s of [-1, 1]) k.box(board + s * 0.221, 2.39, -0.071, 0.007, 0.4, 0.007, alloy)
    k.box(board, 1.713, -0.071, 0.663, 1, 0.016, paper)
    panel(k, board, 1.713, -0.061, 0.613, 0.944, '#edbb34')
    k.sign(board, 2.008, -0.052, 0.542, 0.22, 'DHL', 'transparent', '#bb2323', 0, {
      border: false,
      weight: 900,
    })
    k.sign(board, 1.816, -0.052, 0.57, 0.13, 'Send parcels', 'transparent', ink, 0, { border: false })
    panel(k, board, 1.453, -0.055, 0.613, 0.172, ink)
    k.sign(board, 1.453, -0.046, 0.573, 0.13, 'Western Union', 'transparent', '#f2d653', 0, { border: false })
  }
  // The red and white strips hang just inside the outer edges of the glass.
  const strip = north ? right - 0.287 : left + 0.145
  k.box(strip, 1.845, -0.022, 0.181, 1.463, 0.014, paper)
  for (let i = 0; i < 5; i++) k.box(strip, 1.255 + i * 0.293, -0.022, 0.183, 0.141, 0.018, red)
}

function entrance(k: Kit, half: number) {
  const door = -0.552,
    inset = 0.246 - door,
    splay = 0.254,
    leaf = half - splay
  const length = Math.hypot(inset, splay)
  k.box(0, 0.034, 0.123, half * 2, 0.162, 0.246, 'stone:#918678')
  k.box(0, 0.129, door, leaf * 2, 0.028, 0.111, alloy)
  k.box(0, 1.354, door, 0.041, 2.44, 0.054, alloy)
  k.box(0, 2.613, (door + 0.246) / 2, half * 2, 0.082, inset, paper)
  k.box(0, 2.495, door, 2 * leaf, 0.161, 0.06, alloy)
  k.box(0, 0.122, -1.26, leaf * 2, 0.014, 1.28, '#484342')
  for (const s of [-1, 1]) {
    k.at(s * (leaf + splay / 2), 0, door + inset / 2, -s * Math.atan2(inset, splay), () => {
      k.box(0, 1.419, 0, length, 2.313, 0.008, glass)
      k.box(0, 0.111, 0, length, 0.239, 0.052, '#514a43')
      k.box(0, 0.244, 0, length, 0.041, 0.052, red)
    })
    k.box(s * leaf, 1.35, door, 0.054, 2.45, 0.054, alloy)
    k.box((s * leaf) / 2, 1.324, door, leaf - 0.042, 2.19, 0.008, glass)
    k.box((s * leaf) / 2, 0.187, door, leaf, 0.09, 0.035, alloy)
    const pull = s * 0.127
    for (const face of [-1, 1]) {
      const z = door + face * 0.078
      k.rod(pull, 0.79, z, pull, 1.45, z, 0.017, alloy)
      for (const y of [0.82, 1.42]) k.rod(pull, y, door, pull, y, z, 0.016, alloy)
    }
  }
}

// Slim perimeter fittings and two ends facing the street. On the wall runs
// wider product boxes sit above a run of low doors. Vary the paper stacks
// and pockets of notebooks on the two nearer stands.
function stock(k: Kit, width: number, seed: number, tall: boolean) {
  const base = tall ? 0.88 : 0.38
  k.box(0, (floor + base) / 2, 0.16, width, base - floor, 0.32, '#cec2ae')
  k.box(0, floor + 0.056, 0.161, width, 0.112, 0.326, rack)
  k.box(0, (floor + base + 0.88) / 2, 0.01, width, base + 0.88 - floor, 0.02, paper)
  k.at(0, base, 0.02, 0, () => files(k, 0, 0, width, tall ? 8 : 10, seed))
  if (tall) {
    for (const s of [-1, 1]) {
      panel(k, (s * width) / 4, 0.55, 0.323, width / 2 - 0.02, 0.62, paper)
      panel(k, s * 0.103, 0.776, 0.325, 0.122, 0.02, ink)
    }
    for (let i = 0; i < 6; i++) {
      const h = 0.23 + (i % 3) * 0.033
      const x = ((i - 2.5) * width) / 6
      k.box(x, 1.772 + h / 2, 0.17, width / 6 - 0.027, h, 0.184, covers[(i + seed) % covers.length])
      panel(k, x, 1.834, 0.264, width * 0.118, 0.056, paper)
    }
  } else {
    for (let i = 0; i < 5; i++) {
      const u = (i - 2) * 0.185
      const tint = covers[(i + seed) % covers.length]
      k.box(u, 1.286, 0.168, 0.164, 0.023, 0.233, tint)
      k.box(u, 1.409, 0.073, 0.159, 0.225, 0.028, tint, -0.15)
      k.box(u, 1.444, 0.084, 0.09, 0.039, 0.018, paper, -0.15)
    }
  }
}

function printDesk(k: Kit) {
  k.box(0, 2.198, -7.87, 4.823, 0.544, 0.131, red)
  k.sign(0, 2.198, -7.8, 3.474, 0.422, 'Print & Copy', 'transparent', paper, 0, { border: false })
  // Long worktop with parcel stacks and customer-facing card reader.
  k.box(0, 0.555, -6.07, 3.63, 0.88, 0.68, paper)
  k.box(0, 0.519, -5.726, 3.572, 0.733, 0.021, red)
  k.box(0, 1.024, -6.07, 3.76, 0.058, 0.742, rack)
  k.box(0.79, 1.179, -6.06, 0.078, 0.255, 0.096, rack)
  k.box(0.79, 1.366, -6.056, 0.438, 0.297, 0.043, rack, -0.114)
  k.box(0.61, 1.119, -5.854, 0.14, 0.073, 0.151, rack, 0.436)
  k.box(0.61, 1.157, -5.835, 0.097, 0.015, 0.092, '#719199', 0.436)
  for (let i = 0; i < 3; i++) {
    const x = -1.19 + i * 0.053,
      y = 1.14 + i * 0.175
    k.box(x, y, -6.12, 0.502 - i * 0.069, 0.174, 0.383, '#b48357')
    k.box(x, y, -6.12, 0.049, 0.177, 0.387, '#e3c89f')
    panel(k, x + 0.112, y, -5.925, 0.097, 0.052, paper)
  }
  // Floor-standing copier, paper drawers, dark output slot and lid.
  k.box(-2.55, 0.605, -6.34, 0.746, 0.98, 0.694, paper)
  for (const y of [0.378, 0.592, 0.806]) k.box(-2.55, y, -5.988, 0.54, 0.038, 0.021, rack)
  k.box(-2.55, 1.027, -5.985, 0.618, 0.141, 0.025, rack)
  k.box(-2.55, 1.177, -6.316, 0.799, 0.164, 0.776, paper)
  k.box(-2.55, 1.28, -6.316, 0.739, 0.043, 0.705, rack)
  k.box(-2.6, 1.355, -6.316, 0.586, 0.107, 0.539, paper)
}

function stationeryShop(k: Kit, w: number) {
  // The party line against Lakeland converges by 8 cm per metre.
  const depth = 8,
    taper = 0.08,
    left = 0.09,
    right = w - 0.29,
    end = right - depth * taper
  sheet(
    k,
    [left, floor, 0],
    [right, floor, 0],
    [end, floor, -depth],
    [left, floor, -depth],
    'weatheredOak:#ba9873'
  )
  sheet(k, [left, 2.575, 0], [left, 2.575, -depth], [end, 2.575, -depth], [right, 2.575, 0], paper)
  k.box((end + left) / 2, 1.33, -depth, end - left, 2.58, 0.143, '#d9c7ae')
  for (const s of [-1, 1]) {
    const rightWall = s > 0
    const yaw = rightWall ? -Math.PI / 2 + Math.atan(taper) : Math.PI / 2
    k.at(rightWall ? right : left, 0, 0, yaw, () => {
      k.box(-s * 4, 1.33, 0, 8.06, 2.58, 0.116, paper)
      k.box(-s * 4, 2.296, 0.065, 7.98, 0.27, 0.034, red)
      for (let i = 0; i < 3; i++)
        k.at(-s * (1.836 + i * 2.025), 0, 0.058, 0, () => stock(k, 1.923, 4 * i + s + 1, true))
    })
  }
  // Finish the wall returns flush to the outer red mullions.
  for (const [x, width] of [
    [left / 2, left],
    [w - 0.145, 0.29],
  ])
    k.box(x, 1.33, 0.027, width, 2.58, 0.109, paper)
  for (const x of [1.446, 4.61, 6.94]) {
    for (const z of [-1.45, -3.86, -6.27]) {
      k.box(x, 2.543, z, 0.519, 0.066, 1.354, '#aea499')
      k.box(x, 2.506, z, 0.469, 0.019, 1.29, 'light:#fff0d7')
    }
  }
  for (const [x, seed] of [
    [2.62, 2],
    [6.454, 5],
  ]) {
    k.at(x, 0, -2.595, 0, () => stock(k, 1.201, seed, false))
    k.box(x, 0.568, -3.657, 1.082, 0.906, 2.121, '#e7ddc8')
    k.box(x, 1.048, -3.657, 1.146, 0.054, 2.121, rack)
    for (let i = 0; i < 4; i++) k.at(x, 1.062, -3.08 - i * 0.435, 0, () => reams(k, 0, 0, 1.04, i + seed))
  }
  k.at(4.582, 0, 0, 0, () => printDesk(k))
}

export function rymanFront(k: Kit, w: number) {
  const left = w * 0.43,
    right = w * 0.721
  stationeryShop(k, w)
  display(k, 0.043, left, false)
  display(k, right, w - 0.051, true)
  k.at((left + right) / 2, 0, 0, 0, () => entrance(k, (right - left) / 2))
  for (const x of [0.043, left, right, w - 0.051]) {
    k.box(x, 1.316, 0.172, 0.093, 2.65, 0.202, red)
    k.box(x, 1.401, 0.276, 0.024, 2.331, 0.011, alloy)
  }
  k.box(w / 2, 2.633, 0.139, w, 0.116, 0.292, red)
  for (const u of [0.08, 0.21, 0.326, 0.564, 0.776, 0.924]) {
    k.rod(w * u, 2.506, 0.172, w * u, 2.642, 0.13, 0.016, rack)
    k.cyl(w * u, 2.492, 0.162, 0.045, 0.078, 0.072, 'light:#fff1d2', 10)
  }
  k.box(w / 2, 3.193, 0.123, w, 1.106, 0.224, red)
  const lettering = { border: false, font: 'Georgia,serif', height: 0.78, raised: true }
  k.sign(w / 2, 3.167, 0.242, 2.727, 0.72, 'Ryman', 'transparent', '#fff9ee', 0, lettering)
  // The blade sits low against the red fascia on a short cantilever.
  const x = w * 0.89
  k.box(x, 3.04, 0.78, 0.099, 0.59, 1.146, red)
  k.box(x, 3.364, 0.664, 0.063, 0.061, 0.912, rack)
  for (const s of [-1, 1])
    k.sign(
      x + s * 0.054,
      3.04,
      0.78,
      1.099,
      0.418,
      'Ryman',
      'transparent',
      '#fff9ee',
      (s * Math.PI) / 2,
      lettering
    )
}
