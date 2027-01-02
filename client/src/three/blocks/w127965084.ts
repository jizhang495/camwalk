import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  archway,
  brick,
  clay,
  crest,
  green,
  lead,
  lettering,
  lights,
  parapet,
  stack,
  stone,
} from '../regional/goldenHind'
import { pubBar, pubSnug } from '../regional/kiteTaprooms'
import { pitched, sheet } from '../regional/placeParts'
import { deck, flush, fronted, wall } from '../regional/regentShopParts'
import { clockFace } from '../regional/selwynFleche'
import { opening, panel, type Opening, type Point } from './botolphMasonry'
import { bistro } from './displayJoinery'
import { pendant } from './millRoadTaprooms'
import type { BuildingDetail } from './types'

// The Golden Hind, 355 Milton Road. The four short gables face the car park.
// Greene King exterior, pub garden and bar photographs, December 2026.
// https://www.greeneking.co.uk/pubs/cambridgeshire/golden-hind
const quarter = Math.PI / 2,
  eaves = 3.929,
  brass = 'metal:#b9814f'

function lantern(k: Kit, x: number, y: number) {
  k.rod(x, y + 0.487, 0, x, y + 0.487, 0.372, 0.021, lead, 5)
  k.rod(x, y + 0.489, 0.372, x, y + 0.229, 0.372, 0.017, lead, 5)
  k.cyl(x, y + 0.217, 0.372, 0.044, 0.227, 0.158, brass, 6)
  k.cyl(x, y - 0.074, 0.372, 0.169, 0.089, 0.424, 'light:#ecba74', 6)
  for (const s of [-1, 1])
    k.rod(x + s * 0.167, y + 0.149, 0.418, x + s * 0.096, y - 0.286, 0.418, 0.016, brass, 5)
  k.cyl(x, y - 0.297, 0.372, 0.121, 0.108, 0.073, brass, 6)
}

function bay(k: Kit, { x, sill, head, w }: Opening) {
  const faces: Vec2[] = [
    [-w / 2, 0],
    [-1.491, 1.114],
    [1.491, 1.114],
    [w / 2, 0],
  ]
  k.at(x, 0, 0, 0, () => {
    for (let i = 0; i < 3; i++) {
      const [a, b] = faces[i],
        [u, v] = faces[i + 1],
        span = Math.hypot(a - u, b - v)
      k.at((a + u) / 2, 0, (b + v) / 2, Math.atan2(b - v, u - a), () => {
        lights(k, opening(0, span - 0.063, sill, head, 0.031), i === 1 ? 4 : 2)
        k.box(0, sill / 2 - 0.108, -0.039, span + 0.048, sill + 0.232, 0.136, stone)
        k.box(0, sill - 0.218, 0.056, span + 0.104, 0.069, 0.182, 'stone:#a69988')
        parapet(k, span, head + 0.209)
      })
    }
    deck(k, faces, sill, '#a18e70')
    deck(k, faces, head + 0.249, lead)
  })
}

function street(k: Kit, foot: number, corner: Vec2) {
  const bays = [
    opening(1.794, 3.129, 2.549, 3.608),
    opening(5.402, 0.822, 0.895, 3.55),
    opening(26.65, 0.828, 0.921, 3.552),
    opening(30.896, 3.142, 2.513, 3.6),
  ]
  const window = opening(8.794, 2.566, 0.926, 3.654),
    centre = opening(14.612, 5.448, 0.995, 3.591),
    entrance = opening(22.237, 2.156, 0.311, 3.625, 0.212)
  wall(k, [0, 0], corner, [foot, eaves], brick, { holes: [...bays, window, centre, entrance] })
  for (const o of bays) lights(k, o, o.w > 1 ? 4 : 1)
  archway(k, window, false)
  archway(k, entrance, true)
  bay(k, centre)
  lettering(k, 8.787, 4.374, 3.903)
  for (const x of [11.396, 17.972]) lantern(k, x, 5.642)
  for (const x of [20.344, 24.284]) lantern(k, x, 3.479)
  for (const x of [10.783, 18.682]) k.cyl(x, 3.753, 0.139, 0.057, 0.057, 7.717, lead, 7)
  for (const x of [3.86, 29.09]) k.box(x, 4.054, 0.038, 0.212, 2.123, 0.218, stone)
}

