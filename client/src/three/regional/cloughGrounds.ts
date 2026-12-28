import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { bicycle } from '../furniture'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafCard, leafyShrub } from '../plants'
import { length, yawOf } from '../streetPlan'
import {
  beds,
  cloughFrame,
  courtShrubs,
  hedgeRun,
  hoops,
  leaves,
  rails,
  railTop,
  seats,
  shrubs,
} from './cloughPlan'
import { level } from './newnhamFawcett'
import { iron } from './newnhamLibrary'
import { bush, evergreen, hedge, laurel, pathLight, plant, stands } from './newnhamPlanting'

// Avenue railings with ball-headed posts, a clipped hedge, the paved court
// and the borders of the garden front.
const paving = 'setts:#b9b6b0',
  soil = 'aggregate:#6d5441'
const holly = ['#a9b283', '#93a06f', '#b9bd92', '#7f8f5e']
// Cycles by hoop, in each of the two rows.
const cycles: [number, string][][] = [
  [
    [0, '#3a4a5c'],
    [3, '#7d3b38'],
    [4, '#55585c'],
  ],
  [
    [1, '#40667a'],
    [2, '#2f3438'],
    [5, '#6a2f45'],
  ],
]
const beech = ['#7f9a5c', '#8ba568', '#728c50', '#9a9a5e']

// Loose, arching shoots above the denser shrubs behind the avenue fence.
function shoots(k: Kit, x: number, z: number, h: number, seed: number) {
  const r = rng(seed),
    { tints, light = 1 } = foliage('#a6be69')
  for (const s of [-1, 1]) {
    const dx = s * (0.35 + r(0.34)),
      dz = r(0.52) - 0.26,
      rise = h * (0.5 + r(0.24))
    k.rod(x, h * 0.3, z, x + dx, h * 0.3 + rise, z + dz, 0.009, '#675138', 3)
    for (let j = 0; j < 6; j++) {
      const t = 0.4 + j * 0.12,
        run = (j % 2 ? s : -s) * (0.2 + r(0.16)),
        size = 0.14 + r(0.12)
      leafCard(
        k,
        (u, v) => [x + t * dx + v * run, h * 0.3 + t * rise + size * v + u * 0.068, z + t * dz + u * 0.055],
        tints[j % tints.length],
        [0.64 * light, light]
      )
    }
  }
}

function railing(k: Kit, a: Vec2, b: Vec2) {
  const w = length(a, b),
    bays = Math.max(1, Math.round(w / 2.6)),
    step = w / bays
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < bays; i++) {
      for (const y of [0.18, 1.2, railTop - 0.2])
        k.box((i + 0.5) * step, y, 0, step, y === 1.2 ? 0.022 : 0.034, 0.018, iron)
      const n = Math.round(step / 0.15)
      for (let j = 0; j < n; j++) {
        const x = (i + (j + 0.5) / n) * step
        k.box(x, railTop / 2 + 0.02, 0, 0.018, railTop, 0.018, iron)
        k.cyl(x, railTop + 0.07, 0, 0.001, 0.016, 0.1, iron, 3)
      }
    }
  })
}
function post(k: Kit, [x, z]: Vec2) {
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.98, z, 0.062, 0.075, 2.05, iron, 10)
    k.cyl(x, 0.12, z, 0.11, 0.13, 0.36, iron, 10)
    k.cyl(x, 2.03, z, 0.12, 0.075, 0.08, iron, 10)
    k.cyl(x, 2.1, z, 0.12, 0.12, 0.06, iron, 10)
    k.ball(x, 2.17, z, 0.1, 0.07, 0.1, iron)
  })
}
// Teak seat with a slatted back, facing local +Z.
function seat(k: Kit, x: number, z: number) {
  const teak = '#a08b70',
    w = 1.75
  rigid(k, k.ground(x, z), () => {
    for (let i = 0; i < 4; i++) k.box(x, 0.43, z - 0.14 + i * 0.12, w, 0.03, 0.09, teak)
    for (const s of [-1, 1]) {
      k.box(x + s * (w / 2 - 0.04), 0.33, z + 0.24, 0.06, 0.66, 0.06, teak)
      k.box(x + s * (w / 2 - 0.04), 0.46, z - 0.24, 0.06, 0.92, 0.06, teak)
      k.box(x + s * (w / 2 - 0.04), 0.65, z, 0.07, 0.04, 0.58, teak)
    }
    k.box(x, 0.88, z - 0.24, w - 0.1, 0.09, 0.05, teak)
    k.box(x, 0.5, z - 0.24, w - 0.1, 0.05, 0.04, teak)
    for (let i = 0; i < 13; i++) k.box(x + (w - 0.2) * (i / 12 - 0.5), 0.68, z - 0.24, 0.045, 0.34, 0.02, teak)
  })
}

