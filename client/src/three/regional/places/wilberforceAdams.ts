import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import type { Place } from '../placePainters'
import { hedge, lampColumn, pave, shrub, type P3 } from '../placeParts'
import { band, onWall, rails } from '../wilberforceParts'
import plan, { adams, junction } from './plans/wilberforceAdams'

// The west end of Adams Road: hedges, drives and trees of 9 to 18, up to the place `adamsRoad`.
//
// Seen: the hedges on both sides, the tall one round the corner, blossom before 9 and the
// white fence beside 10, in the views of 2008 to 2015 named in ../streets/w1210617017.ts and
// https://www.geograph.org.uk/photo/773747. The drives of 10 and 17 are in the same views.
// Measured: heights and places of the trees, height survey of 11 December 2019. A few in the
// front gardens stand up to 3 m further back, clear of the footway.
// The return of 11 and the posts outside it, Mr Ignavy, 9 April 2026:
// https://www.geograph.org.uk/photo/8297976. Keep the later Adams Road
// cycle works. The positions of the posts and the kinds of trees except
// the two giant redwoods are estimates.
const gravel = 'aggregate:#c2ad8a',
  tarmac = 'asphalt:#a9a6a0',
  under = -0.034

/** From the footway to the house: middle and width along the road, near and far edge, finish. */
const drives: [s: number, wide: number, near: number, far: number, finish: string][] = [
  [30.4, 5.4, 4.5, 17.5, gravel],
  [54.5, 5.6, 4.5, 17, gravel],
  [78.4, 5, 4.5, 13.8, tarmac],
  [60.5, 5.2, -4.5, -20.9, tarmac],
  [91.5, 5.2, -4.5, -30.6, tarmac],
  [129.1, 4.8, -4.5, -18.9, gravel],
  [178.5, 5.2, -4.5, -19.5, gravel],
]
/** Turning spaces: from and to along the road, near and far edge. */
const courts: [from: number, to: number, near: number, far: number, finish: string][] = [
  [23, 38, 11.6, 17.4, gravel],
  [94.1, 101.4, -24.6, -30.7, tarmac],
  [166, 175.9, -13, -18.4, gravel],
  // The drive goes on past 18 to the garages of 15, with a path to its door
  [138.4, 146, -66.6, -72, gravel],
  [138.4, 143.9, -72, -112.6, gravel],
  [118, 138.4, -81.4, -83.4, gravel],
  [116, 120, -83.4, -85.4, gravel],
]
const strip = (from: number, to: number, near: number, far: number): Vec2[] => [
  adams(from, near),
  adams(to, near),
  adams(to, far),
  adams(from, far),
]

