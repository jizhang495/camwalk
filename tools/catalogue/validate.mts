import { readdir } from 'node:fs/promises'
import type { Vec2 } from '../../client/src/geo'
import { buildingFootprints } from '../../client/src/geo/buildingFootprints'
import type { Catalogue } from './catalogue.mjs'

// Fast check for ordinary edits. The optional Shapely audit also checks full
// polygon unions and intersections, including offsetting gaps and overlaps.
export function area(rings: Vec2[][]) {
  return rings.reduce((total, ring, i) => {
    let sum = 0
    for (let j = 1; j < ring.length; j++) {
      const [a, b] = ring[j - 1],
        [x, z] = ring[j]
      sum += a * z - x * b
    }
    return total + ((i ? -1 : 1) * Math.abs(sum)) / 2
  }, 0)
}
export function covers(rings: Vec2[][], [x, z]: Vec2) {
  let inside = false
  for (const ring of rings) {
    for (let i = 1; i < ring.length; i++) {
      const [a, b] = ring[i - 1],
        [u, v] = ring[i]
      const cross = (x - a) * (v - b) - (z - b) * (u - a)
      if (b > z !== v > z && cross / (v - b) < 0) inside = !inside
      // GeoJSON projection and local map coordinates can differ at shared edges.
      if (
        x >= Math.min(a, u) - 1e-6 &&
        x <= Math.max(a, u) + 1e-6 &&
        z >= Math.min(b, v) - 1e-6 &&
        z <= Math.max(b, v) + 1e-6 &&
        Math.abs(cross) <= 1e-6 * Math.hypot(u - a, v - b)
      )
        return true
    }
  }
  return inside
}
export async function validate(data: Catalogue) {
  const { districts, blocks, buildings } = data
  const expected = new Set(districts.map((d) => d.id + '.geojson'))
  for (const file of await readdir(new URL('blocks/', import.meta.url)))
    if (file.endsWith('.geojson') && !expected.has(file)) throw Error('Orphaned block file ' + file)
  for (const d of districts) {
    if (d.rings.length !== 1) throw Error('District must have one exterior and no holes: ' + d.id)
    const parts = blocks.filter((b) => b.district === d.id)
    const delta = area(d.rings) - parts.reduce((sum, b) => sum + area(b.rings), 0)
    if (Math.abs(delta) > 0.001)
      throw Error(d.id + ' has a block area discrepancy of ' + delta + ' square metres')
  }
  const byId = new Map(blocks.map((b) => [b.id, b]))
  const listed = new Set<string>()
  for (const b of buildings) {
    listed.add(b.id)
    if (b.feature && !covers(byId.get(b.block)!.rings, b.feature.points[0]))
      throw Error(b.id + ' starts outside assigned block ' + b.block)
  }
  for (const [id, g] of buildingFootprints)
    if (!listed.has(id) && districts.some((d) => covers(d.rings, g.points[0])))
      throw Error('Unassigned game footprint ' + id)
}
