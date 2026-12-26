import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { yawOf } from '../streetPlan'
import {
  beside,
  hedges,
  kerbside,
  limes,
  pergola,
  piers,
  plot,
  railHeight,
  rails,
  rangeHeight,
  ranges,
  shrubs,
} from './beaufortPlan'
import { band, buff, dark, engineering } from './beaufortParts'
import { hedge, pave, shrub } from './placeParts'

// Ground and planting between Beaufort Place and Richmond Terrace, from the photographs named in the
// site record. Every figure that people have to walk round stands in beaufortPlan.ts.
const soil = 'matte:#584c3c',
  bricks = 'pavers:#b4b8a6',
  grey = 'matte:#8b857a',
  bark = '#6a6156',
  black = 'enamel:#1f2021'

/** Lime cut back to its knuckles each winter, with this year's shoots. */
function lime(k: Kit, [t, o]: [number, number], seed: number) {
  const [x, z] = beside(t, o)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, seed * 1.7, () => {
      const fork = 2.05 + 0.15 * Math.sin(seed)
      k.rod(0, -0.2, 0, 0.05, fork, 0.03, 0.125, bark, 8)
      k.cyl(0, 0.1, 0, 0.13, 0.2, 0.4, bark, 8)
      for (let i = 0; i < 5; i++) {
        const a = i * 1.257 + 0.3 * Math.sin(seed + i),
          reach = 0.62 + 0.22 * Math.sin(seed * 2 + i * 1.9),
          high = fork + 0.8 + 0.3 * Math.cos(i * 2.4 + seed)
        const [u, v] = [reach * Math.cos(a), reach * Math.sin(a)]
        k.rod(0.05, fork - 0.08, 0.03, u * 0.7, fork + 0.35, v * 0.7, 0.075, bark, 6)
        k.rod(u * 0.7, fork + 0.35, v * 0.7, u, high, v, 0.055, bark, 6)
        k.ball(u, high, v, 0.12, 0.13, 0.12, bark)
        leafyShrub(k, [u, high - 0.12, v], 1.15, 1.15, foliage('#5f8040'), {
          seed: seed + i,
          sides: 4,
          size: 0.36,
          cards: 44,
        })
      }
    })
  )
}

/** Brick pier and dark coping of the pergola, and the open timbers across it. */
function entrancePergola(k: Kit) {
  const { t, near, far, half, pier, height } = pergola
  const [a, b] = [beside(t, near), beside(t, far)]
  const [x, z] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
    long = far - near
  for (const [u, o] of piers) {
    const [px, pz] = beside(u, o)
    rigid(k, k.ground(px, pz), () =>
      k.at(px, 0, pz, yawOf(a, b), () => {
        k.box(0, height / 2 - 0.15, 0, pier, height + 0.1, pier, buff)
        k.box(0, height - 0.05, 0, pier + 0.04, 0.1, pier + 0.04, engineering)
      })
    )
  }
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(a, b), () => {
      for (const s of [-1, 1]) k.box(0, height + 0.12, s * half, long + 1.9, 0.2, 0.09, grey)
      const n = 11
      for (let i = 0; i < n; i++)
        k.box((long + 1.5) * (i / (n - 1) - 0.5), height + 0.24, 0, 0.07, 0.16, half * 2 + 0.9, grey)
    })
  )
}

