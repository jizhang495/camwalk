import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { homePlans, toWorld, type HomePlan } from './homePlan'
import { pave, shrub } from './placeParts'
import { studies } from './streetStudies'

// Low plants, gravel and paving in the front gardens of a street, between the garden
// walls of the homes and their bays. Doors and gates stay clear.

/** Metres along the front from its left end, metres in front of it (negative), size and leaves. */
export type Plant = [along: number, out: number, size: number, tint: string]
const greens = ['#5d7f45', '#4f7038', '#6f8a45', '#7f9061', '#8c9a55', '#55703d', '#87804a']
const flowers = ['#b5788c', '#b3ab48', '#a35d4f', '#8d7fa8', '#d3cbb8']
const covers = [
  'aggregate:#b9ab92',
  'aggregate:#a89f8f',
  'flags:#a8a59c',
  undefined,
  'aggregate:#c2b59d',
  undefined,
]

/** Homes of a street file, in its order. */
export const homesOf = (way: string) =>
  studies.get(way)!.homes!.flatMap((row) => row.homes.flatMap(([id]) => homePlans.get(id) ?? []))

/** Stretches of a front garden behind its wall, clear of the gates. */
function beds(p: HomePlan) {
  return (p.garden?.items ?? []).flatMap(({ kind, a, b }) => {
    if (kind === 'hedge' || kind === 'bins' || Math.abs(b[1] - a[1]) > 0.7 || Math.max(a[1], b[1]) > -1.5)
      return []
    const from = Math.max(0.1, a[0]) + 0.12,
      to = Math.min(p.wide - 0.1, b[0]) - 0.12
    return to - from > 1 ? [{ from, to, wall: Math.max(a[1], b[1]) + (kind === 'privet' ? 0.45 : 0.16) }] : []
  })
}
/** `seen` holds the plants of the homes which photographs show. The others take a mix of low shrubs. */
export function* frontGardens(k: Kit, homes: HomePlan[], seen = new Map<string, Plant[]>()) {
  for (const p of homes) {
    const known = seen.get(p.id),
      n = (p.seed >>> 3) % 997,
      bin = p.garden?.items.find((e) => e.kind === 'bins')
    for (const { from, to, wall } of beds(p)) {
      const cover = covers[n % covers.length]
      const corners: Vec2[] = [
        [from, wall],
        [to, wall],
        [to, -0.02],
        [from, -0.02],
      ]
      if (cover)
        pave(
          k,
          corners.map((at) => toWorld(p.frame, at)),
          -0.024,
          cover
        )
      if (known) continue
      const count = Math.round((to - from) / 1.25)
      for (let j = 0; j < count; j++) {
        const m = n + j * 7,
          u = from + ((j + 0.5) * (to - from)) / count
        if (m % 5 === 0 || (bin && u > bin.a[0] - 0.6 && u < bin.b[0] + 0.6)) continue
        // Smaller plants where the wall stands close to the bay.
        const size = Math.min(0.75 + (m % 4) * 0.16, (-0.8 - wall) * 0.95)
        if (size < 0.4) continue
        shrub(
          k,
          ...toWorld(p.frame, [u, wall + 0.12 + size * 0.42]),
          size,
          m % 4 === 1 ? flowers[m % flowers.length] : greens[m % greens.length]
        )
      }
    }
    for (const [u, v, size, tint] of known ?? []) shrub(k, ...toWorld(p.frame, [u, v]), size, tint)
    yield
  }
}
