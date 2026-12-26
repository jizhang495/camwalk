import type { Vec2 } from '../../geo'
import type { PlacePlan } from './places'
import { frameAt } from './solidSpans'

// 12 to 24 Brunswick Terrace: metres from the north end of the front, then metres out to the street. The
// route planner reads the walls below, so this file holds no drawing code.
const a: Vec2 = [896.5, -555.1],
  b: Vec2 = [903.8, -516]
export const long = Math.hypot(b[0] - a[0], b[1] - a[1])
export const homes = 7
export const each = long / homes
export const at = frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))
/** From the front to the middle of the dwarf wall behind the pavement. The street is not parallel. */
export const out = (x: number) => 1.08 - (0.25 * x) / long
/** Centre of each front door from the left side of its house. */
export const door = 3.75
/** Ramped walls beside each party line, and dwarf walls with a gap before each door. */
export const fins = Array.from({ length: homes - 1 }, (_, i) => (i + 1) * each)
export const dwarfs: Vec2[] = Array.from({ length: homes }, (_, i): Vec2[] => [
  [i * each + (i ? 0.05 : 0.1), i * each + door - 0.62],
  [i * each + door + 0.62, (i + 1) * each - 0.05],
]).flat()
export const dwarfHigh = 0.72

type Solids = NonNullable<PlacePlan['solids']>
export const solids: Solids = fins.map((x, i): Solids[number] => [
  'fin-' + i,
  [at(x - 0.12, out(x) + 0.05), at(x + 0.12, out(x) + 0.05), at(x + 0.12, -0.05), at(x - 0.12, -0.05)],
  1.7,
])
export const walls: NonNullable<PlacePlan['walls']> = dwarfs.map(([l, r], i) => [
  'dwarf-' + i,
  [at(l, out(l)), at(r, out(r))],
  0.26,
  dwarfHigh,
])