function shortGable(k: Kit, x: number, half: number) {
  const peak = 7.09,
    back = -4.284
  k.at(x, 0, 0, 0, () => {
    sheet(
      k,
      [
        [-half, eaves, 0],
        [half, eaves, 0],
        [0, peak, 0],
      ],
      brick
    )
    crest(k, 0, peak, [
      [-half, eaves],
      [half, eaves],
    ])
    for (const u of [-half, half]) {
      sheet(
        k,
        [
          [u, eaves, back],
          [u, eaves, -0.027],
          [0, peak, -0.027],
          [0, peak, back],
        ],
        clay
      )
    }
    k.rod(0, peak, 0, 0, peak, back, 0.074, clay, 6)
    sheet(
      k,
      [
        [-half, eaves, back],
        [half, eaves, back],
        [0, peak, back],
      ],
      brick
    )
  })
}

function side(k: Kit, w: number, foot: number) {
  const groups = [3.476, 8.119, 16.209, 20.504].map((x) => opening(x, 2.519, 0.918, 3.451))
  const porch = opening(12.288, 1.894, 0.285, 3.162, 0.192)
  wall(k, [0, 0], [w, 0], [foot, eaves], brick, { holes: [...groups, porch] })
  for (const [i, o] of groups.entries()) {
    lights(k, o, 3)
    shortGable(k, o.x, [2.148, 2.107, 2.046, 2.076][i])
    k.box(o.x, 0.318, 0.019, 3.013, 0.873, 0.105, 'stone:#95826b')
  }
  lettering(k, 16.197, 3.999, 3.616)
  for (const x of [5.817, 18.339]) {
    k.cyl(x, 1.926, 0.12, 0.053, 0.053, 4.092, lead, 7)
    k.box(x, 3.776, 0.173, 0.307, 0.286, 0.301, lead)
  }
  for (const s of [-1, 1]) {
    k.box(porch.x + s * 1.311, 1.687, 0.278, 0.745, 3.609, 0.596, brick)
    k.box(porch.x + s * 1.563, 1.681, 0.597, 0.243, 3.608, 0.146, stone)
    k.box(porch.x + s * 1.563, 0.416, 0.618, 0.326, 0.129, 0.205, stone)
  }
  k.box(porch.x, 3.354, 0.28, 3.372, 0.383, 0.593, brick)
  k.at(porch.x, 0, 0.594, 0, () => {
    archway(k, { ...porch, x: 0 }, true)
    parapet(k, 3.373, 3.476)
  })
  for (const s of [-1, 1]) k.at(porch.x + s * 1.57, 0, 0.291, s * quarter, () => parapet(k, 0.624, 3.476))
}

// Each gable runs down past the eaves on its outer side. The opposite
// shoulder ends higher up, over the upper lights of the first floor.
function highGable(k: Kit, x: number, end: number) {
  const h = 10.867,
    base = 5.047,
    plate = 7.727
  const out = Math.sign(end - x),
    inner = x - out * 2.287
  const side = end + ((x - end) * (plate - base)) / (h - base)
  const peak: Point = [x, h, 0],
    back: Point = [x, h, -3.833]
  sheet(
    k,
    [
      [end, base, 0],
      [side, base, 0],
      [side, plate, 0],
    ],
    brick
  )
  sheet(k, [[side, plate, 0], [inner, plate, 0], peak], brick)
  sheet(k, [[end, base, 0], [end, base, -3.833], back, peak], clay)
  sheet(k, [[inner, plate, 0], [inner, plate, -3.833], back, peak], clay)
  k.rod(...peak, ...back, 0.078, clay, 6)
  crest(k, x, h, [
    [end, base],
    [inner, plate],
  ])
  k.at(end, 0, -3.833, out * quarter, () => {
    wall(k, [-3.833, 0], [3.833, 0], [eaves, base], brick)
    sheet(
      k,
      [
        [-3.833, base, 0],
        [3.833, base, 0],
        [0, 9.378, 0],
      ],
      brick
    )
    crest(k, 0, 9.378, [
      [-3.833, base],
      [3.833, base],
    ])
    for (const u of [-3.833, 3.833])
      sheet(
        k,
        [
          [u, base, 0],
          [u, base, -5.658],
          [0, 9.378, -5.658],
          [0, 9.378, 0],
        ],
        clay
      )
  })
  // Close the gable cheek where its ridge meets the transverse one.
  sheet(k, [[end, base, -3.833], [x, base, -3.833], back], brick)
  sheet(k, [[x, plate, -3.833], [inner, plate, -3.833], back], brick)
}

