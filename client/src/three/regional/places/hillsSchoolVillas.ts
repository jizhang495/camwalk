import type { Feature } from '../../../geo'
import { bay, chimney, luardRoad } from '../../blocks/luardRoad'
import type { Kit } from '../../kit'
import { coat } from '../homeFinish'
import { casement, onFacet } from '../homeFronts'
import type { Place } from '../placePainters'
import { hedge, pave, pitched } from '../placeParts'
import { bush, frontHedges, lowScreen, posts, projection, step, tudor } from './plans/hillsSchoolVillas'

// Hills Road north of the school. Public sale leads at 256 and 258.
// The sales in 2012 and 2022 do not date the photographs. Match
// by position and footprint, especially the 4.37 m step in the red
// house. Retain the private thresholds and estimate the hidden backs.
// https://www.rightmove.co.uk/house-prices/cb2-8qe.html
const red = 'brick:#994f3b'
const render = 'render:#e7e3d9'
const timber = '#302825'
const cream = '#eee9dd'
const tile = 'agedClay:#705443'

// A raised arched centre light at each level of the bow.
function light(k: Kit, x: number, head: number, z: number) {
  const point = (i: number, r: number): [number, number, number] => {
    const angle = (i * Math.PI) / 12
    return [x + r * Math.cos(angle), head + r * Math.sin(angle), z]
  }
  for (let i = 0; i < 12; i++) {
    const a = point(i, 0.392)
    const b = point(i + 1, 0.392)
    const rim = point(i + 1, 0.456)
    k.tri([x, head, z], a, b, 'glass:#505651')
    k.tri(a, point(i, 0.456), rim, timber)
    k.tri(a, rim, b, timber)
  }
  for (const angle of [Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4]) {
    k.box(
      x + 0.2 * Math.cos(angle),
      head + 0.2 * Math.sin(angle),
      z + 0.012,
      0.4,
      0.027,
      0.026,
      cream,
      0,
      0,
      angle
    )
  }
  k.box(x, head, z + 0.012, 0.919, 0.046, 0.041, cream)
}

function timberBay(k: Kit) {
  const x = 5.384
  k.box(x, 1.221, 0.367, 4.694, 3.242, 0.89, red)
  k.box(x, 4.257, 0.365, 4.694, 2.99, 0.887, render)
  k.at(x, 0, 0.723, 0, () => bay(k, 0, 3.861, 0.663, 2.743, red, 3))
  light(k, x, 2.211, 0.981)
  casement(k, x, 3.527, 3.073, 1.222, 0.826, 5, 'plain', timber)
  light(k, x, 4.733, 0.915)
  for (const y of [2.815, 3.469, 5.638]) k.box(x, y, 0.861, 4.706, 0.092, 0.119, timber)
  for (const s of [-1, 1]) {
    k.box(x + s * 1.382, 4.824, 0.861, 1.769, 0.092, 0.119, timber)
    k.box(x + s * 2.232, 4.26, 0.87, 0.141, 2.973, 0.143, timber)
    k.box(x + s * 1.509, 4.635, 0.87, 0.095, 2.203, 0.131, timber)
    k.box(x + s * 0.739, 7.062, 0.89, 0.105, 2.874, 0.11, timber)
    k.box(x + s * 1.093, 6.981, 0.899, 0.101, 1.625, 0.108, timber, 0, 0, s * 0.449)
  }
  k.box(x, 7.584, 0.889, 0.153, 3.931, 0.113, timber)
  k.at(x, 0, projection - 3.655, Math.PI / 2, () =>
    pitched(k, {
      w: 3.655,
      d: 2.347,
      eaves: 5.728,
      ridge: 9.584,
      finish: coat(tile).tint,
      wall: render,
      trim: timber,
      hips: [0, 1.94],
      over: 0.139,
      verge: 0.114,
    })
  )
}

