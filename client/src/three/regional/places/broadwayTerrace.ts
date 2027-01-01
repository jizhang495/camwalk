import { rng } from '../../../art/pixel'
import type { Feature } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import { foliage, leafSprays, leafyShrub } from '../../plants'
import { climber, creeper } from '../defrevilleParts'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import { coat, sheet as board, type Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { pitched, sheet } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  barrow,
  bay,
  entrance,
  frontLevel,
  middle,
  origin,
  span,
  studio,
  studioLevel,
  table,
  yard,
  yaw,
} from './plans/broadwayTerrace'

const white = '#e8e6db',
  iron = 'metal:#35322e',
  slate = 'slate:#665f5d'
const buff = coat('gault:#938068:#836847:0.45'),
  pale = coat('gault:#a29177:#7b654e:0.44')
const depth = 6.212,
  eaves = 5.093,
  ridge = 7.031
const doorPaint = [
  '#50616b',
  '#424f3c',
  '#859287',
  '#653328',
  '#b7b49a',
  '#3d594b',
  '#866953',
  '#414844',
  '#dbd7b5',
  '#3a474c',
  '#e7e6dd',
  '#a87548',
]

function sash(k: Kit, h: Hole, i: number) {
  const { x, low, top, w, deep } = h,
    frame = i === 10 ? '#d4cbb6' : white
  const y = (low + top) / 2
  casement(k, x, low, w, top - low, -deep, 1, 'plain', frame, 7 * i)
  bar(k, x, y, -deep + 0.046, w - 0.049, 0.057, 0.053, frame)
  if (i !== 10) board(k, x - 0.013, x + 0.013, low + 0.048, top - 0.048, -deep + 0.034, frame)
  k.box(x, low - 0.041, 0.011, w + 0.128, 0.086, 0.216, i === 3 || i === 4 ? '#564f4b' : frame)
  k.box(x, top + 0.112, 0.012, w + 0.173, 0.222, 0.095, i === 10 ? '#aa987e' : frame)
}

function doorway(k: Kit, i: number, h: Hole) {
  const x = h.x,
    wood = 'wood:' + doorPaint[i]
  k.box(x, 1.131, -0.113, 0.977, 2.043, 0.109, white)
  k.box(x, 1.112, -0.049, 0.824, 1.986, 0.039, wood)
  k.box(x, 2.24, 0.007, 1.198, 0.251, 0.093, i === 10 ? '#ad9d84' : white)
  if (i === 10) {
    board(k, x - 0.347, x + 0.347, 0.281, 1.965, -0.023, 'glass:#727784')
    k.sign(x, 2.021, 0.002, 0.104, 0.063, '79', '#35363a', white, 0, { border: false })
  } else if (i === 11) {
    board(k, x - 0.327, x + 0.327, 1.234, 2.026, -0.012, 'glass:#868b90')
    for (const s of [-1, 1]) {
      board(k, x + s * 0.111 - 0.012, x + s * 0.111 + 0.012, 1.234, 2.026, -0.005, wood)
      board(k, x - 0.328, x + 0.328, 1.622 + s * 0.133, 1.648 + s * 0.133, -0.006, wood)
    }
    k.sign(x, 1.174, 0.004, 0.127, 0.081, '81', 'transparent', '#dfbb6b', 0, { border: false })
  } else {
    for (const s of [-1, 1]) {
      board(k, x + 0.186 * s - 0.151, x + 0.186 * s + 0.151, 0.264, 0.858, -0.01, wood)
      board(
        k,
        x + 0.186 * s - 0.158,
        x + 0.186 * s + 0.158,
        1.159,
        1.887,
        -0.009,
        i === 5 || i === 7 ? wood : 'glass:#7d8990'
      )
      bar(k, x + 0.186 * s, 0.866, 0.002, 0.325, 0.032, 0.05, wood)
    }
  }
  if (i !== 10) k.box(x, 1.032, 0.014, 0.244, 0.054, 0.037, 'metal:#927245')
  k.box(x + 0.344, 1.138, 0.019, 0.054, 0.108, 0.061, 'metal:#766348')
  // The road slopes down towards No.81 but the sills stay level.
  const ground = k.scope === 'building' ? 0 : k.ground(x, 0.3) - frontLevel
  const height = Math.max(0.066, 0.127 - ground),
    steps = Math.ceil(height / 0.189)
  for (let j = 0; j < steps; j++) {
    const high = 0.127 - (j * height) / steps,
      y = ground - 0.128
    k.box(x, (high + y) / 2, 0.102 + j * 0.249, 1.149, high - y, 0.255, 'stone:#968978')
  }
}