// The lower limbs are exposed for the first few metres round the corner.
// Attach the forks and sprays to the actual rings of the clipped hedge.
function corner(k: Kit, line: Vec2[], height: number, depth: number) {
  const rand = rng(8297976)
  const { tints, light = 1 } = foliage('#93a94e')
  let run = 0
  hedge(k, line, height, depth, '#bed365', {
    profile: [
      [-0.31, 0, 0.61],
      [-0.44, 0.63, 1.27],
      [-0.5, 0.82, 1.37],
      [-0.43, 0.94, 1.24],
      [-0.23, 1, 1.08],
      [0.36, 1, 1],
      [0.5, 0.92, 0.98],
      [0.48, 0, 0.56],
    ],
    repeat: 2.35,
    variation: 1.25,
    tips(a, b) {
      const dx = b[0][0] - a[0][0],
        dz = b[0][2] - a[0][2],
        span = Math.hypot(dx, dz)
      const bare = run < 8
      run += span
      // Height runs from the foot of the screen (0) to the shoulder
      // (1) and crown (4), with the west face towards the road.
      function at(t: number, h: number, out: number): P3 {
        const j = Math.min(3, Math.floor(h))
        const axis = (i: number) => {
          const p = (n: number) => a[n][i] + (b[n][i] - a[n][i]) * t
          return p(j) + (p(j + 1) - p(j)) * (h - j)
        }
        return [axis(0) + (dz * out) / span, axis(1), axis(2) - (dx * out) / span]
      }
      // Fans of leaves overlap the exposed stems. Root each fan on the
      // surface and let individual shoots turn towards or across the walk.
      function fan(t: number, h: number, count: number) {
        const [x, y, z] = at(t, h, 0.016)
        const lean = (rand() - 0.5) * (h > 2 ? 1.6 : 3.9)
        const bright = light * (0.65 + rand(0.26) + 0.05 * h)
        for (let i = 0; i < count; i++) {
          const tilt = lean + rand(2.8) - 1.4,
            c = Math.cos(tilt),
            s = Math.sin(tilt),
            length = 0.15 + rand(0.15),
            reach = 0.33 + rand(0.37),
            twist = rand(0.48) - 0.24
          leafCard(
            k,
            (u, v) => {
              const along = (length * (0.29 * u * c + v * s)) / span
              const out = (length * (v * reach + u * twist)) / span
              return [x + dx * along + dz * out, y + length * (v * c - 0.29 * u * s), z + dz * along - dx * out]
            },
            tints[i % tints.length],
            [0.51 * bright, bright]
          )
        }
      }
      if (bare) {
        // Intermittent, tapering wood. The short fork and the long leader
        // disappear back into the screen at different heights.
        for (let t = rand(0.38); t < 1; t += (0.34 + rand(0.51)) / span) {
          const bark = rand() < 0.5 ? '#726249' : '#584a39'
          const side = (rand() < 0.5 ? -1 : 1) / span
          const u = t + (rand(0.31) - 0.155) / span
          const rise = 0.18 + rand(0.34)
          const fork = at(u, rise, 0.02 + rand(0.052))
          const bend = u + side * (0.06 + rand(0.21))
          const elbow = at(bend, rise + 0.1 + rand(0.13), 0.046)
          const v = bend + (rand(0.29) - 0.16) / span
          const high = rise + 0.31 + rand(0.27)
          const limb = at(v, high, 0.012 + rand(0.039))
          k.rod(...at(t, 0, 0.055), ...fork, 0.022 + rand(0.016), bark, 4)
          k.rod(...fork, ...elbow, 0.019, bark, 4)
          k.rod(...elbow, ...limb, 0.012, bark, 3)
          k.rod(...limb, ...at(v + side * rand(0.24), high + 0.39, -0.035), 0.007, bark, 3)
          const twig = at(u - side * rand(0.19), rise + 0.09 + rand(0.1), 0.03)
          k.rod(...fork, ...twig, 0.011, bark, 3)
          k.rod(...twig, ...at(u - side * rand(0.36), rise + 0.33, -0.02), 0.006, bark, 3)
          fan(v, high, 8 + rand(6))
        }
      }
      for (let i = 0; i < span * (bare ? 4 : 8); i++) fan(rand(), 0.18 + rand() ** 1.45 * 2.3, 5 + rand(5))
      // Small tufts rise above the rounded shoulder and break the trim line.
      for (let i = 0; i < span * 2.4; i++) fan(rand(), 2.68 + rand(1.18), 6 + rand(5))
    },
  })
}

const steel = 'metal:#a9b1b4'
// Triangular backs, with two horizontal channels clamped to the shaft.
// Only the outlines are known. Leave the unseen legends unspecified.
function plate(k: Kit, bottom: number, halfSpan = 0.386) {
  const triangle = (z: number, base: number, half: number, tint: string) =>
    k.tri([-half, base, z], [half, base, z], [0, base + (Math.abs(half) * 0.67) / halfSpan, z], tint)
  triangle(-0.076, bottom, halfSpan, 'enamel:#858e91')
  triangle(-0.09, bottom, -halfSpan, 'enamel:#ab3d35')
  triangle(-0.094, bottom + 0.041, -halfSpan * 0.81, 'enamel:#e3e4dc')
  for (const [rise, width] of [
    [0.105, 1.52 * halfSpan],
    [0.47, 0.48 * halfSpan],
  ]) {
    k.box(0, bottom + rise, -0.06, width, 0.032, 0.032, steel)
    k.cyl(0, bottom + rise, 0, 0.052, 0.052, 0.034, steel, 8)
  }
}

