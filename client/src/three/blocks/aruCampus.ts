import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { onFront, type Site } from '../regional/gwydirParts'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans } from '../regional/homeBlockPlan'
import { sheet } from '../regional/homeFinish'

// Use the street study's complete outline for the clipped decks and party
// walls. A replacement façade still has its edge in the roof polygon.
export function facultyBlock(
  k: Kit,
  site: Feature,
  front: number,
  faces: number[],
  paint: (s: Site) => void,
  steps = false
) {
  const plan = blockPlans.get(site.id)!
  const [main, ...rest] = plan.volumes
  const walls = main.walls.map((w) =>
    (steps && w.kind === 'step') || w.source.some((i) => faces.includes(i))
      ? { ...w, stretches: [], openings: [], patches: [], bays: [] }
      : w
  )
  paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }, ...rest] })
  onFront(k, site, front, paint)
  return true
}

export const aluminium = 'metal:#41484d'

// Alternating panels within continuous mullions. The opaque spandrels sit
// slightly proud of the glass along the edge of each floor slab.
export function curtain(k: Kit, w: number, panes: number, from: number, to: number, base: number) {
  const pitch = w / panes
  const tones = ['#597582', '#74909a', '#65818a', '#425e68']
  for (let i = 0; i < panes; i++) {
    const x = i * pitch
    sheet(k, x, x + pitch, from, to, 0, 'glass:' + tones[(i * 3 + Math.floor(from)) % 4])
  }
  if (base < from) {
    sheet(k, 0, w, base, from, 0.024, 'metal:#67696a')
    sheet(k, 0, w, base, base + 0.055, 0.038, aluminium)
  }
  for (const y of [from, to]) k.box(w / 2, y, 0.036, w, 0.067, 0.08, aluminium)
  for (let i = 0; i <= panes; i++) k.box(i * pitch, (base + to) / 2, 0.05, 0.071, to - base, 0.104, aluminium)
}