function front(k: Kit, i: number) {
  const side = i % 2 ? -1 : 1,
    c = middle(i)
  const a: Hole = {
    kind: 'window',
    x: c - 0.601 * side,
    w: 0.969,
    low: 0.647,
    top: 2.093,
    deep: 0.122,
    lights: 1,
  }
  const b: Hole = {
    ...a,
    x: c - 0.042 * side,
    w: i === 10 ? 0.887 : 0.94,
    low: 3.236,
    top: i === 11 ? 4.648 : 4.606,
  }
  const door: Hole = { kind: 'door', x: entrance(i), w: 0.976, low: 0.1, top: 2.115, deep: 0.13, lights: 0 }
  const shift = i * bay
  k.at(shift, 0, 0, 0, () => {
    const holes = [a, b, door].map((h) => ({ ...h, x: h.x - shift }))
    paintWall(k, {
      w: bay,
      base: -1.302,
      tops: [
        [0, eaves],
        [bay, eaves],
      ],
      phase: shift,
      holes,
      paint: () => (i === 3 || i === 10 ? buff : pale),
      sills: 'street',
    })
  })
  sash(k, a, i)
  sash(k, b, i)
  doorway(k, i, door)
  if (i % 2 === 0) k.cyl(shift + 0.116, 2.151, 0.079, 0.041, 0.045, 5.747, iron, 6)
  if (i === 6 || i === 7 || i === 8 || i === 9) {
    // Climbing stems follow the shared downpipes in the May view.
    const u = shift + (i === 9 ? 0.12 : 0.39)
    creeper(
      k,
      [
        [u, 0.79],
        [u + 0.096, 1.733],
        [u + 0.338, 2.891],
        [u + 0.405, 4.665],
      ],
      0.195,
      104,
      ['#8b9d56', '#659243', '#6b842d'],
      i === 9 ? 0.231 : 0.292,
      0.126
    )
  }
  if (i === 3) {
    k.box(door.x, 2.581, 0.109, 0.081, 0.227, 0.113, iron)
    k.rod(door.x, 2.65, 0.107, door.x, 2.632, 0.362, 0.022, iron, 5)
    k.cyl(door.x, 2.543, 0.309, 0.071, 0.046, 0.17, 'glass:#909893', 6)
    k.cyl(door.x, 2.656, 0.309, 0.035, 0.104, 0.086, iron, 6)
    flowerBox(k, a.x)
  }
}

// Geraniums over the brick sill. The folded petals and tips stand proud
// of the window box in the October street photograph.
function flowerBox(k: Kit, x: number) {
  const random = rng(6734779)
  k.box(x, 0.702, 0.142, 0.694, 0.143, 0.21, 'wood:#4e4038')
  k.box(x, 0.772, 0.143, 0.723, 0.027, 0.229, 'wood:#685243')
  k.box(x, 0.788, 0.144, 0.649, 0.012, 0.169, 'soil:#593c30')
  const leaves = foliage('#688333')
  for (let i = 0; i < 6; i++)
    leafSprays(k, [x - 0.277 + i * 0.112, 0.804 + random(0.04), 0.193], 0.107, leaves, random, 19)
  for (let i = 0; i < 16; i++) {
    const u = x - 0.29 + i * 0.038,
      y = 0.822 + random(0.125),
      z = 0.21 + random(0.063)
    const ink = i % 3 ? '#d73226' : '#b42529'
    const core: Point = [u, y, z]
    for (let j = 0; j < 8; j++) {
      const a = i * 1.38 + (j * Math.PI) / 4,
        b = a + Math.PI / 4
      const r = 0.023 + random(0.008)
      k.tri(
        core,
        [u + r * Math.cos(a), y + r * Math.sin(a), z + 0.007],
        [u + r * Math.cos(b), y + r * Math.sin(b), z + 0.009],
        j % 3 ? ink : '#e95839'
      )
    }
  }
}