// The rear clock turret stands on the flat range, separate from
// the central roof lantern. JThomas, Geograph 5290314. The 1 m EA
// returns locate the shoulder of the spire but miss the vane.
function clockTower(k: Kit) {
  const copper = 'metal:#6b9e92',
    casing = 'matte:#483a33'
  k.box(0, 7.477, 0, 2.136, 2.278, 2.136, brick)
  k.box(0, 8.626, 0, 2.261, 0.116, 2.261, stone)
  k.box(0, 8.773, 0, 2.018, 0.198, 2.018, casing)
  k.box(0, 9.635, 0, 1.827, 1.578, 1.827, 'weatheredOak:#584439')
  k.box(0, 10.478, 0, 1.972, 0.144, 1.972, casing)
  k.box(0, 10.591, 0, 2.071, 0.092, 2.071, lead)
  k.box(0, 10.737, 0, 1.713, 0.226, 1.713, casing)
  k.box(0, 11.645, 0, 1.466, 1.649, 1.466, casing)
  k.box(0, 12.459, 0, 1.83, 0.104, 1.83, lead)
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, i * quarter, () => {
      for (const u of [-0.825, 0, 0.825]) k.box(u, 9.636, 0.935, 0.102, 1.537, 0.084, casing)
      if (i < 2) k.at(0, 11.658, 0.734, 0, () => clockFace(k, 0.452))
      sheet(
        k,
        [
          [-0.944, 12.511, 0.944],
          [0.944, 12.511, 0.944],
          [0.708, 12.774, 0.708],
          [-0.708, 12.774, 0.708],
        ],
        copper
      )
      sheet(
        k,
        [
          [-0.708, 12.774, 0.708],
          [0.708, 12.774, 0.708],
          [0, 15.178, 0],
        ],
        copper
      )
    })
  k.cyl(0, 15.365, 0, 0.014, 0.023, 0.748, lead, 6)
  for (const a of [0, quarter]) k.box(0, 15.397, 0, 0.555, 0.027, 0.029, lead, 0, a)
  k.rod(-0.093, 15.634, 0, 0.229, 15.634, 0, 0.031, lead, 5)
}

function roofs(k: Kit, ring: Vec2[]) {
  deck(k, ring, eaves - 0.003)
  const a = 3.867,
    b = 29.088,
    h = 5.047,
    plate = 7.727
  wall(k, [a, 0], [b, 0], [eaves, h], brick)
  const l = a + ((8.795 - a) * (plate - h)) / (10.867 - h),
    r = b + ((22.237 - b) * (plate - h)) / (10.867 - h)
  const upper = [
    opening(8.795 - l, 1.451, 5.167, 7.421),
    opening(14.612 - l, 4.344, 5.157, 7.384),
    opening(22.237 - l, 1.453, 5.167, 7.421),
  ]
  wall(k, [l, 0], [r, 0], [h, plate], brick, {
    holes: upper,
    trim: () => {
      for (const o of upper) lights(k, o, o.w > 1.5 ? 6 : 2, true)
    },
  })
  highGable(k, 8.795, a)
  highGable(k, 22.237, b)
  wall(k, [b, -7.666], [a, -7.666], [eaves, h], brick)
  for (const edge of [l, r]) k.box(edge, (h + plate) / 2, -3.856, 0.112, plate - h, 7.648, brick)
  wall(k, [r, -7.666], [l, -7.666], [h, plate], brick, {
    trim(w) {
      for (let j = 0; j < 6; j++) flush(k, ((j + 0.5) * w) / 6, 5.332, 1.259, 1.873, 2, 3)
    },
  })
  // The high gables interrupt the front eave either side of the bay.
  const ridge = 10.747
  for (const z of [-7.666, -0.035])
    sheet(
      k,
      [
        [l, plate, z],
        [r, plate, z],
        [r, ridge, -3.833],
        [l, ridge, -3.833],
      ],
      clay
    )
  for (const x of [l, r])
    sheet(
      k,
      [
        [x, plate, -7.666],
        [x, plate, -0.035],
        [x, ridge, -3.833],
      ],
      brick
    )
  k.rod(l, ridge, -3.833, r, ridge, -3.833, 0.077, clay, 6)
  k.box((l + r) / 2, plate, -7.716, r - l, 0.134, 0.24, lead)
  k.box(15.524, plate, 0.051, 8.892, 0.149, 0.281, lead)
  k.at(3.51, 0, -11.358, quarter, () =>
    pitched(k, {
      w: 11.27,
      d: 3.472,
      eaves,
      ridge: 6.719,
      wall: brick,
      finish: clay,
      hips: [2.716, 3.091],
      over: 0.025,
      trim: lead,
    })
  )
  k.at(29.17, 0, -5.648, quarter, () =>
    pitched(k, {
      w: 5.561,
      d: 3.554,
      eaves,
      ridge: 6.477,
      wall: brick,
      finish: clay,
      hips: [2.58, 2.821],
      over: 0.025,
      trim: lead,
    })
  )
  k.box(27.108, 5.112, -13.352, 6.421, 2.442, 13.838, brick)
  k.box(27.108, 6.35, -13.352, 6.51, 0.139, 13.91, lead)
  k.at(28.13, 0, -15.615, 0, () => clockTower(k))
  // Roof lantern above the central island bar.
  k.at(14.611, 0, -9.38, 0, () =>
    pitched(k, {
      w: 2.708,
      d: 2.155,
      eaves: 4.522,
      ridge: 6.141,
      wall: brick,
      finish: lead,
      hips: [1.864, 1.864],
      over: 0.095,
      trim: lead,
    })
  )
  k.box(14.611, 4.226, -9.38, 5.391, 0.641, 4.294, 'glass:#728998')
  for (let j = -5; j <= 5; j++) k.box(14.611 + j * 0.499, 4.207, -9.38, 0.043, 0.633, 4.326, lead)
  stack(k, 6.303, -3.656, 14.659, 3)
  stack(k, 17.761, -3.129, 15.947, 3)
  stack(k, 23.777, -4.982, 14.126, 3)
  stack(k, 2.552, -11.101, 9.141, 1)
  stack(k, 3.019, -6.912, 9.391, 1)
}