function posts(k: Kit) {
  const { lamp, gardenLamp, pole, nearSign, farSign } = junction
  const overRoad = -1.804
  lampColumn(k, ...gardenLamp, overRoad, 6.1, steel)
  function stand([x, z]: Vec2, yaw: number, draw: () => void) {
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, draw))
  }
  stand(lamp, overRoad, () => {
    // The short flat head and the flared lower sleeve are distinct
    // from the longer arm of the column behind the hedge.
    k.cyl(0, 0.5, 0, 0.072, 0.082, 1.24, steel, 10)
    k.cyl(0, 1.18, 0, 0.044, 0.072, 0.12, steel, 10)
    k.cyl(0, 2.77, 0, 0.037, 0.044, 3.06, steel, 10)
    k.cyl(0, 4.3, 0, 0.054, 0.054, 0.083, steel, 10)
    k.box(0, 4.302, 0.142, 0.073, 0.063, 0.3, steel)
    k.box(0, 4.29, 0.33, 0.151, 0.059, 0.26, steel)
    k.box(0, 4.252, 0.33, 0.12, 0.02, 0.23, '#d7d5ca')
    k.box(0, 3.142, -0.07, 0.18, 0.216, 0.028, 'enamel:#8a918e')
    for (const h of [3.06, 3.22]) k.cyl(0, h, 0, 0.06, 0.06, 0.02, steel, 8)
    plate(k, 3.29, 0.323)
  })
  stand(pole, 0, () => {
    k.cyl(0, 3.86, 0, 0.074, 0.11, 8, '#73614d', 8)
    k.cyl(0, 7.7, 0, 0.081, 0.081, 0.045, 'metal:#494940', 8)
  })
  for (const p of [nearSign, farSign]) {
    stand(p, -0.234, () => {
      k.cyl(0, 1.68, 0, 0.038, 0.038, 3.64, steel, 8)
      plate(k, 2.77)
    })
  }
}

const place: Place = {
  *paint(k) {
    posts(k)
    yield
    for (const [s, wide, near, far, finish] of drives)
      pave(k, strip(s - wide / 2, s + wide / 2, near, far), under, finish)
    yield
    for (const [from, to, near, far, finish] of courts)
      pave(k, strip(from, to, near, far), under - 0.004, finish)
    yield
    // The drive of 11 leaves Wilberforce Road and runs to the door on its west side.
    band(k, [adams(4.93, -26.8), adams(31.9, -29.4)], 4.6, under, tarmac)
    yield
    for (const [name, line, depth, height] of plan.walls) {
      if (name.startsWith('rails')) rails(k, line, height, '#e4e1d8')
      else if (name === 'tall-corner') corner(k, line, height, depth)
      else hedge(k, line, height, depth, name.startsWith('tall') ? '#55793f' : '#6a9150')
      yield
    }
    // Round stone arch over the door of 10
    onWall(k, 'w153051899', 1, () =>
      k.at(3.05, 0, 0, 0, () => {
        const stone = 'portland:#e9dfca'
        const dome = (r: number, z: number, tint: string) => {
          for (let i = 0; i < 10; i++) {
            const [a, b] = [i, i + 1].map((n) => (n / 10) * Math.PI)
            k.tri(
              [0, 2.66, z],
              [r * Math.cos(a), 2.66 + r * Math.sin(a), z],
              [r * Math.cos(b), 2.66 + r * Math.sin(b), z],
              tint
            )
          }
        }
        for (const s of [-1, 1]) k.box(s * 0.86, 1.35, 0.07, 0.26, 2.7, 0.16, stone)
        dome(1, 0.1, stone)
        dome(0.72, 0.13, '#d8cfbd')
        k.box(0, 2.7, 0.09, 2, 0.14, 0.18, stone)
      })
    )
    const greens = ['#5d7f45', '#6d8a4a', '#4f7140']
    for (const [s, r, size] of [
      [18.6, 15.8, 1.1],
      [24.4, 16.3, 1],
      [28.2, 16.3, 1.2],
      [20.4, 16.2, 0.8],
      [39.8, 15.4, 1],
      [47.6, 15.4, 0.9],
      [62.4, 12.2, 1],
      [70, 12, 0.8],
      [35.4, -18, 1],
      [43.4, -18.2, 0.9],
      [67.6, -18.8, 1.1],
      [71, -22, 0.9],
      [104, -28.8, 1],
      [123, -17.4, 0.9],
      [162.6, -16.6, 1.1],
      [164.4, -16.9, 0.8],
      [110, -83, 0.9],
      [126.6, -83.8, 0.9],
    ]) {
      shrub(k, ...adams(s, r), size, greens[Math.round(s) % 3])
      yield
    }
  },
}
export default place
