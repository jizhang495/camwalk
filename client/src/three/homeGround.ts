import type Rapier from '@dimforge/rapier3d-compat'
import { blockPieces } from './regional/homeBlockPlan'
import { homePieces } from './regional/homePlan'
import { walkHeight } from './walkHeight'

// Garden walls, bays and porches of thousands of homes and flats are solid. Add them in squares
// of 32 m: at once around the walker, and one square per call farther out.
const side = 32
const rings = 4
const around = Array.from({ length: (2 * rings + 1) ** 2 }, (_, n) => {
  const i = (n % (2 * rings + 1)) - rings,
    j = Math.floor(n / (2 * rings + 1)) - rings
  return { i, j, ring: Math.max(Math.abs(i), Math.abs(j)) }
}).sort((a, b) => a.ring - b.ring)

/** Four sides and a lid for each piece, from 25 cm below the ground at its middle. */
function mesh(pieces: ReturnType<typeof homePieces>) {
  const vertices = new Float32Array(pieces.length * 24),
    indices = new Uint32Array(pieces.length * 30)
  let [v, n] = [0, 0]
  for (const { points, height } of pieces) {
    const [a, , c] = points,
      y = walkHeight((a[0] + c[0]) / 2, (a[1] + c[1]) / 2)
    const low = v / 3
    for (const h of [y - 0.25, y + height])
      for (const [x, z] of points) {
        vertices[v++] = x
        vertices[v++] = h
        vertices[v++] = z
      }
    const face = (p: number, q: number, r: number, s: number) => {
      for (const i of [p, q, r, p, r, s]) indices[n++] = low + i
    }
    for (let i = 0; i < 4; i++) face(i, (i + 1) % 4, 4 + ((i + 1) % 4), 4 + i)
    face(7, 6, 5, 4)
  }
  return { vertices, indices }
}

/** Gives the world the home pieces near each place that is named to it. */
export function homeGround(world: Rapier.World, rapier: typeof Rapier, body?: Rapier.RigidBody) {
  const ready = new Set<number>()
  let [here, there, next] = [NaN, NaN, 0]
  /** Tells whether something solid stands in the square. */
  function add(i: number, j: number) {
    const key = i * 65536 + j
    if (ready.has(key)) return false
    ready.add(key)
    const [west, north] = [i * side, j * side]
    // A piece on a boundary belongs to the square with its centre.
    const box = { west, north, east: west + side, south: north + side }
    const pieces = [...homePieces(box), ...blockPieces(box)].filter(
      ({ points: [a, , c] }) =>
        Math.floor((a[0] + c[0]) / 2 / side) === i && Math.floor((a[1] + c[1]) / 2 / side) === j
    )
    if (!pieces.length) return false
    const { vertices, indices } = mesh(pieces)
    world.createCollider(rapier.ColliderDesc.trimesh(vertices, indices).setDensity(0), body)
    return true
  }
  return (x: number, z: number) => {
    const i = Math.floor(x / side),
      j = Math.floor(z / side)
    if (i !== here || j !== there) [here, there, next] = [i, j, 0]
    if (next === around.length || (body && !body.isValid())) return
    let fresh = false
    while (next < around.length) {
      const { ring } = around[next]
      if (ring > 1 && fresh) break
      if (add(i + around[next].i, j + around[next].j)) fresh = true
      next++
    }
    // Queries before the next step of the world see them as well.
    if (fresh) world.updateSceneQueries()
  }
}
