import { terrainHeight } from '@camwalk/shared'
import { clearance, radius } from '../three/motor'
import { onRailwayBelowDeck } from '../three/regional/railBoundary'
import { onWater, regionalCrossing, streetClear } from '../three/streetPlan'
import { regionalFloor } from '../three/walkHeight'
import type { Vec2 } from './index'
import { region } from './region'

const room = radius + clearance
let junctions: Vec2[] | undefined

// Only collect shared ground nodes on the first query beside a bridge rail.
function serviceJunctions() {
  const seen = new Map<string, string>()
  const shared: Vec2[] = []
  for (const { id, tags, points } of region.roads) {
    if (tags.highway !== 'service' || tags.bridge || tags.foot === 'no' || /^(private|no)$/.test(tags.access))
      continue
    for (const p of points) {
      if (regionalFloor(...p) === undefined || regionalFloor(...p, terrainHeight(...p)) !== undefined) continue
      const key = p.join()
      const previous = seen.get(key)
      if (previous && previous !== id) shared.push(p)
      else seen.set(key, id)
    }
  }
  return shared
}

// The junction of w1217506774 and w614575985 projects 13 cm inside
// Carter Bridge's rail. There is space for a walker at the pin only
// below it. Preserve the deck for a walk along it or a pin farther in.
export function servicePinLevel(pin: Vec2, other?: Vec2, feet?: number) {
  const [x, z] = pin
  if (regionalFloor(x, z) === undefined || !regionalCrossing(x, z, 0) || regionalCrossing(x, z, -room)) return
  if (other && regionalFloor(...other, feet) !== undefined) return
  if (!(junctions ??= serviceJunctions()).some(([u, v]) => Math.hypot(x - u, z - v) < room)) return
  // Use the grid's ground datum and allow for its 8 cm pavement margin.
  // This is a level hint. The ordinary grid still has to find a route.
  const level = terrainHeight(x, z)
  if (regionalFloor(x, z, level + 0.08) !== undefined || onRailwayBelowDeck(x, z, room) || onWater(x, z, room))
    return
  if (streetClear(x, z, room, false, level)) return level
}
