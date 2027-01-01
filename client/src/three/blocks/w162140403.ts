import type { Kit } from '../kit'
import { plate } from '../regional/bodleyMasonry'
import {
  door,
  onFront,
  opening,
  pipe,
  sill as ledge,
  stack,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { casement } from '../regional/homeFronts'
import { cover, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// The practice photograph, from Marfield Court towards the eastern gate,
// shows a series of additions to the original red-brick house.
// https://cambridge.cylex-uk.co.uk/company/arbury-road-veterinary-surgery---cambridge-27342510.html
const brick = 'brick:#a25c40:#ab917b:0.832'
const plaster = 'render:#ebe5d4'
const stone = 'honedStone:#e6dac2'
const white = 'enamel:#eee9dd'
const iron = 'metal:#343536'
const red = '#932d20'
const eaves = 5.192
const ridge = 8.423
const gable = 7.862
const tile = coat('agedClay:#604639')
const masonry = coat(brick)
const bands: Bands = [
  [2.728, masonry],
  [8.5, coat(plaster)],
]
const low: Bands = [[3.4, masonry]]

function lights(k: Kit, o: Opening, count: number, fan = false) {
  casement(k, o.x, o.low, o.w, o.top - o.low, -o.deep, count, fan ? 'top' : 'mixed', white, 14, 0.061)
  ledge(k, o, fan ? 'matte:#643826' : stone, 0.064, 0.066, 0.057)
  if (fan) {
    const w = (o.w - 0.111) / count
    for (let i = 0; i < count; i++)
      for (const side of [-1, 1]) {
        const x = o.x + (i - (count - 1) / 2 + side * 0.15) * w
        k.box(x, o.top - 0.212, -o.deep + 0.039, 0.023, 0.311, 0.033, white)
      }
  }
}

function reception(k: Kit) {
  // Timber and blinds sit behind a shallow waiting area. The consulting
  // rooms and the upstairs accommodation are behind solid surfaces.
  const glass = 'plateGlass:#678087'
  const x = -1.737
  sheet(k, -2.637, -0.837, 1.064, 2.314, -0.159, glass)
  for (const u of [-2.597, -2.045, -1.411, -0.877]) k.box(u, 1.691, -0.116, 0.078, 1.249, 0.104, white)
  for (const y of [1.104, 2.269]) k.box(x, y, -0.116, 1.798, 0.078, 0.104, white)
  k.box(x, 1.972, -0.115, 0.579, 0.066, 0.101, white)
  k.box(x, 1.021, -0.016, 1.938, 0.093, 0.341, stone)
  k.box(x, 2.456, 0.037, 2.344, 0.261, 0.092, 'enamel:#eceadf')
  k.sign(x, 2.459, 0.099, 1.742, 0.194, 'ARBURY ROAD VETS', 'transparent', '#283330', 0, {
    font: 'Arial,sans-serif',
    weight: 700,
    height: 0.873,
    border: false,
  })
  for (const u of [-2.731, -0.731]) {
    k.cyl(u, 2.413, 0.107, 0.044, 0.044, 0.027, iron, 7, Math.PI / 2)
    for (const side of [-1, 1]) k.cyl(u + side * 0.048, 2.497, 0.107, 0.024, 0.024, 0.024, iron, 7, Math.PI / 2)
  }
  // The blue lower panel stays anonymous. Narrow colour blocks give
  // the scale of the public notices without copying campaign artwork.
  k.box(x, 0.63, 0.026, 1.875, 0.862, 0.072, 'enamel:#356195')
  for (const [u, y, w, hue] of [
    [-2.219, 0.786, 0.669, '#9eb9cd'],
    [-2.299, 0.677, 0.49, '#a3c1dd'],
    [-1.697, 0.281, 1.699, '#bad1d9'],
  ] as const)
    sheet(k, u - w / 2, u + w / 2, y, y + 0.045, 0.072, 'matte:' + hue)
  for (const [u, y, hue] of [
    [-2.393, 1.696, '#dfb434'],
    [-2.361, 1.384, '#dfddd4'],
    [-1.083, 1.256, '#89b39c'],
  ] as const)
    sheet(k, u - 0.119, u + 0.119, y - 0.144, y + 0.144, -0.164, 'matte:' + hue)
  k.box(x, 0.087, -1.473, 2.875, 0.171, 2.839, 'matte:#928570')
  k.box(x, 2.639, -1.473, 2.875, 0.138, 2.839, 'matte:#b2ac9d')
  k.box(x, 1.365, -2.869, 2.915, 2.718, 0.146, 'render:#a6ab9f')
  for (const u of [-3.15, -0.312]) k.box(u, 1.37, -1.495, 0.113, 2.707, 2.913, 'render:#c9c4af')
  k.box(-1.133, 0.66, -1.936, 1.462, 0.976, 0.883, 'matte:#987156')
  k.box(-1.133, 1.179, -1.936, 1.535, 0.093, 0.935, 'matte:#d1cdb8')
  k.box(-1.151, 1.43, -1.91, 0.576, 0.357, 0.086, iron)
  for (const d of [0.751, 1.411, 2.07]) {
    k.box(-2.798, 0.589, -d, 0.525, 0.143, 0.527, 'matte:#48615b')
    k.box(-3.019, 0.871, -d, 0.087, 0.574, 0.526, 'matte:#516f69')
  }
}

function clinic(k: Kit, s: Site) {
  const leaf = opening(0.936, 0.958, 0.148, 2.322, 0.137)
  const display = opening(3.306, 1.8, 1.064, 2.314, 0.159)
  const upper = opening(2.665, 1.81, 3.724, 4.732, 0.139)
  wall(k, s, [-5.043, -1.587], [0, -1.587], { tops: 4.998, bands, ops: [leaf, display, upper] }, () => {
    door(k, leaf, { paint: red, frame: white, step: stone })
    lights(k, upper, 3)
    k.box(1.871, 2.281, 0.081, 0.132, 0.263, 0.134, iron)
    k.box(1.871, 2.251, 0.151, 0.108, 0.155, 0.056, 'light:#ffdc91')
    for (const y of [1.283, 1.566, 1.851]) k.box(1.871, y, 0.045, 0.267, 0.213, 0.081, 'metal:#b9964d')
    for (const y of [1.456, 1.817]) k.box(0.228, y, 0.044, 0.161, 0.172, 0.076, iron)
    pipe(k, 0.052, -0.221, 4.998, 0.057, white)
  })
  k.at(0, 0, -1.587, 0, () => reception(k))
  wall(
    k,
    s,
    [-5.967, -1.605],
    [-5.042, -1.587],
    { tops: 2.458, bands: low, ops: [opening(0.499, 0.562, 1.322, 2.348)] },
    () => lights(k, opening(0.499, 0.562, 1.322, 2.348), 1)
  )
  // The photograph shows a low single-storey wing. Limit its projection
  // against the mapped pavement at the bend in Marfield Court.
  const side = [opening(1.454, 1.172, 1.301, 2.326), opening(3.811, 1.321, 1.301, 2.326)]
  wall(k, s, [-6.929, -9.109], [-5.967, -1.605], { tops: 2.458, bands: low, ops: side }, () => {
    for (const o of side) lights(k, o, 2)
  })
  cover(
    k,
    [
      [-6.119, 2.417, -1.393],
      [-7.056, 2.417, -9.163],
      [-5.007, 3.756, -9.163],
      [-5.007, 3.756, -3.079],
    ],
    tile
  )
  cover(
    k,
    [
      [-6.119, 2.417, -1.393],
      [-4.991, 2.417, -1.393],
      [-5.007, 3.756, -3.079],
    ],
    tile
  )
  strip(k, [-6.119, 2.414, -1.393], [-7.056, 2.414, -9.163], 0.152, 0.121, white)
  k.box(-5.539, 2.423, -1.437, 1.198, 0.156, 0.143, white)
  wall(
    k,
    s,
    [-5.043, -10.253],
    [-5.043, -1.587],
    { tops: 4.998, bands, base: 2.285, ops: [opening(3.213, 1.693, 3.691, 4.703)] },
    () => lights(k, opening(3.213, 1.693, 3.691, 4.703), 3)
  )
}

// Angled return lights in the bay and the shallower, flat-topped porch.
function bay(k: Kit, s: Site) {
  const edge: [number, number][] = [
    [0.481, 0.002],
    [1.019, 0.725],
    [3.417, 0.725],
    [3.946, 0.002],
  ]
  const tileEdge = coat('plain:#683a2c')
  for (let i = 1; i < edge.length; i++) {
    const a = edge[i - 1],
      b = edge[i]
    wall(k, s, a, b, { tops: 0.947, bands: low }, (w) => {
      casement(k, w / 2, 1.021, w, 1.718, 0.016, i === 2 ? 3 : 1, 'plain', white, 7, 0.08)
      k.box(w / 2, 2.24, 0.067, w, 0.093, 0.119, white)
      k.box(w / 2, 0.982, 0.051, w + 0.08, 0.096, 0.215, stone)
      k.box(w / 2, 2.756, 0.041, w + 0.078, 0.136, 0.144, white)
      k.box(w / 2, 2.832, 0.067, w + 0.166, 0.064, 0.216, white)
    })
    const hip = (x: number): [number, number, number] => [1.303 + (x - 0.481) * 0.533, 3.516, -0.092]
    cover(k, [[a[0], 2.857, a[1]], [b[0], 2.857, b[1]], hip(b[0]), hip(a[0])], tileEdge)
  }
  k.box(2.222, 3.487, -0.013, 1.926, 0.075, 0.132, iron)
  k.box(2.219, 0.469, 0.747, 0.955, 0.639, 0.057, 'matte:#cdbca3')
  for (const z of [0.041, 0.689])
    for (const x of z === 0.041 ? [0.495, 3.953] : [1.012, 3.435])
      k.box(x, 1.886, z, 0.118, 1.844, 0.129, white)
  const entrance = opening(1.03, 1.093, 0.106, 2.732, 0.138)
  k.at(4.313, 0, 0.435, 0, () => door(k, entrance, { paint: red, frame: white, over: 0.466, step: stone }))
  for (const x of [4.532, 6.127]) {
    k.box(x, 0.468, 0.265, 0.511, 1.586, 0.352, plaster)
    casement(k, x, 1.218, 0.51, 1.516, 0.391, 1, 'top', white, 4, 0.071)
  }
  for (const x of [4.318, 6.367]) {
    k.box(x, 0.466, 0.234, 0.072, 1.538, 0.48, plaster)
    k.box(x, 1.956, 0.214, 0.076, 1.511, 0.475, white)
  }
  for (const [y, w, h, tint] of [
    [2.789, 2.678, 0.163, white],
    [2.895, 2.799, 0.068, iron],
  ] as const)
    k.box(5.381, y, 0.202, w, h, 0.721, tint)
  pipe(k, 4.011, -0.221, 2.796, 0.097, white)
}

function house(k: Kit, s: Site) {
  const upper = opening(2.239, 1.819, 4.083, 5.47, 0.148)
  wall(
    k,
    s,
    [0, 0],
    [4.399, 0],
    {
      bands,
      tops: [
        [0, 5.371],
        [2.24, gable],
        [4.399, 5.371],
      ],
      ops: [upper],
    },
    () => {
      lights(k, upper, 3, true)
      // Brick kneelers and the little white lozenge below the apex.
      for (const x of [0.182, 4.221]) k.box(x, 5.486, 0.021, 0.348, 0.348, 0.119, brick)
      k.box(3.462, 5.199, 0.021, 0.156, 0.284, 0.121, 'enamel:#c5cac3')
      plate(
        k,
        [
          [2.24, 6.521],
          [2.38, 6.718],
          [2.24, 6.915],
          [2.1, 6.718],
        ],
        [],
        0.023,
        'render:#fffdf3'
      )
    }
  )
  const side = [
    opening(0.987, 1.242, 3.871, 4.984, 0.151),
    opening(4.029, 1.843, 3.871, 4.984, 0.151),
    opening(4.029, 1.843, 1.056, 2.411, 0.144),
  ]
  wall(k, s, [4.399, 0], [10.66, 0], { bands, tops: eaves, ops: side }, () => {
    lights(k, side[0], 2, true)
    lights(k, side[1], 3, true)
    lights(k, side[2], 3)
    pipe(k, 6.201, -0.252, eaves, 0.062, white)
  })
  wall(k, s, [10.66, 0], [10.66, -1.314], { bands, tops: eaves })
  const leaf = opening(0.946, 0.858, 0.132, 2.261, 0.152),
    light = opening(1.162, 0.76, 3.794, 4.843, 0.144)
  wall(k, s, [10.66, -1.314], [12.872, -1.314], { bands, tops: eaves, ops: [leaf, light] }, () => {
    door(k, leaf, { paint: red, frame: white, step: stone })
    lights(k, light, 1)
    pipe(k, 2.14, -0.197, eaves, 0.06, white)
  })
  bay(k, s)
}

function returns(k: Kit, s: Site) {
  // Windows on the unseen returns are estimated. The plot widens again
  // behind the clinic, where the height survey shows a low rear range.
  wall(k, s, [0, -1.587], [0, 0], { bands, tops: 5.37 })
  const side = [
    opening(2.399, 1.638, 1.297, 2.361),
    opening(5.646, 1.621, 1.297, 2.361),
    opening(2.057, 1.268, 3.652, 4.795),
    opening(5.884, 1.756, 3.652, 4.795),
  ]
  wall(k, s, [12.872, -1.314], [12.953, -9.692], { bands, tops: eaves, ops: side }, () => {
    for (const o of side) lights(k, o, 2)
  })
  const rear = [1.473, 4.682, 7.482, 10.413, 13.053, 16.202].map((x) => opening(x, 1.625, 3.612, 4.674))
  rear.push(opening(1.66, 1.631, 1.26, 2.32), opening(9.623, 1.591, 1.26, 2.32))
  wall(k, s, [12.953, -9.692], [-5.043, -10.253], { bands, tops: eaves, ops: rear }, () => {
    for (const o of rear) lights(k, o, 2)
    for (const x of [0.17, 7.719, 17.811]) pipe(k, x, -0.14, eaves, 0.067, white)
  })
  const yard = [opening(1.523, 1.714, 1.186, 2.36), opening(4.232, 1.58, 1.186, 2.36)]
  wall(k, s, [0.422, -15.361], [-7.227, -15.34], { bands: low, tops: 3.023, ops: yard }, () => {
    for (const o of yard) lights(k, o, 3)
  })
  const far = [opening(1.804, 1.62, 1.33, 2.325), opening(4.165, 1.597, 1.33, 2.325)]
  wall(k, s, [-7.227, -15.34], [-7.42, -9.117], { bands: low, tops: 3.023, ops: far }, () => {
    for (const o of far) lights(k, o, 2)
  })
  wall(k, s, [-7.42, -9.117], [-5.043, -9.104], { bands: low, tops: 3.023 })
  wall(k, s, [0.418, -10.081], [0.422, -15.361], { bands: low, tops: 3.023 })
  k.box(-3.442, 3.023, -12.24, 8.033, 0.148, 6.329, 'matte:#58544f')
}

function roofs(k: Kit) {
  const hip = (
    l: number,
    r: number,
    a: number,
    b: number,
    e: number,
    h: number,
    left: number,
    right: number,
    d: number,
    front = l
  ) => {
    const p: [number, number, number] = [left, h, -d],
      q: [number, number, number] = [right, h, -d]
    // Cut the front slope back behind the projecting gable. The fascia
    // must stop at the brick kneeler, clear of the three upper lights.
    if (front > l) {
      const split = (x: number, u: number): [number, number, number] => [
        x + (u - x) * 0.111,
        e + (h - e) * 0.111,
        -a - (d - a) * 0.111,
      ]
      const lo = split(l, left),
        hi = split(r, right)
      cover(k, [lo, hi, q, p], tile)
      cover(k, [[front, e, -a], [r, e, -a], hi, [front, lo[1], lo[2]]], tile)
    } else cover(k, [[l, e, -a], [r, e, -a], q, p], tile)
    cover(k, [[r, e, -a], [r, e, -b], q], tile)
    cover(k, [[r, e, -b], [l, e, -b], p, q], tile)
    cover(k, [[l, e, -b], [l, e, -a], p], tile)
    strip(k, p, q, 0.121, 0.146, 'matte:#684530')
    k.box((r + l) / 2, e - 0.077, -b, r - l, 0.153, 0.146, white)
    k.box((r + front) / 2, e - 0.077, -a, r - front, 0.153, 0.146, white)
    for (const x of [l, r]) k.box(x, e - 0.077, -(a + b) / 2, 0.141, 0.156, b - a, white)
  }
  hip(-5.32, 1.013, 1.312, 10.547, 4.997, 7.715, -2.673, 0.713, 5.617)
  hip(8.334, 13.214, 1.069, 10.076, eaves, 7.522, 8.952, 10.685, 5.711)
  hip(-0.093, 10.928, -0.224, 10.439, eaves, ridge, 2.431, 8.14, 4.419, 4.399)
  // Project the two slopes of the front gable past the hip, with short
  // brick returns and a dark verge framing the white render.
  for (const x of [-0.196, 4.595]) {
    cover(
      k,
      [
        [x, 5.251, 0.312],
        [x, 5.251, -4.904],
        [2.245, gable, -4.904],
        [2.245, gable, 0.312],
      ],
      tile
    )
    strip(k, [x, 5.241, 0.284], [2.245, gable, 0.284], 0.134, 0.161, 'matte:#613c2a')
  }
  for (const x of [0.019, 4.376]) k.box(x, 5.145, -0.317, 0.113, 0.496, 0.787, plaster)
  stack(k, {
    x: 4.075,
    z: -2.801,
    wide: 0.542,
    long: 0.701,
    low: 5.82,
    top: 9.055,
    pots: 1,
    tall: 0.231,
    brick: masonry,
  })
}

export default {
  id: 'w162140403',
  name: 'Arbury Road Veterinary Centre',
  aliases: ['Arbury Road Vets', 'Arbury Road Veterinary Surgery'],
  view: [1034.461, -2017.694, 1052.417, -2025.786, 3.215],
  wall: brick,
  roof: 'agedClay:#604639',
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    onFront(k, site, 1, (s) => {
      clinic(k, s)
      house(k, s)
      returns(k, s)
      roofs(k)
    })
    return true
  },
} satisfies BuildingDetail
