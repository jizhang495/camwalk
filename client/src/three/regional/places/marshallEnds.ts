import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { foliage, leafSprays, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { alongParts, gardenWall, hedge, lampColumn, pave, shrub } from '../placeParts'
import { doubleYellows } from '../residentialLines'
import {
  column,
  endPanel,
  high,
  hills,
  low,
  northBed,
  northTree,
  northZone,
  rearPanel,
  rockFence,
  rockHedge,
  southBed,
  southLamp,
  stepped,
  streetName,
  tallPanel,
  yaw,
} from './plans/marshallEnds'

// The April 2026 views of Marshall Road show a cream fluted standard,
// a slim side-entry light and timber stepping down to a buff wall at
// the Hills Road end. Near Rock Road, timber panels on the north side
// face a high hedge.
// Positions, heights, the head above the fluting, planting and details
// of the posts and returns are estimates within the mapped clearances.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u6iAi8pmvKayBu3NwQ68ng&heading=250.68
// https://www.google.com/maps/@?api=1&map_action=pano&pano=O1rBMHyHGBlvQn8GTNHiKg&heading=73.85

function flutedLamp(k: Kit) {
  const iron = 'metal:#ded5b9',
    rim = 'metal:#c7bda1'
  terrain(k, () =>
    k.at(column[0], 0, column[1], yaw, () => {
      k.cyl(0, 0.05, 0, 0.12, 0.12, 0.24, rim)
      k.cyl(0, 0.21, 0, 0.095, 0.12, 0.08, iron)
      k.cyl(0, 0.65, 0, 0.076, 0.094, 0.82, iron)
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5,
          c = Math.cos(a),
          s = Math.sin(a)
        k.rod(0.092 * c, 0.26, 0.092 * s, 0.075 * c, 1.04, 0.075 * s, 0.012, iron, 6)
      }
      k.cyl(0, 1.11, 0, 0.067, 0.091, 0.14, iron)
      k.cyl(0, 3.08, 0, 0.045, 0.067, 3.84, iron)
      for (const [y, r] of [
        [0.25, 0.108],
        [1.05, 0.095],
        [1.17, 0.079],
        [1.26, 0.076],
        [4.83, 0.061],
        [4.92, 0.067],
      ])
        k.cyl(0, y, 0, r, r, 0.041, rim)
      k.rod(0, 4.98, 0, 0, 5.06, 0.53, 0.033, iron)
      k.box(0, 5.07, 0.65, 0.24, 0.11, 0.51, 'metal:#898c85')
      k.box(0, 5, 0.69, 0.19, 0.05, 0.38, '#e5e1d6')
    })
  )
}

const stock = 'stock:#fff0d7'
const coping = 'stone:#bcb4a5'
function pier(k: Kit, [x, z]: Vec2, top: number) {
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, top / 2 - 0.09, 0, 0.296, top + 0.04, 0.296, stock)
      k.box(0, top - 0.035, 0, 0.334, 0.07, 0.334, coping)
    })
  )
}

