import type Rapier from '@dimforge/rapier3d-compat'
import { ShapeUtils, Vector2 } from 'three'
import { blockPieces, prepareBlocks } from './regional/homeBlockPlan'
import { homePieces, prepareHomes } from './regional/homePlan'
import { walkHeight } from './walkHeight'

// Garden walls, bays and porches of thousands of homes and flats are solid. Add them in squares
// of 32 m: at once where somebody can touch them, and in small steps ahead of a walker.
const side = 32
// The camera follows less than 4 m behind the walker, and Blink reaches 10 m.
const reach = 12
const rings = 4
const stepsAhead = 4
const around = Array.from({ length: (2 * rings + 1) ** 2 }, (_, n) => {
  const i = (n % (2 * rings + 1)) - rings,
    j = Math.floor(n / (2 * rings + 1)) - rings
  return { i, j, ring: Math.max(Math.abs(i), Math.abs(j)) }
}).sort((a, b) => a.ring - b.ring)

type Piece = ReturnType<typeof homePieces>[number]
/** Sides and a lid for each piece, from 25 cm below the ground at its middle. */
function mesh(pieces: Piece[]) {
  const vertices: number[] = [],
    indices: number[] = []
  for (const { points, height } of pieces) {
    const [a, , c] = points,
      y = walkHeight((a[0] + c[0]) / 2, (a[1] + c[1]) / 2)
    const low = vertices.length / 3,
      n = points.length
    for (const h of [y - 0.25, y + height]) for (const [x, z] of points) vertices.push(x, h, z)
    for (let i = 0; i < n; i++) {
      const [p, q] = [low + i, low + ((i + 1) % n)]
      indices.push(p, q, q + n, p, q + n, p + n)
    }
    // Most pieces have four corners. The body of a home can have more and turn inwards.
    const lid =
      n === 4
        ? [
            [3, 2, 1],
            [3, 1, 0],
          ]
        : ShapeUtils.triangulateShape(
            points.map(([x, z]) => new Vector2(x, z)),
            []
          )
    for (const corners of lid) indices.push(...corners.map((i) => low + n + i))
  }
  return { vertices: new Float32Array(vertices), indices: new Uint32Array(indices) }
}

const square = (v: number) => Math.floor(v / side)
const boxOf = (i: number, j: number) => ({
  west: i * side,
  north: j * side,
  east: (i + 1) * side,
  south: (j + 1) * side,
})
const touches = ({ points }: Piece, { west, east, north, south }: ReturnType<typeof boxOf>) =>
  Math.min(...points.map((p) => p[0])) <= east &&
  Math.max(...points.map((p) => p[0])) >= west &&
  Math.min(...points.map((p) => p[1])) <= south &&
  Math.max(...points.map((p) => p[1])) >= north
function* prepare(box: ReturnType<typeof boxOf>) {
  yield* prepareHomes(box)
  yield* prepareBlocks(box)
}

/** Gives the world the home pieces near each place that is named to it. */
export function homeGround(world: Rapier.World, rapier: typeof Rapier, body?: Rapier.RigidBody) {
  const ready = new Set<number>()
  const solid = new Set<Piece>()
  let [here, there, next] = [NaN, NaN, 0]
  let work: Generator<void, void> | undefined
  const keyOf = (i: number, j: number) => i * 65536 + j
  /** Tells whether something solid stands in the square. */
  function add(i: number, j: number) {
    if (ready.has(keyOf(i, j)) || (body && !body.isValid())) return false
    ready.add(keyOf(i, j))
    // A long wall belongs to every square it touches. The first of them adds it.
    const box = boxOf(i, j)
    const pieces = [...homePieces(box), ...blockPieces(box)].filter(
      (piece) => !solid.has(piece) && touches(piece, box)
    )
    for (const piece of pieces) solid.add(piece)
    if (!pieces.length) return false
    const { vertices, indices } = mesh(pieces)
    world.createCollider(rapier.ColliderDesc.trimesh(vertices, indices).setDensity(0), body)
    return true
  }
  /** Goes on with the squares farther out, the nearest first. */
  function ahead(x: number, z: number) {
    const [i, j] = [square(x), square(z)]
    if (i !== here || j !== there) {
      ;[here, there, next] = [i, j, 0]
      work = undefined
    }
    let fresh = false
    for (let n = 0; n < stepsAhead && next < around.length; ) {
      const [u, v] = [i + around[next].i, j + around[next].j]
      if (ready.has(keyOf(u, v))) {
        next++
        work = undefined
        continue
      }
      work ??= prepare(boxOf(u, v))
      if (work.next().done && add(u, v)) fresh = true
      n++
    }
    return fresh
  }
  return (x: number, z: number, walking = false) => {
    let fresh = false
    for (let i = square(x - reach); i <= square(x + reach); i++)
      for (let j = square(z - reach); j <= square(z + reach); j++) if (add(i, j)) fresh = true
    if (walking && ahead(x, z)) fresh = true
    // Queries before the next step of the world see them as well.
    if (fresh) world.updateSceneQueries()
  }
}
