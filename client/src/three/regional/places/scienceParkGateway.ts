import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { beam } from '../conduitShell'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { gateway, lamps, lights, marker, parking, posts } from './plans/scienceParkGateway'

const blue = 'metal:#293342',
  edge = 'metal:#384152'
function canopy(k: Kit) {
  // The two rigid office elevations end on the same 21.78 m datum.
  rigid(k, 3.62, () => {
    let prev: Vec2 = [31.562, -9.699]
    for (const [x, z, yaw, w] of posts) {
      k.at(x, 0, z, yaw, () => {
        k.box(0, 8.893, 0, w, 18.53, 1.524, blue)
        k.box(0, 8.913, 0.764, w + 0.027, 18.451, 0.045, edge)
        for (const s of [-1, 1]) k.box((s * w) / 2, 8.895, 0.675, 0.033, 18.49, 0.106, 'metal:#535d67')
      })
      beam(k, [prev[0], 18.048, prev[1]], [x, 18.048, z], 0.224, 1.548, blue)
      prev = [x, z]
    }
    beam(k, [prev[0], 18.048, prev[1]], [74.977, 18.048, -12.468], 0.224, 1.548, blue)
  })
}

function pylon(k: Kit) {
  // Place Marque, November 2025, existing sign X003 marked for retention.
  const alloy = 'metal:#a4aaab'
  k.at(marker[0], 0, marker[1], marker[2], () => {
    for (const x of [-0.971, 0.971]) {
      k.box(x, 0.03, 0, 0.271, 0.084, 0.284, edge)
      k.box(x, 0.133, 0, 0.132, 0.189, 0.139, alloy)
    }
    k.box(0, 0.922, 0, 2.3, 1.477, 0.177, 'enamel:#1c5899')
    k.box(0, 0.184, 0, 2.302, 0.071, 0.182, alloy)
    k.box(0, 0.732, 0, 2.308, 0.317, 0.187, alloy)
    k.sign(0.192, 1.309, 0.096, 1.625, 0.32, 'MathWorks', 'transparent', '#f2f1e8', 0, {
      font: 'Georgia,serif',
      height: 0.95,
      weight: 500,
      raised: true,
    })
    k.sign(0, 0.735, 0.102, 1.691, 0.094, '1 CAMBRIDGE SCIENCE PARK', 'transparent', '#e1e1dc', 0, {
      height: 0.91,
      tracking: 0.11,
      raised: true,
    })
    // Folded facets beside the wordmark.
    k.tri([-0.946, 1.27, 0.096], [-0.795, 1.19, 0.096], [-0.666, 1.467, 0.096], '#3282a8')
    k.tri([-0.795, 1.19, 0.096], [-0.784, 1.062, 0.096], [-0.666, 1.467, 0.096], '#f3a129')
    k.tri([-0.784, 1.062, 0.096], [-0.531, 1.189, 0.096], [-0.666, 1.467, 0.096], '#bd4335')
  })
}

// Anchor each plant once so its tinted leaves stay rigid on uneven ground.
function plant(...args: Parameters<typeof leafyShrub>) {
  const [k, [x, , z]] = args
  rigid(k, k.ground(x, z), () => leafyShrub(...args))
}

function beds(k: Kit) {
  // Flanking strips of mixed low grasses below the existing mapped trees.
  const soil = 'aggregate:#755940'
  for (const [x, z, length, slope] of [
    [-3.527, 17.645, 20, -0.172],
    [25.453, 13.765, 26, -0.183],
    [61.712, 9.012, 29, 0.237],
  ]) {
    k.at(x, 0, z, -slope, () => {
      pave(
        k,
        [
          [0, -1.43],
          [length, -1.43],
          [length, 1.638],
          [0, 1.69],
        ],
        0.064,
        soil
      )
      for (let i = 0; i < length * 1.84; i++) {
        const h = 0.664 + Math.sin(13.46 * i) * 0.186,
          tint = i % 3 === 0 ? '#b8b475' : i % 3 === 1 ? '#a6ae64' : '#83904d'
        plant(k, [0.145 + i * 0.534, 0.054, 0.792 * Math.sin(4.53 * i)], 1.086 + h, h, foliage(tint), {
          seed: i + 4.718,
          cards: 28,
          size: 0.593,
        })
      }
    })
  }
}

// Narrow planting strip and entrance flags across the end of the garage.
// The step flights and bridge at the far end are left on their own routes.
function stairPath(k: Kit) {
  pave(
    k,
    [
      [0, -0.04],
      [31.95, -0.04],
      [32.419, 2.449],
      [0, 2.449],
    ],
    0.032,
    'flags:#bdbab2'
  )
  pave(
    k,
    [
      [17.025, 2.448],
      [19.127, 2.448],
      [19.127, 4.237],
      [17.025, 4.237],
    ],
    0.032,
    'flags:#bbb8af'
  )
  for (const [l, r] of [
    [0.18, 17.021],
    [19.132, 31.875],
  ]) {
    pave(
      k,
      [
        [l, 2.451],
        [r, 2.451],
        [r, 4.183],
        [l, 4.183],
      ],
      0.043,
      'aggregate:#6e5643'
    )
    for (let i = 0; i < r - l - 0.5; i++) {
      const y = 0.507 + Math.sin(i * 46) * 0.186
      plant(
        k,
        [l + 0.45 + i, 0.051, 3.38 + 0.371 * Math.cos(i * 13)],
        0.681 + y,
        y,
        foliage(i % 2 ? '#897952' : '#656847'),
        { seed: i + 3.1, cards: 21, size: 0.435 }
      )
    }
  }
}

