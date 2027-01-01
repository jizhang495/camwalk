import { rng } from '../../../art/pixel'
import { absolute, rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { clippedHedge } from '../clippedHedge'
import { homePlans } from '../homePlan'
import { smallGate } from '../gardenIron'
import { coat } from '../homeFinish'
import { conifer } from '../jesusGarden'
import { plankFence } from '../philipsSedleyParts'
import type { Place } from '../placePainters'
import { along, glazed, gravelUV, pave, shrub, stack } from '../placeParts'
import {
  bay,
  coniferAt,
  corner as f,
  gap,
  garage,
  gate,
  heights,
  palings,
  pier,
  privet,
  screens,
  short,
  yaw,
} from './plans/miltonTiles'

const white = '#eae6db'
const metal = 'metal:#8c8b80'
const brick = coat('brick:#98523e:#cfb499:0.73').tint

function dish(k: Kit, u: number, h: number, r: number) {
  k.at(u, h, 0.045, -0.609, () => {
    k.box(0, -0.14, 0.106, 0.047, 0.095, 0.244, metal)
    k.cyl(0, 0, 0.243, r, r * 0.72, 0.068, metal, 16, 1.209)
    k.rod(0, -r * 0.908, 0.181, 0, -0.045, 0.524, 0.012, 'metal:#393733', 6)
    k.box(0, -0.043, 0.531, 0.041, 0.048, 0.074, '#7e7f77')
  })
}

// There is just one stair light in the tile hanging. The other
// wall fittings sit above the boarded side garden and gravel.
function south(k: Kit) {
  rigid(k, homePlans.get('w429955984')![0].datum, () => {
    const [x, z] = f(0, 0)
    k.at(x, 0, z, yaw, () => {
      stack(k, 2.583, -0.626, 5.168, 6.869, brick, 1)
      k.box(2.583, 5.669, -0.586, 0.714, 0.129, 0.896, 'metal:#71716a', 0.569)
      k.cyl(2.534, 3.847, 0.046, 0.041, 0.041, 2.991, 'metal:#372e25', 7)
      k.box(3.678, 1.282, 0.092, 0.638, 0.793, 0.19, '#cabca9')
      k.box(3.678, 1.266, 0.194, 0.577, 0.722, 0.026, '#e3dac8')
      k.box(3.829, 1.358, 0.216, 0.062, 0.071, 0.023, '#675e50')
      dish(k, 6.79, 2.672, 0.408)
      dish(k, 7.424, 2.276, 0.273)
    })
  })
}

function store(k: Kit) {
  const [x, z] = bay(0, 0),
    { width: w, depth: d, high: h } = garage
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, garage.yaw, () => {
      k.box(w / 2, h / 2 - 0.09, -d / 2, w, h + 0.095, d, coat('painted:#ece9de').tint)
      k.box(w / 2, h - 0.053, -d / 2, w + 0.127, 0.115, d + 0.164, 'metal:#a7a59c')
      k.box(1.519, 1.001, 0.024, 1.228, 2.168, 0.068, white)
      k.box(1.519, 0.972, 0.065, 1.106, 1.981, 0.034, '#9b7951')
      glazed(k, 1.519, 1.955, 1.227, 0.376, { lights: 1, frame: white, glass: 'glass:#545749' })
      k.box(1.122, 0.936, 0.106, 0.158, 0.035, 0.057, 'metal:#5d5147')
      for (let i = 1; i < 10; i++) k.box(0.964 + i * 0.111, 0.953, 0.086, 0.012, 1.928, 0.014, '#735640')
    })
  )
}

function fences(k: Kit) {
  // Overlapping horizontal panels step down to the shorter red
  // palings on the street edge.
  for (const [i, line] of screens.entries())
    along(k, line, 1.815, (w, _, last) => {
      const h = heights[i],
        rows = Math.round(h / 0.153)
      k.box(0, h / 2 - 0.031, 0, w, h + 0.044, 0.045, '#55453d')
      for (let j = 0; j < rows; j++)
        k.box(
          0,
          ((j + 0.5) * h) / rows,
          0,
          w - 0.032,
          h / rows - 0.006,
          0.068,
          j % 3 ? '#7d665b' : '#6f574e',
          0.118
        )
      for (const x of last ? [-w / 2, 0, w / 2] : [-w / 2, 0])
        k.box(x, h / 2, 0, 0.085, h + 0.103, 0.099, '#655447')
    })
  for (const line of [palings, short])
    along(k, line, 2.604, (w) => {
      const n = Math.round(w / 0.161)
      for (let i = 0; i < n; i++)
        k.box(w * ((i + 0.5) / n - 0.5), 0.691, 0, w / n - 0.03, 1.541, 0.049, '#703b30')
      for (const y of [0.29, 1.046]) k.box(0, y, -0.04, w, 0.123, 0.057, '#562c25')
      for (const x of [-w / 2, w / 2]) k.box(x, 0.716, 0, 0.124, 1.689, 0.133, 'concrete:#928574')
    })
  plankFence(k, gap, 1.277, ['#734939', '#73503f', '#80523d', '#875b46'])
  clippedHedge(k, privet, 1.336, 0.745, '#667443')
  const [x, z] = pier
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0.76, () => {
      k.box(0, 0.711, 0, 0.483, 1.61, 0.471, brick)
      k.box(0, 1.54, 0, 0.542, 0.071, 0.519, 'concrete:#cdc5ab')
    })
  )
  along(k, gate, Infinity, (w) =>
    k.at(-w / 2, 0, 0, 0, () => {
      for (const x of [0, w / 2]) k.at(x, 0, 0, 0, () => smallGate(k, w / 2, 1.12))
    })
  )
}