// The end pair carries a dated stone, an aerial dish, two very
// different doors, ivy between the windows and a trained climber.
function northEnd(k: Kit) {
  const plaque = bay * 11
  k.box(plaque, 3.936, 0.013, 0.886, 0.412, 0.046, 'stone:#ad9e86')
  k.box(plaque, 3.936, 0.037, 0.83, 0.352, 0.029, 'stone:#c7b79d')
  const lines = ['CHARTERHOUSE', 'TERRACE', '1878']
  lines.forEach((label, i) =>
    k.sign(
      plaque,
      4.036 - 0.1 * i,
      0.054,
      [0.721, 0.444, 0.227][i],
      0.092,
      label,
      'transparent',
      '#685644',
      0,
      { font: 'Arial', height: 0.807, border: false, weight: 500 }
    )
  )
  const u = span - 0.841
  k.box(u, 3.541, 0.138, 0.078, 0.136, 0.273, iron)
  k.rod(u, 3.556, 0.236, u + 0.08, 3.685, 0.287, 0.03, iron, 5)
  k.at(u + 0.08, 3.819, 0.332, 0.32, () => {
    k.cyl(0, 0, 0, 0.246, 0.283, 0.068, 'metal:#b8b9b2', 16, 1.286)
    k.rod(0, -0.219, 0.084, 0, -0.114, 0.299, 0.014, iron, 5)
    k.box(0, -0.11, 0.317, 0.042, 0.057, 0.073, iron)
  })
  k.rod(span - 1.285, 5.083, 0.13, span - 1.272, 0.13, 0.048, 0.009, iron, 4)
  const random = rng(179316407)
  const greens = ['#628839', '#61804c', '#587738', '#78965c']
  // Broad ivy on the left jamb of No. 79. Its top reaches the eaves
  // beside the plaque, wider than the new growth along the row.
  climber(
    k,
    [
      [40.068, 0.083],
      [40.091, 1.451],
      [40.334, 2.779],
      [40.921, 3.912],
      [40.986, 4.919],
    ],
    0.397,
    145,
    greens,
    0.433,
    0.082
  )
  climber(
    k,
    [
      [40.28, 2.279],
      [40.402, 3.263],
      [40.617, 4.583],
    ],
    0.326,
    48,
    greens,
    0.341,
    0.151
  )
  creeper(
    k,
    [
      [40.446, 2.264],
      [40.664, 2.567],
      [41.135, 2.944],
    ],
    0.141,
    24,
    greens,
    0.236
  )
  // A twisted stem and low spreading crown over No.81.
  const bark = 'wood:#604531'
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 6; j++) {
      const limb = (n: number): Point => [
        43.368 + 0.077 * Math.sin(i * 2 + n),
        -0.62 + n * 0.536,
        0.195 + 0.093 * Math.cos(n + i * 2),
      ]
      k.rod(...limb(j), ...limb(j + 1), 0.036 - 0.002 * j, bark, 4)
    }
  climber(
    k,
    [
      [43.366, 0.014],
      [43.377, 1.117],
      [43.361, 1.992],
      [43.062, 2.412],
    ],
    0.148,
    34,
    greens,
    0.292,
    0.133
  )
  for (let i = 0; i < 4; i++) {
    const x = 42.43 + i * 0.397,
      y = 2.162 + 0.356 * Math.sin(i * 0.936),
      z = 0.329 + random(0.152)
    k.rod(43.392, 2.214, 0.247, x, y + 0.408, z, 0.021, bark, 5)
    leafyShrub(k, [x, y, z], 1.021, 1.184 + random(0.267), foliage(i % 2 ? '#899947' : '#7d8f35'), {
      seed: 8.89 + i,
      cards: 61,
    })
  }
}