const boards = ['matte:#896f55', 'matte:#96795c', 'matte:#85705c', 'matte:#927a60', 'matte:#8a735c']
const silvered = [
  'matte:#827a71',
  'matte:#746e69',
  'matte:#6d6561',
  'matte:#817269',
  'matte:#90867b',
  'matte:#83776c',
  'matte:#797676',
]
const frame = 'matte:#685540'
// Lay the panels from right to left as seen from the pavement so
// the two horizontal rails are on the garden side. The outer edges
// of the boards lap forward of the dark backing.
function* fence(k: Kit, line: Vec2[], height: number, step = false, grey = false) {
  let bay = 0
  yield* alongParts(k, line, 1.83, (w, _, last) => {
    const first = step && bay === 0,
      h = first ? 1.61 : height
    const sill = first ? 0.46 : grey ? 0.158 : 0.17
    const start = bay ? -w / 2 : -w / 2 + 0.058
    const posts = first ? [] : [start]
    if (last) posts.push(w / 2 - 0.058)
    for (const x of posts) {
      if (grey) {
        // Expose full-height end stiles at the returns, but keep the
        // intermediate posts behind the boards and under the cap.
        const end = Math.abs(x) < w / 2
        k.box(
          x,
          h / 2 - 0.056,
          end ? 0 : 0.023,
          end ? 0.114 : 0.078,
          h + 0.068,
          end ? 0.126 : 0.085,
          'matte:#625950'
        )
      } else {
        k.box(x, h / 2 - 0.02, 0, 0.116, h + 0.12, 0.116, frame)
        k.box(x, h + 0.056, 0, 0.128, 0.032, 0.128, 'matte:#806849')
      }
    }
    k.box(
      0,
      sill / 2 - 0.075,
      0,
      w,
      sill + 0.15,
      grey ? 0.11 : 0.086,
      first ? stock : grey ? 'stone:#897563' : 'stone:#a69e90'
    )
    k.box(0, (h + sill) / 2 - 0.01, -0.01, w, h - sill, 0.026, 'matte:#534536')
    for (const y of [sill + 0.23, h - 0.27]) k.box(0, y, 0.027, w, 0.085, 0.046, frame)
    k.box(0, h - 0.015, 0, w, 0.042, grey ? 0.117 : 0.095, grey ? 'matte:#84786a' : 'matte:#786248')
    // Follow the same chord of the terrain as the backing.
    const a = k.ground(-w / 2, -0.01),
      b = k.ground(w / 2, -0.01),
      n = Math.round(w / (grey ? 0.103 : 0.15))
    const grain = rng(7172266 + bay * 131 + Math.round(w * 1000))
    absolute(k, () => {
      let join = -w / 2
      for (let i = 0; i < n; i++) {
        const l = join
        join = w * ((i + 1) / n - 0.5) + (grey && i < n - 1 ? grain(0.02) - 0.01 : 0)
        const r = join - (grey ? 0.004 + grain(0.006) : 0.007)
        const left = a + (b - a) * (0.5 + l / w),
          right = a + (b - a) * (0.5 + join / w)
        const mat = grey ? silvered[Math.floor(grain(silvered.length))] : boards[(i * 3 + bay) % boards.length]
        const shade = grey ? 0.68 + grain(0.19) : 1
        const tip = grey ? 0.7 + grain(0.22) : 1
        k.tri(
          [l, left + sill, -0.029],
          [l, left + h - 0.02, -0.029],
          [r, right + h - 0.02, -0.038],
          mat,
          undefined,
          grey ? [shade, 0.56, tip] : undefined
        )
        k.tri(
          [l, left + sill, -0.029],
          [r, right + h - 0.02, -0.038],
          [r, right + sill, -0.038],
          mat,
          undefined,
          grey ? [shade, tip, shade + 0.16] : undefined
        )
      }
    })
    bay++
  })
}

// Looking from the south walk across Marshall Road. Mr Ignavy, 17 April 2022.
// https://www.geograph.org.uk/photo/7172266
function northSigns(k: Kit) {
  const steel = 'metal:#a3a4a1',
    white = '#eeede8',
    ink = '#18191a'
  const front = yaw - Math.atan(0.71 / 3.78)
  // The pale blue utility plate sits just below the fence cap. The small
  // measurements are illegible in the photograph.
  const [, a, b] = rearPanel
  const x = a[0] + 0.275 * (b[0] - a[0]),
    z = a[1] + 0.275 * (b[1] - a[1])
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0.864, z, front, () => {
      k.box(0, 0, 0.043, 0.198, 0.238, 0.028, 'painted:#71a4ac')
      for (const s of [-1, 1]) {
        k.box(0, s * 0.051, 0.06, 0.158, 0.009, 0.009, white)
        k.box(s * 0.072, s * 0.091, 0.06, 0.015, 0.015, 0.01, steel)
      }
    })
  )
  rigid(k, k.ground(...streetName), () =>
    k.at(streetName[0], 0, streetName[1], front, () => {
      for (const x of [-0.59, 0.59]) k.box(x, 0.46, 0, 0.055, 1.02, 0.048, 'painted:#302e2b')
      k.box(0, 0.835, 0.033, 1.51, 0.2, 0.028, 'painted:#252724')
      k.sign(0, 0.835, 0.051, 1.49, 0.186, 'MARSHALL ROAD', white, ink, 0, {
        font: 'Georgia,serif',
        height: 0.84,
        tracking: 0.04,
        weight: 400,
        border: true,
        pixelsPerMetre: 440,
      })
    })
  )
  rigid(k, k.ground(...northZone), () =>
    k.at(northZone[0], 0, northZone[1], yaw - Math.PI / 2 + 0.27, () => {
      const style = { font: 'Arial,sans-serif', height: 0.89, border: false }
      k.cyl(0, 1.98, 0, 0.045, 0.053, 4.15, steel, 8)
      k.at(0.16, 3.45, 0, 0, () => {
        k.box(0, 0, 0.058, 0.78, 1.19, 0.036, steel)
        k.box(0, 0, 0.083, 0.74, 1.15, 0.015, white)
        k.cyl(0, 0.17, 0.101, 0.329, 0.329, 0.016, 'enamel:#bd2430', 24, Math.PI / 2)
        k.cyl(0, 0.17, 0.112, 0.262, 0.262, 0.009, white, 24, Math.PI / 2)
        k.sign(0, 0.17, 0.122, 0.39, 0.32, '20', white, ink, 0, style)
        k.sign(0, -0.353, 0.099, 0.61, 0.218, 'ZONE', white, ink, 0, style)
      })
    })
  )
}

