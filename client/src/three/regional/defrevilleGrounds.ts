import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { coat, dim, type Coat } from './homeFinish'
import { onMap, place, plots, type Villa } from './defrevillePlan'
import { thicket } from './ruralParts'

// Hedges, garden walls and fences round the corner villas. Their lines come from
// defrevillePlan.ts, which walkers and routes read too.

export type Grounds = {
  brick?: Coat
  coping?: string
  /** Leaves and core of the hedges, privet by default. */
  leaves?: string[]
  core?: string[]
  board?: string
  /** Shrubs in plan points: u, v, width and height. */
  shrubs?: { at: Vec2; wide: number; high: number; tint?: string; seed?: number }[]
}
const privet = ['#93ab62', '#7f9a52', '#a3b771', '#6d8846'],
  privetCore = ['#566f35', '#4e6630', '#5f783b']

/** Paint in the frame of a plot: X along the front, -Z into it. */
export function onPlot(k: Kit, villa: Villa, paint: () => void) {
  const { x, z, yaw } = place(villa)
  k.at(x, 0, z, yaw, paint)
}

export function grounds(k: Kit, villa: Villa, look: Grounds = {}) {
  if (k.scope === 'building') return
  const at = onMap(villa)
  const { brick = coat('gault:#c0b28c'), coping = 'brick:#a86a55', board = '#8b775f' } = look
  for (const { kind, line, high, deep } of plots[villa].boundaries) {
    if (kind === 'hedge') {
      thicket(
        k,
        line.map(([u, v]) => at(u, v)),
        deep + 0.12,
        high,
        { rough: 0.06, sprays: 13, size: 0.4, tints: look.leaves ?? privet, core: look.core ?? privetCore }
      )
      continue
    }
    onPlot(k, villa, () =>
      line.slice(1).forEach((b, i) => {
        const a = line[i]
        const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
          n = Math.max(1, Math.round(long / 2.4)),
          l = long / n
        for (let j = 0; j < n; j++) {
          const t = (j + 0.5) / n
          terrain(k, () =>
            k.at(
              a[0] + (b[0] - a[0]) * t,
              0,
              -(a[1] + (b[1] - a[1]) * t),
              Math.atan2(b[1] - a[1], b[0] - a[0]),
              () => {
                if (kind === 'wall') {
                  k.box(0, high / 2 - 0.1, 0, l, high + 0.12, deep - 0.03, brick.tint)
                  k.box(0, high - 0.02, 0, l, 0.075, deep + 0.03, coping)
                } else panels(k, l, high, board, j + i * 7, kind === 'boards')
              }
            )
          )
        }
        // Piers at the ends of a run.
        if (kind === 'wall')
          for (const [p, end] of [
            [a, i === 0],
            [b, i === line.length - 2],
          ] as const) {
            if (!end) continue
            terrain(k, () => {
              k.box(p[0], high / 2, -p[1], 0.36, high + 0.44, 0.36, brick.tint)
              k.box(p[0], high + 0.25, -p[1], 0.44, 0.09, 0.44, coping)
            })
          }
      })
    )
  }
  onPlot(k, villa, () => {
    for (const {
      at: [u, v],
      wide,
      high,
      tint = '#5d7440',
      seed = u * 3 + v,
    } of look.shrubs ?? [])
      rigid(k, k.ground(u, -v), () => leafyShrub(k, [u, 0, -v], wide, high, foliage(tint), { seed }))
  })
}

/** Upright boards on two rails between posts. */
function panels(k: Kit, l: number, high: number, tint: string, seed: number, low: boolean) {
  k.box(0, high / 2, -0.025, l, high - 0.06, 0.02, dim(tint, 0.72))
  const n = Math.max(2, Math.round(l / 0.145))
  for (let i = 0; i < n; i++)
    k.box(
      ((i + 0.5) / n - 0.5) * l,
      high / 2,
      i % 2 ? 0.006 : -0.004,
      l / n + 0.004,
      high - 0.05,
      0.022,
      dim(tint, [1, 0.93, 1.05, 0.97, 0.9][(i * 3 + seed) % 5])
    )
  k.box(0, high, 0, l, 0.045, 0.085, dim(tint, low ? 0.9 : 1.05))
  k.box(-l / 2, high / 2, -0.05, 0.1, high + 0.04, 0.1, dim(tint, 0.8))
  k.box(0, 0.08, 0.004, l, 0.16, 0.035, dim(tint, 0.85))
}

/** Street name on two short posts, as it stands at both corners of Humberstone Road and at Aylestone Road. */
export function streetName(k: Kit, u: number, v: number, turn: number, text: string, wide: number) {
  if (k.scope === 'building') return
  terrain(k, () =>
    k.at(u, 0, -v, turn, () => {
      for (const s of [-1, 1]) k.box(s * wide * 0.36, 0.42, -0.045, 0.06, 0.92, 0.05, '#2b2b2c')
      k.box(0, 0.76, 0, wide, 0.21, 0.03, '#e9e8e2')
      k.sign(0, 0.76, 0.017, wide - 0.02, 0.19, text, '#f1f0ea', '#1d1d1f', 0, {
        font: 'Georgia, serif',
        weight: 600,
        height: 0.66,
        border: false,
        pixelsPerMetre: 620,
        tracking: 0.05,
      })
    })
  )
}
