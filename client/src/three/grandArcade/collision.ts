import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import {
  arcadeFloor,
  arcadeFrontLevel,
  arcadeLip,
  arcadeLobbyDeck,
  arcadePoint,
  arcadeSoffit,
  bridgeSoffit,
  bridgeStart,
  doorHalf,
  doorHalfDepth,
  doorHead,
  hallHalf,
  hallPoint,
  hallStart,
  hallStop,
  lobbyDepth,
  lobbyWidth,
} from '../arcadePlan'
import { surfaceBuilder, surfaceHeight } from '../surfaceIndex'

// Split at the change of bearing, then keep the hall triangles close to
// square. A long, thin diagonal can catch a running capsule or miss a sweep.
const [startR, turnR, innerR, innerL, turnL, startL] = arcadeLobbyDeck
const floor = [
  [startL, startR, turnR, turnL],
  [turnL, turnR, innerR, innerL],
]
const count = Math.ceil((hallStop - hallStart) / (2 * hallHalf))
for (let i = 0; i < count; i++) {
  const a = hallStart + ((hallStop - hallStart) * i) / count
  const b = hallStart + ((hallStop - hallStart) * (i + 1)) / count
  floor.push([hallPoint(-hallHalf, a), hallPoint(hallHalf, a), hallPoint(hallHalf, b), hallPoint(-hallHalf, b)])
}

// The walking query and Rapier use the same vertices, including the short
// overlap where the level slab disappears under the sloping lobby flags.
const index = surfaceBuilder()
const point = ([x, z]: Vec2): [number, number, number] => [x, arcadeFloor, z]
for (const [a, b, c, d] of floor) index.quad(point(a), point(b), point(c), point(d))
const deck = index.finish()
function bounds(axis: 0 | 1) {
  const values = floor.flatMap((ring) => ring.map((p) => p[axis]))
  return [Math.min(...values), Math.max(...values)]
}
const [west, east] = bounds(0),
  [north, south] = bounds(1)

export function arcadeHeight(x: number, z: number) {
  if (x < west || x > east || z < north || z > south) return
  if (surfaceHeight(deck, x, z, 0) > 0) return Math.max(arcadeFloor, terrainHeight(x, z))
}

// The footprint already closes both side panels, the shops and the far end.
// Give the camera the soffits and both approaches to the low door head too.
export function arcadeSurfaces(
  level: (ring: Vec2[], y: number) => void,
  wall: (a: Vec2, b: Vec2, high: number, low: number) => void
) {
  for (const ring of floor) level(ring, arcadeFloor)
  const left = arcadePoint(-lobbyWidth, arcadeLip)
  const right = arcadePoint(lobbyWidth, arcadeLip)
  const ceiling = arcadeFrontLevel() + arcadeSoffit
  level([right, left, turnL, turnR], ceiling)
  level([turnR, turnL, innerL, innerR], ceiling)
  wall(left, right, ceiling + 6, ceiling)
  wall(innerR, innerL, ceiling + 6, ceiling)

  const head = arcadeFloor + doorHead
  const front = -lobbyDepth + doorHalfDepth
  const back = -lobbyDepth - doorHalfDepth
  const a = arcadePoint(doorHalf, front)
  const b = arcadePoint(-doorHalf, front)
  const c = arcadePoint(-doorHalf, back)
  const d = arcadePoint(doorHalf, back)
  level([a, b, c, d], head)
  wall(b, a, ceiling, head)
  wall(d, c, ceiling, head)

  const nearL = hallPoint(-hallHalf, bridgeStart)
  const nearR = hallPoint(hallHalf, bridgeStart)
  const soffit = arcadeFloor + bridgeSoffit
  level([nearR, nearL, hallPoint(-hallHalf, hallStop), hallPoint(hallHalf, hallStop)], soffit)
  wall(nearL, nearR, soffit + 3, soffit)
}
