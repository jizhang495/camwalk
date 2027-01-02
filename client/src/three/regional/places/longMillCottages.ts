import type { Vec2 } from '../../../geo'
import { bicycle } from '../../furniture'
import { rigid, terrain, type Kit } from '../../kit'
import { bin } from '../devonshireParts'
import { millCottage, orangery } from '../longRoadHomes'
import { signal } from '../madingleyFurniture'
import { seg, stripe } from '../madingleyRoad'
import { oldMillHouse } from '../oldMillHouse'
import { wirePole } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, cycleStand, gardenWall, gravelUV, lampColumn, pave, pitched, shrub } from '../placeParts'
import { leafCard, thicket, tuft } from '../ruralParts'
import plan, {
  bed,
  mill,
  bins,
  carport,
  corner,
  cycleStore,
  flowerbed,
  gatePosts,
  lamps,
  pitch,
  pole,
  signals,
  supports,
} from './plans/longMillCottages'

// West end of Long Road. Andrew Roberts, 15 October 2011 and Howard Slatter, 2018:
// https://trumpingtonlocalhistorygroup.org/streets/streets_longroad_west/
// The council describes the curved gault wall and beech. The wall line,
// ironwork, rail height, positions of bins and tree heights are estimates.
// https://www.cambridge.gov.uk/Media/2948/suburbs-and-approaches-trumpington-road.pdf#page=24
const oldStock = 'stock:#d6c2a3',
  newStock = 'stock:#e4d7ae',
  iron = 'metal:#242724',
  coping = 'stone:#b5a58f'

// The 2011 photograph predates the present toucan. Fit the stop line
// to n13394803102 and the studs to n13394803105 on the footway crossing.
// The position of the two posts behind the north kerb is estimated.
function crossing(k: Kit) {
  const white = 'marking:#d9d7ce'
  terrain(k, () => {
    signal(k, ...signals[1], 1.352)
    signal(k, ...signals[0], 1.293)
    stripe(k, seg(-67.55, 2597.52, -68.35, 2601.09), 0, 0.206, white)
    k.at(-77.73, 0, 2594.97, -0.29, () => {
      for (const side of [-1, 1])
        stripe(k, seg(1.4 * side, -3.84, 1.4 * side, 3.84), 0, 0.1, white, 0.109, 0.455)
    })
  })
}

function roundel(k: Kit) {
  // Three courses stand proud on the central roundel.
  terrain(k, () =>
    k.at(-70.53, 2.39, 2589.22, -1.117, () => {
      k.cyl(0, 0, 0, 0.858, 0.858, 0.32, oldStock, 24, Math.PI / 2)
      k.cyl(0, 0, 0.164, 0.759, 0.759, 0.046, 'matte:#846b4f', 24, Math.PI / 2)
      k.cyl(0, 0, 0.199, 0.711, 0.711, 0.047, 'stone:#c0a785', 24, Math.PI / 2)
      k.cyl(0, 0, 0.241, 0.086, 0.086, 0.089, coping, 8, Math.PI / 2)
    })
  )
}

function screen(k: Kit) {
  gardenWall(k, corner, 2.27, oldStock, coping, 0.29)
  along(k, corner, 2.6, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 2.864, 0, 0.071, 1.147, 0.071, iron)
    for (const y of [2.393, 3.34]) k.box(0, y, 0, size, 0.053, 0.061, iron)
    // Diamond lattice shown against the white south elevation.
    const n = Math.ceil(size / 0.247),
      d = size / n
    for (let i = 0; i < n; i++)
      for (const side of [-1, 1]) {
        const start = -size / 2 + d * (i + 0.5),
          extra = Math.min(0.438, size / 2 - Math.abs(start))
        k.box(
          start,
          2.87,
          side * 0.013,
          0.019,
          Math.hypot(0.936, extra * 2),
          0.019,
          iron,
          0,
          0,
          side * Math.atan2(extra * 2, 0.936)
        )
      }
  })
  roundel(k)
  gardenWall(k, flowerbed, 0.515, 'stock:#a99577', coping, 0.16)
  pave(k, flowerbed, 0.48, 'matte:#514b36')
  for (let i = 0; i < 14; i++) {
    const x = -68.33 + i * 0.784,
      z = 2590.87 + i * 0.09
    tuft(k, x, z, 0.91 + (i % 3) * 0.137, i % 2 ? '#748b45' : '#b0a56d')
    if (i % 3 !== 1) shrub(k, x, z, 1.13 + 0.138 * Math.sin(i), i % 2 ? '#91a35e' : '#869350')
  }
}