// The two tall square lanterns stand inside the gravel bed in the
// contractor photograph looking back over the turn towards unit 2.
function gravel(k: Kit) {
  pave(
    k,
    [
      [95.8, 26],
      [98.5, 21.7],
      [107.27, 14.32],
      [110.56, 14.54],
      [113.5, 19.05],
      [106.56, 29],
      [101.14, 29.16],
    ],
    0.024,
    'looseGravel:#a09e99'
  )
  terrain(k, () => {
    for (const [x, z] of lights) {
      k.box(x, 1.291, z, 0.204, 2.759, 0.204, edge)
      k.box(x, 2.079, z, 0.209, 1.089, 0.21, 'light:#d9dfdf')
      k.box(x, 2.646, z, 0.217, 0.079, 0.218, blue)
    }
  })
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 9; i++) {
      const t = i + 7.41 * j
      const x = 97.84 + i * 1.245 + 0.849 * j + 0.228 * Math.sin(t),
        z = 24.483 - i * 1.037 + 1.038 * j + 0.228 * Math.cos(2 * t)
      const size = 0.947 + 0.31 * Math.cos(t * 2.2)
      plant(k, [x, 0.028, z], size, 0.534 * size, foliage(i % 3 === 1 ? '#848c81' : '#9b9943'), {
        seed: 5.352 + t,
        cards: 22,
        size: 0.445,
      })
    }
  for (const [x, z] of [
    [100.47, 24.53],
    [100.89, 25.61],
    [104.38, 20.95],
    [107.44, 18.61],
    [108.375, 18.34],
  ])
    plant(k, [x, 0.032, z], 1.527, 0.968, foliage('#9aab44'), { seed: x, cards: 34, size: 0.492 })
}

export default {
  *paint(k) {
    k.at(...parking, () => stairPath(k))
    yield
    k.at(...gateway, () => {
      // The two paved service ways continue across the larger paved court.
      pave(
        k,
        [
          [0, 0],
          [31.562, -9.699],
          [29.865, -19.473],
          [44.492, -21.982],
          [57.889, -25.225],
          [72.668, -27.455],
          [74.977, -12.468],
          [111.866, 0],
          [108.167, 9.261],
          [95.318, 10.741],
          [54.269, -1.125],
          [4.451, 11.586],
          [-2.13, 6.317],
        ],
        0.022,
        'flags:#bdb9ae'
      )
      // Continue the asphalt through both joins with the cycle track.
      pave(
        k,
        [
          [17.162, 21.198],
          [27.61, 19.54],
          [28.019, 21.838],
          [17.543, 23.497],
        ],
        0.058,
        'asphalt:#726c6a'
      )
      // The service crossing meets the back of the footway at sign X003.
      pave(
        k,
        [
          [17.235, 7.34],
          [23.371, 7.09],
          [25.423, 19.051],
          [18.888, 20.117],
        ],
        0.051,
        'flags:#b4aea6'
      )
      terrain(k, () => {
        k.at(18.888, 0, 20.117, 0.162, () => {
          // The two greys on the flush threshold alternate in a running bond.
          for (let i = 0; i < 17; i++)
            for (let j = 0; j < 15; j++) {
              const shade = (i * 23 + j * 31 + i * j * 3) % 17
              const x = 0.367 * i + (j % 2) * 0.184,
                z = -0.291 * j,
                finish = shade < 4 ? 'flags:#6a6c69' : 'flags:#d8d3c8'
              k.tri([x, 0.055, z], [x + 0.36, 0.055, z], [x, 0.055, z - 0.284], finish)
              k.tri([x + 0.36, 0.055, z], [x + 0.36, 0.055, z - 0.284], [x, 0.055, z - 0.284], finish)
            }
        })
        for (let i = 0; i < 10; i++) {
          const z = 9.121 + i * 1.041
          k.box(25.407 + (z - 19.052) * 0.186, 0.097, z, 0.137, 0.139, 1.054, 'castConcrete:#aba397', 0, 0.184)
        }
      })
      canopy(k)
    })
    yield
    k.at(...gateway, () => {
      beds(k)
      gravel(k)
      rigid(k, k.ground(marker[0], marker[1]), () => pylon(k))
      terrain(k, () => {
        for (const [x, z] of lamps) {
          k.box(x, 2.829, z, 0.123, 5.826, 0.123, edge)
          k.box(x, 5.693, z, 0.201, 0.107, 1.137, edge)
          k.box(x, 5.637, z, 0.108, 0.027, 1.046, 'light:#dfe9ec')
        }
      })
    })
  },
} satisfies Place
