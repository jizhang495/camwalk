import type { Feature } from '../../../geo'
import { bay, chimney, luardRoad } from '../../blocks/luardRoad'
import type { Kit } from '../../kit'
import { arch as porchArch } from '../adamsRoadParts'
import { coat } from '../homeFinish'
import { casement, onFacet } from '../homeFronts'
import type { Place } from '../placePainters'
import { boardFence, hedge, pave, pitched } from '../placeParts'
import { c, divider, door, drive, frontEdges, path, projection, sideHedge } from './plans/hillsSchoolNorth'

// The 244 Hills Road brochure dates its photographs to September
// 2018. The indexed lead has no stated exposure date. The 2026
// permission covers the rear and does not establish completion.
const red = 'brick:#a34e37'
const render = 'render:#eae5dc'
const tile = 'agedClay:#85604e'
const cream = '#eeeae0'
const dark = '#392f29'
const low = 3.355
const eaves = 6.428

function arch(k: Kit) {
  const stone = 'stone:#dfd6c3'
  const spring = 2.054
  const radius = 0.824
  const face = 0.409
  for (const s of [-1, 1]) {
    k.box(door + s * 0.967, 0.827, 0.19, 0.286, 2.456, 0.438, red)
    k.box(door + s * 0.967, 2.069, 0.232, 0.364, 0.124, 0.501, stone)
    k.box(door + s * 0.914, 1.016, 0.426, 0.136, 2.053, 0.097, stone)
  }
  porchArch(k, door - radius, door + radius, spring, low, 0.1935, 0.431, red)
  for (let i = 0; i < 14; i++) {
    const angle = (Math.PI * (i + 0.5)) / 14
    k.box(
      door + 0.914 * Math.cos(angle),
      spring + 0.914 * Math.sin(angle),
      face + 0.032,
      0.187,
      0.212,
      0.082,
      stone,
      0,
      0,
      angle
    )
  }
  for (const s of [-1, 1]) k.box(door + s * 0.968, 2.708, 0.188, 0.29, 1.294, 0.442, red)
  k.box(door, low - 0.029, 0.197, 2.295, 0.168, 0.503, stone)
  k.box(door, 2.984, 0.475, 0.179, 0.297, 0.13, 'stone:#cbbca6')
}

function wing(k: Kit) {
  k.box(c, 1.478, 0.317, 4.151, 3.755, projection + 0.067, red)
  k.box(c, (eaves + low) / 2, 0.317, 4.151, eaves - low, projection + 0.067, render)
  k.at(c, 0, projection, 0, () => bay(k, 0, 2.894, 0.883, 3.06, red, 3))
  casement(k, c, 4.037, 1.749, 1.857, 0.705, 3, 'top', cream)
  k.box(c, 3.965, 0.776, 1.874, 0.081, 0.17, 'stone:#d1c3ab')
  k.at(c, 0, projection - 2.331, Math.PI / 2, () =>
    pitched(k, {
      w: 2.331,
      d: 2.076,
      eaves,
      ridge: 8.698,
      wall: render,
      trim: dark,
      finish: coat(tile).tint,
      over: 0.152,
      verge: 0.127,
    })
  )
  for (const y of [low, 5.974, 6.261]) k.box(c, y, 0.737, 4.216, 0.133, 0.134, dark)
  for (const s of [-1, 1]) {
    for (const a of [0.985, 1.538, 2.016]) {
      const h = 8.588 - a * 1.111 - low
      k.box(c + s * a, low + h / 2, 0.742, 0.128, h, 0.134, dark)
    }
    k.box(c + s * 0.536, 7.164, 0.742, 0.113, 1.824, 0.128, dark)
  }
  k.box(c, 7.433, 0.742, 0.137, 2.395, 0.13, dark)
}

function front(k: Kit) {
  bay(k, 3.061, 3.712, 0.854, 3.067, red, 3)
  k.box(3.061, 3.299, 0.113, 4.043, 0.154, 0.396, 'stone:#dacdb9')
  k.box(3.061, 3.461, 0.084, 4.262, 0.24, 0.272, cream)
  for (const x of [1.411, 2.219, 3.014, 3.903, 4.706]) k.box(x, 3.411, 0.237, 0.067, 0.278, 0.064, cream)
  arch(k)
  wing(k)
}

