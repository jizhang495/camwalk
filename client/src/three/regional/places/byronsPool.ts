import { rng } from '../../../art/pixel'
import { absolute, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'

// Mr Ignavy, 15 August 2026, https://www.geograph.org.uk/photo/8385417
// The concrete crest stands just clear of the upstream pool in late summer.
// The two long edges follow the shared banks of w235466987 exactly.
function spillway(k: Kit) {
  type Point = [number, number, number]
  const point = (t: number, u: number, y: number): Point => [
    -1322.5 - 0.3 * t + u * (2.7 - 0.1 * t),
    y,
    3636 + 17.4 * t + 0.1 * u,
  ]
  function strip(left: number, y: number, right: number, h: number, colour: string) {
    const a = point(0, left, y)
    const b = point(1, left, y)
    const c = point(1, right, h)
    const d = point(0, right, h)
    k.tri(a, b, c, colour, [
      [0, left],
      [17.4, left],
      [17.4, right],
    ])
    k.tri(a, c, d, colour, [
      [0, left],
      [17.4, right],
      [0, right],
    ])
  }
  strip(0, 2.45, 0.017, 2.57, 'castConcrete:#655b43')
  strip(0.017, 2.57, 0.325, 2.57, 'aggregate:#e6c7b1')
  strip(0.325, 2.57, 0.98, 1.52, 'aggregate:#ddd1b7')
  strip(0.98, 1.52, 1, 1.45, 'castConcrete:#53493b')
  // Pits in the exposed aggregate along the top.
  const rand = rng(235466987)
  for (let i = 0; i < 260; i++) {
    const t = rand(0.996)
    const u = 0.02 + rand(0.283)
    const size = 0.003 + rand(0.019)
    k.tri(
      point(t, u, 2.573),
      point(t + size / 6, u + 0.004, 2.573),
      point(t + size / 14, u + size, 2.573),
      i % 3 ? '#866d56' : '#583f36'
    )
  }
}

const steel = 'metal:#71797d'
function guard(k: Kit, x: number, z: number, span: number, yaw = 0) {
  k.at(x, 3.86, z, yaw, () => {
    const bays = Math.round(span)
    for (let i = 0; i <= bays * 8; i++) {
      const post = i % 8 === 0
      const w = post ? 0.065 : 0.023
      const u = (span * i) / (bays * 8)
      k.box(u, 0.53, 0, w, post ? 1.06 : 0.89, w, steel)
      if (post) k.box(u, 0.022, 0, 0.13, 0.044, 0.11, 'metal:#4e5559')
    }
    for (const y of [0.09, 1]) k.box(span / 2, y, 0, span, 0.051, 0.052, steel)
  })
}

function sluice(k: Kit) {
  // Leave the cross-channel w100625217 open between the two concrete piers.
  const concrete = 'aggregate:#8b7761'
  for (const [z, depth] of [
    [3634.94, 2.42],
    [3630.36, 1.02],
  ]) {
    k.box(-1319.25, 2.42, z, 12.5, 2.3, depth, concrete)
    k.box(-1319.25, 3.715, z, 12.59, 0.29, depth + 0.09, 'aggregate:#675548')
    guard(k, -1325.23, z + depth / 2 - 0.16, 11.96)
  }
  for (const x of [-1325.23, -1313.27]) {
    guard(k, x, 3635.99, 5.28, Math.PI / 2)
    k.box(x, 3.75, 3632.3, 0.55, 0.21, 2.88, 'grate:#444644')
  }
  // Centre gate and operating frame, visible through the front palings.
  k.box(-1320.5, 2.64, 3632.32, 0.23, 2.48, 2.93, 'metal:#4e5147')
  for (const z of [3631, 3633.64]) {
    k.box(-1320.5, 3.83, z, 0.16, 1.63, 0.19, steel)
    k.box(-1320.5, 4.56, z, 0.39, 0.2, 0.27, 'metal:#62584c')
  }
  k.box(-1320.5, 4.53, 3632.32, 0.091, 0.12, 2.64, steel)
  for (const x of [-1317.88, -1316.6]) guard(k, x, 3635.96, 2.32, Math.PI / 2)
  k.box(-1317.22, 4.4, 3633.66, 1.28, 0.8, 0.07, 'metal:#5e6361')
  k.box(-1317.22, 4.52, 3633.71, 0.16, 0.28, 0.015, 'enamel:#ece3d0')
  // Two tide marks and pale mineral runs from the coping.
  for (const [x, width, y] of [
    [-1324, 3, 2.54],
    [-1316.5, 7, 1.53],
  ]) {
    k.box(x, y, 3636.15, width, 0.13, 0.014, 'castConcrete:#564e3a')
    k.box(x, y + 0.09, 3636.15, width, 0.05, 0.012, 'aggregate:#c5b7a2')
  }
  const rand = rng(100625217)
  // Narrow, broken runnels below the construction joint and the right return.
  for (let i = 0; i < 135; i++) {
    const x = i < 105 ? -1325.43 + rand(12.27) : -1315 + rand(1.85)
    const pale = x > -1318 && rand() < 0.56
    const length = 0.11 + rand(x > -1315 ? 1.44 : 0.62)
    const width = 0.006 + rand(0.037)
    const tint = pale ? 'aggregate:#f3eddf' : 'aggregate:#665747'
    for (let s = 0; s < length; s += 0.078) {
      if (s > 0.14 && rand() < 0.32) continue
      const at = x + rand(0.027)
      const y = 3.57 - s
      const w = width * (0.65 + rand(0.75))
      k.tri([at, y, 3636.154], [at, y - 0.09, 3636.154], [at + w, y, 3636.154], tint)
      k.tri([at + w, y, 3636.154], [at, y - 0.09, 3636.154], [at + w, y - 0.09, 3636.154], tint)
    }
  }
  k.box(-1315.68, 2.02, 3636.15, 5.3, 0.02, 0.017, 'aggregate:#baa582')
  k.box(-1314.15, 2.81, 3636.15, 2.25, 0.024, 0.017, 'aggregate:#bda989')
}

function* paint(k: Kit) {
  absolute(k, () => spillway(k))
  yield
  absolute(k, () => sluice(k))
  yield
  const rand = rng(8385417)
  absolute(k, () => {
    const leaves = foliage('#4c663b')
    for (const [x, z, w, h] of [
      [-1345.6, 3634, 5.6, 4.8],
      [-1341.4, 3631.7, 7, 4.6],
      [-1337.5, 3628.1, 7.3, 5.5],
      [-1334.1, 3626.1, 6, 3.7],
      [-1331.6, 3625.2, 6.5, 3.8],
      [-1328.2, 3624.7, 5.7, 2.7],
      [-1326.2, 3630.5, 4.1, 2.5],
      [-1325.9, 3633.2, 1.7, 1.2],
      [-1311.7, 3629.1, 4.1, 3.3],
      [-1308.5, 3625.2, 3.9, 3.5],
      ...Array.from({ length: 14 }, (_, i) => [
        -1331 + i * 1.9 + rand(0.75),
        3619 + rand(3),
        7.1 + rand(1.8),
        5.3 + rand(0.84),
      ]),
    ]) {
      leafyShrub(k, [x, k.ground(x, z) - 0.36, z], w, h, leaves, {
        size: Math.min(1.3, w * 0.22),
        seed: rand(6.28),
        cards: w > 6 ? 178 : 109,
      })
    }
  })
  yield
  // Small floating leaves collect on the still side above the spillway.
  absolute(k, () => {
    for (const [x, z] of [
      [-1327.8, 3642.4],
      [-1326.7, 3644],
      [-1331.1, 3641.7],
      [-1333.5, 3633.3],
    ]) {
      for (let i = 0; i < 29; i++) {
        const a = x + rand(4.8) - 2.4
        const b = z + rand(2.8) - 1.4
        for (let j = 0; j < 9; j++) {
          const u = a + rand(0.7),
            v = b + rand(0.6)
          const y = 2.501 + rand(0.012)
          const r = 0.03 + rand(0.08)
          const tint = j % 3 ? '#54682d' : '#90965a'
          k.tri([u - r, y, v], [u, y + 0.014, v + r], [u + r, y, v], tint)
          k.tri([u - r, y, v], [u + r, y, v], [u, y + 0.009, v - r], tint)
        }
      }
    }
  })
}

export default { paint } satisfies Place
