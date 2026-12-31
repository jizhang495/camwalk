import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { bollard } from '../libraryParts'
import type { Place } from '../placePainters'
import { along, gravelUV, pave } from '../placeParts'
import {
  arc,
  bin,
  lights,
  origin,
  posts,
  rails,
  spin,
  start,
  tables,
  terrace,
  turn,
} from './plans/bradfieldCentre'

const steel = 'metal:#43474b',
  silver = 'metal:#babdc0',
  wood = 'wood:#9b7150',
  yellow = 'metal:#ebb830'
const flags = 'flags:#c6c4bb'

function picnic(k: Kit, x: number, z: number, angle = 0) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, angle, () => {
      for (let j = -2; j <= 2; j++) k.box(0.145 * j, 0.736, 0, 0.139, 0.052, 2.44, wood)
      for (const s of [-1, 1]) {
        for (const a of [0.593, 0.764]) k.box(s * a, 0.434, 0, 0.162, 0.061, 2.44, wood)
        k.box(0, 0.367, s * 0.864, 1.562, 0.081, 0.078, steel)
        for (const d of [-1, 1]) {
          k.box(0.281 * d, 0.339, 0.864 * s, 0.083, 0.751, 0.082, steel)
          k.box(0.737 * d, 0.151, 0.864 * s, 0.071, 0.543, 0.074, steel)
        }
      }
    })
  )
}

// The shallow roof falls towards the rounded end of the lake terrace.
// Keep the apron's edge on dry land. The seating follows the bank.
function canopy(k: Kit) {
  const high = (x: number) => 2.988 - 0.06 * x
  k.box(4.01, high(4.01) - 0.066, 2.249, 8.538, 0.132, 4.944, steel, 0, 0, -Math.atan(0.06))
  for (let i = 0; i < 21; i++) k.box(i * 0.401, high(i * 0.401) - 0.154, 2.251, 0.071, 0.076, 4.854, wood)
  for (const [x, z] of posts) {
    const h = high(x)
    k.box(x, h / 2 - 0.264, z, 0.137, h + 0.342, 0.137, yellow)
  }
  // Hit-and-miss boarding and dark steel ties at the back.
  for (let i = 0; i < 27; i++) {
    const x = 0.117 + i * 0.151,
      h = high(x)
    k.box(x, h / 2 - 0.277, 4.464, 0.147, h + 0.314, 0.116, i % 3 ? 'wood:#745342' : 'wood:#654332')
  }
  for (const y of [0.313, 1.11, 2.087]) k.box(2.09, y, 4.395, 4.148, 0.099, 0.075, steel)
}

function shelter(k: Kit) {
  k.at(start[0], 0, start[1], spin, () => {
    pave(k, [[-0.29, -0.237], [8.04, -0.237], ...arc, [4.36, 4.59], [-0.29, 4.59]], 0.027, flags)
    rigid(k, k.ground(4.071, 2.18), () => canopy(k))
    along(k, arc, 1, (w, _, last) => {
      k.box(-w / 2, 0.471, 0, 0.049, 1.16, 0.049, steel)
      if (last) k.box(w / 2, 0.471, 0, 0.049, 1.16, 0.049, steel)
      k.box(0, 1.042, 0, w + 0.02, 0.051, 0.078, 'wood:#ba9868')
      k.box(0, 0.119, 0, w + 0.019, 0.041, 0.045, steel)
    })
    for (const [x, z] of tables) picnic(k, x, z)
  })
}

