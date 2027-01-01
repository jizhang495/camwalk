import type { Kit } from '../kit'
import { block, plate, reveal, type Pt } from '../regional/bodleyMasonry'
import { flat, sheet } from '../regional/homeFinish'
import { along, cover, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Cambridge Gurdwara. Looking across the car park towards the east
// elevation, X runs along the old pub wall towards Arbury Road.
// https://www.geograph.org.uk/photo/8179852 (2025, Hugh Venables)
// https://www.geograph.org.uk/photo/6544242 (2020, John Sutton)
const wall = 'stock:#e1b277:#a17b5b:0.93'
const brown = 'stock:#c09469:#775c42:0.88'
const blue = 'matte:#414850'
const dark = 'enamel:#292d2f'
const white = 'enamel:#eeeae0'
const green = 'ribbedMetal:#92bbb4'
const clear = 'plateGlass:#acbfc2'
const blind = 'glass:#554f4f'
const amber = '#f7ab39'
const depth = 10.484,
  main = 3.063,
  ridge = 7.444,
  valley = 18.345,
  road = 24.179
const rect = (l: number, r: number, y: number, Y: number): Pt[] => [
  [l, y],
  [r, y],
  [r, Y],
  [l, Y],
]

function windowBay(k: Kit, hole: Pt[], n: number, material: string, transom = true) {
  const [[l, y], , [r, Y]] = hole
  const w = r - l
  reveal(k, hole, hole, 0, 0.142, brown)
  sheet(k, l, r, y, Y, -0.144, material)
  for (let i = 0; i <= n; i++) {
    const x = l + 0.042 + ((w - 0.084) * i) / n
    block(k, x, y, Y, 0.082, -0.146, -0.087, white)
  }
  for (const a of [y, Y - 0.075]) sheet(k, l, r, a, a + 0.075, -0.084, white)
  if (transom) sheet(k, l, r, Y - 0.41, Y - 0.354, -0.095, white)
  k.box((l + r) / 2, y - 0.034, -0.036, w + 0.114, 0.069, 0.27, white)
}

// Both ends of the 2025 fascia have a small saffron Khanda. Draw the
// outer kirpans, central blade and circle in the same plane as the name.
function khanda(k: Kit, x: number) {
  k.at(x, 3.239, 0.168, 0, () => {
    const circle = (r: number): Pt[] =>
      Array.from({ length: 18 }, (_, i) => [r * Math.cos((i * Math.PI) / 9), r * Math.sin((i * Math.PI) / 9)])
    plate(k, circle(0.146), [circle(0.116)], 0, amber)
    plate(
      k,
      [
        [0, 0.274],
        [0.056, 0.221],
        [0.031, 0.157],
        [0.031, -0.097],
        [0.059, -0.157],
        [0.022, -0.197],
        [0.018, -0.243],
        [-0.018, -0.243],
        [-0.022, -0.197],
        [-0.059, -0.157],
        [-0.031, -0.097],
        [-0.031, 0.157],
        [-0.056, 0.221],
      ],
      [],
      0.005,
      amber
    )
    for (const s of [-1, 1]) {
      const blade: Pt[] = [
        [0.174, 0.163],
        [0.227, 0.086],
        [0.243, -0.008],
        [0.219, -0.106],
        [0.139, -0.173],
        [-0.067, -0.234],
        [-0.089, -0.256],
        [-0.111, -0.228],
        [-0.037, -0.211],
        [0.131, -0.142],
        [0.183, -0.071],
        [0.195, 0.026],
      ]
      plate(
        k,
        blade.map(([u, v]) => [u * s, v]),
        [],
        0.008 + s * 0.002,
        amber
      )
    }
  })
}

function nameboard(k: Kit) {
  const x = 13.361
  k.box(x, 3.198, 0.094, 3.816, 0.778, 0.142, 'enamel:#39404a')
  for (const [i, text] of ['Cambridge', 'Gurdwara'].entries())
    k.sign(x, 3.401 - i * 0.347, 0.177, i === 0 ? 1.928 : 1.813, 0.341, text, 'transparent', amber, 0, {
      font: 'Arial,sans-serif',
      weight: 700,
      height: 0.965,
      border: false,
      pixelsPerMetre: 224,
    })
  for (const s of [-1, 1]) khanda(k, x + s * 1.496)
}

function east(k: Kit) {
  const low = rect(4.829, 7.237, 0.872, 2.148)
  const high = rect(6.571, 7.862, 3.847, 4.997)
  const doors = rect(11.428, 12.928, 0.151, 2.341)
  const hall = rect(13.422, 17.818, 0.594, 2.357)
  const upper = rect(9.953, 11.348, 3.197, 5.259)
  plate(
    k,
    [
      [main, -0.487],
      [9.851, -0.487],
      [9.851, 5.926],
      [ridge, 6.717],
      [main, 5.463],
    ],
    [low, high],
    0,
    wall
  )
  windowBay(k, low, 3, clear)
  windowBay(k, high, 2, blind, false)
  sheet(k, 6.516, 7.217, 0.91, 2.093, -0.162, '#e6dfcd')
  for (const x of [4.017, 9.32]) {
    k.box(x, 5.033, 0.082, 0.287, 0.219, 0.221, dark, 0.227)
    sheet(k, x - 0.111, x + 0.111, 4.977, 5.093, 0.214, '#9d9184')
  }
  k.box(4.104, 2.293, 0.067, 0.399, 0.436, 0.136, white)
  k.box(6.412, 2.643, 0.046, 6.696, 0.059, 0.074, dark)
  k.box(3.242, 2.542, 0.057, 0.091, 5.658, 0.087, dark)
  k.box(8.703, 1.287, 0.064, 0.068, 2.818, 0.079, dark)
  plate(k, rect(9.851, valley, -0.462, 2.667), [doors, hall], 0, wall)
  windowBay(k, doors, 2, clear, false)
  windowBay(k, hall, 4, clear)
  for (const s of [-1, 1]) k.box(12.178 + s * 0.097, 1.119, -0.041, 0.033, 0.479, 0.091, 'metal:#9c978a')
  k.box(12.192, 0.074, 0.153, 1.799, 0.169, 0.582, 'honedStone:#928d83')
  plate(
    k,
    [
      [9.851, 2.667],
      [valley, 2.667],
      [valley, 3.217],
      [9.851, 5.926],
    ],
    [upper],
    0,
    blue
  )
  windowBay(k, upper, 1, blind, false)
  sheet(k, 9.996, 11.311, 3.228, 4.141, -0.132, white)
  for (let y = 2.798; y < 5.898; y += 0.163) {
    const l = y > 3.177 && y < 5.261 ? 11.366 : 9.854
    const r = Math.min(valley, 9.851 + (5.919 - y) / 0.319)
    if (r > l) sheet(k, l, r, y, y + 0.018, 0.008, '#242a2e')
  }
  for (const x of [9.859, 11.38]) k.box(x, 4.082, 0.028, 0.104, x < 10 ? 3.173 : 2.48, 0.093, dark)
  k.box((9.851 + valley) / 2, 2.662, 0.049, valley - 9.851, 0.137, 0.167, dark)
  nameboard(k)
  const panel = rect(18.793, 19.617, 0.913, 2.296)
  plate(
    k,
    [
      [valley, -0.438],
      [road, -0.438],
      [road, 2.876],
      [20.819, 3.911],
      [valley, 3.217],
    ],
    [panel],
    0,
    wall
  )
  windowBay(k, panel, 1, blind, false)
  block(k, 20.851, -0.447, 3.793, 0.264, -0.022, 0.163, brown)
  for (const x of [valley + 0.093, road - 0.101]) k.box(x, 1.361, 0.058, 0.106, 3.137, 0.092, dark)
}

const porchLeft = 2.928,
  porchRight = 7.48,
  porch = 25.924,
  turn = 24.55
function street(k: Kit) {
  const centre = (porchLeft + porchRight) / 2
  // Arbury Road. The little gable covers the white partition and the
  // inner entrance. Retain the step in the footprint behind it.
  k.at(porch, 0, 0, Math.PI / 2, () => {
    const glazing = rect(centre - 1.36, centre + 1.36, 0.907, 2.318)
    plate(
      k,
      [
        [porchLeft, -0.417],
        [porchRight, -0.417],
        [porchRight, 2.789],
        [centre, 3.352],
        [porchLeft, 2.789],
      ],
      [glazing],
      0,
      'render:#ebe8dc'
    )
    windowBay(k, glazing, 4, clear, false)
    for (const s of [-1, 1]) {
      const x = centre + (s * (porchRight - porchLeft)) / 2
      const top = 2.804
      const reach = porch - (s < 0 ? road : turn)
      k.at(x, 0, 0, (s * Math.PI) / 2, () => {
        const door = rect(s < 0 ? -reach + 0.237 : 0.176, s < 0 ? -0.174 : reach - 0.176, 0.242, 2.487)
        plate(k, rect(s < 0 ? -reach : 0, s < 0 ? 0 : reach, -0.443, top), [door], 0, wall)
        windowBay(k, door, 1, clear, false)
        k.box(s * 0.413, 1.201, -0.028, 0.047, 0.403, 0.091, 'metal:#c2baa7')
      })
      cover(
        k,
        [
          [x + s * 0.219, top, 0.329],
          [x + s * 0.219, top, -2.146],
          [centre, 3.484, -2.146],
          [centre, 3.484, 0.329],
        ],
        flat(green)
      )
      strip(k, [x + s * 0.218, top - 0.041, 0.318], [centre - s * 0.041, 3.434, 0.318], 0.192, 0.127, dark)
      k.box(x, 1.444, 0.046, 0.103, 2.909, 0.116, dark)
    }
    sheet(k, porchLeft, porchRight, 0.15, 2.887, road - porch, 'render:#ded8c9')
    const x = (porchLeft + porchRight) / 2
    for (const u of [x - 0.48, x + 0.48]) {
      sheet(k, u - 0.467, u + 0.467, 0.221, 2.371, road - porch + 0.025, '#72634d')
      sheet(k, u - 0.308, u + 0.308, 0.964, 2.219, road - porch + 0.038, blind)
    }
    for (const y of [0.344, 0.583, 0.809]) k.box(centre - 1.437, y, -1.488, 0.94, 0.044, 0.412, '#875e3e')
  })
  k.at(road, 0, 0, Math.PI / 2, () => {
    sheet(k, 0, porchLeft, -0.4, 2.884, 0, wall)
    sheet(k, 0, porchLeft, 2.13, 2.883, 0.013, blue)
    for (const x of [0.802, 2.227]) k.box(x, 2.296, 0.089, 0.217, 0.33, 0.166, white)
    sheet(k, porchRight, depth, -0.413, 2.873, turn - road, wall)
    sheet(k, porchRight, depth, 2.13, 2.884, turn - road + 0.012, blue)
    k.box(depth / 2, 2.804, 0.512, depth + 0.177, 0.173, 0.137, dark)
  })
}

function roof(k: Kit) {
  // Shallow green steel sheets. The long slope breaks into a much
  // shorter pitched range before the inset porch.
  const section: Pt[] = [
    [main - 0.241, 5.427],
    [ridge, 6.755],
    [valley, 3.261],
    [20.819, 3.956],
    [turn + 0.181, 2.831],
  ]
  for (let i = 1; i < section.length; i++) {
    const [a, y] = section[i - 1],
      [b, Y] = section[i]
    cover(
      k,
      [
        [a, y, 0.253],
        [a, y, -depth - 0.225],
        [b, Y, -depth - 0.225],
        [b, Y, 0.253],
      ],
      flat(green)
    )
    for (const z of [0.213, -depth - 0.164]) {
      strip(k, [a, y - 0.068, z], [b, Y - 0.068, z], 0.151, 0.108, dark)
      strip(k, [a, y + 0.013, z], [b, Y + 0.013, z], 0.047, 0.133, 'metal:#a5b7ac')
    }
    k.box(b, Y, -depth / 2, 0.158, 0.076, depth + 0.534, i === 2 ? dark : 'metal:#7ba49e')
  }
  k.box(main - 0.146, 5.386, -depth / 2, 0.177, 0.153, depth + 0.435, dark)
  k.box(ridge, 6.842, -7.32, 0.651, 0.253, 0.517, 'metal:#777671')
}

function rear(k: Kit) {
  k.at(0, 0, -depth, Math.PI, () => {
    const windows = [5.719, 10.773, 14.801].map((x) => rect(-x - 0.869, -x + 0.869, 1.206, 2.278))
    const high = rect(-8.402, -6.841, 3.815, 5.021)
    plate(
      k,
      [
        [-turn, -0.431],
        [-main, -0.431],
        [-main, 5.48],
        [-ridge, 6.72],
        [-valley, 3.218],
        [-20.819, 3.913],
        [-turn, 2.852],
      ],
      [...windows, high],
      0,
      wall
    )
    plate(k, rect(-23.891, -3.063, 0.183, 2.619), windows, -0.142, 'render:#ded0b9')
    for (const hole of windows) windowBay(k, hole, 2, clear)
    windowBay(k, high, 2, blind, false)
    for (const x of [main + 0.142, valley, turn - 0.129])
      k.box(-x, x < 4 ? 2.612 : 1.412, 0.077, 0.098, x < 4 ? 5.519 : 3.007, 0.096, dark)
  })
  const end = -3.267,
    corner = 2.977,
    back = 9.164
  k.at(main, 0, -depth, -Math.PI / 2, () => {
    sheet(k, 0, depth, -0.431, 5.471, 0, wall)
    for (const x of [2.427, 7.611]) sheet(k, x - 0.46, x + 0.46, 3.944, 4.864, 0.007, blind)
  })
  k.at(end, 0, -back, -Math.PI / 2, () => sheet(k, 0, back - corner, -0.416, 3.376, 0, brown))
  k.at(0, 0, -corner, -Math.PI / 2, () => sheet(k, 0, corner, -0.416, 3.376, 0, brown))
  k.at(main, 0, -back, Math.PI, () => sheet(k, 0, main - end, -0.436, 3.376, 0, brown))
  sheet(k, end, 0, -0.417, 3.372, -corner, wall)
  sheet(k, 0, main, -0.417, 3.372, 0, wall)
  sheet(k, 0.162, 1.882, -0.111, 2.668, 0.011, 'enamel:#305d59')
  sheet(k, 0.982, 1.023, -0.1, 2.666, 0.018, blue)
  k.box(2.698, 1.566, 0.067, 0.123, 3.548, 0.133, dark)
  for (const [a, b, z] of [
    [end, 0, -corner],
    [0, main, 0],
  ]) {
    cover(
      k,
      [
        [a, 3.342, z + 0.164],
        [b, 3.342, z + 0.164],
        [b, 3.793, -back],
        [a, 3.793, -back],
      ],
      flat(green)
    )
    k.box((a + b) / 2, 3.297, z + 0.125, b - a, 0.15, 0.133, dark)
    for (const x of [a, b]) strip(k, [x, 3.183, z + 0.098], [x, 3.537, -back], 0.478, 0.085, brown)
  }
  sheet(k, end, main, 3.366, 3.787, -back, brown)
}

// St John's College School photographs show paired red curtains,
// cream walls and a dark carved canopy with a gold-edged valance.
// The exact position within the Diwan hall is an estimate.
function diwan(k: Kit) {
  const cloth = 'matte:#8d2023'
  const wood = 'matte:#784434'
  const trim = '#d6a968'
  const curtain = (x: number, width: number) => {
    const n = Math.ceil(width / 0.172)
    for (let i = 0; i < n; i++) {
      const a = x + width * (i / n - 0.5)
      sheet(k, a, a + width / n, 0.273, 2.437, -depth + 0.306, i % 2 ? cloth : 'matte:#761c21')
    }
  }
  for (const s of [-1, 1]) curtain(14.801 + s * 0.972, 0.419)
  k.box(14.801, 0.788, -depth + 0.246, 1.334, 0.653, 0.127, 'enamel:#ddd5c3')
  curtain(19.347, 4.037)
  k.at(19.347, 0.21, -8.678, 0, () => {
    k.box(0, 0.109, 0, 2.404, 0.218, 1.942, wood)
    k.box(0, 0.264, 0, 2.431, 0.097, 1.982, cloth)
    k.box(0, 0.486, 0.427, 1.464, 0.36, 1.321, cloth)
    k.box(0, 0.649, 0.431, 1.479, 0.032, 1.344, trim)
    k.box(0, 0.741, 0.294, 1.194, 0.163, 0.901, cloth)
    k.box(0, 2.015, 0, 2.364, 0.244, 1.878, wood)
    for (const y of [1.913, 2.152]) k.box(0, y, 0, 2.461, 0.068, 1.976, trim)
    for (const x of [-1.053, 1.053])
      for (const z of [-0.775, 0.775]) {
        k.cyl(x, 1.144, z, 0.058, 0.058, 1.642, wood, 7)
        for (const y of [0.535, 1.798]) k.box(x, y, z, 0.179, 0.205, 0.179, trim)
      }
    k.box(0, 0.124, 1.54, 1.513, 0.231, 0.442, '#bd813b')
    k.box(0, 0.263, 1.54, 1.554, 0.048, 0.476, trim)
  })
}

function rooms(k: Kit) {
  // The council description places prayer space at the front and
  // communal meals towards the rear. Keep the carpeted hall open.
  const room = depth - 0.184
  k.box(13.563, 0.163, -depth / 2, 21.071, 0.092, room, 'matte:#733831')
  k.box(13.563, 2.623, -depth / 2, 21.071, 0.115, room, 'render:#ebe2cc')
  for (const x of [3, 9.947, 23.881]) k.box(x, 1.331, -depth / 2, 0.127, 2.452, room, 'render:#e6d8bf')
  for (const z of [-2.277, -4.511, -6.766, -8.953]) {
    k.box(16.982, 0.214, z, 13.701, 0.007, 0.083, '#c9aa71')
    k.box(16.982, 2.483, z, 1.581, 0.062, 0.255, 'light:#f3e5cd')
  }
  for (const x of [10.028, 23.804]) k.box(x, 0.328, -depth / 2, 0.069, 0.239, room, '#6e523f')
  k.box(4.723, 0.625, -7.151, 3.257, 0.835, 0.734, '#8b806d')
  k.box(4.723, 1.081, -7.151, 3.378, 0.077, 0.783, 'metal:#b7b9b3')
  for (const z of [-2.071, -5.218, -8.479]) k.box(6.674, 2.487, z, 1.262, 0.066, 0.247, 'light:#f1e4ca')
  diwan(k)
}

export default {
  id: 'w185306650',
  name: 'Cambridge Gurdwara',
  view: [786.318, -2332.323, 758.315, -2336.627, 3.391],
  wall,
  roof: green,
  eaves: 5.442,
  roofRise: 1.313,
  mass(k, site) {
    along(k, site.points[2], site.points[3], () => {
      east(k)
      roof(k)
      street(k)
      rear(k)
      rooms(k)
    })
    return true
  },
} satisfies BuildingDetail
