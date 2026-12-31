import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../roadPlan'
import { along, gardenWall, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { borders, lights, origin, rails, steps, turn } from './plans/sciencePark26'

const pale = 'metal:#c1c3bf',
  trim = 'metal:#565855'

// Match the two flights on the current walking slope. The terrain
// compresses the rise, so keep the nosings tight to the mapped steps.
function approach(k: Kit) {
  terrain(k, () => {
    for (const i of [0, 2]) {
      const a = steps[i],
        b = steps[i + 1],
        d = length(a, b)
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        const n = Math.round(d / 0.32)
        for (let j = 0; j < n; j++) {
          k.box(((j + 0.5) * d) / n, 0.022, 0, d / n, 0.03, 1.92, 'castConcrete:#afa99f')
          k.box(((j + 0.072) * d) / n, 0.041, 0, 0.037, 0.013, 1.921, '#676961')
        }
      })
    }
    for (const [a, b] of rails) {
      const d = length(a, b),
        n = Math.ceil(d / 1.89)
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        k.box(d / 2, 0.041, 0, d + 0.13, 0.285, 0.158, 'castConcrete:#bcbaae')
        for (let i = 0; i <= n; i++) k.box((d * i) / n, 0.59, 0, 0.041, 0.911, 0.043, pale)
        for (const y of [0.674, 1.036]) k.box(d / 2, y, 0, d + 0.14, 0.048, 0.054, pale)
      })
    }
  })
}

// The architect's approach photograph shows a chequered field of long
// flags and a low steel edge beside the sloped planting.
// https://assets.scottbrownrigg.com/media/2896/159630000_n18.jpg?width=960
function podium(k: Kit) {
  const edge: Vec2[] = [
    [19.98, 20.26],
    [21.08, 8.74],
    [22.17, -0.04],
    [40.09, -0.04],
    [41.15, 3.16],
    [32.1, 3.11],
    [28.27, 7.98],
    [26.17, 21.69],
  ]
  const joints = ([x, z]: Vec2): Vec2 => [x * 1.33, z * 0.71]
  pave(k, edge, 0.019, 'flags:#c4c1b9', joints)
  // Set out the contrasting stones with the same orientation throughout.
  for (let i = 0; i < 12; i++) {
    const x = 21.55 + i * 0.412
    for (let j = 0; j < 7; j++) {
      const z = 5.17 + j * 2.082 + ((i * 13 + j * 7) % 9) * 0.11
      const tint = (i + j) % 3 ? '#d5d3ce' : '#969694'
      pave(
        k,
        [
          [x, z],
          [x + 0.406, z],
          [x + 0.406, z + 0.94],
          [x, z + 0.94],
        ],
        0.026,
        'flags:' + tint,
        joints
      )
    }
  }
  for (const line of borders) gardenWall(k, line, 0.491, trim, trim, 0.149)
  terrain(k, () => {
    for (const [x, z] of lights)
      k.at(x, 0, z, -0.13, () => {
        k.box(0, 0.409, 0, 0.144, 0.929, 0.109, pale)
        k.box(0, 0.685, 0.061, 0.142, 0.224, 0.021, '#555a5b')
        k.box(0, 0.686, 0.075, 0.168, 0.032, 0.021, 'light:#ffda98', 0, 0, 0.994)
      })
  })
}

// Later planting on the ring road, from the Brockton Everlast gallery.
// Keep all clumps and shrubs outside the paths and the turn of the ramp.
function planting(k: Kit) {
  const bed: Vec2[] = [
    [44.18, 23.47],
    [42.7, 24.29],
    [30.09, 22.49],
    [31.04, 10.72],
    [39.84, 18.38],
    [44.18, 23.47],
  ]
  pave(k, bed.slice(1), 0.012, 'aggregate:#695b4a')
  const palette = ['#78834d', '#837557', '#768064', '#7c7a5b']
  along(k, bed, 0.917, (w, i) => {
    const a = Math.cos(i * 7.22)
    rigid(k, k.ground(0, 0), () => {
      leafyShrub(k, [0, 0.013, 0.09 * a], w + 0.48, 0.51 + 0.18 * a, foliage(palette[i % 4]), {
        seed: i,
        size: 0.23,
        cards: 24,
      })
      clump(k, [0, 0.017, -0.45], 0.59 - 0.21 * a, 0.83, '#b89c6d', { seed: i, cards: 13, spikes: true })
    })
  })
  for (const [x, z, n] of [
    [28.72, 10.36, 7],
    [17.45, 3.11, 5],
    [52.09, 2.73, 7],
    [35.78, 16.53, 4],
    [32.51, 19.18, 6],
  ]) {
    for (let i = 0; i < n; i++) {
      const u = x + 0.687 * Math.cos(i * 2.39),
        v = z + i * 0.937
      rigid(k, k.ground(u, v), () => {
        leafyShrub(k, [u, 0.01, v], 1.39, 0.69 + 0.24 * Math.sin(i * 3.461), foliage(palette[i % 4]), {
          seed: v,
          size: 0.228,
          cards: 31,
        })
        clump(k, [u + 0.478, 0.018, v], 0.64, 0.831, '#ae976f', { seed: u, cards: 17, spikes: true })
      })
    }
  }
  // A narrow bed of darker foliage follows the change of angle of the
  // undercroft. Keep the full width of the cycleway clear.
  along(
    k,
    [
      [53.68, -0.51],
      [56.93, -32.63],
      [61.62, -49.91],
    ],
    1.13,
    (w, i) => {
      rigid(k, k.ground(0, 0), () =>
        leafyShrub(
          k,
          [0, 0, 0],
          w + 0.21,
          0.43 + 0.09 * Math.sin(4 * i),
          foliage(i % 3 ? '#704b42' : '#666442'),
          {
            seed: i,
            size: 0.195,
            cards: 18,
          }
        )
      )
    }
  )
}

export default {
  *paint(k) {
    for (const part of [approach, podium, planting]) {
      k.at(origin[0], 0, origin[1], turn, () => part(k))
      yield
    }
  },
} satisfies Place
