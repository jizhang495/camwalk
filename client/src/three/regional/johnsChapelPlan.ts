import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidQuad, type Solid } from './solidSpans'

// Plan of the Chapel of St John's College in its own frame: U runs east along
// the axis from the east side of the tower, V to the south. The surveyed outline
// leaves out the stair turret and the porch in the corner of First Court. Both
// follow Diliff's view of 2014. Nothing here draws, so navigation can read it.
export const chapelOrigin: Vec2 = [1.397, -481.954]
export const chapelYaw = (-28.05 * Math.PI) / 180
export const chapelAt = frameAt(chapelOrigin, chapelYaw)

/** Outer faces of the walls. */
export const plan = {
  /** Half the width of the nave and the middle of the round end. */
  half: 6.5,
  apse: 38.1,
  west: -11.6,
  south: { front: 12.9, east: -0.35 },
  north: { front: -11.0, east: -0.5 },
  organ: { west: 21.15, east: 32, front: -10.7 },
  buttresses: [5.87, 11.35, 16.6, 21.9, 27.3, 32.85],
}
/** Reach and width of a buttress above its foot. */
export const buttressSize = { out: 1.36, w: 1.12 }
/** A point of the round end, from the south side to the north: corner and distance from its middle. */
export const roundEnd = (i: number, r: number): Vec2 => {
  const t = Math.PI / 2 - (i * Math.PI) / 5
  return [plan.apse + r * Math.cos(t), r * Math.sin(t)]
}
export const turret = { u: -0.75, v: 12.4, foot: 1.55, shaft: 1.36 }
export const porch = { east: 1.8, south: 11.1, north: 6.9 }

// The surveyed outline does not follow every drawn buttress, so each foot counts
// by itself: place on the wall, direction, reach and width.
const { out, w } = buttressSize,
  { half, north, organ, buttresses } = plan
const feet: [at: Vec2, turn: number, out: number, w: number][] = [
  ...buttresses.map((u): [Vec2, number, number, number] => [[u, half], 0, out, w]),
  ...buttresses.slice(0, 3).map((u): [Vec2, number, number, number] => [[u, -half], Math.PI, out, w]),
  [[0.3, -half], Math.PI, 1, w],
  ...Array.from({ length: 6 }, (_, i): [Vec2, number, number, number] => [
    roundEnd(i, half - 0.06),
    (i * Math.PI) / 5,
    out,
    w,
  ]),
  ...[organ.west + 0.32, (organ.west + organ.east) / 2, organ.east - 0.32].map(
    (u): [Vec2, number, number, number] => [[u, organ.front], Math.PI, 0.86, 0.95]
  ),
  ...[plan.west + 0.62, north.east - 0.62].map((u): [Vec2, number, number, number] => [
    [u, north.front],
    Math.PI,
    0.8,
    w,
  ]),
  [[north.east, north.front + 0.4], Math.PI / 2, 0.8, 0.86],
]
const buttressFeet = feet.map(([[u, v], turn, out, w], i): Solid => {
  const at = frameAt([u, v], turn)
  // The foot is a little broader than the pier above it.
  return solidBox(
    'w158913949-buttress-' + i,
    (x, z) => chapelAt(...at(x, z)),
    0,
    (out + 0.1) / 2,
    w + 0.3,
    out + 0.1,
    10
  )
})

const t = turret.foot + 0.12,
  cut = t * Math.tan(Math.PI / 8)
/** The turret has eight sides, so each box across it covers two of them. */
const across = (name: string, turn: number, long: number) =>
  solidBox(
    'w158913949-turret-' + name,
    frameAt(chapelAt(turret.u, turret.v), chapelYaw + turn),
    0,
    0,
    2 * cut,
    long,
    27
  )
export const chapelEdges = [
  ...buttressFeet,
  solidBox('w158913949-turret', chapelAt, turret.u, turret.v, 2 * t, 2 * cut, 27),
  // The low door towards the lawn stands out a little from its side.
  across('door', Math.PI / 4, 2 * (turret.foot + 0.3)),
  across('corner', -Math.PI / 4, 2 * t),
  solidQuad(
    'w158913949-stair',
    [
      chapelAt(turret.u - cut, turret.v - t),
      chapelAt(turret.u + cut, turret.v - t),
      chapelAt(turret.u + cut, turret.v + t),
      chapelAt(turret.u - cut, turret.v + t),
    ],
    27
  ),
  // The doorway stays closed, so the porch is one block up to its steps.
  solidBox(
    'w158913949-porch',
    chapelAt,
    (porch.east - 0.55) / 2,
    (porch.south + porch.north) / 2,
    porch.east + 0.55,
    porch.south - porch.north,
    5
  ),
]

/**
 * Outline of the walls for walkers. The map has the front of the north transept 0.7 m too far
 * out, and one buttress of the round end 1.3 m west of its place. The drawn feet are listed above.
 */
export const chapelRing = (ring: Vec2[]) =>
  ring.flatMap((p): Vec2[] => {
    const is = (x: number, z: number) => p[0] === x && p[1] === z
    if (is(38.2, -471.4) || is(37, -472.1)) return []
    if (is(6.8, -492.5)) return [chapelAt(-0.24, north.front - 0.15)]
    if (is(-3.9, -498.2)) return [chapelAt(-12.31, north.front - 0.15)]
    return [p]
  })