export function cloughGrounds(k: Kit) {
  if (k.scope !== 'district') return
  terrain(k, () => {
    for (const ring of [
      [
        [-749.3, 402.8],
        [-713, 402.95],
        [-713.1, 408.2],
        [-749.5, 408.2],
      ],
      [
        [-749.5, 408.2],
        [-715.1, 408.2],
        [-715.4, 414.2],
        [-716.9, 416.6],
        [-722.8, 416.1],
        [-743.6, 415.2],
        [-750.3, 414.7],
        [-750.1, 411.2],
      ],
    ] as Vec2[][])
      level(k, ring, -0.016, paving)
    for (const line of [...rails, ...leaves])
      for (let i = 1; i < line.length; i++) railing(k, line[i - 1], line[i])
    for (const p of [rails[0][0], rails[0][1], rails[0][2], [-738.6, 402.77] as Vec2, rails[0][3], rails[1][0]])
      post(k, p)
    for (const [a, b] of hedgeRun.lines) hedge(k, a, b, hedgeRun.height, hedgeRun.depth, beech, 'grass:#6f8450')
    courtShrubs.forEach(([x, z, w, h], i) => {
      rigid(k, k.ground(x, z), () => {
        k.at(x, 0, z, i * 2.1, () =>
          leafyShrub(k, [0, 0, 0], w, h, foliage(['#95ad67', '#7c9952', '#92ab6a'][i % 3]), {
            seed: 60 + i,
            size: 0.42,
          })
        )
        shoots(k, x, z, h, 81 + i)
      })
      // Low spreading shoots bridge the taller crowns behind the railings.
      // Keep the break in the planting at the gate.
      if (!i || x - courtShrubs[i - 1][0] > 2) return
      const [px, pz] = courtShrubs[i - 1]
      const u = (px + x) / 2,
        v = (pz + z) / 2
      rigid(k, k.ground(u, v), () =>
        leafyShrub(k, [u, 0, v], 1.35, 0.56 * h, foliage('#99ad59'), { seed: 90 + i, size: 0.42, cards: 36 })
      )
    })
    k.at(cloughFrame.at[0], 0, cloughFrame.at[1], cloughFrame.yaw, () => {
      hoops.forEach(({ from, to, count }, i) =>
        stands(
          k,
          from,
          to,
          count,
          cycles[i].map(([n, paint]) => [n, (kit) => bicycle(kit, paint, n > 2)])
        )
      )
      for (const [u, v] of seats) seat(k, u, v)
      for (const [[u0, v0], [u1, v1], seed] of beds) {
        const ring: Vec2[] = [
          [u0, v0],
          [u1, v0],
          [u1, v1],
          [u0, v1],
        ]
        level(k, ring, 0.012, soil)
        plant(k, ring, seed === 16 ? 'rose' : 'border', seed, 0.86)
      }
      // Larger shrubs beside the doors and between the windows, and the
      // variegated holly at the end of the hall.
      const r = rng(41)
      for (const [u, v, w, h] of shrubs) bush(k, r, u, v, w, h, w > 1.6 ? holly : v > 2 ? evergreen : laurel)
      for (const [u, v] of [
        [17.6, 3.3],
        [47.6, 5.6],
        [66.2, 6.6],
      ])
        pathLight(k, u, v)
    })
  })
}