function counter(k: Kit) {
  k.at(0, 0, -0.693, 0, () => pubBar(k, 3.628, green, 3))
  const wood = '#72452c'
  // Oval cornice beneath the roof lantern, aligned with the island below.
  for (let i = 0; i < 24; i++) {
    const point = (j: number, y: number): Point => [
      2.554 * Math.cos((j * Math.PI) / 12),
      y,
      -2.392 + 2.097 * Math.sin((j * Math.PI) / 12),
    ]
    const a = point(i, 3.384),
      b = point(i + 1, 3.384)
    k.rod(...a, ...b, 0.047, wood, 5)
    sheet(k, [a, b, point(i + 1, 3.515), point(i, 3.515)], '#5c3a2e')
    k.tri([0, 3.503, -2.392], point(i, 3.503), point(i + 1, 3.503), '#c0c8bc')
  }
  for (const s of [-1, 1]) {
    k.box(s * 1.711, 0.51, -2.182, 0.676, 1.021, 2.638, green)
    k.box(s * 1.711, 1.012, -2.182, 0.779, 0.086, 2.642, wood)
    k.cyl(s * 1.548, 0.504, -0.828, 0.525, 0.525, 1.011, green, 14)
    k.cyl(s * 1.548, 1.018, -0.828, 0.566, 0.566, 0.086, wood, 14)
  }
  k.box(0, 2.237, -1.497, 0.932, 2.645, 0.555, wood)
  panel(k, 0, 2.175, -1.211, 0.815, 1.941, brick)
  for (let i = 0; i < 3; i++) {
    const y = 1.635 + 0.479 * i
    k.cyl(0, y, -1.162, 0.201, 0.201, 0.091, brass, 10, quarter)
    k.cyl(0, y, -1.108, 0.173, 0.173, 0.021, '#463a2c', 10, quarter)
    k.cyl(0, y + 0.052, -1.087, 0.052, 0.052, 0.017, '#bda55a', 7, quarter)
    panel(k, 0, y - 0.039, -1.071, 0.153, 0.016, '#eadcac')
    panel(k, 0, y - 0.078, -1.071, 0.112, 0.012, '#eadcac')
    k.box(0, y - 0.238, -1.132, 0.902, 0.068, 0.144, wood)
  }
}

function games(k: Kit) {
  k.box(0, 0.534, 0, 1.098, 0.383, 1.986, '#292324')
  k.box(0, 0.728, 0, 1.037, 0.027, 1.923, '#0b703c')
  for (const s of [-1, 1]) {
    k.box(0.545 * s, 0.752, 0, 0.09, 0.094, 2.065, '#35262a')
    k.box(0, 0.751, s * 0.979, 1.094, 0.094, 0.097, '#35262a')
    for (const z of [-0.829, 0.829]) k.box(0.407 * s, 0.196, z, 0.154, 0.386, 0.144, '#262322')
  }
  for (let i = 0; i < 5; i++)
    for (let j = 0; j <= i; j++)
      k.cyl(
        (j - i / 2) * 0.052,
        0.771,
        -0.327 - 0.046 * i,
        0.018,
        0.026,
        0.05,
        i === 2 && j === 1 ? '#242222' : j % 2 ? '#dd372a' : '#edac29',
        6
      )
  k.rod(-0.413, 0.768, -0.616, 0.366, 0.768, 0.687, 0.015, '#bea170', 5)
}

