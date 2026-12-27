import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../geo'

// The main St Andrew’s Street entrance is a vertex of w273015950, on
// the pedestrian spur. Work along the adjacent 17.42 m shop elevation.
export const arcadeDoor: Vec2 = [358.36, -24.06]
export const arcadeYaw = Math.atan2(15.23, -8.45)
export const arcadePoint = (u: number, d: number): Vec2 => [
  arcadeDoor[0] + u * Math.cos(arcadeYaw) + d * Math.sin(arcadeYaw),
  arcadeDoor[1] - u * Math.sin(arcadeYaw) + d * Math.cos(arcadeYaw),
]
// The St Tibb's Row splitter projects into the street past the closed
// gates. Keep its nose and signpost on the same axis as the service bays.
export const arcadeGarage = {
  mouth: [299.49, 29.99] as Vec2,
  yaw: Math.atan2(4.49, 6.41),
  left: -1.617,
  right: 3.291,
}
export function garagePoint(u: number, v: number): Vec2 {
  const { mouth, yaw } = arcadeGarage
  const cos = Math.cos(yaw),
    sin = Math.sin(yaw)
  return [mouth[0] + u * cos + v * sin, mouth[1] - u * sin + v * cos]
}
export const garageSplitter = { u: (arcadeGarage.left + arcadeGarage.right) / 2, v: 0.179, r: 0.267 }

// The 7.22 m recess in the retained frontage follows the pavement.
export const lobbyWidth = 3.61
export const lobbyDepth = 6.65
// The entrance shares a cornice with the retained shopfront. Take its
// datum on St Andrew’s Street, above the much lower service road.
export const arcadeShop: Vec2 = [13.689, -0.15]
export const arcadeFrontLevel = () => terrainHeight(...arcadePoint(...arcadeShop))
export const arcadeSoffit = 3.69
export const arcadeLip = 0.245

// The tall shell closes across the backs of BOTH retained street bays.
// Its masonry starts over the passage. Keep the surveyed roof untouched.
export function arcadeRear(a: Vec2, b: Vec2) {
  const [left, right] = a[0] > b[0] ? [a, b] : [b, a]
  return left[0] === 351.64 && left[1] === -15.48 && right[0] === 338.47 && right[1] === -39.63
}

// The ground-floor corridor w375384960 turns 5.7° from the entrance.
// Fit its two long edges, keeping the floor at the threshold even where
// interpolated ground beneath the mall drops by more than three metres.
// In this frame, x is right (UNIQLO) and s increases towards the bridges.
const origin = arcadePoint(0.31, 0)
export const hallYaw = arcadeYaw - Math.atan(0.1)
const cos = Math.cos(hallYaw),
  sin = Math.sin(hallYaw)
export function hallPoint(x: number, s: number): Vec2 {
  return [origin[0] + x * cos - s * sin, origin[1] - x * sin - s * cos]
}
export function hallLocal(x: number, z: number): Vec2 {
  const dx = x - origin[0],
    dz = z - origin[1]
  return [dx * cos - dz * sin, -dx * sin - dz * cos]
}

// Start the level deck just under the falling flags for a flush crossing.
export const floorStart = 6.3
export const arcadeFloor = terrainHeight(...arcadePoint(0, -lobbyDepth)) + 0.012
// A central pair and two singles. The leaves swing towards the street
// and park against the glass guards. Allow for a downhill sprint jump
// with the camera at its highest under the operator covers.
export const doorHalf = 1.58
export const doorSide = lobbyWidth - 0.14
export const doorHalfDepth = 0.12
export const doorHead = 3.46
export const doorGuard = { width: 0.56, depth: 1.72 }
// The leaves swing into the recess. Pick up the street approach earlier
// to allow the same time to open on the two sides of the threshold.
export const doorApproach = { street: 4.5, hall: 3.6 }
export const doorPoint = arcadePoint(0, -lobbyDepth)
// Coordinates at the threshold, with positive depth towards St Andrew's Street.
export function doorLocal(x: number, z: number): Vec2 {
  const dx = x - doorPoint[0],
    dz = z - doorPoint[1]
  const c = Math.cos(arcadeYaw),
    s = Math.sin(arcadeYaw)
  return [dx * c - dz * s, dx * s + dz * c]
}

export const hallStart = 11.5
export const hallOpening: Vec2 = [-4, 2.5]
export const hallHalf = 4.1
export const hallSpring = 14.5
// Upper levels w1539977595 and w1541037816 cross the end of this arm.
// The screen below them is the playable limit, short of the main atrium.
export const bridgeStart = 60.9
export const bridgeSoffit = 4.55
export const hallStop = 62.8
export const hallEnd = 63.5

// From the threshold to the skewed opening under the six inner windows.
export const arcadeLobbyDeck = [
  arcadePoint(lobbyWidth, -floorStart),
  arcadePoint(lobbyWidth, -9.9),
  hallPoint(hallOpening[1], hallStart),
  hallPoint(hallOpening[0], hallStart),
  arcadePoint(-lobbyWidth, -9.9),
  arcadePoint(-lobbyWidth, -floorStart),
] as const

export const directory = { x: 1.47, s: 16.8, width: 0.84, depth: 0.52, height: 2.14 }
export const bench = { x: 1.15, s: 28.3, width: 0.83, depth: 2.76, height: 0.48 }
export const arcadeFurniture = [directory, bench].map(({ x, s, width, depth, height }, i) => ({
  id: 'w273015950-' + (i ? 'bench' : 'directory'),
  tags: {},
  height,
  points: [
    hallPoint(x - width / 2, s - depth / 2),
    hallPoint(x - width / 2, s + depth / 2),
    hallPoint(x + width / 2, s + depth / 2),
    hallPoint(x + width / 2, s - depth / 2),
  ],
}))
for (const side of [-1, 1]) {
  const left = side > 0 ? doorHalf : -doorHalf - doorGuard.width
  const right = left + doorGuard.width
  arcadeFurniture.push({
    id: 'w273015950-guard' + side,
    tags: {},
    height: arcadeFrontLevel() + arcadeSoffit - arcadeFloor,
    points: [
      arcadePoint(left, -lobbyDepth + doorGuard.depth),
      arcadePoint(left, -lobbyDepth - doorHalfDepth),
      arcadePoint(right, -lobbyDepth - doorHalfDepth),
      arcadePoint(right, -lobbyDepth + doorGuard.depth),
    ],
  })
}

function jamb(side: number) {
  return [
    arcadePoint(side * lobbyWidth, 0),
    arcadePoint(side * lobbyWidth, -lobbyDepth + doorHalfDepth),
    arcadePoint(side * doorSide, -lobbyDepth + doorHalfDepth),
    arcadePoint(side * doorSide, -lobbyDepth - doorHalfDepth),
    arcadePoint(side * lobbyWidth, -lobbyDepth - doorHalfDepth),
    arcadeLobbyDeck[side > 0 ? 1 : 4],
    arcadeLobbyDeck[side > 0 ? 2 : 3],
    hallPoint(side * hallHalf, hallStart),
    hallPoint(side * hallHalf, hallStop),
  ]
}

export function arcadeEntrance(points: Vec2[]) {
  const i = points.findIndex(([x, z]) => x === arcadeDoor[0] && z === arcadeDoor[1])
  if (i < 0) return points
  return [...points.slice(0, i), ...jamb(1), ...jamb(-1).reverse(), ...points.slice(i + 1)]
}
