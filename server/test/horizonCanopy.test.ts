import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import { Vector3 } from 'three'
import type { Marker } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { centreTrees, regionalTreePoint, westernTrees } from '../../client/src/geo/trees'
import { homertonLimes } from '../../client/src/three/regional/homerton'
import { placeTrees } from '../../client/src/three/regional/places'
import { collegeTrees } from '../../client/src/three/regional/stEdmundsPlan'
import { canopyCells, reduceTree } from '../../tools/horizon/canopy'
import type { Point, RGB, TriangleSink } from '../../tools/horizon/types'

test('Horizon trees share the live 72 m plots and add the centre after the surveyed replacements', () => {
  const key = ([x, z]: number[]) => 'tree:' + Math.floor(x / 72) + ',' + Math.floor(z / 72)
  const cells = new Set<string>()
  const regional = region.trees.map(regionalTreePoint)
  const moved = regional.findIndex((p, i) => p[0] !== region.trees[i][0] || p[1] !== region.trees[i][1])
  assert(moved >= 0)
  const replacement: Marker = { id: 'q0', point: regional[moved], tags: { height: '9' } }
  const plots = canopyCells((i, j, width, trees) => {
    assert.equal(width, 72)
    const cell = 'tree:' + i + ',' + j
    assert(!cells.has(cell))
    cells.add(cell)
    for (const tree of trees) assert(!centreTrees.includes(tree))
    if (key(replacement.point) === cell) {
      const at = trees.findIndex((t) => t.id === 'r' + (moved + 1))
      assert.deepEqual(trees[at].point, replacement.point)
      trees[at] = replacement
    }
  })
  for (const { point } of [...placeTrees, ...collegeTrees]) assert(cells.has(key(point)))
  for (const [cell, trees] of plots) {
    assert(trees.length)
    for (const tree of trees) assert.equal(key(tree.point), cell)
  }
  for (const tree of [replacement, ...centreTrees, ...westernTrees])
    assert.deepEqual(
      plots.get(key(tree.point))!.find((t) => t.id === tree.id),
      tree
    )
  for (const [i, point] of homertonLimes.entries())
    assert(plots.get(key(point))!.some((t) => t.id === 'h' + (148113995 + i) && t.tags.height === '14'))
})

const survey = (genus: string, height = 14, width = 7): Marker => ({
  id: 'q1071',
  point: [-1880, -2420],
  tags: { genus, height: String(height), diameter_crown: String(width) },
})
function mesh(tree: Marker, error: number) {
  const triangles: Parameters<TriangleSink>[] = []
  reduceTree(tree, error, (...face) => triangles.push(face))
  const points = triangles.flatMap(([a, b, c]) => [a, b, c])
  const [x, z] = tree.point
  const y = terrainHeight(x, z)
  const highest = Math.max(...points.map((p) => p[1])) - y
  const reach = Math.max(...points.map((p) => Math.hypot(p[0] - x, p[2] - z)))
  return { triangles, points, highest, reach }
}

test('Distant crowns retain the surveyed crest and trunk on sloped ground at both detail levels', () => {
  for (const tree of [
    survey('Taxus'),
    survey('Acer'),
    survey('Salix'),
    survey('Betula', 10, 5),
    survey('Trachycarpus', 6, 3),
    centreTrees.find((t) => t.id === 't59127')!,
    westernTrees[0],
  ]) {
    const [x, z] = tree.point
    const far = mesh(tree, 1.8)
    const near = mesh(tree, 0.34)
    assert.deepEqual(near, mesh(tree, 0.34))
    assert(far.triangles.length <= 24 && near.triangles.length <= 120)
    if (Number(tree.tags.height) >= 9) assert(far.triangles.length < near.triangles.length)
    const feet = ({ points }: ReturnType<typeof mesh>) => {
      const low = Math.min(...points.map((p) => p[1]))
      return points.filter((p) => p[1] === low)
    }
    assert.deepEqual(feet(near), feet(far))
    assert.equal(far.highest, near.highest)
    assert(Math.abs(far.reach - near.reach) < Number(tree.tags.diameter_crown) * 0.25)
    for (const { points, triangles, highest } of [far, near]) {
      assert(highest > Number(tree.tags.height) * 0.85 && highest < Number(tree.tags.height) * 1.25)
      assert(Math.min(...points.map((p) => p[1])) < terrainHeight(x, z))
      for (const [a, b, c, rgb] of triangles) {
        assert(rgb.every((v) => v >= 0 && v <= 1))
        const u = new Vector3().fromArray(b).sub(new Vector3().fromArray(a))
        const v = new Vector3().fromArray(c).sub(new Vector3().fromArray(a))
        assert(u.cross(v).lengthSq() > 1e-12)
      }
    }
  }
})

test('At the same survey height, the evergreen outline tapers more than the broadleaf crown', () => {
  const upper = (genus: string) => {
    const tree = survey(genus)
    const { highest, points } = mesh(tree, 0.35)
    const [x, z] = tree.point
    const cut = terrainHeight(x, z) + 0.8 * highest
    const top = points.filter((p) => p[1] > cut)
    return Math.max(...top.map((p) => p[0])) - Math.min(...top.map((p) => p[0]))
  }
  assert(upper('Taxus') < upper('Acer'))
})

test('The Master’s Garden plane retains its spread above St Giles from Castle Mound', () => {
  const tree = placeTrees.find((t) => t.point[0] === -99.8 && t.point[1] === -548.1)!
  const { points, highest } = mesh(tree, 0.34)
  const bearing = (163.328 * Math.PI) / 180
  const across = ([x, , z]: number[]) => x * Math.cos(bearing) + z * Math.sin(bearing)
  const offsets = points.map(across)
  const diameter = Number(tree.tags.diameter_crown)
  assert(Math.abs(Math.max(...offsets) - Math.min(...offsets) - diameter) < diameter * 0.12)
  // The crown should still be broad just above the roof. A single pointed
  // fan or pyramid could have the right height and overall width.
  const cut = terrainHeight(...tree.point) + highest * 0.9
  const crest = points.filter((p) => p[1] > cut).map(across)
  assert(Math.max(...crest) - Math.min(...crest) > diameter * 0.45)
})

test('coarse crowns share continuous shades between adjacent triangles without splitting the rings', () => {
  const { triangles } = mesh(survey('Acer'), 1.8)
  const tints = new Map<Point, RGB>()
  for (const [a, b, c, first, second, third] of triangles) {
    if (!second || !third) continue
    const vertices = [a, b, c]
    for (const [i, colour] of [first, second, third].entries()) {
      const previous = tints.get(vertices[i])
      if (previous) assert.deepEqual(previous, colour)
      tints.set(vertices[i], colour)
    }
  }
  // The base, the tip and two five-sided rings.
  assert.equal(tints.size, 12)
  const levels = Array.from(tints).sort(([a], [b]) => a[1] - b[1])
  assert(levels[0][1][1] < levels[levels.length - 1][1][1])
})

test('Refined crowns share a dark inner canopy and carry several independently shaded sprays', () => {
  const tree = survey('Acer')
  function greens(error: number) {
    return mesh(tree, error)
      .triangles.map(([, , , [r, g]]) => (g > r ? Math.round(g * 255) : 0))
      .filter(Boolean)
  }
  const far = greens(1.8)
  const near = greens(0.34)
  assert(new Set(near).size >= 6)
  assert(Math.max(...near, ...far) < 40)
  assert(Math.min(...near) < Math.min(...far))
})
