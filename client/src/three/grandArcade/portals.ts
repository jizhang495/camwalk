import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import {
  arcadeFloor,
  arcadeFrontLevel,
  arcadeRear,
  arcadeSoffit,
  bridgeStart,
  hallEnd,
  hallPoint,
} from '../arcadePlan'
import { buildingLevel } from '../foundations'
import { length, yawOf } from '../roadPlan'
import { jlStreetEntrances, jlStreetRing } from './jlStreetPlan'
import { first } from './levels'
import { church, fisher, link, north, petty } from './plan'

export const streetHead = 3.7
export const bridgeHead = 14.8
export const gallerySill = first - 0.03 // buried in the slab

// Left to right from the street. The four thresholds all belong to
// w40937938, including the north lift lobby of the Grand Arcade.
function opening(left: Vec2, right: Vec2, level?: number, head = streetHead, sill = 0) {
  const a = hallPoint(...left),
    b = hallPoint(...right)
  const x = (a[0] + b[0]) / 2,
    z = (a[1] + b[1]) / 2
  const yaw = yawOf(a, b)
  return {
    x,
    z,
    yaw,
    w: length(a, b),
    y: level ?? terrainHeight(x, z),
    c: Math.cos(yaw),
    s: Math.sin(yaw),
    head,
    sill,
  }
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
export const fisherScreen = { ...louvres, middle: (liftSide[0] + bikeSide[0]) / 2 }
export const churchWindow = opening([church[2][0] + 0.43, 50.87], corner, churchWalk.y)
const [downing] = jlStreetEntrances
const [downingLeft, downingRight] = jlStreetRing(downing)
const passages = [
  // Cut both copies of each party wall. The first floor links are wider
  // than the openings below them, so fit the heads above the galleries first.
  opening([-5.9, bridgeStart], [-5.9, hallEnd], arcadeFloor, bridgeHead, gallerySill),
  opening([72.5, 87.85], [72.5, 105.55], arcadeFloor, 8.72, gallerySill),
  // John Lewis ground floor vestibule crosses the skewed rear wall
  // between x = -18.8 and -12.5. Allow for its 210 mm masonry returns.
  opening([-18.9, 69.84], [-12.4, 71.85], arcadeFloor, 4.8),
  // The second street entrance passes through the retained house at
  // 25 St Andrew's Street and meets the store at its rear party wall.
  opening(downingLeft, downingRight, arcadeFloor + downing.base, downing.head),
  opening([-51.95, 11.36], [-45.95, 11.6], arcadeFloor, 4.8),
  ...street,
  opening(link[0], link[1], arcadeFloor),
  opening([74, north[4][1]], [74, north[3][1]], arcadeFloor),
]

// Project each short survey edge onto the opening. Keep the wall down
// to ground level outside the jambs, even at a slight change of bearing.
function overlap({ x, z, c, s, w, sill }: ReturnType<typeof opening>, a: Vec2, b: Vec2) {
  const depth = ([u, v]: Vec2) => (u - x) * s + (v - z) * c
  // The party line runs up to 1.1 m beyond the start of the link.
  if (Math.abs(depth(a)) > 1.2 || Math.abs(depth(b)) > 1.2) return
  const along = ([u, v]: Vec2) => (u - x) * c - (v - z) * s
  const start = along(a),
    run = along(b) - start
  if (Math.abs(run) < 0.01) return
  const half = w / 2 + (sill ? 0.1 : 0.04) // angled returns and overlapping masonry ends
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
  visit: (a: Vec2, b: Vec2, base: number, top?: number) => void
) {
  if (id === 'w273015950' && arcadeRear(a, b))
    return visit(a, b, arcadeFrontLevel() + arcadeSoffit - buildingLevel(id) + 0.08)
  let top: number | undefined
  for (const entry of passages) {
    const cut = overlap(entry, a, b)
    if (!cut) continue
    const point = (t: number): Vec2 => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
    const from = point(cut.lo),
      to = point(cut.hi)
    const floor = entry.y - buildingLevel(id)
    if (cut.lo > 0) visit(a, from, 0, top)
    visit(from, to, floor + entry.head + 0.08, top)
    if (cut.hi < 1) visit(to, b, 0, top)
    if (!entry.sill) return
    // There may be a narrower passage through the remaining wall below.
    a = from
    b = to
    top = floor + entry.sill
  }
  visit(a, b, 0, top)
}

// Generic windows are fitted to longer, merged edges than the masonry.
// Suppress them here too. The independent Petty Cury shops stop at the piers.
export function portalFace(a: Vec2, b: Vec2) {
  return street.some((entry) => overlap(entry, a, b))
}
