import { rigid, terrain, type Kit } from '../../kit'
import { chair, table } from '../girtonReading'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { poolSide, posts, research } from './plans/bardTerrace'

const stone = 'castConcrete:#eae6df',
  steel = 'metal:#bac5c4',
  pink = 'enamel:#ab255f',
  white = 'enamel:#edece4',
  deck = 0.435

function seating(k: Kit, x: number, y: number, z: number, yaw = 0) {
  k.at(x, y, z, yaw, () => {
    table(k, 2.286, 1.144, white, white)
    for (const s of [-1, 1]) {
      k.box(0, 0.429, s * 0.894, 1.916, 0.136, 0.38, pink)
      for (const u of [-0.89, 0.89]) k.box(u, 0.207, s * 0.894, 0.105, 0.422, 0.38, pink)
    }
  })
}

function dining(k: Kit) {
  // The terrace sits below the perimeter plinth. Both side steps
  // and the small flight up to the sliding door are on the staff side.
  for (const [z, w, d] of [
    [2.154, 21.836, 4.308],
    [4.877, 16.369, 1.138],
  ]) {
    k.box(17.446, -0.08, z, w, 0.745, d, stone)
    k.box(17.446, 0.286, z, w + 0.014, 0.298, d, 'flags:#d0cfc7')
  }
  for (const x of [10.802, 21.189]) seating(k, x, deck, 4.052)
  for (const x of [4.358, 30.268]) seating(k, x, 1.104, -2.547, Math.PI / 2)
  for (const x of [11.532, 13.893, 19.613, 21.966]) {
    k.at(x, deck, 1.893, 0, () => {
      k.cyl(0, 0.724, 0, 0.51, 0.51, 0.075, white, 10)
      k.cyl(0, 0.362, 0, 0.067, 0.093, 0.721, steel, 6)
      for (const s of [-1, 1]) k.at(s * 0.734, 0, 0, (-s * Math.PI) / 2, () => chair(k, white, steel))
    })
  }
  for (let i = 0; i < 4; i++) {
    const h = (4 - i) * 0.166
    k.box(15.772, deck + h / 2, 1.035 + 0.338 * i, 2.394, h, 0.34, stone)
  }
  for (const x of [7.914, 26.982]) {
    for (let i = 0; i < 3; i++) {
      const h = (3 - i) * 0.136
      k.box(x, h / 2, 4.494 + i * 0.358, 2.739, h, 0.36, stone)
    }
    for (const side of [-1, 1]) {
      const u = x + 1.328 * side
      k.rod(u, 1.46, 3.854, u, 0.978, 5.398, 0.031, steel)
      for (const [z, y] of [
        [3.854, 1.46],
        [5.398, 0.978],
      ])
        k.box(u, (y + deck) / 2, z, 0.052, y - deck, 0.052, steel)
    }
  }
  for (let i = 0; i <= 10; i++) k.box(9.246 + i * 1.638, 0.945, 5.361, 0.042, 1.043, 0.032, steel)
  k.box(17.436, 1.477, 5.361, 16.425, 0.048, 0.057, steel)
  k.box(17.436, 0.934, 5.361, 16.408, 0.979, 0.012, 'plateGlass:#a5b5b1')
}

// Two approach aprons share the bridge's existing crossing and railing.
// The raised plinth and coping belong to the research campus.
function pool(k: Kit) {
  for (const [x, a, b] of poolSide) {
    k.box(x / 2, 0.039, (a + b) / 2, -x, 2.13, a - b, stone)
    for (let z = a - 1.21; z > b; z -= 2.44) k.box(x - 0.012, 0.668, z, 0.029, 0.916, 0.015, '#aea9a2')
  }
  for (let i = 0; i < 7; i++) {
    const y = 1.104 - i * 0.145
    k.box(-0.123 - i * 0.244, y / 2, -27.972, 0.245, y, 3.748, stone)
  }
  for (const z of [-26.384, -29.576]) {
    k.rod(-0.09, 2.044, z, -1.653, 1.146, z, 0.029, steel)
    for (const [x, y] of [
      [-0.09, 2.044],
      [-1.653, 1.146],
    ])
      k.box(x, y - 0.481, z, 0.049, 0.962, 0.061, steel)
  }
}

