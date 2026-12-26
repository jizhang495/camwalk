import type { Feature, Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { lodgeHedges, lodgeShrubs } from './matthewsPlantingPlan'
import { hedge } from './placeParts'

/** Hedges and shrubs before an entrance block or round a pavilion of St Matthew's Gardens. */
export function lodgePlanting(k: Kit, { id }: Feature) {
  for (const { line, height, depth, tint } of lodgeHedges[id] ?? []) hedge(k, line, height, depth, tint)
  // Bare soil under each shrub. The patches of a bed run together.
  terrain(k, () => {
    for (const [x, z, width] of lodgeShrubs[id] ?? []) {
      const r = width / 2 + 0.12
      const ring = Array.from(
        { length: 8 },
        (_, i): Vec2 => [x + r * Math.cos((i * Math.PI) / 4), z - r * Math.sin((i * Math.PI) / 4)]
      )
      k.convexGround(ring, -0.004, 'aggregate:#6d5a48')
    }
  })
  lodgeShrubs[id]?.forEach(([x, z, width, height, tint], i) =>
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.02, z], width, height, foliage(tint), { seed: i * 1.9 + x })
    )
  )
}
