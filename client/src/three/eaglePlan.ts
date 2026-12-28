import type { Vec2 } from '../geo'

// The painter and walking ring share a single straight frontage. Its local
// x runs east from vertex 23 to 26, with negative z inside the building.
export const eagleWall: [Vec2, Vec2] = [
  [33.53, 8.86],
  [45.1, 4.01],
]
export const gelatoWall: [Vec2, Vec2] = [eagleWall[1], [48.11, 2.78]]

function frontage([[x, z], [u, v]]: [Vec2, Vec2]) {
  const w = Math.hypot(u - x, v - z)
  const c = (u - x) / w,
    s = (z - v) / w
  const at = (a: number, b: number): Vec2 => [x + a * c + b * s, z - a * s + b * c]
  return { w, at }
}
const pub = frontage(eagleWall)
const shop = frontage(gelatoWall)
const gateRadius = pub.w * 0.103

export const eagleDoor = {
  x: 4.655,
  w: 1.644,
  sill: 0.116,
  head: 3.551,
  depth: 0.635,
  jamb: 0.558,
  leaf: { x: -0.55, z: -0.17, yaw: 1.32, width: 0.45, face: 0.085 },
}
export const eaglePassage = {
  x: pub.w * 0.858,
  w: gateRadius * 2,
  sill: 0.045,
  head: 3.127,
  depth: 0.885,
  rail: gateRadius - 0.235,
  leaf: { x: 0.122 - gateRadius, z: -0.024, yaw: 0.69, width: 1.27, face: 0.066 },
}
export const gelatoDoor = {
  x: 0.727,
  w: 1.017,
  sill: 0.101,
  head: 2.93,
  depth: 0.69,
  jamb: 0.3995,
  leaf: { x: -0.416, z: -0.131, yaw: 1.326, width: 0.518, face: 0.1065 },
}

// Follow the front of each inward-folded leaf, including its handle or
// projecting rails. Close the narrow space behind its tip at the back wall.
function foldedLeaf(at: typeof pub.at, o: typeof eagleDoor | typeof eaglePassage) {
  const { x, z, yaw, width, face } = o.leaf
  const a = o.x + x + face * Math.sin(yaw),
    b = z + face * Math.cos(yaw)
  const end = a + width * Math.cos(yaw)
  return [at(a, b), at(end, b - width * Math.sin(yaw)), at(end, -o.depth)]
}

export function eagleRing(p: Vec2[]): Vec2[] {
  const door = eagleDoor,
    gate = eaglePassage
  const { at } = pub
  const rail = gate.x + gate.rail - 0.03
  return [
    ...p.slice(0, 24),
    at(door.x - 0.95, 0),
    at(door.x - 0.95, 0.2015),
    at(door.x - door.jamb, 0.1),
    at(door.x - door.jamb, -0.149),
    ...foldedLeaf(at, door),
    at(door.x + door.jamb, -door.depth),
    at(door.x + door.jamb, 0.1),
    at(door.x + 0.95, 0.2015),
    at(door.x + 0.95, 0),
    p[24],
    at(gate.x - gate.w / 2, 0),
    at(gate.x - gate.w / 2, 0.18),
    ...foldedLeaf(at, gate),
    at(rail, -gate.depth),
    at(rail, -0.075),
    at(gate.x + gate.w / 2, 0.18),
    at(gate.x + gate.w / 2, 0),
    ...p.slice(26),
  ]
}

// The hostel (w134519866) runs west from vertex 3 behind the shop.
// Follow the projecting wall and return to the original line directly
// behind the party wall. Keep its clearance behind the pub passage.
export function gelatoRing(p: Vec2[]): Vec2[] {
  const { at } = shop,
    door = gelatoDoor
  return [
    ...p.slice(0, 4),
    gelatoWall[1],
    at(door.x + door.jamb, 0),
    at(door.x + door.jamb, -door.depth),
    ...foldedLeaf(at, door).reverse(),
    at(door.x - door.jamb, 0),
    gelatoWall[0],
    [44.733, 3.101],
    ...p.slice(4),
  ]
}