function porch(k: Kit) {
  for (const x of posts) {
    k.box(x, 1.205, 1.23, 0.163, 3.143, 0.163, timber)
    k.box(x, 0.206, 1.23, 0.274, 0.621, 0.274, red)
  }
  k.at(1.739, 0, 0.238, Math.PI / 2, () =>
    pitched(k, {
      w: 1.167,
      d: 1.51,
      eaves: 2.764,
      ridge: 4.678,
      over: 0.182,
      verge: 0.141,
      wall: render,
      trim: timber,
      finish: coat(tile).tint,
    })
  )
  for (let i = -1; i <= 1; i++) {
    const h = i === 0 ? 1.796 : 0.861
    k.box(1.74 + i * 0.674, 2.733 + h / 2, 1.489, 0.111, h, 0.088, timber)
  }
  k.box(1.739, 2.771, 1.319, 3.219, 0.152, 0.251, timber)
}

function blackAndWhite(k: Kit, b: Feature) {
  const form = { wall: render, roof: tile, eaves: 5.392, roofRise: 2.97 }
  const { wall, crest } = luardRoad(k, b, form)
  const lower: [number, string] = [2.815, red]
  wall(1, 2, {
    lower,
    pipe: 0.218,
    door: [1.834, 0.055, cream],
    trim: timber,
    windows: [
      [0.816, 4.066, 0.757, 0.821, 2],
      [9.67, 3.448, 2.047, 1.32, 4],
    ],
    more: () => {
      for (const y of [2.822, 3.384, 4.863]) k.box(9.811, y, 0.067, 4.21, 0.098, 0.121, timber)
      for (const x of [7.967, 8.561, 10.772, 11.285, 11.834])
        k.box(x, 4.048, 0.078, 0.111, 2.536, 0.137, timber)
      bay(k, 9.821, 3.32, 0.744, 2.706, red, 3)
      k.box(9.831, 2.772, 0.114, 3.813, 0.141, 0.472, timber)
      k.box(0.179, 4.079, 0.082, 0.157, 2.536, 0.146, timber)
      timberBay(k)
      porch(k)
    },
  })
  wall(0, 1, {
    lower,
    pipe: 0.306,
    windows: [
      [2.932, 1.137, 1.658, 1.101, 2],
      [2.932, 3.471, 1.723, 1.253, 2],
      [7.118, 3.627, 1.204, 1.017, 2],
    ],
  })
  wall(2, 3, {
    lower,
    windows: [
      [5.195, 1.252, 1.598, 0.997, 2],
      [5.195, 3.399, 1.597, 1.416, 2],
    ],
  })
  wall(3, 4, {
    lower,
    pipe: 0.284,
    windows: [
      [3.257, 0.879, 2.524, 1.454, 3],
      [3.257, 3.494, 2.356, 1.276, 3],
      [8.488, 0.793, 2.674, 1.647, 3],
      [8.488, 3.381, 2.674, 1.467, 3],
    ],
  })
  onFacet(k, b.points[1], b.points[2], () => {
    k.at(5.984, 0, -5.865, 0, () =>
      pitched(k, {
        w: 6.064,
        d: 5.892,
        eaves: form.eaves,
        ridge: crest,
        wall: render,
        trim: timber,
        finish: coat(tile).tint,
        over: 0.236,
      })
    )
    chimney(k, 2.745, -2.14, 6.222, 8.953, red)
    chimney(k, 10.781, -3.452, 6.717, 8.751, red)
  })
}

function dormer(k: Kit) {
  k.box(2.182, 4.886, -1.536, 2.169, 1.728, 1.939, 'plank:#6b5545')
  k.box(2.182, 5.833, -1.46, 2.572, 0.156, 2.241, coat(tile).tint, 0.088)
  k.box(2.182, 5.688, -0.349, 2.571, 0.118, 0.113, timber)
  casement(k, 2.182, 4.725, 1.868, 0.826, -0.539, 3, 'plain', cream)
}