function villa(k: Kit, b: Feature) {
  const { wall } = luardRoad(k, b, { wall: render, roof: tile, eaves, roofRise: 2.463 })
  wall(3, 4, { h: low, finish: red, door: [door, 0.154, '#292527'], more: () => front(k) })
  wall(3, 4, {
    from: low,
    pipe: 0.177,
    trim: cream,
    windows: [
      [3.077, 4.042, 2.558, 1.879, 4],
      [door, 4.087, 0.962, 1.718, 2],
    ],
  })
  // The survey drops sharply over the last three metres. Keep a
  // modest glazed garden return pending evidence of the later work.
  const garden = 3.128
  wall(4, 4.769, {
    lower: [low, red],
    pipe: 0.394,
    windows: [
      [5.019, 1.187, 1.77, 1.654, 3],
      [6.34, 4.337, 1.367, 1.353, 2],
      [9.343, 0.963, 1.883, 1.778, 3],
      [9.315, 4.073, 1.934, 1.834, 3],
    ],
  })
  wall(4.769, 5, { h: garden, finish: red, windows: [[1.688, 0.711, 2.743, 1.997, 3]] })
  wall(5, 0, {
    h: garden,
    finish: red,
    windows: [
      [2.339, 0.735, 2.895, 1.967, 4],
      [5.934, 0.644, 2.538, 2.063, 3],
    ],
  })
  wall(0, 0.486, { h: garden, finish: red, windows: [[1.679, 1.229, 1.575, 1.213, 2]] })
  wall(0.486, 1, { pipe: 0.293, lower: [low, red], windows: [[1.752, 4.023, 2.144, 1.833, 3]] })
  wall(4.769, 0.486, {
    from: garden,
    windows: [
      [2.339, 4.134, 2.116, 1.736, 3],
      [5.934, 4.134, 2.112, 1.736, 3],
    ],
  })
  wall(1, 2, {
    lower: [low, red],
    windows: [
      [2.176, 1.004, 2.727, 1.782, 3],
      [2.176, 4.137, 2.179, 1.759, 3],
    ],
  })
  wall(2, 3, { lower: [low, red], windows: [[2.654, 4.033, 1.353, 1.848, 2]] })
  onFacet(k, b.points[3], b.points[4], () => {
    const finish = coat(tile).tint
    k.at(6.153, 0, -3.786, 0, () =>
      pitched(k, {
        w: 6.164,
        d: 3.783,
        eaves,
        ridge: 8.891,
        finish,
        wall: render,
        trim: dark,
        hips: [2.535, 2.413],
        over: 0.294,
      })
    )
    k.at(8.358, 0, -8.046, Math.PI / 2, () =>
      pitched(k, {
        w: 3.127,
        d: 4.036,
        eaves,
        ridge: 9.634,
        finish,
        wall: render,
        trim: dark,
        hips: [2.544, 2.002],
        over: 0.241,
      })
    )
    k.at(8.349, 0, -12.751, 0, () =>
      pitched(k, {
        w: 4.063,
        d: 1.719,
        eaves: garden,
        ridge: 3.932,
        finish,
        wall: render,
        trim: cream,
        over: 0.178,
      })
    )
    chimney(k, 0.416, -1.633, 6.29, 10.367, red)
  })
}