// The service yard has its own raised terrace. Short flights join it to
// the setts between bollards, clear of both vehicle approaches.
function serviceDeck(k: Kit) {
  for (const x of [59.882, 65.298]) seating(k, x, 1.104, -18.557)
  for (const x of [45.666, 76.966]) {
    for (let i = 0; i < 6; i++) {
      const h = 1.104 - i * 0.169
      k.box(x, h / 2 - 0.062, -15.426 + 0.314 * i, 1.707, h + 0.124, 0.314, stone)
    }
    for (const s of [-1, 1]) {
      const u = x + s * 0.804
      k.rod(u, 2.13, -15.59, u, 1.196, -13.761, 0.025, steel)
      for (const [y, z] of [
        [1.624, -15.59],
        [0.683, -13.761],
      ])
        k.box(u, y, z, 0.044, 1.04, 0.048, steel)
    }
  }
  for (const x of [50.311, 57.242, 63.674, 70.222]) {
    k.cyl(x, 1.358, -16.778, 0.287, 0.199, 0.518, stone, 8)
    k.ball(x, 1.722, -16.778, 0.351, 0.267, 0.351, '#495a31')
  }
}

function grounds(k: Kit) {
  pave(
    k,
    [
      [39.986, -15.49],
      [82.112, -15.49],
      [82.127, 1.739],
      [40.103, 1.739],
    ],
    0.013,
    'setts:#9e927d'
  )
  pave(
    k,
    [
      [35.474, -15.577],
      [41.614, -15.58],
      [41.617, 23.24],
      [37.93, 23.24],
      [37.62, 5.648],
      [28.371, 5.648],
      [28.371, 0.003],
      [35.474, 0.003],
    ],
    0.021,
    'flags:#b5b5a8'
  )
  // The aerial shows a planted strip between the two parking spurs.
  for (const [l, r] of [
    [45.94, 62.63],
    [67.976, 81.164],
  ])
    pave(
      k,
      [
        [l, 1.739],
        [r, 1.739],
        [r, 15.22],
        [l, 15.22],
      ],
      0.006,
      'asphalt:#716e69'
    )
  for (const [x, b] of [
    [54.897, 4.354],
    [75.821, 5.903],
  ])
    pave(
      k,
      [
        [x - 2.108, 1.729],
        [x + 2.108, 1.729],
        [x + 2.108, b],
        [x - 2.108, b],
      ],
      0.012,
      'asphalt:#797673'
    )
  terrain(k, () => {
    // w53024418 is already water. Follow the surveyed rail break.
    for (const [u, z, v] of [
      [-10.858, 16.578, -25.631],
      [-11.409, -30.47, -113.92],
      [-4.119, 16.51, 0.001],
    ]) {
      k.box(u + (v - z) * 0.0055, 0.052, (z + v) / 2, 0.425, 0.142, z - v, stone, 0, 0.011)
    }
    k.box(-7.46, 0.049, 16.724, 6.826, 0.139, 0.427, stone, 0, 0.013)
    for (const x of posts) {
      k.cyl(x, 0.419, -1.176, 0.062, 0.063, 0.898, 'metal:#48414a', 7)
      k.cyl(x, 0.759, -1.176, 0.065, 0.065, 0.073, white, 7)
    }
    for (let i = 0; i < 6; i++) {
      for (const x of [48.835, 59.943, 70.633])
        k.box(x, 0.021, 2.068 + 2.525 * i, 4.77, 0.009, 0.082, 'marking:#d5d2c6')
    }
  })
}
export default {
  *paint(k) {
    k.at(...research, () => {
      rigid(k, k.ground(0, 0) - 0.035, () => {
        dining(k)
        pool(k)
        serviceDeck(k)
      })
    })
    yield
    k.at(...research, () => grounds(k))
  },
} satisfies Place