function stepped(k: Kit, b: Feature) {
  const brick = 'brick:#b0714b',
    slates = 'plain:#7c6554'
  const form = { wall: brick, roof: slates, eaves: 5.763, roofRise: 2.31 }
  const { wall, crest } = luardRoad(k, b, form)
  const low = 3.637
  wall(1, 2, {
    h: low,
    door: [4.579, 0.118, cream],
    pipe: 0.17,
    windows: [[2.123, 1.065, 1.958, 1.533, 3]],
    more: () => dormer(k),
  })
  wall(2, 3, { windows: [[1.714, 1.402, 1.4, 0.956, 3]] })
  wall(5.5, 2, { from: low - 0.082 })
  wall(3, 4, {
    pipe: 0.144,
    windows: [
      [2.779, 0.717, 2.99, 1.818, 4],
      [2.779, 3.985, 2.983, 1.323, 4],
    ],
    more: () => {
      k.box(2.779, 3.266, 0.039, 3.204, 1.394, 0.116, 'render:#e7dfcb')
      for (const x of [1.219, 4.344]) k.box(x, 3.004, 0.058, 0.138, 4.699, 0.194, cream)
      for (const y of [0.595, 2.586, 3.923, 5.382]) k.box(2.779, y, 0.087, 3.33, 0.123, 0.219, cream)
    },
  })
  wall(4, 5, {
    pipe: 0.259,
    windows: [
      [4.175, 1.443, 1.177, 0.955, 2],
      [9.177, 3.81, 1.871, 1.352, 2],
    ],
  })
  wall(5, 5.5, {
    windows: [
      [2.778, 0.818, 2.81, 1.618, 3],
      [2.778, 3.815, 2.62, 1.39, 3],
    ],
  })
  wall(5.5, 6, { h: low, windows: [[2.773, 0.839, 2.668, 1.628, 3]] })
  wall(0, 1, { h: low, windows: [[4.896, 1.542, 1.758, 0.918, 2]] })
  onFacet(k, b.points[1], b.points[2], () => {
    const roof = { finish: coat(slates).tint, wall: brick, trim: '#514538' }
    k.at(3.556, 0, -4.071, 0, () =>
      pitched(k, { ...roof, w: 3.58, d: 4.072, eaves: low, ridge: 6.964, over: 0.19 })
    )
    k.at(8.348, 0, -1.859, Math.PI / 2, () =>
      pitched(k, {
        ...roof,
        w: 6.288,
        d: 2.847,
        eaves: form.eaves,
        ridge: crest,
        hips: [2.373, 2.64],
        over: 0.305,
      })
    )
    chimney(k, 1.934, -3.892, 6.405, 7.548, brick)
    chimney(k, 8.413, 2.928, 6.097, 8.063, brick)
  })
}
function* grounds(k: Kit) {
  pave(
    k,
    [
      tudor(-2.207, -0.418),
      tudor(11.999, 0.077),
      tudor(12.286, 1.429),
      tudor(12.247, 8.436),
      tudor(6.727, 8.956),
      tudor(5.985, 10.937),
      tudor(0.441, 11.504),
      tudor(-2.547, 9.121),
    ],
    -0.022,
    'looseGravel:#b59c83'
  )
  for (const line of frontHedges)
    hedge(k, line, line === frontHedges[0] ? 2.479 : 2.924, line === frontHedges[0] ? 1.023 : 1.167, '#526034')
  yield
  pave(
    k,
    [
      step(-2.518, -1.816),
      step(0.018, -1.816),
      step(0.049, 0.012),
      step(5.534, 0.011),
      step(5.491, 4.463),
      step(11.141, 4.469),
      step(12.31, 9.593),
      step(8.632, 12.504),
      step(4.648, 16.534),
      step(-0.231, 16.183),
      step(-2.896, 10.818),
    ],
    -0.022,
    'looseGravel:#c6b08d'
  )
  hedge(k, bush, 1.827, 1.26, '#58631f')
  hedge(k, lowScreen, 0.79, 0.883, '#668147')
}
export default { homes: { w172139007: blackAndWhite, w172138954: stepped }, paint: grounds } satisfies Place