/** Low range behind a brick garden wall: dark coping, a trellis on the street side and timbers on top. */
function range(k: Kit, { t, u, near, far }: (typeof ranges)[number], seed: number) {
  const high = rangeHeight,
    n = 5
  for (let i = 0; i < n; i++) {
    // Level lengths, so that the wall can follow the ground.
    const [from, to] = [t + ((u - t) * i) / n, t + ((u - t) * (i + 1)) / n]
    const [a, b] = [beside(from, near), beside(to, near)],
      [x, z] = beside((from + to) / 2, (near + far) / 2)
    const w = to - from,
      d = far - near
    rigid(k, k.ground(...beside((from + to) / 2, near)), () =>
      // Local X runs north along the wall and +Z faces the street.
      k.at(x, 0, z, yawOf(a, b), () => {
        k.box(0, high / 2 - 0.2, 0, w, high + 0.1, d, buff)
        for (const s of [-1, 1]) {
          k.box(0, high - 0.2, s * (d / 2 - 0.1), w, 0.1, 0.23, engineering)
          k.box(0, high - 0.06, s * (d / 2 - 0.13), w, 0.12, 0.36, engineering)
        }
        for (const e of [-1, 1])
          if (i === (e < 0 ? 0 : n - 1)) k.box(e * (w / 2 - 0.13), high - 0.055, 0, 0.36, 0.12, d, engineering)
        k.box(0, high - 0.13, 0, w, 0.06, d - 0.4, 'matte:#4a4a3f')
        // Timbers over the range, on short posts.
        for (const s of [-1, 1]) k.box(0, high + 0.34, s * (d / 2 - 0.16), w + 0.02, 0.17, 0.1, grey)
        for (let j = 0; j < 3; j++) {
          const v = w * ((j + 0.5) / 3 - 0.5)
          k.box(v, high + 0.47, 0, 0.08, 0.14, d + 0.5, grey)
          for (const s of [-1, 1]) k.box(v, high + 0.13, s * (d / 2 - 0.16), 0.09, 0.3, 0.09, grey)
        }
        for (let j = 0; j < 2; j++)
          leafyShrub(
            k,
            [w * (j - 0.5) * 0.5, high - 0.15, 0.6 * Math.sin(seed + i + j * 2)],
            2.1,
            0.75,
            foliage('#5b7a3c'),
            {
              seed: i + j + seed,
              size: 0.42,
              cards: 46,
            }
          )
        // Diamond trellis on the brick.
        if (i % 2 === seed % 2) {
          const wide = Math.min(2.6, w - 0.6),
            rise = 1.2,
            y = 1.22,
            front = d / 2 + 0.035
          const steps = Math.round((wide + rise) / 0.26)
          for (const s of [-1, 1])
            for (let j = 1; j < steps; j++) {
              const c = -(wide + rise) / 2 + j * 0.26
              // Clip each lath to the panel.
              const lo = Math.max(-rise / 2, -wide / 2 - c),
                hi = Math.min(rise / 2, wide / 2 - c)
              if (hi - lo < 0.05) continue
              const mid = (lo + hi) / 2
              k.box(
                s * (c + mid),
                y + mid,
                front + s * 0.006,
                (hi - lo) * Math.SQRT2,
                0.022,
                0.012,
                dark,
                0,
                0,
                (s * Math.PI) / 4
              )
            }
          for (const s of [-1, 1]) {
            k.box(0, y + (s * rise) / 2, front, wide + 0.04, 0.04, 0.035, dark)
            k.box((s * wide) / 2, y, front, 0.04, rise, 0.035, dark)
          }
        }
      })
    )
  }
}

const inside = (from: number, to: number) => (t: number) => t >= from && t < to
/** Everything between two distances along the street. Each block paints the ground in front of it. */
export function beaufortGarden(
  k: Kit,
  from: number,
  to: number,
  ground: { grass: Vec2[][]; paving: Vec2[][]; beds: Vec2[][] }
) {
  if (k.scope !== 'district') return
  const here = inside(from, to)
  for (const ring of ground.grass) pave(k, ring, 0.014, 'grass:#8ea35f')
  for (const ring of ground.paving) pave(k, ring, 0.026, bricks)
  for (const ring of ground.beds) pave(k, ring, 0.038, soil)
  if (here(pergola.t)) entrancePergola(k)
  ranges.forEach((r, i) => here(r.t) && range(k, r, i))
  for (const { t, u, o, height, depth } of hedges)
    if (here(t)) hedge(k, [beside(t, o), beside((t + u) / 2, o), beside(u, o)], height, depth, '#55733a')
  for (const { t, u, o } of rails) {
    if (!here(t)) continue
    const n = Math.max(1, Math.round((u - t) / 1.25))
    for (let i = 0; i < n; i++) {
      const [a, b] = [beside(t + ((u - t) * i) / n, o), beside(t + ((u - t) * (i + 1)) / n, o)]
      terrain(k, () => {
        for (const [x, z] of i ? [b] : [a, b]) k.box(x, railHeight / 2, z, 0.09, railHeight + 0.1, 0.09, black)
        k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () =>
          k.box(0, 0.4, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), 0.05, 0.04, black)
        )
      })
    }
  }
  limes.forEach((p, i) => here(p[0]) && lime(k, p, i))
  for (const [i, [t, o, , h]] of shrubs.entries())
    if (here(t)) shrub(k, ...beside(t, o), h, ['#4f6f3a', '#6f8a4a', '#5c6f52'][i % 3])
  // Kerb of small bricks behind the pavement.
  terrain(k, () => {
    for (const { t, u } of rails) {
      if (!here(t)) continue
      const [a, b] = [beside(t, kerbside), beside(u, kerbside)]
      k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => k.box(0, 0.04, 0, u - t, 0.1, 0.1, band))
    }
  })
}
export { plot }