function stacks(k: Kit) {
  for (let j = 0; j <= 6; j++) {
    const end = j === 0 || j === 6,
      x = end ? (j ? span - 0.202 : 0.202) : j * bay * 2,
      z = -depth / 2
    const top = 7.757 + 0.069 * Math.sin(j * 5.4),
      w = end ? 0.463 : 0.751
    k.box(x, (top + 6.325) / 2, z, w, top - 6.325, 1.109, buff.tint)
    k.box(x, top - 0.134, z, w + 0.093, 0.159, 1.177, 'brick:#74614a')
    k.box(x, top - 0.016, z, w + 0.136, 0.061, 1.225, buff.tint)
    for (const s of [-1, 1]) {
      for (let i = 0; i < (end ? 1 : 2); i++) {
        const u = end ? x : x + 0.176 * (i ? 1 : -1)
        const h = 0.346 + 0.068 * Math.sin(5 * j + 3 * s + 0.33 * i),
          tint = j % 2 ? '#a46b4c' : '#a29376'
        k.cyl(u, top + h / 2, z + s * 0.29, 0.124, 0.133, h, tint, 6)
        k.cyl(u, top + h, z + s * 0.29, 0.138, 0.139, 0.06, tint, 6)
      }
    }
  }
}

// Lean-tos follow the breaks in the mapped rear wall. The pitched
// roofs are much lower than the street range in the height survey.
function returnWing(k: Kit, from: number, to: number, d: number) {
  const low = 2.344,
    high = 3.416,
    w = to - from
  k.box((from + to) / 2, (low - 0.94) / 2, -(d + depth) / 2, w, low + 0.94, d - depth + 0.013, buff.tint)
  for (const x of [from, to]) {
    const end: Point[] = [
      [x, low, -d],
      [x, high, -depth],
      [x, low, -depth],
    ]
    sheet(k, x === from ? end.reverse() : end, buff.tint)
  }
  sheet(
    k,
    [
      [to + 0.044, low, -d - 0.093],
      [from - 0.044, low, -d - 0.093],
      [from - 0.044, high, -depth],
      [to + 0.044, high, -depth],
    ],
    'slate:#706b63'
  )
  k.box((from + to) / 2, low - 0.026, -d - 0.119, w + 0.144, 0.092, 0.103, iron)
  k.at(to, 0, -d, Math.PI, () => {
    const n = Math.max(1, Math.round(w / bay))
    for (let i = 0; i < n; i++) {
      const x = (w * (i + 0.5)) / n
      if (w / n > 2.45) board(k, x - 1.138, x - 0.262, 0.039, 2.073, 0.029, 'wood:#6c695a')
      casement(k, x + 0.496, 0.972, 1.264, 1.079, 0.036, 2, 'plain', white, 17 + i)
    }
  })
}
function terrace(k: Kit, site: Feature) {
  k.at(origin[0], k.scope === 'building' ? 0 : frontLevel - foundationLevel(site), origin[1], yaw, () => {
    for (let i = 0; i < 12; i++) front(k, i)
    northEnd(k)
    k.at(0, 0, -depth, -Math.PI / 2, () =>
      paintWall(k, {
        w: depth,
        base: -1.193,
        tops: [
          [0, eaves],
          [depth, eaves],
        ],
        paint: () => pale,
      })
    )
    k.at(span, 0, 0, Math.PI / 2, () =>
      paintWall(k, {
        w: depth,
        base: -1.193,
        tops: [
          [0, eaves],
          [depth, eaves],
        ],
        paint: () => buff,
      })
    )
    k.at(span, 0, -depth, Math.PI, () => {
      const upper: Hole[] = Array.from({ length: 12 }, (_, i) => ({
        kind: 'window',
        x: middle(i),
        low: 3.518,
        top: 4.692,
        w: 0.994,
        deep: 0.119,
        lights: 1,
        plain: true,
      }))
      paintWall(k, {
        w: span,
        base: -1.126,
        tops: [
          [0, eaves],
          [span, eaves],
        ],
        holes: upper,
        paint: () => buff,
      })
      for (let i = 0; i < 12; i++)
        casement(k, upper[i].x, 3.518, 0.994, 1.174, -0.119, 1, 'plain', white, 19 + i)
    })
    returnWing(k, 0, 13.548, 10.173)
    returnWing(k, 16.944, 29.109, 10.192)
    returnWing(k, 31.455, 37.064, 9.995)
    returnWing(k, 39.318, span, 9.656)
    k.at(span / 2, 0, -depth / 2, 0, () =>
      pitched(k, {
        w: span / 2,
        d: depth / 2,
        eaves,
        ridge,
        finish: slate,
        wall: buff.tint,
        over: 0.082,
        verge: 0.063,
        trim: '#483e36',
      })
    )
    stacks(k)
  })
}