function rooms(k: Kit, ring: Vec2[]) {
  deck(k, ring, 0.262, '#845636')
  // The photographed timber floor is clearest in the aisle by the bar.
  for (let i = 0; i < 47; i++) {
    const z = -0.086 - i * 0.228,
      a: Point = [6.493, 0.264, z],
      b: Point = [6.493, 0.264, z - 0.225]
    sheet(
      k,
      [a, b, [29.914, 0.264, z - 0.225], [29.914, 0.264, z]],
      'weatheredOak:' + ['#936139', '#8e5c35', '#88542d'][i % 3]
    )
  }
  deck(k, ring, 3.794, '#e2cead')
  for (const x of [10.819, 18.69]) k.box(x, 3.58, -5.648, 0.193, 0.441, 11.167, '#593326')
  k.box(18.334, 2.021, -11.228, 28.486, 3.551, 0.182, '#b2a68d')
  k.box(18.334, 0.873, -11.095, 28.486, 1.249, 0.104, green)
  k.box(18.334, 1.507, -11.069, 28.486, 0.068, 0.174, '#794b32')
  for (const x of [8.53, 10.341, 18.763, 20.448, 24.912, 26.557, 28.201]) {
    k.box(x, 2.568, -11.075, 1.193, 0.908, 0.137, '#4e3429')
    panel(k, x, 2.568, -10.993, 1.094, 0.813, '#eee0ca')
    panel(k, x, 2.568, -10.986, 0.932, 0.653, '#727f83')
    panel(k, x, 2.436, -10.977, 0.932, 0.389, '#875e3d')
  }
  k.box(6.348, 2.017, -15.624, 0.184, 3.556, 13.892, '#a6b1a6')
  k.box(6.216, 0.853, -15.624, 0.095, 1.196, 13.892, '#642c2c')
  k.at(14.612, 0.264, -6.705, 0, () => counter(k))
  for (const x of [8.797, 12.671, 16.624, 20.238, 26.616]) {
    k.at(x, 0.263, -1.462, 0.093, () => bistro(k, '#875337', '#832f44'))
    pendant(k, x, -1.451, 3.794, brass, 1.012)
  }
  for (const x of [9.834, 19.372, 25.661]) k.at(x, 0.263, -8.854, 0, () => pubSnug(k, '#713030'))
  for (const x of [12.362, 14.612, 16.862]) pendant(k, x, -6.758, 3.794, 'light:#facc91', 0.826)
  k.at(2.178, 0.263, -18.978, 0, () => games(k))
  for (const d of [2.227, 6.445, 14.521]) {
    k.at(1.412, 0.264, -d, quarter, () => bistro(k, '#865230', '#703241'))
    k.at(4.725, 0.264, -d, -quarter, () => pubSnug(k, '#854237'))
    pendant(k, 1.405, -d, 3.794, brass, 1.082)
  }
  for (const z of [-18.826, -16.954, -14.684]) {
    k.box(6.181, 2.251, z, 0.097, 1.104, 0.839, lead)
    k.box(6.118, 2.251, z, 0.038, 1.009, 0.756, z < -18 ? '#c69f57' : '#997338')
  }
}

export default {
  id: 'w127965084',
  name: 'The Golden Hind',
  aliases: ['355 Milton Road'],
  view: [1921.474, -2639.201, 1922.994, -2653.875, 4.928],
  wall: brick,
  roof: clay,
  eaves: 7.727,
  roofRise: 3.14,
  mass(k, site) {
    if (site.points.length !== 4) return false
    fronted(k, site, 0, (ring, foot) => {
      street(k, foot, ring[1])
      k.at(0, 0, ring[3][1], -quarter, () => side(k, -ring[3][1], foot))
      for (const i of [1, 2])
        wall(k, ring[i], i === 1 ? ring[2] : [0, ring[3][1]], [foot, eaves], brick, {
          trim(w) {
            const count = Math.floor(w / 4.74)
            for (let j = 0; j < count; j++) flush(k, ((j + 0.5) * w) / count, 1.331, 1.645, 1.729, 3, 2)
          },
        })
      roofs(k, ring)
      rooms(k, ring)
    })
    return true
  },
} satisfies BuildingDetail