// Faded red panel and roundel on the inbound side of the 11–23 m taper.
// Positive v looks along the road, positive u to the driver's right.
function roadTwenty(k: Kit) {
  // Rotate the whole stencil square to the fitted kerbs through the bend.
  const slope = 2.89 / 12,
    length = Math.hypot(1, slope)
  const at = (u: number, v: number) =>
    hills(14.6 + (v - slope * u) / length, 3.6 * slope - 0.63 + (u + slope * v) / length)
  const white = 'marking:#d6d1c2'
  pave(k, [at(-1.49, -1.8), at(-1.49, 1.8), at(1.49, 1.8), at(1.49, -1.8)], -0.005, 'marking:#9c6351')
  const oval = (x: number, w: number, h: number, stroke: number, n: number) => {
    const ring = (i: number, d: number) =>
      at(x + (w - d) * Math.sin((i * 2 * Math.PI) / n), (h - d) * Math.cos((i * 2 * Math.PI) / n))
    for (let i = 0; i < n; i++)
      pave(k, [ring(i, 0), ring(i + 1, 0), ring(i + 1, stroke), ring(i, stroke)], -0.002, white)
  }
  oval(0, 1.26, 1.49, 0.158, 32)
  oval(0.398, 0.36, 0.82, 0.153, 16)
  const two: Vec2[] = [
    [-0.79, 0.53],
    [-0.7, 0.72],
    [-0.55, 0.82],
    [-0.3, 0.82],
    [-0.12, 0.68],
    [-0.077, 0.48],
    [-0.103, 0.21],
    [-0.58, -0.64],
    [-0.08, -0.64],
    [-0.08, -0.81],
    [-0.77, -0.81],
    [-0.77, -0.63],
    [-0.28, 0.27],
    [-0.26, 0.5],
    [-0.35, 0.65],
    [-0.52, 0.65],
    [-0.625, 0.49],
  ]
  pave(
    k,
    two.map(([u, v]) => at(u, v)),
    -0.002,
    white
  )
}

