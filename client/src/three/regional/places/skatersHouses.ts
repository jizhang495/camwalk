import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import { climber, lid, rim, rooflight, sides, splay, stack } from '../defrevilleParts'
import { coat } from '../homeFinish'
import { casement, paintWall, type Hole } from '../homeFronts'
import type { Place } from '../placePainters'
import { along, gardenWall, glazed, houseDoor, pave, pitched, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import {
  boundary,
  college,
  fence,
  fins,
  gate,
  hedge,
  north,
  pair,
  privet,
  returnWall,
  south,
  vine,
} from './plans/skatersHouses'

// Grantchester Meadows at South Green Road. Public-facing elevations only.
// The walk through to the meadows passes between the two front gardens.
const slate = 'slate:#53545b'
const white = 'enamel:#eeeee7'
const bronze = 'metal:#433930'
const iron = 'metal:#383632'
const stone = 'portland:#ddd0bd'
const oak = 'weatheredOak:#9e724d'
const stock = 'stock:#c8b18c'

function range(
  k: Kit,
  left: number,
  right: number,
  depth: number,
  front: number,
  eaves: number,
  ridge: number,
  wall = stock
) {
  const w = right - left
  k.at((left + right) / 2, 0, front - depth / 2, 0, () => {
    k.box(0, (eaves - 0.76) / 2, 0, w, eaves + 0.76, depth, wall)
    pitched(k, {
      w: w / 2,
      d: depth / 2,
      eaves,
      ridge,
      finish: slate,
      wall,
      trim: iron,
      over: 0.16,
      verge: 0.063,
    })
  })
}

// Owers Warwick's No. 108. The upper floor sits behind a single long
// stone opening. Each tall, dark light has a projecting stone fin.
// https://owarchitects.com/project/grantchester-meadows-house/
function modern(k: Kit) {
  const [x, z] = fins(0, 0)
  k.at(x, 0, z, south, () => {
    const facing = coat('gault:#e1c8ad:#c9b6a2:0.43')
    const finish = 'stock:#fff5e9:#c9b6a2:0.43'
    const bays: Hole[] = [
      { kind: 'window', x: 2.14, w: 1.98, low: 0.86, top: 2.43, lights: 2, deep: 0.205 },
      { kind: 'recess', x: 6.16, w: 1.45, low: 0.14, top: 2.52, lights: 0, deep: 0.205 },
      { kind: 'window', x: 10.64, w: 2.06, low: 0.86, top: 2.43, lights: 2, deep: 0.205 },
      { kind: 'window', x: 14.4, w: 1.89, low: 0.16, top: 2.36, lights: 2, deep: 0.205 },
      { kind: 'window', x: 16.73, w: 1.03, low: 0.86, top: 2.36, lights: 1, deep: 0.205 },
      { kind: 'recess', x: 6.63, w: 12.14, low: 3.55, top: 5.64, lights: 0, deep: 0.205 },
    ]
    paintWall(k, {
      w: 17.62,
      base: -0.8,
      tops: [
        [0, 5.81],
        [17.62, 5.81],
      ],
      holes: bays,
      paint: () => facing,
    })
    for (const h of bays)
      if (h.lights) {
        k.at(h.x, 0, -h.deep, 0, () =>
          glazed(k, 0, h.low, h.w, h.top - h.low, {
            frame: bronze,
            lights: h.lights,
            sill: '',
            glass: 'glass:#716d67',
          })
        )
        k.box(h.x, h.low - 0.041, -0.072, h.w + 0.1, 0.086, 0.315, stone)
      }
    // Brick returns on either side, stepped down to the smaller gable.
    for (const [u, w, d, ridge] of [
      [6.47, 12.94, 8.82, 9.9],
      [15.28, 4.68, 4.7, 7.9],
    ]) {
      k.box(u, 2.51, -d / 2 - 0.116, w, 6.6, d - 0.232, finish)
      for (const side of [-1, 1]) k.box(u + side * (w / 2 - 0.06), 2.5, -0.119, 0.12, 6.56, 0.23, finish)
      k.at(u, 0, -d / 2, 0, () => {
        pitched(k, {
          w: w / 2,
          d: d / 2,
          eaves: 5.81,
          ridge,
          finish: 'slate:#86858a',
          wall: finish,
          trim: iron,
          over: 0.19,
          verge: 0.052,
        })
      })
    }
    const gap = 12.14 / 14
    for (let i = 0; i <= 14; i++) {
      const u = 0.56 + i * gap
      k.box(u, 4.596, -0.054, 0.213, 2.11, 0.302, 'honedStone:#e4d7c6')
      if (i < 14)
        k.at(u + gap / 2, 0, -0.129, 0, () =>
          glazed(k, 0, 3.58, gap - 0.201, 1.985, {
            lights: 1,
            frame: bronze,
            glass: i % 3 ? 'glass:#9d9090' : 'glass:#817777',
            sill: '',
          })
        )
    }
    for (const y of [3.55, 5.61]) k.box(6.63, y, -0.034, 12.69, 0.112, 0.386, 'honedStone:#ddd0bd')
    k.box(5.91, 1.33, -0.167, 0.94, 2.377, 0.077, 'weatheredOak:#b3733c')
    k.at(6.65, 0, -0.209, 0, () => glazed(k, 0, 0.14, 0.51, 2.39, { frame: bronze, lights: 1, sill: '' }))
    k.box(6.253, 1.18, -0.093, 0.039, 0.193, 0.061, bronze)
    k.box(6.15, 0.052, 0.192, 1.62, 0.18, 0.924, stone)
    k.box(6.18, 2.646, 0.572, 3.03, 0.144, 1.15, oak)
    k.box(6.18, 2.719, 0.595, 3.102, 0.105, 1.211, iron)
    for (let i = 0; i <= 4; i++) k.box(4.69 + i * 0.745, 2.784, 0.594, 0.035, 0.048, 1.21, iron)
    k.box(7.15, 1.936, 0.088, 0.232, 0.493, 0.198, bronze)
    k.box(7.15, 1.936, 0.182, 0.141, 0.411, 0.027, 'glass:#bbaca1')
    const pitch = Math.atan2(4.09, 4.41)
    rooflight(k, 6.49, 7.38, 1.67, 0, pitch, 1.14, 2.12)
    stack(k, {
      u: [9.9, 10.52],
      v: [4.1, 4.96],
      foot: 8.83,
      top: 10.72,
      brick: facing,
      pots: 2,
      flare: 0,
      high: 0.33,
    })
    // Solar array on the south-facing slope. The subdivisions and the
    // garden casements are estimates from the project description.
    for (let i = 0; i < 7; i++)
      for (let j = 0; j < 3; j++)
        k.box(3.2 + i * 1.08, 7.02 + j * 1.018, -7.63 + j * 1.097, 1.05, 0.064, 1.47, 'glass:#343846', -pitch)
    k.at(6.47, 0, -8.82, Math.PI, () => {
      for (const u of [-4.15, 0, 4.15]) {
        glazed(k, u, 0.21, 2.96, 2.31, { lights: 3, frame: bronze })
        glazed(k, u, 3.69, 1.97, 1.82, { frame: bronze })
      }
    })
    for (const u of [0.18, 17.45]) k.cyl(u, 2.78, 0.047, 0.058, 0.058, 5.74, iron, 8)
  })
}

// No. 113. Match the old trunk and the long stems trained forward of the
// bay roofs. The racemes are an estimate from the April 2020 photograph.
// https://www.cambridge2000.com/gallery2/html/2020/P42218729m.html
function wisteria(k: Kit) {
  const buds = foliage('#ad8acb')
  for (const sign of [-1, 1]) {
    let x = 2.93 + sign * 0.07
    let z = 0.35
    for (let i = 0; i < 15; i++) {
      const next = 2.94 + 0.088 * Math.sin(i * 0.637) + sign * (0.109 * Math.sin(i * 0.811) + i * 0.014)
      const depth = 0.367 + sign * 0.092 * Math.cos(i * 0.76)
      k.rod(
        x,
        i * 0.21 - 0.065,
        z,
        next,
        (i + 1) * 0.21 - 0.065,
        depth,
        0.103 - i * 0.004,
        'weatheredOak:#644d39',
        6
      )
      x = next
      z = depth
    }
  }
  function branch(start: number, end: number, height: number, out: number) {
    const len = end - start
    const points: Vec2[] = []
    for (let i = 0; i <= 6; i++) {
      const x = start + (i * len) / 6
      const y = height + 0.208 * Math.sin(x * 2.11)
      if (i) k.rod(...points[i - 1], out, x, y, out, 0.043, 'weatheredOak:#69513a', 6)
      points.push([x, y])
    }
    climber(k, points, 0.41, Math.round(22 * len), ['#737b52', '#9a9e72', '#7e8a6a'], 0.315, out)
    for (let i = 0; i < len * 6; i++) {
      const x = start + i / 6,
        y = height + 0.208 * Math.sin(x * 2.11),
        z = out + 0.185 + 0.095 * Math.sin(11 * x)
      const drop = 0.61 + 0.242 * Math.sin(6 * x)
      for (let j = 0; j < 4; j++) {
        const r = 0.129 - 0.017 * j
        leafCard(
          k,
          (a, b) => [x - a * r + 0.02 * j, y - drop * (j * 0.175 + b * 0.552), z + 0.14 * b],
          buds.tints[j],
          [0.63, 1.16]
        )
      }
    }
  }
  k.rod(3, 2.97, 0.34, 2.64, 3.23, 0.94, 0.062, 'weatheredOak:#634633')
  k.rod(3, 2.82, 0.34, 3.33, 4.31, 0.48, 0.054, 'weatheredOak:#634633')
  for (const u of [0.54, 5.46, 8.35]) k.rod(u, 3.19, 0.95, u + 0.34, 4.03, 0.49, 0.036, 'weatheredOak:#634633')
  branch(2.29, 4.54, 2.876, 0.72)
  branch(-0.34, 9.45, 3.19, 0.955)
  branch(-0.55, 1.27, 4.05, 0.49)
  branch(2.42, 3.9, 4.41, 0.52)
  branch(4.97, 6.96, 4.08, 0.48)
  branch(7.42, 10.35, 3.91, 0.49)
}

function wisteriaHouse(k: Kit) {
  const [x, z] = vine(0, 0)
  k.at(x, 0, z, north, () => {
    const brick = 'stock:#ffefd7:#b7a891:0.68'
    k.box(4.63, 2.51, -4.95, 9.84, 6.46, 9.9, brick)
    k.at(4.63, 0, -4.95, 0, () => {
      pitched(k, {
        w: 4.92,
        d: 4.95,
        eaves: 5.74,
        ridge: 8.06,
        hips: [1.37, 1.31],
        wall: brick,
        finish: slate,
        trim: iron,
        over: 0.17,
      })
      k.rod(-3.57, 8.103, 0, 3.63, 8.103, 0, 0.091, 'agedClay:#a45940', 7)
    })
    for (const u of [0.11, 8.89]) {
      stack(k, {
        u: [u - 0.28, u + 0.28],
        v: [1.52, 2.43],
        foot: 5.32,
        top: 7.91,
        brick: coat('gault:#cbb693'),
        pots: 2,
        high: 0.68,
        ribbed: true,
        tint: '#824630',
        flare: 0.087,
      })
      k.cyl(u, 2.79, 0.059, 0.061, 0.061, 5.86, iron, 8)
    }
    for (const u of [1.32, 7.27]) {
      const line = splay(u, 1.35, 1.03, 0.83)
      sides(k, line, (w, i) => {
        rim(k, w, -0.58, 1, 0.035, brick)
        rim(k, w, 0.965, 1.058, 0.107, white)
        casement(k, w / 2, 1.058, w, 1.691, -0.022, i === 1 ? 3 : 1, 'bars', white, 1, 0.066, 'glass:#75807e')
        rim(k, w, 2.748, 2.917, 0.076, white)
        rim(k, w, 2.917, 2.974, 0.142, iron)
      })
      lid(k, line, 2.971, '#525352')
      casement(k, u, 3.57, 1.73, 1.708, 0.018, 2, 'bars', white, 1, undefined, 'glass:#7b8686')
      k.box(u, 3.52, 0.079, 1.93, 0.102, 0.185, stone)
    }
    casement(k, 4.31, 3.58, 1.032, 1.766, 0.018, 2, 'bars', white, 1, undefined, 'glass:#70777b')
    houseDoor(k, 4.31, 0.133, 'enamel:#1a1718', '#51493c', false)
    k.box(4.31, 1.078, 0.139, 0.291, 0.056, 0.028, 'metal:#c4a366')
    k.box(4.31, 2.432, 0.029, 1.04, 0.335, 0.066, 'glass:#433a34')
    // Retain the glazed single-storey doorway of the east return.
    range(k, 9.55, 12.49, 6.3, -0.7, 2.93, 4.39, brick)
    k.at(11.014, 0, -0.699, 0, () => {
      k.box(0, 1.204, 0.05, 2.24, 2.279, 0.102, white)
      casement(k, 0, 0.73, 2.19, 1.58, 0.106, 3, 'bars', white, 1, undefined, 'glass:#728482')
    })
    k.at(4.63, 0, -9.9, Math.PI, () => {
      for (const u of [-2.8, 0.1, 3.09])
        for (const y of [0.93, 3.66]) glazed(k, u, y, 1.48, 1.45, { frame: white, transom: 0.5 })
    })
    wisteria(k)
  })
}

// St Catharine's pair. Estimate the depths of the bays and dormers from
// council drawings 16/1529/FUL, pp. 32–33. The later height survey retains
// the short western return rather than the long proposed rear extension.
function collegeBay(k: Kit, x: number, east = false) {
  const line = east ? splay(x, 1.64, 0.82, 1.02) : splay(x, 1.34, 0.68, 0.96)
  sides(k, line, (w, i) => {
    rim(k, w, -0.56, 0.68, 0.011, stock)
    rim(k, w, 0.67, 5.81, 0.021, 'portland:#dfd6c4')
    for (const low of [0.763, 3.458]) {
      const width = w - (i === 1 ? 0.274 : 0.447)
      k.at(0, 0, 0.025, 0, () =>
        glazed(k, w / 2, low, width, 1.723, { lights: 1, frame: white, transom: 0.5, sill: stone })
      )
      rim(k, w, low - 0.127, low - 0.039, 0.129, white)
    }
    rim(k, w, 2.937, 3.039, 0.108, white)
    rim(k, w, 5.431, 5.52, 0.081, stone)
    rim(k, w, 5.785, 5.94, 0.161, white)
    rim(k, w, 5.929, 5.977, 0.175, iron)
  })
  lid(k, line, 5.972, '#514f4b')
}

function collegeDormer(k: Kit, u: number, gabled = false) {
  const w = gabled ? 2.036 : 1.286,
    y = gabled ? 7.66 : 7.82
  const out = gabled ? 0.59 : -1.32,
    depth = gabled ? 4.24 : 2.149
  k.box(u, (5.76 + y) / 2, out - depth / 2, w, y - 5.76, depth, gabled ? white : 'metal:#605f60')
  k.at(u, 0, out, 0, () => glazed(k, 0, 6.183, w - 0.164, 1.339, { transom: 0.5, frame: white }))
  if (gabled)
    k.at(u, 0, out - depth / 2, Math.PI / 2, () =>
      pitched(k, {
        w: depth / 2,
        d: w / 2,
        eaves: y,
        ridge: 8.661,
        wall: white,
        finish: slate,
        trim: white,
        over: 0.147,
      })
    )
  else k.box(u, y + 0.021, out - depth / 2, w + 0.171, 0.128, depth + 0.183, 'metal:#565861')
}

function westHouse(k: Kit) {
  const [x, z] = college(0, 0)
  k.at(x, 0, z, pair, () => {
    range(k, -10.88, 0, 8.66, 0, 5.48, 8.78)
    range(k, -13.71, -10.88, 4.48, -4.18, 5.22, 7.33)
    for (const u of [-8.57, -2.17]) {
      collegeBay(k, u)
      collegeDormer(k, u)
    }
    houseDoor(k, -5.366, 0.131, white, stone)
    glazed(k, -5.366, 3.41, 1.012, 1.766, { frame: white, lights: 1, transom: 0.5, lintel: stone })
    k.at(-12.27, 0, -4.18, 0, () => {
      for (const y of [0.829, 3.371]) glazed(k, 0, y, 1.016, 1.476, { lights: 1, transom: 0.5 })
    })
    k.at(-10.88, 0, -1.977, -Math.PI / 2, () => {
      for (const y of [0.923, 3.812]) glazed(k, 0, y, 0.971, 1.46, { lights: 1, transom: 0.5 })
    })
    k.at(-5.44, 0, -8.66, Math.PI, () => {
      for (const u of [-3.16, 0.03, 3.34])
        for (const y of [0.86, 3.52]) glazed(k, u, y, 1.113, 1.42, { transom: 0.5 })
    })
    stack(k, {
      u: [-10.83, -10.33],
      v: [3.74, 4.69],
      foot: 7.2,
      top: 8.75,
      brick: coat('gault:#c5ad80'),
      pots: 2,
      flare: 0.056,
    })
  })
}

function eastHouse(k: Kit) {
  const [x, z] = college(0, 0)
  k.at(x, 0, z, pair, () => {
    range(k, 0, 7.93, 10.83, 0, 5.63, 9.026)
    collegeBay(k, 2.87, true)
    collegeDormer(k, 2.87, true)
    houseDoor(k, 6.678, 0.214, 'enamel:#dbd5c5', stone)
    glazed(k, 6.678, 3.581, 1.141, 1.578, { lights: 1, frame: white, transom: 0.5, lintel: stone })
    for (const s of [-1, 1]) k.box(6.678 + s * 0.679, 1.239, 0.105, 0.163, 2.441, 0.205, stone)
    for (let i = 0; i <= 12; i++) {
      const a = (i * Math.PI) / 12
      k.box(
        6.678 + 0.681 * Math.cos(a),
        2.43 + 0.681 * Math.sin(a),
        0.115,
        i === 6 ? 0.334 : 0.186,
        0.182,
        0.21,
        stone,
        0,
        0,
        a
      )
    }
    for (const u of [0.64, 5.491]) k.cyl(u, 2.74, 0.081, 0.057, 0.057, 5.62, iron, 7)
    k.at(7.93, 0, -5.38, Math.PI / 2, () => {
      glazed(k, 0, 6.191, 0.969, 1.462, { lights: 1, transom: 0.5, frame: white })
    })
    for (const u of [0.13, 7.486])
      stack(k, {
        u: [u - 0.386, u + 0.386],
        v: [6.496, 7.795],
        foot: 6.04,
        top: 9.213,
        brick: coat('gault:#bca981'),
        pots: 4,
        flare: 0.074,
        high: 0.535,
      })
    // Narrow passage, long outbuilding and hipped canopy over the doors.
    range(k, 7.93, 9.55, 9.58, -1.25, 4.27, 5.436)
    k.at(8.74, 0, -1.25, 0, () => {
      houseDoor(k, 0, 0.118, oak, stone, false)
      glazed(k, 0, 3.159, 0.805, 1.062, { lights: 1, transom: 0.5 })
    })
    k.at(11.52, 0, -0.752, 0, () => {
      k.box(0, 1.41, -7.75, 3.94, 4.3, 15.5, stock)
      k.at(0, 0, -7.75, Math.PI / 2, () =>
        pitched(k, {
          w: 7.75,
          d: 1.97,
          eaves: 3.56,
          ridge: 5.61,
          wall: stock,
          finish: slate,
          trim: iron,
          over: 0.118,
          verge: 0.08,
        })
      )
      for (const s of [-1, 1]) {
        k.box(0.634 * s, 1.162, 0.064, 1.244, 2.321, 0.135, oak)
        k.at(0.634 * s, 0, 0.136, 0, () => glazed(k, 0, 1.538, 1.003, 0.638, { frame: oak, sill: '' }))
        k.box(s * 1.639, 1.13, 0.197, 0.292, 2.58, 0.426, stock)
      }
      k.at(0, 0, 0.093, 0, () =>
        pitched(k, {
          w: 1.812,
          d: 0.56,
          eaves: 2.456,
          ridge: 3.394,
          wall: stock,
          hips: [1.31, 1.31],
          finish: slate,
          trim: iron,
          over: 0.048,
        })
      )
      k.at(1.97, 0, -7.75, Math.PI / 2, () => {
        for (const u of [-5.356, -0.236, 5.063]) glazed(k, u, 1.137, 1.116, 1.238, { lights: 1, transom: 0.5 })
      })
    })
    k.at(3.965, 0, -10.83, Math.PI, () => {
      for (const u of [-2.207, 1.944])
        for (const y of [1.062, 3.645]) glazed(k, u, y, 1.162, 1.46, { transom: 0.5 })
    })
  })
}

export default {
  homes: { w174761636: modern, w175266549: wisteriaHouse, w193310324: eastHouse, w193310332: westHouse },
  *paint(k) {
    gardenWall(k, boundary, 1.44, 'stock:#a49b80', 'stone:#ada68e', 0.34)
    thicket(k, hedge, 0.74, 1.26, { sprays: 3 })
    pave(
      k,
      [
        college(10.07, -0.752),
        college(13.22, -0.752),
        college(13.72, 6.04),
        college(9.69, 10.28),
        college(6.72, 10.28),
        college(10.07, 5.13),
      ],
      -0.014,
      'aggregate:#aa9a85'
    )
    yield
    gardenWall(k, returnWall, 1.49, 'render:#b2a69a', 'stone:#b59b85', 0.23)
    pave(k, [vine(3.84, 0.12), vine(4.78, 0.12), vine(4.78, 8.53), vine(3.84, 8.53)], -0.014, 'stone:#b7a390')
    for (const u of [0.64, 2.84, 5.38, 8.89]) shrub(k, ...vine(u, 1.029), 0.47, '#727c3d')
    yield
    thicket(k, privet, 0.82, 1.35, { rough: 0.094, sprays: 4 })
    pave(
      k,
      [fins(4.77, 0.04), fins(8.16, 0.04), fins(10.18, 3.91), fins(4.77, 3.27)],
      -0.014,
      'aggregate:#948171'
    )
    along(k, fence, 1.73, (w, _i, last) => {
      const n = Math.round(w / 0.121)
      for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * w, 0.641, 0, 0.084, 1.22, 0.052, oak)
      for (const h of [0.169, 1.265]) k.box(0, h, 0, w, 0.098, 0.127, oak)
      k.box(-w / 2, 0.614, 0, 0.108, 1.51, 0.116, oak)
      if (last) k.box(w / 2, 0.614, 0, 0.108, 1.51, 0.116, oak)
    })
    along(k, gate, 2.3, (w, i) => {
      k.box(-w / 2, 0.484, 0, 0.123, 1.261, 0.12, oak)
      for (const y of [0.164, 0.988]) k.box(0, y, 0, w - 0.025, 0.124, 0.097, oak)
      k.box(
        0,
        0.576,
        -0.071,
        Math.hypot(w, 0.824),
        0.078,
        0.042,
        oak,
        0,
        0,
        (i ? -1 : 1) * Math.atan2(0.824, w)
      )
    })
  },
} satisfies Place