// At No. 242 the garden photograph shows two low glazed bays beneath
// a pale upper storey. Keep the street door toward the right and the
// grouped casements. The front details remain estimates.
function gardenVilla(k: Kit, b: Feature) {
  const brick = 'brick:#af7854',
    slates = 'agedClay:#715847'
  const height = 5.811,
    annexe = 4.727,
    garden = 2.649
  const { wall } = luardRoad(k, b, { wall: brick, roof: slates, eaves: height, roofRise: 2.634 })
  const lower: [number, string] = [3.175, brick]
  wall(1, 2, {
    h: 3.175,
    door: [11.744, 0.068, '#4a2d29'],
    windows: [
      [1.984, 0.788, 2.372, 1.677, 3],
      [5.386, 0.828, 1.926, 1.633, 3],
      [8.567, 0.844, 1.956, 1.605, 3],
      [14.081, 1.087, 1.37, 1.398, 2],
      [16.321, 1.071, 1.333, 1.423, 2],
    ],
  })
  wall(1, 1.634, {
    from: 3.175,
    pipe: 0.196,
    finish: render,
    windows: [
      [2.111, 3.691, 2.146, 1.531, 3],
      [5.461, 3.697, 1.911, 1.504, 3],
      [8.816, 3.676, 1.737, 1.533, 3],
    ],
  })
  wall(1.634, 2, {
    from: 3.175,
    h: annexe,
    finish: render,
    windows: [
      [1.466, 3.635, 1.513, 0.762, 2],
      [4.481, 3.638, 1.441, 0.751, 2],
    ],
  })
  wall(2, 3, { h: annexe, pipe: 4.873, windows: [[2.511, 1.278, 1.828, 0.965, 2]] })
  wall(3, 4, { h: annexe, windows: [[3.127, 0.912, 2.721, 1.392, 3]] })
  wall(1.634, 4, { from: annexe })
  wall(4, 4.667, {
    finish: render,
    lower,
    windows: [
      [3.126, 1.245, 1.517, 1.151, 2],
      [3.128, 3.553, 1.856, 1.597, 3],
    ],
  })
  wall(4.667, 5, { h: garden, finish: render, windows: [[1.482, 0.471, 2.616, 1.961, 4]] })
  wall(5, 5.491, {
    h: garden,
    finish: render,
    windows: [
      [1.689, 0.536, 1.263, 1.729, 2],
      [3.657, 0.539, 1.262, 1.728, 2],
    ],
  })
  wall(5.491, 0, { h: garden, finish: render, windows: [[2.841, 0.388, 5.031, 2.036, 6]] })
  wall(0, 0.206, { h: garden, finish: render, windows: [[1.506, 0.379, 2.629, 2.017, 4]] })
  wall(4.667, 0.206, {
    from: garden,
    finish: render,
    windows: [
      [3.956, 3.631, 1.487, 1.466, 2],
      [6.996, 3.639, 1.427, 1.458, 2],
    ],
  })
  wall(0.206, 1, {
    pipe: 0.209,
    finish: render,
    lower,
    windows: [
      [1.998, 0.707, 1.548, 1.937, 2],
      [1.998, 3.501, 1.543, 1.713, 2],
      [6.243, 1.213, 1.337, 1.175, 2],
      [6.243, 3.584, 1.544, 1.538, 2],
      [9.616, 0.941, 1.553, 1.658, 2],
      [9.616, 3.614, 1.434, 1.516, 2],
    ],
  })
  onFacet(k, b.points[1], b.points[2], () => {
    const roofs = { finish: coat(slates).tint, wall: render, trim: cream }
    k.at(5.594, 0, -5.776, 0, () =>
      pitched(k, {
        ...roofs,
        w: 5.627,
        d: 5.782,
        eaves: height,
        ridge: 8.445,
        hips: [2.691, 2.328],
        over: 0.276,
      })
    )
    k.at(6.91, 0, -5.702, Math.PI / 2, () =>
      pitched(k, {
        ...roofs,
        w: 5.722,
        d: 2.512,
        eaves: height,
        ridge: 8.588,
        hips: [1.128, 2.741],
        over: 0.185,
      })
    )
    k.at(14.427, 0, -2.756, 0, () =>
      pitched(k, {
        ...roofs,
        w: 3.257,
        d: 2.793,
        eaves: annexe,
        ridge: 7.239,
        hips: [1.036, 3.875],
        over: 0.193,
      })
    )
    chimney(k, 1.285, -7.716, 6.217, 8.838, brick)
  })
  onFacet(k, b.points[5], b.points[0], () => {
    for (const [x, d] of [
      [2.743, 2.749],
      [8.314, 2.839],
    ])
      k.at(x, 0, -1.503, Math.PI / 2, () =>
        pitched(k, {
          w: 1.553,
          d,
          eaves: garden,
          ridge: 4.113,
          wall: render,
          trim: cream,
          finish: coat(slates).tint,
          over: 0.106,
        })
      )
  })
}

function* grounds(k: Kit) {
  pave(k, drive, -0.023, 'looseGravel:#bea188')
  hedge(k, frontEdges[0], 0.691, 0.632, '#54612c')
  hedge(k, frontEdges[1], 0.779, 0.646, '#6b762a')
  yield
  hedge(k, sideHedge, 2.147, 1.136, '#6e4440')
  pave(k, path, -0.022, 'stone:#928b7b')
  boardFence(k, divider, 1.571, '#ad9476')
}
export default { homes: { w172139029: villa, w172139059: gardenVilla }, paint: grounds } satisfies Place