// Only the northern bay is visible in the particulars. The other
// bays share its measured roof, with plain painted timber leaves.
function studioRange(k: Kit, site: Feature) {
  const w = 15.199,
    d = 4.497,
    low = 2.212
  const wall = coat('painted:#cec9b8'),
    frame = 'wood:#895638'
  k.at(
    studio[0],
    k.scope === 'building' ? 0 : studioLevel - foundationLevel(site),
    studio[1],
    Math.PI / 2,
    () => {
      k.at(w / 2, 0, -d / 2, 0, () => {
        k.box(0, (low - 0.65) / 2, 0, w, low + 0.65, d, wall.tint)
        pitched(k, {
          w: w / 2,
          d: d / 2,
          eaves: low,
          ridge: 3.562,
          finish: 'pantile:#885c44',
          wall: wall.tint,
          over: 0.109,
          verge: 0.119,
          trim: '#594338',
        })
      })
      for (let i = 0; i < 3; i++) {
        const x = 1.867 + i * 3.776
        k.box(x, 1.002, 0.014, 1.238, 1.998, 0.037, 'wood:#6f6353')
        k.box(x, 1.002, 0.052, 1.098, 1.882, 0.061, i === 0 ? 'wood:#585b47' : 'wood:#88745e')
        k.box(x + 0.414, 1.102, 0.101, 0.084, 0.053, 0.054, iron)
      }
      const c = 13.783
      k.box(c, 1.043, 0.02, 2.331, 2.167, 0.043, frame)
      for (const s of [-1, 1]) {
        const x = c + 0.359 * s
        board(k, x - 0.301, x + 0.301, 0.154, 2.022, 0.049, 'glass:#647276')
        board(k, c + 0.926 * s - 0.141, c + 0.926 * s + 0.141, 0.842, 1.995, 0.053, 'glass:#798381')
        k.box(c + s * 0.727, 1.052, 0.086, 0.068, 2.124, 0.087, frame)
        k.box(c + s * 0.946, 0.798, 0.053, 0.385, 0.062, 0.062, frame)
      }
      k.box(c, 1.102, 0.091, 0.108, 2.012, 0.102, frame)
      k.box(c - 0.056, 1.168, 0.155, 0.123, 0.029, 0.078, 'metal:#806744')
      k.box(c, 2.115, 0.038, 2.412, 0.093, 0.103, frame)
      k.box(c, -0.053, 0.188, 2.368, 0.234, 0.517, 'stone:#877868')
      k.box(15.019, 1.743, 0.085, 0.121, 0.229, 0.167, 'glass:#c7baa1')
      // Arch the narrow strap leaves. Older leaves fall back on either
      // side of the wheelbarrow, with a straighter bundle in the middle.
      for (let i = 0; i < 24; i++) {
        const a = i * 2.4,
          c = Math.cos(a),
          s = Math.sin(a)
        const l = 0.247 + i * 0.033,
          h = 1.409 - 0.041 * i + 0.119 * Math.sin(i * 2.33)
        const blade = (t: number, side: number): Point => {
          const half = 0.041 * (1 - t * t) * side
          return [
            14.43 + c * l * t * t + s * half,
            0.113 + h * t + 0.294 * Math.sin(Math.PI * t),
            1.691 + s * l * t * t - c * half,
          ]
        }
        const tint = i % 3 ? '#446047' : '#758447'
        for (const u of [0, 0.34, 0.68]) {
          const v = Math.min(1, u + 0.34)
          const p: Point[] = [blade(u, -1), blade(u, 1), blade(v, 1)]
          if (v < 1) p.push(blade(v, -1))
          sheet(k, p, tint)
        }
      }
      const random = rng(201115571)
      const border = foliage('#537239')
      for (const [x, y, z, r] of [
        [11.858, 2.34, 1.41, 0.791],
        [12.142, 1.273, 2.313, 0.593],
        [14.987, 1.544, 4.562, 0.597],
        [14.999, 2.045, 4.691, 0.604],
        [13.511, 0.216, 2.819, 0.279],
      ]) {
        leafSprays(k, [x, y, z], r, border, random, 49)
      }
      // Roof light on the garden room's far slope.
      k.box(c, 2.951, -3.312, 1.046, 0.066, 1.223, 'metal:#555250', -0.541)
      k.box(c, 2.989, -3.332, 0.929, 0.056, 1.123, 'glass:#556368', -0.541)
    }
  )
}

