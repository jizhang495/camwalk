import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { clearPane } from '../blocks/norfolkJoinery'
import { lights, onFront, type Opening, type Site } from './gwydirParts'
import { paintBlockPlan } from './homeBlockPaint'
import { blockPlans } from './homeBlockPlan'

// Keep the fitted roof, returns, adjoining walls and collision outline from
// the street study. For a corner, draw the named sides in the coordinates
// of the first one. Only the close view needs holes into the display.
export function shopFront(
  k: Kit,
  site: Feature,
  edge: number | readonly [number, ...number[]],
  head: number,
  paint: (k: Kit, s: Site) => void
) {
  const plan = blockPlans.get(site.id)!
  if (plan.far) {
    paintBlockPlan(k, plan)
    return true
  }
  const edges = typeof edge === 'number' ? [edge] : edge
  const [main, ...rest] = plan.volumes
  const walls = main.walls.map((w) =>
    w.source.some((index) => edges.includes(index)) ? { ...w, foot: head, openings: [], patches: [] } : w
  )
  paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }, ...rest] })
  onFront(k, site, edges[0], (s) => paint(k, s))
  return true
}

// The central pair of leaves is closed between two fixed panes.
export function shopDoors(k: Kit, o: Opening, frame: string, transom?: number) {
  lights(k, o, { frame, parts: 4, glass: clearPane, transom })
  for (const s of [-1, 1]) {
    const x = o.x + s * 0.104
    for (const y of [0.916, 1.149]) k.box(x, o.low + y, 0.094 - o.deep, 0.026, 0.027, 0.091, frame)
    k.box(x, o.low + 1.032, 0.151 - o.deep, 0.034, 0.287, 0.032, 'metal:#b5b6ae')
  }
  k.box(o.x, o.low - 0.063, 0.009 - o.deep / 2, o.w + 0.044, 0.127, o.deep + 0.133, '#96938d')
}
