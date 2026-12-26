import type { Vec2 } from '../../geo'
import { sashWindow } from '../blocks/sashWindow'
import type { Kit } from '../kit'
import { dim, panel, type Coat } from './homeFinish'
import { door } from './perneHouses'
import { wall, type Bed, type Plane } from './planBlocks'

// Openings and walls for plain brick buildings without a photograph: low ranges
// in yards which nobody can see from a street, and the small house at 1 Montague
// Road, whose gable faces the road. Each wall takes a short list of openings:
// [kind, middle, width, foot, height].
export type Gap = [kind: 'sash' | 'glass' | 'boards' | 'door', x: number, w: number, low: number, h: number]
export type Look = { brick: Coat; frame: string; paint: string; sill: string }

function fill(k: Kit, [kind, x, w, low, h]: Gap, { frame, paint, sill }: Look) {
  const y = low + h / 2
  if (kind === 'sash') sashWindow(k, x, y, -0.12, w, h, 1, frame)
  else if (kind === 'door') door(k, x, low, w, h, -0.12, { paint, frame, glass: [1.05, 1.8] })
  else if (kind === 'glass') {
    const n = Math.max(1, Math.round(w / 1.15))
    k.box(x, y, -0.11, w, h, 0.03, 'glass:#414e58')
    for (let i = 0; i <= n; i++) k.box(x + (i / n - 0.5) * (w - 0.07), y, -0.07, 0.07, h, 0.07, frame)
    for (const s of [-1, 1]) k.box(x, y + s * (h / 2 - 0.04), -0.068, w, 0.08, 0.068, frame)
  } else {
    // Two leaves of upright boards under a head beam, on strap hinges.
    const n = Math.round(w / 0.16)
    for (let i = 0; i < n; i++)
      k.box(x + ((i + 0.5) / n - 0.5) * w, y, -0.09, w / n - 0.012, h, 0.04, dim(paint, [1, 0.93, 1.05][i % 3]))
    k.box(x, y, -0.115, w, h, 0.02, dim(paint, 0.55))
    if (w > 1.5) k.box(x, y, -0.062, 0.05, h, 0.02, dim(paint, 0.8))
    for (const s of w > 1.5 ? [-1, 1] : [-1])
      for (const t of [0.2, 0.8])
        k.box(x + s * (w / 2 - w * 0.18), low + h * t, -0.062, w * 0.34, 0.05, 0.02, '#2c2c2b')
  }
  if (low > 0.3) k.box(x, low - 0.05, 0.01, w + 0.16, 0.1, 0.22, sill)
}
/** One wall with its openings, a flat arch over each. */
export function range(
  bed: Bed,
  p: Vec2,
  q: Vec2,
  under: Plane[] | number,
  look: Look,
  gaps: Gap[] = [],
  foot?: number
) {
  wall(bed, p, q, {
    brick: look.brick,
    under,
    foot,
    openings: gaps.map(([, x, w, low, h]) => ({ x, w, low, top: low + h, deep: 0.12 })),
    detail: () => {
      for (const gap of gaps) {
        const [, x, w, low, h] = gap
        fill(bed.k, gap, look)
        if (w < 1.5)
          panel(bed.k, x - w / 2 - 0.1, x + w / 2 + 0.1, low + h, low + h + 0.22, 0.007, {
            ...look.brick,
            gain: look.brick.gain * 1.12,
          })
        else bed.k.box(x, low + h + 0.09, 0.005, w + 0.3, 0.18, 0.04, dim(look.sill, 0.86))
      }
    },
  })
}
