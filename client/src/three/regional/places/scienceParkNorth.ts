import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { paintYard, stripe } from '../yardParts'
import { atrium, blocks, doubles, forecourt, lamps, porch, rails, rear, yard } from './plans/scienceParkNorth'

function bays(k: Kit) {
  pave(
    k,
    [
      [-0.03, -1.451],
      [39.79, -1.451],
      [39.79, -19.545],
      [41.778, -19.545],
      [41.778, 2.676],
      [40.611, 3.649],
      [-0.03, 5.031],
    ],
    0.041,
    'flags:#bcae9e'
  )
  pave(
    k,
    [
      [41.781, -19.542],
      [50.448, -19.542],
      [50.448, 3.146],
      [41.781, 3.508],
    ],
    0.016,
    'asphalt:#898786'
  )
  for (let j = 0; j <= 8; j++) {
    const z = -1.217 - j * 2.292
    stripe(
      k,
      [
        [41.925, z],
        [46.793, z],
      ],
      [0, 4.868],
      0,
      { wide: 0.077, y: 0.029 }
    )
  }
  const zinc = 'metal:#72777a'
  for (const x of blocks)
    rigid(k, k.ground(x, 1.281), () => {
      k.box(x, 0.244, 1.281, 0.438, 0.459, 0.438, 'castConcrete:#c8c4ba')
      k.box(x, 0.476, 1.281, 0.428, 0.025, 0.428, 'castConcrete:#d7d4cc')
    })
  for (const x of lamps)
    rigid(k, k.ground(x, 1.432), () => {
      k.cyl(x, 2.092, 1.432, 0.059, 0.076, 4.274, zinc, 8)
      k.box(x, 4.201, 1.432, 0.543, 0.105, 0.238, zinc)
      k.box(x, 4.141, 1.432, 0.429, 0.025, 0.181, 'light:#e3e2d5')
    })
  for (const z of rails)
    rigid(k, k.ground(40.93, z), () => k.cyl(40.93, 0.492, z, 0.058, 0.058, 1.132, zinc, 8))
}

// The empty double row in the rear photograph fits between w1432565691
// and w584488553. Keep their turning aisle at the far end open.
function parking(k: Kit) {
  const finish = 'metal:#a7a8a5'
  pave(
    k,
    [
      [-0.083, 0.061],
      [17.831, 0.061],
      [17.57, -36.447],
      [24.627, -36.447],
      [24.668, -31.241],
      [42.377, -31.327],
      [42.377, -30.402],
      [18.775, -30.402],
      [18.986, 1.737],
      [-0.083, 1.737],
    ],
    0.039,
    'flags:#bbb4a6'
  )
  pave(
    k,
    [
      [-0.083, 1.737],
      [18.986, 1.737],
      [18.775, -30.402],
      [42.377, -30.402],
      [42.377, -24.323],
      [21.81, -24.114],
      [22.375, 6.489],
      [-0.083, 6.395],
    ],
    0.021,
    'asphalt:#817e7a'
  )
  pave(
    k,
    [
      [25.504, 6.46],
      [38.462, 6.818],
      [37.942, -21.222],
      [24.957, -20.943],
    ],
    0.021,
    'asphalt:#817e7a'
  )
  for (let j = 0; j < 11; j++) {
    const z = 4.439 - j * 2.354
    stripe(
      k,
      [
        [27.292, z],
        [36.819, z],
      ],
      [0, 9.527],
      0,
      { wide: 0.084, y: 0.034 }
    )
  }
  for (const z of doubles)
    rigid(k, k.ground(32.363, z), () => {
      const x = 32.363
      k.cyl(x, 0.239, z, 0.129, 0.127, 0.612, finish, 7)
      k.cyl(x, 3.698, z, 0.053, 0.101, 6.724, finish, 8)
      k.box(x, 7.053, z, 2.212, 0.089, 0.063, finish)
      for (const s of [-1, 1]) {
        k.box(x + 1.153 * s, 7.062, z, 0.724, 0.164, 0.286, 'metal:#565755')
        k.box(x + 1.153 * s, 6.968, z, 0.586, 0.037, 0.232, 'light:#eee8d5')
      }
    })
}

// The 296 entrance looks over low mixed planting under a conifer.
// Leave the path between the two beds clear to the front door.
function borders(k: Kit) {
  pave(
    k,
    [
      [0.096, 0.001],
      [4.474, 0.001],
      [4.474, 9.603],
      [8.442, 12.561],
      [7.465, 13.381],
      [1.663, 10.457],
    ],
    0.051,
    'flags:#b7ada0'
  )
  const colours = ['#606d36', '#788067', '#87504e', '#4b572e']
  for (const [x, z, w] of [
    [-5.542, 2.957, 6.716],
    [4.618, 2.116, 6.481],
    [4.899, 5.064, 4.067],
  ]) {
    pave(
      k,
      [
        [x, z],
        [x + w, z],
        [x + w, z + 2.173],
        [x, z + 2.173],
      ],
      0.031,
      'aggregate:#5f4b41'
    )
    for (let i = 0; i < w * 1.42; i++) {
      const u = x + 0.334 + 0.681 * i,
        v = z + 1.123 + 0.518 * Math.sin(i * 6.98 + x),
        key = Math.floor(i * 0.5) % 4
      rigid(k, k.ground(u, v), () =>
        leafyShrub(k, [u, 0.021, v], 1.564, 1.016 + 0.193 * Math.cos(2 * i + x), foliage(colours[key]), {
          seed: 11 * i + x,
          cards: 39,
        })
      )
    }
  }
}
export default {
  *paint(k) {
    k.at(...atrium, () => {
      // Existing turning loop w237346551 passes close to the glazing.
      // Leave both arms unobstructed below the projecting eaves.
      pave(
        k,
        [
          [-16.878, 31.596],
          [-0.199, 31.596],
          [-0.199, 0.739],
          [1.259, 0.739],
          [1.324, 33.641],
          [-16.878, 33.641],
        ],
        0.035,
        'flags:#c9bfb4'
      )
    })
    k.at(...rear, () => parking(k))
    k.at(...porch, () => borders(k))
    yield
    k.at(...forecourt, () => bays(k))
    yield* paintYard(k, yard)
  },
} satisfies Place
