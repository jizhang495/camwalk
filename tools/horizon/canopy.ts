import { Vector3 } from 'three'
import { rng } from '../../client/src/art/pixel'
import type { Marker, Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { centreTrees, regionalTreePoint, surveyedTrees } from '../../client/src/geo/trees'
import { homertonLimes } from '../../client/src/three/regional/homerton'
import { placeTrees } from '../../client/src/three/regional/places'
import { collegeTrees } from '../../client/src/three/regional/stEdmundsPlan'
import { Grove, grow, leafyShape } from '../../client/src/three/vegetation/growth'
import type { Point, RGB, TriangleSink } from './types'
import { treeCell as width } from '../../client/src/three/viewDepth'

// Keep the cell centres in step with Trees.garden(). A whole plot swaps at
// once, even when a branch crosses the boundary. The caller has loaded Region
// through the offline painter hooks, so reuse its actual surveyed replacements.
const cell = (v: number) => Math.floor(v / width)
const core = new Set(centreTrees.map((tree) => tree.id))
export function canopyCells(outerWood: typeof import('../../client/src/three/Region').outerWood) {
  const cells = new Map<string, Marker[]>()
  function plot(i: number, j: number) {
    const key = 'tree:' + i + ',' + j
    let trees = cells.get(key)
    if (!trees) cells.set(key, (trees = []))
    return trees
  }
  const at = ([x, z]: Vec2) => plot(cell(x), cell(z))
  region.trees.forEach((p, i) => {
    const point = regionalTreePoint(p)
    at(point).push({ id: 'r' + (i + 1), point, tags: {} })
  })
  for (const tree of surveyedTrees) at(tree.point).push(tree)
  homertonLimes.forEach((point, i) =>
    at(point).push({ id: 'h' + (148113995 + i), point, tags: { height: '14' } })
  )

  // outerWood can create an entire plot from a local survey or a woodland
  // polygon. Include those cells even if they have no mapped trunk.
  for (const tree of placeTrees) at(tree.point)
  for (const tree of collegeTrees) at(tree.point)
  for (const { tags, points } of region.grass) {
    if (tags.natural !== 'wood' && tags.natural !== 'scrub' && tags.landuse !== 'forest') continue
    const x = points.map((p) => cell(p[0]))
    const z = points.map((p) => cell(p[1]))
    const east = Math.max(...x),
      south = Math.max(...z)
    for (let i = Math.min(...x); i <= east; i++) for (let j = Math.min(...z); j <= south; j++) plot(i, j)
  }
  for (const [key, trees] of cells) {
    const [i, j] = key.slice(5).split(',').map(Number)
    outerWood(i, j, width, trees)
    if (!trees.length) cells.delete(key)
  }
  // The near renderer never replaces a central tree with a regional one.
  for (const tree of centreTrees) at(tree.point).push(tree)
  return cells
}

// Alpha-qualified mean of the tree twig in linear RGB, and the willow bark.
// Growing the same tree preserves its species, survey height, seeded lean,
// terrain foot and path clipping, without rendering or fetching its maps.
const twig: RGB = [0.166, 0.279, 0.071]
const bark: RGB = [0.056, 0.038, 0.025]
const leaves = leafyShape(false, 2, 1).getAttribute('position')
const tau = Math.PI * 2
type Sample = { x: number; y: number; z: number; rgb: RGB }

export function reduceTree(tree: Marker, error: number, emit: TriangleSink) {
  if (!Number.isFinite(error) || error <= 0) throw new Error('Invalid horizon error at ' + tree.id)
  const g = new Grove()
  const foot = new Vector3(),
    tip = new Vector3(),
    point = new Vector3()
  let girth = 0
  let wood = bark
  // Use the rooted limb at either thickness. Side branches start above ground.
  g.wood.add = () => {}
  g.trunks.add = g.stems.add = (matrix, colour) => {
    girth = point.setFromMatrixColumn(matrix, 0).length()
    foot.set(0, -0.5, 0).applyMatrix4(matrix)
    tip.set(0, 0.5, 0).applyMatrix4(matrix)
    wood = [bark[0] * colour.r, bark[1] * colour.g, bark[2] * colour.b]
  }
  const samples: Sample[] = []
  let low = Infinity,
    high = -Infinity
  // The growth pass reuses its matrices. Sample each curved leaf spray while
  // it is live, omitting the largely transparent corners at its root.
  g.leaves.add = g.blades.add = (matrix, colour) => {
    const rgb: RGB = [twig[0] * colour.r, twig[1] * colour.g, twig[2] * colour.b]
    for (let i = 0; i < leaves.count; i++) {
      point.fromBufferAttribute(leaves, i)
      if (!point.y) continue
      point.x *= 0.74
      point.applyMatrix4(matrix)
      low = Math.min(low, point.y)
      high = Math.max(high, point.y)
      samples.push({ x: point.x, y: point.y, z: point.z, rgb })
    }
  }
  grow(g, tree, !core.has(tree.id))
  if (!samples.length || !girth || high <= low) return

  // Measure each spray relative to the trunk, leaving its top free to lean.
  const along = (y: number) => Math.max(0, Math.min(1, (y - foot.y) / (tip.y - foot.y)))
  function vertex(y: number, dx = 0, dz = 0): Point {
    const t = along(y)
    return [foot.x + (tip.x - foot.x) * t + dx, y, foot.z + (tip.z - foot.z) * t + dz]
  }
  const height = high - low
  let widest = samples[0],
    spread = -1
  for (const s of samples) {
    const t = along(s.y)
    s.x -= foot.x + (tip.x - foot.x) * t
    s.z -= foot.z + (tip.z - foot.z) * t
    s.y = (s.y - low) / height
    const widthSq = s.x * s.x + s.z * s.z
    if (widthSq > spread) {
      widest = s
      spread = widthSq
    }
  }
  // Measure the lower and upper boughs in both meshes. Offset their angles so
  // one long branch does not turn into a full-height vertical wall.
  const angle = Math.atan2(widest.x, widest.z)
  const detailed = error < 1 && height >= 3
  // The silhouettes omit thin tips and cut corners between boughs. Allow
  // 10% for that loss against the surveyed radius, with a bounded correction
  // so a clipped side stays narrower than the rest of the crown.
  const diameter = Number(tree.tags.diameter_crown)
  const scale = diameter > 0 ? Math.max(0.86, Math.min(1.2, (diameter * 0.55) / Math.sqrt(spread))) : 1
  function spoke(a: number, level: number) {
    const x = Math.sin(a),
      z = Math.cos(a)
    let radius = girth,
      y = level,
      rgb = samples[0].rgb
    for (const s of samples) {
      const dy = s.y - level
      if (Math.abs(dy) >= 0.5) continue
      const reach = (s.x * x + s.z * z) * (1 - 4 * dy * dy) - 0.34 * Math.abs(s.x * z - s.z * x)
      if (reach > radius) {
        radius = reach
        y = level + dy * 0.49
        rgb = s.rgb
      }
    }
    radius *= scale
    function at(r: number, side = 0, t = y) {
      return vertex(t === 1 ? high : low + height * t, radius * (x * r + z * side), radius * (z * r - x * side))
    }
    return { at, rgb, y }
  }
  const band = (level: number, phase: number, count = 5) =>
    Array.from({ length: count }, (_, i) => spoke(angle + ((i + phase) * tau) / count, level))
  const lower = band(0.24, 0),
    upper = band(0.79, 0.4)
  // A solid shell lacks the many layers of leaf and twig shadows in the
  // live trees. Paint this self-shade into the mesh, darkest at the core.
  const shade = ([r, g, b]: RGB, amount: number): RGB => [r * amount, g * amount, b * amount]
  const base = vertex(low)
  const top = vertex(detailed ? high - 0.11 * height : high)
  const width = detailed ? 0.79 : 1.11
  const bottom = lower.map(({ at }) => at(width)),
    shoulder = upper.map(({ at }) => at(width))
  // Give each shoulder its measured leaf tint. Sharing the same colour at
  // a junction lets the encoder weld the two bands and avoids a hard seam
  // across the crown. Most light reaches the exposed top of the tree.
  const dark = shade(lower[0].rgb, detailed ? 0.08 : 0.135)
  const light = shade(upper[0].rgb, detailed ? 0.17 : 0.32)
  const lowTint = lower.map(({ rgb }) => shade(rgb, detailed ? 0.12 : 0.19))
  const highTint = upper.map(({ rgb }) => shade(rgb, detailed ? 0.15 : 0.28))
  for (let i = 0; i < 5; i++) {
    const j = (i + 1) % 5
    emit(base, bottom[j], bottom[i], dark, lowTint[j], lowTint[i])
    emit(bottom[i], bottom[j], shoulder[i], lowTint[i], lowTint[j], highTint[i])
    emit(bottom[j], shoulder[j], shoulder[i], lowTint[j], highTint[j], highTint[i])
    emit(shoulder[i], shoulder[j], top, highTint[i], highTint[j], light)
  }

  if (detailed) {
    // Group the measured boughs into overlapping, rounded sprays. The arc
    // of each one crosses its sector obliquely, so an end-on view sees
    // the next spray in profile. Curve the rim back into the shaded core.
    const random = rng(Number(tree.id.slice(1)))
    const fork = low - height * 0.12
    const crowns = band(0.69, 0.28, height > 9 ? 8 : 6)
    const crest = crowns.reduce((a, b) => (a.y > b.y ? a : b))
    for (const spray of [...lower, ...crowns]) {
      const { at, rgb, y } = spray
      const crown = !lower.includes(spray)
      const tint = shade(rgb, (crown ? 0.24 : 0.18) + random(0.1))
      const side = (random() < 0.5 ? -1 : 1) * (0.43 + random(0.15))
      const peak = spray === crest ? 1 : Math.min(0.985, y + 0.2 + random(0.095))
      const start = Math.max(0.015, y - 0.25 - random(0.09))
      const count = crown ? 10 : 7
      const rim: Point[] = []
      for (let i = 0; i < count; i++) {
        const a = (i * tau) / count
        const w = Math.sin(a) * (0.93 + random(0.14))
        const t = (1 - Math.cos(a)) * 0.5
        const h = i * 2 === count ? peak : start + (peak - start) * Math.max(0, t + random(0.05) - 0.025)
        rim.push(at(0.65 + w * 0.41 + 0.04 * Math.sin(2 * a), side * w, h))
      }
      for (let i = 1; i + 1 < rim.length; i++) emit(rim[0], rim[i], rim[i + 1], tint)
      // Open crowns show the fork into each low bough. Omit it on dense
      // evergreens where the lower sprays already reach the ground.
      if (!crown && fork - girth > foot.y + 0.3) emit(vertex(fork - girth), vertex(fork + girth), rim[0], wood)
    }
  }
  // Two crossing tapered strips keep even the thinner trunks visible.
  for (const a of [angle, angle + Math.PI / 2]) {
    const x = Math.sin(a) * girth,
      z = Math.cos(a) * girth
    const left = vertex(foot.y, x, z),
      right = vertex(foot.y, -x, -z)
    const y = low + height * 0.25
    const upperLeft = vertex(y, x * 0.52, z * 0.52),
      upperRight = vertex(y, -x * 0.52, -z * 0.52)
    emit(left, right, upperLeft, wood)
    emit(right, upperRight, upperLeft, wood)
  }
}
