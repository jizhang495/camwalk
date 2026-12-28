import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, halfRound, lining, planes, rect, sides } from './bridgeLaneParts'
import { coat } from './homeFinish'
import { plate } from './magdaleneRiver'
import { bay, casements, doorRing, trim } from './portugalDoors'
import type { Bay } from './portugalPlan'
import { outline } from './quaysideParts'

// Hythe House, 21 to 22A Portugal Place: a terrace of the early C20 in orange-red
// brick with white roughcast bays, round-arched doors and a steep tiled roof
// that is cut off flat. Heights follow the 2022 lidar surface.
// https://www.greatercambridgeplanning.org/media/1533/historic-core-appraisal-2016-portugal-place.pdf
// The map on p. 2 and schedule on p. 3 identify all three pebble-dashed houses.
// https://www.geograph.org.uk/photo/1012119 (Sebastian Ballard, 11 October 2008)
// Nos. 22 and 21 seen past No. 23. Sun on the panels makes the precise white an estimate.
export const brick = 'brick:#dba987',
  tile = 'slate:#c9745c',
  leadFlat = 'metal:#8b9196',
  roughcast = coat('dash:#eeebe2'),
  eaves = 5.95,
  crown = 8.6,
  /** Depth of the edge of the flat roof, and the reach of the eaves. */
  edge = 1.2,
  over = 0.38
/** Height of the front slope where it crosses the wall. */
export const plateTop = eaves + ((crown - eaves) * over) / (edge + over)

/** The front of one house: bay with a dormer over it, and an arched door under a small casement. */
export function hytheFront(
  k: Kit,
  { w, base, b, door, paint, sill = 0.95 }: { w: number; base: number; b: Bay; door: number; paint: string; sill?: number }
) {
  const floor = 0.16,
    o = { x: door, floor, spring: 1.86, w: 1.04, paint },
    upper = { x: door, sill: 4.05, w: 1.12, h: 1.5 }
  plate(k, rect(0, base, w, eaves), [doorRing(o), outline(upper)], brick)
  // Three rings of brick on end round the arch, each a little proud of the last.
  lining(k, doorRing(o), 0, -0.42, brick)
  halfRound(k, o.x, o.spring, o.w / 2, 0.23, 'brick:#efb79a')
  halfRound(k, o.x, o.spring, o.w / 2 + 0.23, 0.09, 'brick:#c98f74', 0.05)
  panelled(k, o.x, floor, o.w, o.spring, paint)
  k.box(o.x, floor - 0.06, 0.06, 1.3, 0.14, 0.72, 'stone:#a9a08e')
  // Two casements over a raised apron.
  lining(k, outline(upper), 0, -0.09, trim)
  casements(k, door, upper.sill, upper.w, upper.h, 2, -0.07)
  k.box(door, upper.sill - 0.04, 0.05, upper.w + 0.18, 0.08, 0.2, 'brick:#d39a80')
  k.box(door, upper.sill - 0.42, 0.02, upper.w + 0.02, 0.62, 0.05, 'brick:#dba68c')
  bay(
    k,
    b,
    [base, eaves - 0.12],
    [
      { sill, h: 1.75, cheek: 0.52, pane: 1.24, casement: 3 },
      { sill: 4.05, h: 1.5, cheek: 0.52, pane: 1.24, casement: 3 },
    ],
    { tint: roughcast, cap: tile }
  )
  // White cove under the tiles.
  k.box(w / 2, eaves - 0.05, over / 2, w, 0.08, over, trim)
  k.box(w / 2, eaves - 0.17, over * 0.24, w, 0.18, over * 0.48, trim)
  k.box(w / 2, eaves + 0.02, over + 0.03, w, 0.1, 0.11, '#2a2c2b')
  dormer(k, b.x)
}

function panelled(k: Kit, x: number, floor: number, w: number, spring: number, paint: string) {
  const z = -0.42,
    r = w / 2,
    h = spring - floor
  k.box(x, floor + h / 2, z, w, h, 0.05, paint)
  const n = 10
  for (let i = 0; i < n; i++) {
    const [a, c] = [i, i + 1].map((j): Vec2 => [r * Math.cos((Math.PI * j) / n), r * Math.sin((Math.PI * j) / n)])
    k.tri([x, spring, z + 0.02], [x + a[0], spring + a[1], z + 0.02], [x + c[0], spring + c[1], z + 0.02], paint)
  }
  for (const s of sides) {
    k.box(x + s * (r - 0.04), floor + h / 2, z + 0.04, 0.08, h, 0.08, paint)
    k.box(x + s * 0.21, floor + 0.55, z + 0.035, 0.32, 0.62, 0.02, paint)
  }
  // Two small lights at the head of the door.
  for (const s of sides) k.box(x + s * 0.2, spring - 0.12, z + 0.032, 0.3, 0.5, 0.016, 'glass:#39434d')
  k.box(x, floor + 1.02, z + 0.04, 0.24, 0.05, 0.02, 'metal:#b3935a')
  k.ball(x + 0.36, floor + 0.98, z + 0.06, 0.03, 0.03, 0.03, 'metal:#b3935a')
}

/** Broad dormer of three casements with tiled cheeks and a flat lead roof. */
export function dormer(k: Kit, x: number, w = 1.95) {
  const [y, h, z, deep] = [6.62, 1.32, 0.02, 1.25]
  k.box(x, y + h / 2, z - deep / 2, w, h, deep, 'slate:#b96a54')
  k.box(x, y + h / 2, z + 0.02, w - 0.04, h, 0.05, trim)
  casements(k, x, y + 0.08, w - 0.16, h - 0.2, 3, z + 0.055)
  k.box(x, y + h + 0.05, z - deep / 2 + 0.12, w + 0.34, 0.1, deep + 0.3, trim)
  k.box(x, y + h + 0.115, z - deep / 2 + 0.12, w + 0.36, 0.035, deep + 0.32, leadFlat)
}

/** Front slope of tiles from the eaves to the flat roof. */
export const slope = (k: Kit, l: number, r: number) =>
  planes(k, [[at(l, eaves, -over), at(r, eaves, -over), at(r, crown, edge), at(l, crown, edge)]], tile)
