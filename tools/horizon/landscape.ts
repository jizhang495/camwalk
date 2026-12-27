import { terrainGrids, terrainHeight } from '@camwalk/shared'
import { isCentre } from '../../client/src/geo/region'
import { clipStoreFace } from '../../client/src/three/grandArcade/terrain'
import { camCutCells, inCam } from '../../client/src/three/terrainMesh'
import type { Point, RGB, TriangleSink } from './types'

// The near survey draws thousands of paving and bank faces individually.
// A distant opening between buildings still needs continuous ground. Use
// the actual outer DTM columns and exactly the same diagonal as terrainFaces.
// Sample finer insets on the offline side, not in the frame loop.
const grass: RGB = [0.078, 0.123, 0.041]
const town: RGB = [0.166, 0.149, 0.131]
const river: RGB = [0.038, 0.081, 0.079]
const step = terrainGrids[0].step

// Shared corners of the coarse mesh mustn't project through a measured
// hollow. Lower the supporting sheet locally by the maximum deviation of
// finer samples in each neighbouring square. Retain the original insets,
// shore clipping and pavement offsets for near geometry and walking.
function corrections() {
  const offsets = new Map<number, number>()
  const id = (x: number, z: number) => x * 65536 + z
  function lower(x: number, z: number, depth: number) {
    const key = id(x, z)
    if ((offsets.get(key) ?? 0) < depth) offsets.set(key, depth)
  }
  for (const grid of terrainGrids.slice(1)) {
    for (let z = grid.z; z < grid.south; z += grid.step) {
      for (let x = grid.x; x < grid.east; x += grid.step) {
        const u = Math.floor(x / step) * step,
          v = Math.floor(z / step) * step
        const a = (x - u) / step,
          b = (z - v) / step
        const y =
          terrainHeight(u, v) * (1 - Math.max(a, b)) +
          terrainHeight(u + step, v + step) * Math.min(a, b) +
          (a > b ? terrainHeight(u + step, v) : terrainHeight(u, v + step)) * Math.abs(a - b)
        const d = y - terrainHeight(x, z)
        if (d <= 0.02) continue
        for (const i of [u, u + step]) for (const j of [v, v + step]) lower(i, j, d)
      }
    }
  }
  // The near survey cuts the channel out of interpolated land. The distant
  // ground also draws under the player, so keep both triangles of every
  // affected outer square below the water even at a narrow bend. All finer
  // cells nest inside a single outer square. Inland ponds follow local grade.
  for (const [x, z] of camCutCells()) {
    const u = Math.floor(x / step) * step,
      v = Math.floor(z / step) * step
    for (const i of [u, u + step]) for (const j of [v, v + step]) lower(i, j, terrainHeight(i, j))
  }
  return (x: number, z: number) => offsets.get(id(x, z)) ?? 0
}

const drop = corrections()
function corner(x: number, z: number): Point {
  return [x, terrainHeight(x, z) - drop(x, z) - 0.36, z]
}

export function reduceLandscape(left: number, top: number, width: number, emit: TriangleSink) {
  // Assign a whole square by its first corner, even if it spans a tile
  // boundary. This makes shared edges bit-identical at either zoom.
  for (let z = Math.ceil(top / step) * step; z < top + width; z += step) {
    for (let x = Math.ceil(left / step) * step; x < left + width; x += step) {
      const u = x + step,
        v = z + step
      const a = corner(x, z),
        b = corner(x, v),
        c = corner(u, v),
        d = corner(u, z)
      const mx = (x + u) / 2,
        mz = (z + v) / 2
      const rgb = inCam(mx, mz) ? river : isCentre(mx, mz) ? town : grass
      const ground = (p: Point, q: Point, r: Point) => emit(p, q, r, rgb)
      clipStoreFace(a, b, c, ground)
      clipStoreFace(a, c, d, ground)
    }
  }
}
