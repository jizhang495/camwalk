import type { Feature } from '../../../geo'
import { chimney } from '../../blocks/luardRoad'
import type { Kit } from '../../kit'
import { atticBay, atticRoof } from '../hillsRoadAttics'
import type { Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { hedge, pave, shrub } from '../placeParts'
import {
  atBay,
  atNorth,
  atSouth,
  corner,
  forecourt,
  halfWidth,
  lowBox,
  projection,
  side,
  streetHedge,
} from './plans/hillsLuardJunction'

// View from the north. The gabled entrance front of the corner
// house faces Hills Road, with the pale gable end on Luard Road.
// https://www.rightmove.co.uk/house-prices/cb2-8qe.html
const profile = { eaves: 7.183, crest: 10.152, rearEaves: 6.271, rearCrest: 8.353, split: 0.495 }
const { eaves, crest, rearEaves } = profile
const trim = '#43352e'
const pale = 'render:#ded7c6'
const brick = ['brick:#98503d', 'brick:#9e583f']
const stone = 'stone:#dfcead'

function skylight(k: Kit, x: number) {
  const a = (z: number) => eaves + 0.144 + ((crest - eaves) * z) / 4.112
  const l = x - 0.399,
    r = x + 0.399
  const pts: Point[] = [
    [l, a(1.371), -1.371],
    [r, a(1.371), -1.371],
    [r, a(2.33), -2.33],
    [l, a(2.33), -2.33],
  ]
  k.tri(pts[0], pts[1], pts[2], 'glass:#576470')
  k.tri(pts[0], pts[2], pts[3], 'glass:#576470')
  for (let i = 0; i < 4; i++) {
    const [u, h, v] = pts[i],
      [s, y, t] = pts[(i + 1) % 4]
    k.rod(u, h, v, s, y, t, 0.056, '#e0d8cc', 5)
  }
}

function house(k: Kit, b: Feature, i: number) {
  const south = i === 0,
    finish = brick[i],
    door = south ? 6.039 : 1.503
  const wall = atticRoof(k, b, south, finish, profile)
  wall(south ? 3 : 1, south ? 4 : 2, {
    door: [door, 0.097, south ? '#673634' : '#2e4158'],
    windows: [[door, 4.278, 1.295, 2.066, 2, 'top']],
    more: (w) => {
      atticBay(k, atBay[i], finish, projection, halfWidth, eaves)
      k.box(door, 6.452, 0.069, 1.525, 0.185, 0.153, stone)
      k.box(door, 2.771, 0.149, 1.973, 0.174, 0.431, stone)
      for (const j of [-1, 1]) k.box(door + j * 0.78, 1.218, 0.087, 0.21, 2.983, 0.222, stone)
      k.cyl(south ? 0.126 : w - 0.162, 3.345, 0.11, 0.052, 0.052, 7.454, 'metal:#4b4139', 7)
      chimney(k, south ? 2.074 : 5.548, -4.124, 8.961, south ? 10.787 : 11.084, finish)
      if (south) skylight(k, 6.112)
    },
  })
  wall(2, 3, {
    gable: crest,
    gableFinish: pale,
    finish: pale,
    lower: [3.779, finish],
    trim,
    pipe: south ? 0.139 : 7.874,
    windows: [
      [4.179, 0.993, 1.253, 1.952, 1, 'sash'],
      [4.179, 4.321, 1.329, 2.045, 1, 'sash'],
    ],
    more: (w) => {
      k.box(w / 2, eaves, 0.054, w, 0.139, 0.135, trim)
      k.box(w / 2, 3.77, 0.049, w, 0.124, 0.148, trim)
    },
  })
  if (south) {
    wall(1, 2, { windows: [[1.368, 4.434, 1.084, 1.663, 1]] })
    wall(0, 1, {
      h: rearEaves,
      pipe: 0.365,
      windows: [
        [3.631, 1.111, 1.638, 1.641, 2],
        [4.089, 3.746, 1.805, 1.813, 2],
      ],
    })
  } else {
    wall(3, 4, {
      pipe: 0.237,
      windows: [
        [1.892, 0.863, 1.975, 1.998, 2],
        [1.892, 4.458, 1.791, 1.776, 2],
      ],
    })
    wall(4, 5, {
      h: rearEaves,
      pipe: 0.249,
      windows: [
        [4.664, 1.045, 1.829, 1.789, 2],
        [5.318, 3.761, 1.668, 1.778, 2],
      ],
    })
  }
  wall(5, 0, {
    h: rearEaves,
    windows: [
      [2.198, 0.441, 2.513, 2.173, 3],
      [2.198, 3.927, 1.877, 1.704, 2],
    ],
  })
}

function* grounds(k: Kit) {
  hedge(k, lowBox, 1.321, 1.156, '#445723')
  hedge(k, streetHedge, 2.553, 1.224, '#4d5e34')
  hedge(k, corner, 1.482, 1.197, '#71843b')
  hedge(k, side, 1.316, 1.092, '#546625')
  // The photograph shows rounder growth at the turn and a gap
  // towards Hills Road. Keep the shrubs on the planted side.
  for (const [u, v, h] of [
    [9.582, 11.072, 1.533],
    [10.943, 10.429, 1.829],
    [11.654, 8.724, 1.548],
    [10.791, -0.394, 1.576],
    [10.536, -3.931, 1.832],
    [10.327, -7.448, 1.417],
  ]) {
    const [x, z] = atNorth(u, v)
    shrub(k, x, z, h, '#688243')
  }
  yield
  pave(k, forecourt, -0.021, 'looseGravel:#b5997c')
  pave(
    k,
    [
      atSouth(0.053, 0.085),
      atSouth(6.888, 0.018),
      atSouth(6.898, 4.231),
      atSouth(1.742, 6.527),
      atSouth(1.37, 8.411),
      atSouth(1.324, 9.631),
      atSouth(1.913, 11.931),
      atSouth(2.352, 13.633),
      atSouth(-1.333, 13.716),
      atSouth(-1.367, 6.041),
    ],
    -0.022,
    'looseGravel:#aa8d73'
  )
}

export default {
  homes: { w178351580: (k, b) => house(k, b, 0), w178351578: (k, b) => house(k, b, 1) },
  paint: grounds,
} satisfies Place