function cafeSet(k: Kit) {
  const [x, z] = table
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.cyl(0, 0.706, 0, 0.342, 0.342, 0.035, 'metal:#695e55', 11)
      for (const side of [-1, 1]) {
        k.rod(-0.214 * side, 0, 0.114, 0.218 * side, 0.697, 0.114, 0.014, iron, 4)
        k.rod(-0.214 * side, 0, -0.114, 0.218 * side, 0.697, -0.114, 0.014, iron, 4)
        const dx = 0.415 * side
        k.box(dx, 0.436, 0, 0.396, 0.024, 0.347, 'wood:#6c5644')
        for (const v of [-0.148, 0.148]) {
          k.rod(dx - 0.154, 0.02, v, dx + 0.154, 0.477, v, 0.015, iron, 5)
          k.rod(dx + 0.154, 0.02, v, dx - 0.154, 0.477, v, 0.015, iron, 5)
          k.rod(dx + side * 0.137, 0.453, v, dx + side * 0.211, 0.874, v, 0.016, iron, 5)
        }
        k.rod(dx + side * 0.211, 0.875, -0.149, dx + side * 0.211, 0.875, 0.149, 0.014, iron, 5)
      }
    })
  )
}

function wheelbarrow(k: Kit) {
  const [x, z] = barrow
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.PI / 2, () => {
      const steel = 'metal:#9c9b82',
        leg = 'metal:#794f33'
      k.cyl(0, 0.181, 0.447, 0.178, 0.178, 0.124, 'matte:#413a35', 10, 0, 0, Math.PI / 2)
      k.cyl(0, 0.181, 0.447, 0.094, 0.094, 0.137, leg, 8, 0, 0, Math.PI / 2)
      k.box(0, 0.386, 0.118, 0.544, 0.056, 0.616, steel)
      for (const s of [-1, 1]) {
        k.rod(0.09 * s, 0.182, 0.443, 0.191 * s, 0.338, -0.254, 0.026, leg, 5)
        k.rod(0.191 * s, 0.338, -0.254, 0.225 * s, 0.562, -0.751, 0.029, leg, 5)
        k.rod(0.22 * s, 0.523, -0.665, 0.228 * s, 0.573, -0.768, 0.032, 'matte:#543d2b', 5)
        k.rod(0.23 * s, 0.473, -0.099, 0.216 * s, 0.024, -0.151, 0.022, leg, 5)
        k.rod(0.216 * s, 0.024, -0.151, 0.221 * s, 0.519, -0.337, 0.022, leg, 5)
        k.box(0.318 * s, 0.574, 0.079, 0.032, 0.418, 0.893, steel, 0, 0, -s * 0.243)
        const z = 0.091 + s * 0.321
        const end: Point[] = [
          [-0.267, 0.368, z],
          [0.267, 0.368, z],
          [0.372, 0.775, z + s * 0.138],
          [-0.372, 0.775, z + s * 0.138],
        ]
        sheet(k, s > 0 ? end : end.reverse(), steel)
        sheet(k, end.reverse(), 'metal:#736c56')
        k.box(0, 0.773, z + s * 0.138, 0.746, 0.031, 0.033, steel)
        k.box(0.364 * s, 0.775, 0.091, 0.033, 0.031, 0.931, steel)
      }
    })
  )
}

export default {
  homes: { w179316407: terrace, w201115571: studioRange },
  *paint(k) {
    yield* paintYard(k, yard)
    cafeSet(k)
    wheelbarrow(k)
  },
} satisfies Place