function approach(k: Kit) {
  // Terrace and steps. The four nosings follow the shallow slope of
  // the terrain. Leave the existing walk w24368897 at its own level.
  pave(
    k,
    [
      [-0.91, -24.31],
      [16.24, -28.06],
      [31.4, -29.34],
      [49.27, -27.51],
      [63.96, -23.61],
      [66.31, -26.96],
      [49.2, -31.84],
      [31.2, -34.79],
      [14.62, -33.66],
      [-1.07, -28.13],
    ],
    0.022,
    flags
  )
  for (let j = 0; j < 4; j++)
    along(
      k,
      [
        [14.62, -31.59 - j * 0.421],
        [31.28, -32.44 - j * 0.421],
        [45.44, -31 - j * 0.421],
      ],
      1.51,
      (w) => {
        k.box(0, 0.035, 0, w + 0.003, 0.084, 0.126, 'castConcrete:#ded9ca')
        k.box(0, 0.041, -0.069, w + 0.005, 0.064, 0.037, '#595344')
      }
    )
  for (const segment of rails)
    along(k, segment, 1.62, (w, _, last) => {
      k.box(-w / 2, 0.436, 0, 0.048, 1.093, 0.048, silver)
      if (last) k.box(w / 2, 0.436, 0, 0.048, 1.093, 0.048, silver)
      k.box(0, 0.98, 0, w + 0.043, 0.061, 0.066, silver)
    })
  for (const [x, z] of lights) bollard(k, x, z)
  picnic(k, ...terrace, Math.PI / 2)
  const [u, v] = bin
  rigid(k, k.ground(u, v), () => {
    k.cyl(u, 0.458, v, 0.197, 0.195, 0.911, steel, 12)
    for (let i = 0; i < 14; i++) {
      const a = (i * Math.PI) / 7
      k.box(u + 0.197 * Math.cos(a), 0.44, v + 0.197 * Math.sin(a), 0.035, 0.816, 0.035, '#202527')
    }
    k.cyl(u, 0.909, v, 0.228, 0.226, 0.043, '#25292b', 16)
    k.cyl(u, 0.934, v, 0.163, 0.162, 0.012, '#161917', 16)
  })
  pave(
    k,
    [
      [11.538, -54.512],
      [15.73, -54.64],
      [18.51, -45.04],
      [20.46, -44.04],
      [25.18, -42.35],
      [23.23, -40.35],
      [12.31, -38.87],
      [14.421, -43.513],
      [11.335, -46.638],
      [10.965, -50.603],
    ],
    0.018,
    'aggregate:#bfab8d',
    gravelUV
  )
  // Curved timber edging in the grass, facing the pavilion.
  for (let i = 0; i < 3; i++)
    along(
      k,
      [
        [12.68 - i * 0.612, -54.4],
        [11.14 - i * 0.643, -51.32],
        [10.66 - i * 0.674, -48.16],
        [10.83 - i * 0.628, -45.59],
        [12.67 - i * 0.566, -42.314],
        [16.21 - i * 0.314, -40.669],
      ],
      1.235,
      (w) => {
        k.box(0, 0.012, 0, w + 0.033, 0.139, 0.108, wood)
      }
    )
  // The facing public walk continues up to the doors on the other side.
  pave(
    k,
    [
      [9.51, -4.32],
      [20.23, -7.68],
      [31.7, -9.4],
      [28.621, -6.21],
      [12.384, -1.67],
    ],
    0.019,
    flags
  )
}

function planting(k: Kit) {
  for (const [x, z] of [
    [22.852, -42.57],
    [24.22, -42.34],
    [26.3, -42.09],
    [14.73, -55.685],
    [15.15, -55.844],
    [15.57, -55.936],
    [16.02, -56.316],
    [41.92, -41.82],
  ])
    rigid(k, k.ground(x, z), () => clump(k, [x, -0.026, z], 0.69, 0.301, '#8c9256', { seed: x + z, cards: 37 }))
  for (const [x, z, w, h] of [
    [19.41, -45.44, 1.681, 1.673],
    [20.03, -44.06, 1.015, 1.313],
    [33.74, -42.22, 2.89, 2.417],
    [35.22, -42.22, 2.996, 3.527],
    [37.23, -42.15, 2.69, 2.793],
    [39.82, -35.511, 1.522, 0.719],
    [41.626, -35.31, 1.641, 0.911],
    [42.47, -35.12, 1.154, 0.611],
    [45.07, -34.89, 1.784, 0.798],
    [47.03, -35.15, 1.814, 1.357],
    [48.96, -34.53, 1.539, 1.146],
  ]) {
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0.011, z], w, h, foliage('#698740'), {
        seed: x + z,
        size: w > 2 ? 0.657 : 0.247,
        cards: 71,
      })
    )
  }
}

export default {
  *paint(k) {
    for (const part of [approach, shelter, planting]) {
      k.at(origin[0], 0, origin[1], turn, () => part(k))
      yield
    }
  },
} satisfies Place
