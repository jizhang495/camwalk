import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { arcadeFloor, arcadeFrontLevel, arcadeRear, arcadeSoffit, hallPoint } from '../arcadePlan'
import { buildingLevel } from '../foundations'
import { length, yawOf } from '../roadPlan'
import { church, fisher, link, north, petty } from './plan'

// Left to right from the street. The four thresholds all belong to
// w40937938, including the north lift lobby of the Grand Arcade.
function opening(left: Vec2, right: Vec2, level?: number) {
  const a = hallPoint(...left),
    b = hallPoint(...right)
  const x = (a[0] + b[0]) / 2,
    z = (a[1] + b[1]) / 2
  const yaw = yawOf(a, b)
  return { x, z, yaw, w: length(a, b), y: level ?? terrainHeight(x, z), c: Math.cos(yaw), s: Math.sin(yaw) }
}
const pettyCury = opening(petty[3], petty[2])
const churchWalk = opening(church[3], church[2])
// Carry the recess past the right pier to the shop corner at 269.39, -101.69.
const corner: Vec2 = [106.19, 50.955]
const lionFisher = opening(fisher[4], fisher[3])
const arcadeFisher = opening(north[4], north[3])
// The opening under the louvres is wider than the dogleg behind it.
// Vertices 8 to 5 of w40937938 also include the recessed brick return.
const liftSide: Vec2 = [93.67, 128.645]
const bikeSide: Vec2 = [86.73, 128.695]
const louvres = opening(liftSide, bikeSide, lionFisher.y)
const street = [pettyCury, opening(church[3], corner, churchWalk.y), louvres, arcadeFisher]
export const gates = { pettyCury, churchWalk, arcadeFisher, lionFisher }
export const streetHead = 3.7
export const fisherScreen = { ...louvres, middle: (liftSide[0] + bikeSide[0]) / 2 }
export const churchWindow = opening([church[2][0] + 0.43, 50.87], corner, churchWalk.y)
const passages = [
  ...street,
  // Two openings pass through both copies of the party wall.
  opening(link[0], link[1], arcadeFloor),
  opening([74, north[4][1]], [74, north[3][1]], arcadeFloor),
]

// Project each short survey edge onto the opening. Keep the wall down
// to ground level outside the jambs, even at a slight change of bearing.
function overlap({ x, z, c, s, w }: ReturnType<typeof opening>, a: Vec2, b: Vec2) {
  const depth = ([u, v]: Vec2) => (u - x) * s + (v - z) * c
  // The party line runs up to 1.1 m beyond the start of the link.
  if (Math.abs(depth(a)) > 1.2 || Math.abs(depth(b)) > 1.2) return
  const along = ([u, v]: Vec2) => (u - x) * c - (v - z) * s
  const start = along(a),
    run = along(b) - start
  if (Math.abs(run) < 0.01) return
  const half = w / 2 + 0.04 // allow for the overlapping masonry ends
  const left = (-half - start) / run,
    right = (half - start) / run
  const lo = Math.max(0, Math.min(left, right)),
    hi = Math.min(1, Math.max(left, right))
  if (lo < hi) return { lo, hi }
}

// Architecture extends the wall 8 cm below its nominal base. Set the
// underside in world metres before taking off each building's own datum.
export function arcadeWallSegments(
  id: string,
  a: Vec2,
  b: Vec2,
  visit: (a: Vec2, b: Vec2, base: number) => void
) {
  if (id === 'w273015950' && arcadeRear(a, b))
    return visit(a, b, arcadeFrontLevel() + arcadeSoffit - buildingLevel(id) + 0.08)
  for (const entry of passages) {
    const cut = overlap(entry, a, b)
    if (!cut) continue
    const point = (t: number): Vec2 => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
    const from = point(cut.lo),
      to = point(cut.hi)
    if (cut.lo > 0) visit(a, from, 0)
    visit(from, to, entry.y + streetHead - buildingLevel(id) + 0.08)
    if (cut.hi < 1) visit(to, b, 0)
    return
  }
  visit(a, b, 0)
}

// Generic windows are fitted to longer, merged edges than the masonry.
// Suppress them here too. The independent Petty Cury shops stop at the piers.
export function portalFace(a: Vec2, b: Vec2) {
  return street.some((entry) => overlap(entry, a, b))
}