function gate(k: Kit, line: Vec2[], name: string) {
  const high = name === 'house-gate' ? 2.13 : 1.81
  along(k, line, Infinity, (size) => {
    for (const y of [0.153, 0.446, high - 0.055]) k.box(0, y, 0, size, 0.047, 0.052, iron)
    const n = Math.round(size / 0.144)
    for (let j = 0; j <= n; j++)
      k.box((j / n - 0.5) * size, high / 2, 0, j % n ? 0.023 : 0.055, high, 0.037, iron)
    if (name === 'house-gate') {
      for (const side of [-1, 1])
        k.box((side * size) / 2, high / 2 - 0.04, 0, 0.428, high + 0.38, 0.44, oldStock)
      return
    }
    // The pair stands ajar, keeping w941385313 clear through the entrance.
    if (name !== 'leaf-left') return
    k.cyl(0.45, 0.93, 0.059, 0.401, 0.401, 0.071, 'matte:#1f2220', 20, Math.PI / 2)
    for (const [dx, y] of [
      [-0.085, 0.993],
      [0.095, 0.944],
      [0.033, 1.094],
    ])
      k.cyl(0.45 + dx, y, 0.108, 0.079, 0.079, 0.039, 'enamel:#e2a448', 10, Math.PI / 2)
    k.sign(0.45, 0.765, 0.113, 0.568, 0.119, 'Orangery', 'transparent', '#dfbe71', 0, { border: false })
  })
}

function shelter(k: Kit) {
  // Dark slate roof over open bays behind the original garden wall.
  // Sebastian Ballard, 27 December 2007: https://www.geograph.org.uk/photo/644073
  // https://www.nparchitects.co.uk/portfolios/long-road/
  const [x, z] = carport
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, pitch, () => {
      pitched(k, {
        w: 12.55,
        d: 2.44,
        eaves: 2.64,
        ridge: 3.93,
        finish: 'slate:#585d63',
        wall: 'matte:#454645',
        over: 0.21,
        trim: '#d5d6ce',
      })
      for (const u of supports) for (const v of [-2.23, 2.23]) k.box(u, 1.14, v, 0.123, 3.02, 0.123, iron)
      for (const v of [-2.26, 2.26]) k.box(0, 2.491, v, 25.1, 0.217, 0.17, iron)
      k.box(0, 2.593, 0, 25.1, 0.095, 4.89, 'matte:#645e51')
    })
  )
  terrain(k, () => {
    // Trailing ivy over the old wall below the slate canopy.
    k.at(-2.36, 2.05, 2598.35, -0.146, () => {
      for (let i = 0; i < 47; i++) {
        const x = Math.sin(i * 2.13) * 1.27
        const y = Math.sin(i * 1.903) * 0.106 - 0.44 * Math.max(0, 1 - Math.abs(x)) * ((i % 6) / 5)
        leafCard(
          k,
          (u, v) => [x + u * 0.147 + v * 0.084, y - v * 0.287, 0.019 + v * 0.137],
          i % 3 ? '#678452' : '#87a36e'
        )
      }
    })
    for (const [i, [x, z]] of gatePosts.entries()) {
      k.at(x, 0, z, -0.11, () => {
        k.box(0, 0.902, 0, 0.61, 2.34, 0.61, newStock)
        k.box(0, 2.104, 0, 0.65, 0.065, 0.65, coping)
        if (i === 1) {
          k.box(-0.14, 1.13, 0.325, 0.129, 0.264, 0.049, 'metal:#85877d')
          for (const y of [1.06, 1.133, 1.198]) k.box(-0.14, y, 0.358, 0.064, 0.027, 0.021, '#34393c')
        }
      })
    }
  })
}

function courtGarden(k: Kit) {
  gardenWall(k, bed, 0.395, 'stock:#806d5a', 'stone:#88796b', 0.17)
  pave(k, bed.slice(0, -1), 0.367, 'matte:#695543')
  for (let i = 0; i < 8; i++) {
    const [x, z] = mill(0.81 + 0.68 * i, -0.74)
    shrub(k, x, z, 0.869 + (i % 3) * 0.116, i % 5 ? '#a1a88b' : '#94aa63')
  }
  for (const [u, v] of [
    [-0.6, 3.61],
    [-0.5, 4.96],
    [-0.32, 6.17],
    [10, 1.85],
    [11.26, 1.9],
    [13, 1.4],
  ]) {
    const [x, z] = mill(u, v)
    shrub(k, x, z, 0.82 + Math.sin(u) * 0.17)
  }
}