// Forked, bronze-leaved crown. The tree is evident in the photograph but
// the survey does not resolve its spread or establish a species.
function cornerTree(k: Kit) {
  const rand = rng(7172266)
  const bark = 'bark:#4d4238'
  const shades = ['#895231', '#c38755', '#965c3b', '#ac7043'].map(foliage)
  rigid(k, k.ground(...northTree), () =>
    k.at(northTree[0], 0, northTree[1], yaw, () => {
      k.rod(0, -0.095, 0, 0.067, 1.85, -0.04, 0.155, bark, 8)
      for (const s of [-1, 1]) {
        k.rod(0.05, 1.5, -0.03, s * 0.7, 3.55, s * 0.22, 0.102, bark, 6)
        k.rod(s * 0.7, 3.55, s * 0.22, s * 0.86, 6.85, s * 0.51, 0.071, bark, 6)
      }
      for (let i = 0; i < 29; i++) {
        const angle = i * 2.4 + rand(0.54),
          f = i / 29
        const spread = (2.29 + rand(0.76)) * Math.sqrt(1 - (f - 0.31) ** 2 * 1.65)
        // The long side hangs towards the terminal bays. Keep the low western
        // branches on the garden side, clear of the street sign and pavement.
        const x = 0.86 + spread * Math.cos(angle) * 1.26,
          y = 3.37 + f * 4.58 + rand(0.57)
        const z = Math.min(spread * Math.sin(angle) * 0.82, x < 0.5 && y < 5.7 ? 0.19 : y < 4.8 ? 1.2 : 2.3)
        const side = x > 0 ? 1 : -1,
          branch = 2.45 + f * 3.94
        const high = branch > 3.55,
          t = high ? (branch - 3.55) / 3.3 : (branch - 1.5) / 2.05
        const baseX = high ? side * (0.7 + 0.16 * t) : 0.05 * (1 - t) + side * 0.7 * t,
          baseZ = high ? side * (0.22 + 0.29 * t) : -0.03 * (1 - t) + side * 0.22 * t
        k.rod(baseX, branch, baseZ, x, y, z, 0.04, bark, 5)
        const tint = shades[i % 4],
          radius = 1.04 + rand(0.31)
        leafSprays(k, [x, y, z], radius, tint, rand, 52)
      }
      // The photograph shows a dense layer between the two leaders and
      // a low bough over the hedge. Keep the outer tips open to the sky.
      k.rod(-0.42, 2.8, -0.15, -1.86, 3.18, -0.69, 0.053, bark, 5)
      k.rod(0.61, 3.28, 0.19, 2.42, 3.69, 0.37, 0.062, bark, 5)
      k.rod(2.42, 3.69, 0.37, 3.89, 3.13, 0.77, 0.042, bark, 5)
      k.rod(2.42, 3.69, 0.37, 4.49, 5.23, 1.06, 0.04, bark, 5)
      const clumps = [
        [-1.78, 3.13, -0.69, 1.3],
        [-1.21, 4.83, -0.38, 1.48],
        [-0.09, 3.88, -0.57, 1.52],
        [0.68, 2.94, -0.28, 1.12],
        [0.35, 5.92, 0.53, 1.65],
        [1.52, 4.75, 0.66, 1.47],
        [2.23, 3.59, 0.21, 1.44],
        [2.64, 6.18, 0.32, 1.68],
        [3.4, 4.48, 0.46, 1.45],
        [3.89, 3.13, 0.77, 1.02],
        [4.49, 5.23, 1.06, 1.24],
      ]
      // Only the upper fork has solid centres. Spend the saved faces on
      // two smaller sprays through each head, including the low, open tips.
      for (const [i, [x, y, z, r]] of clumps.entries()) {
        if (Math.abs(x) < 1.55 && y > 3.5)
          k.ball(x, y, z - 0.12 * r, r * 0.29, r * 0.24, r * 0.31, shades[3].core)
        leafSprays(k, [x, y, z], r, shades[i % 4], rand, 46)
        const lean = i % 2 ? 0.14 : -0.14
        for (const s of [-1, 1]) {
          const tint = shades[(i + 2 + s) % 4]
          leafSprays(k, [x + s * 0.24 * r, y + s * lean * r, z + 0.08 * r], r * 0.7, tint, rand, 24)
        }
      }
    })
  )
}

export default {
  *paint(k) {
    // At Hills Road, estimate a pair of thin lines on each side
    // from beyond the crossing to the end of the gable.
    doubleYellows(k, 'w4235902', [0, 10.6], [0, 42.06])
    roadTwenty(k)
    flutedLamp(k)
    lampColumn(k, ...southLamp, yaw - Math.atan2(2.89, 12) + Math.PI, 5.63)
    // The 10–20 cm strip between the asphalt and the north return is
    // below the raised footway, with its far edge under the brickwork.
    pave(
      k,
      [hills(23.56, -1.43), hills(23.56, -1.62), hills(41.7, -1.72), hills(41.7, -1.43)],
      -0.021,
      'aggregate:#948b7e'
    )
    yield
    gardenWall(k, low, 1.08, stock, coping, 0.22)
    gardenWall(k, high, 1.3, stock, coping, 0.22)
    pier(k, low[1], 1.45)
    pier(k, high[1], 1.59)
    yield* fence(k, stepped, 1.87, true)
    yield* fence(k, rearPanel, 1.03, false, true)
    yield* fence(k, tallPanel, 1.31, false, true)
    yield* fence(k, endPanel, 1.31, false, true)
    northSigns(k)
    hedge(k, northBed, 1.74, 0.94, '#44532c')
    // Green flush on the clipped face and an untrimmed bronze tip next to the bay.
    const rand = rng(4235902)
    for (let i = 0; i < 9; i++) {
      const [x, z] = hills(15 + i * 0.43, -4.85 + i * 0.088)
      const tint = foliage(i < 4 ? '#625237' : '#749033')
      rigid(k, k.ground(x, z), () => leafSprays(k, [x, 1.58, z], 0.35, tint, rand, 21))
    }
    const [x, z] = northBed[2]
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.03, z], 0.88, 1.9, foliage('#93724b'), { seed: 4235902, cards: 125 })
    )
    yield
    cornerTree(k)
    yield
    shrub(k, ...southBed[0], 1.42, '#647a42')
    shrub(k, ...hills(16.24, 9.82), 1.92, '#445e38')
    shrub(k, ...southBed[1], 1.28, '#75884a')
    yield
    yield* fence(k, rockFence, 1.84)
    hedge(k, rockHedge, 1.76, 0.68, '#4d673a')
  },
} satisfies Place