function gardens(k: Kit) {
  pave(
    k,
    [bay(0, 0), bay(garage.width, 0), screens[0][1], screens[1][1], short[0], palings[1]],
    0.008,
    'gravel:#87765c',
    gravelUV
  )
  pave(
    k,
    [
      short[0],
      short[1],
      pier,
      gate[1],
      f(11.251, -5.02),
      f(10.271, 6.752),
      f(8.141, 6.779),
      f(8.141, 5.327),
      f(9.133, 5.115),
      f(9.545, -4.219),
    ],
    0.009,
    'asphalt:#918879'
  )
  pave(
    k,
    [f(8.134, 7.764), f(17.777, 7.519), f(17.773, 11.938), f(11.971, 11.483), f(8.141, 9.512)],
    0.008,
    'gravel:#78684d',
    gravelUV
  )
  conifer(k, ...coniferAt, 5.059, 1.819, 5505720, false, '#3d5737')
  for (const [u, v] of [
    [12.364, -5.222],
    [12.125, -3.269],
    [7.849, -2.563],
    [15.878, 0.519],
    [16.133, 12.977],
  ])
    shrub(k, ...f(u, v), 1.724, '#657e41')
  // Pink blossom above the corner fence in February 2017.
  const [x, z] = f(14.423, -3.071)
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.854, z, 0.111, 0.155, 1.966, 'bark:#69594c', 7)
    for (const [i, [a, b, h]] of [
      [0.827, 0.097, 2.669],
      [-0.727, 0.529, 2.892],
      [-0.261, -0.721, 3.43],
    ].entries()) {
      k.rod(x, 0.745, z, x + a, h, z + b, 0.047, 'bark:#78604b', 6)
      leafyShrub(k, [x + a, h - 1.284, z + b], 2.771, 2.127, foliage('#646638'), { seed: i, cards: 132 })
      leafyShrub(k, [x + a, h - 0.387, z + b], 2.467, 1.354, foliage('#bf7984'), {
        seed: i + 3,
        cards: 159,
        size: 0.401,
      })
    }
  })
}

// GCP lists two rain gardens here in September 2024. This one sits
// between the mapped pedestrian crossings on the south-west corner.
// Estimate the planted area inside them and keep the returns clear.
function rainGarden(k: Kit) {
  const bed = [
    f(23.813, 2.571),
    f(25.413, 2.82),
    f(28.716, 7.837),
    f(24.693, 12.173),
    f(23.197, 11.991),
    f(22.912, 5.921),
  ]
  pave(k, bed, 0.012, 'soil:#625845')
  along(k, [...bed, bed[0]], 2.14, (w) => k.box(0, 0.008, 0, w, 0.111, 0.111, 'concrete:#a8a297'))
  const random = rng(1327899770),
    [cx, cz] = f(25, 7)
  absolute(k, () => {
    for (let i = 0; i < 124; i++) {
      const j = i % bed.length,
        t = random(),
        p = bed[j],
        q = bed[(j + 1) % bed.length],
        a = Math.sqrt(random()) * 0.941
      const x = cx * (1 - a) + ((1 - t) * p[0] + t * q[0]) * a
      const z = cz * (1 - a) + ((1 - t) * p[1] + t * q[1]) * a
      const y = k.ground(x, z),
        h = 0.243 + random(0.216)
      clump(k, [x, y, z], h, 0.578, i % 5 ? '#768d45' : '#aca056', { cards: 7, seed: random(6) })
      if (i % 3 === 0)
        k.tri(
          [x - 0.062, y + h, z],
          [x + 0.063, y + h, z],
          [x, y + h + 0.088, z + 0.046],
          i % 2 ? '#d5a840' : '#f9f4d7'
        )
    }
  })
}

export default {
  *paint(k) {
    south(k)
    store(k)
    yield
    fences(k)
    gardens(k)
    yield
    rainGarden(k)
  },
} satisfies Place