function grounds(k: Kit) {
  // Hedge returns and the private house drive, then the vehicle court at
  // the Orangery. Neither opens an entrance through the building.
  pave(
    k,
    [
      [-57.97, 2557.47],
      [-55.8, 2553.28],
      [-52.62, 2548.57],
      [-49.04, 2547.6],
      [-46.89, 2550.23],
      [-45.1, 2554.01],
      [-41.35, 2558.2],
      [-35.7, 2569.06],
      [-39.93, 2571.67],
      [-51.4, 2565.71],
      [-54.77, 2574.62],
      [-57.96, 2574.16],
      [-53.76, 2560.18],
    ],
    -0.012,
    'looseGravel:#dfbb8a',
    gravelUV
  )
  pave(
    k,
    [
      [-22.5, 2583.73],
      [-15.78, 2581.63],
      [-4.7, 2582.84],
      [7.3, 2580.1],
      [12.42, 2580.35],
      [12.11, 2597.91],
      [4.4, 2597.11],
      [0.84, 2598.59],
      [-23.46, 2595.16],
    ],
    -0.005,
    'herringbone:#b8a187'
  )
  pave(
    k,
    [
      [-4.53, 2581.84],
      [6.78, 2583.25],
      [6.51, 2585.5],
      [-4.72, 2583.49],
    ],
    0.002,
    'grass:#97a268'
  )
  pave(
    k,
    [
      [4.3, 2596.63],
      [12.14, 2597.64],
      [12.45, 2600.44],
      [2.83, 2599.38],
    ],
    0.001,
    'asphalt:#9c9484'
  )
}

// The April 2026 view shows a cluster of bins beside the drive and a
// timber pole opposite the south-side double yellows. Estimate the cable
// anchors, rear bike storage and the extent of the gravel court.
// https://www.geograph.org.uk/photo/8292185
// https://www.greatercambridgeplanning.org/media/hwbb4mep/suburbs-and-approaches-long-road.pdf#page=28
function cottages(k: Kit) {
  pave(
    k,
    [
      [18.21, 2600.59],
      [20.11, 2590.33],
      [24.25, 2568.61],
      [52.26, 2571.49],
      [59.31, 2572.58],
      [53.78, 2604.6],
      [52.24, 2605.88],
      [46.09, 2604.57],
      [46.83, 2596.66],
      [30.36, 2594.65],
      [29, 2601.82],
      [24.3, 2602.76],
    ],
    -0.004,
    'looseGravel:#c0ae91',
    gravelUV
  )
  wirePole(
    k,
    pole,
    [
      [29.12, 3.84, 2600.77],
      [29.37, 4.83, 2599.5],
      [10.1, 8.12, 2577.47],
    ],
    8.16
  )
  terrain(k, () => {
    for (const [[x, z], tint, yaw, width] of bins) bin(k, x, z, tint, yaw, 1, width)
    const south: Vec2[] = [
      [-11.79, 2601.79],
      [6.8, 2604.3],
      [18.4, 2605.4],
      [104.2, 2615.5],
    ]
    for (const offset of [3.6, 3.76]) {
      stripe(k, seg(-50.5, 2599.3, -23.44, 2600.7), offset, 0.065, 'marking:#cbb56e')
      stripe(k, south, offset, 0.065, 'marking:#cbb56e')
    }
    k.at(cycleStore[0], 0, cycleStore[1], -0.117, () => {
      for (const x of [-1, 0, 1]) cycleStand(k, x, 0)
      k.at(0.18, 0, 0, 0.092, () => bicycle(k, '#45584e', false))
    })
  })
}
const place: Place = {
  homes: {
    w43509474: oldMillHouse,
    w171561818: orangery,
    w171557631: millCottage,
    w769787376: millCottage,
    w769787377: millCottage,
    w769787378: millCottage,
  },
  *paint(k) {
    grounds(k)
    yield
    cottages(k)
    yield
    courtGarden(k)
    yield
    screen(k)
    yield
    crossing(k)
    yield
    shelter(k)
    yield
    for (const [name, line, d, h] of plan.walls) {
      if (name === 'corner' || name === 'bed' || name === 'roses') continue
      if (name.includes('gate') || name.startsWith('leaf-')) gate(k, line, name)
      else if (name === 'cottages' || name === 'orchard' || name === 'border' || name.endsWith('-hedge'))
        thicket(k, line, d, h, { size: 0.7 })
      else gardenWall(k, line, h, name === 'parking' || name === 'east' ? newStock : oldStock, coping, d)
      yield
    }
    for (const [i, [x, z]] of lamps.entries()) lampColumn(k, x, z, i ? -0.115 : -1.11, 8.4)
    yield
  },
}
export default place
