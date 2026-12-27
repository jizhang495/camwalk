import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { arcadeFloor, hallPoint } from '../../client/src/three/arcadePlan'
import { arcadeHeight, arcadeLevelClear } from '../../client/src/three/grandArcade/collision'
import { rectangle } from '../../client/src/three/grandArcade/levels'
import { libraryDeck, libraryWell } from '../../client/src/three/grandArcade/libraryDeck'
import { fitPoint } from '../../client/src/three/grandArcade/libraryFit'
import { libraryFittings } from '../../client/src/three/grandArcade/libraryLayout'
import {
  inLibrary,
  libraryAreas,
  libraryBase,
  libraryDoor,
  libraryHead,
  libraryLevels,
  libraryLift,
  libraryStair,
} from '../../client/src/three/grandArcade/libraryPlan'
import { liftDepth, liftWidth } from '../../client/src/three/grandArcade/liftPlan'
import { yardDeck } from '../../client/src/three/grandArcade/upperYard'
import { radius } from '../../client/src/three/motor'
import { nearest } from '../../client/src/three/roadPlan'

const shaft = {
  left: libraryLift.x - liftWidth / 2,
  right: libraryLift.x + liftWidth / 2,
  near: libraryLift.s,
  far: libraryLift.s + liftDepth,
}
const wells = [shaft, libraryStair, libraryWell]

test('Library floors and ceilings meet at every room boundary and leave the wells open', () => {
  // Slice at each change of outline. This also checks narrow returns
  // where a regular grid might miss a strip of carpet or a wall.
  function spans(edges: number[]) {
    const cuts = [...new Set(edges)].sort((a, b) => a - b)
    return cuts.slice(1).map((end, i) => [cuts[i], (cuts[i] + end) / 2, end])
  }
  for (const level of libraryLevels) {
    const base = libraryBase(level)
    const head = libraryHead(level)
    const areas = [...libraryAreas(level), ...wells]
    const plates = libraryDeck.slabs.filter((p) => p.y === base || p.y === head)
    const corners = plates.flatMap((p) => p.points)
    const xs = spans([
      ...areas.flatMap((r) => [r.left, r.right]),
      ...corners.map(([x]) => x),
      libraryDoor.x - libraryDoor.width / 2,
      libraryDoor.x + libraryDoor.width / 2,
    ])
    const ss = spans([...areas.flatMap((r) => [r.near, r.far]), ...corners.map(([, s]) => s)])
    const walls = [...libraryDeck.walls, ...yardDeck.walls].filter((w) => w.base <= base && w.top >= head)
    for (const [l, x, r] of xs)
      for (const [n, s, f] of ss) {
        const inside = inLibrary(x, s, level)
        const hole = wells.find((w) => x > w.left && x < w.right && s > w.near && s < w.far)
        const slabs = plates.filter(({ points: [a, , b] }) => x > a[0] && x < b[0] && s > a[1] && s < b[1])
        const at = [level, x, s]
        assert.equal(
          slabs.filter((p) => !p.ceiling && p.y === base).length,
          inside && !hole ? 1 : 0,
          'Floor ' + at
        )
        const lid = inside && (!hole || (level === 3 && hole !== shaft))
        assert.equal(slabs.filter((p) => p.ceiling && p.y === head).length, lid ? 1 : 0, 'Ceiling ' + at)
        if (!inside) continue
        for (const [u, v] of [
          [l, s],
          [r, s],
          [x, n],
          [x, f],
        ]) {
          const edge = inLibrary(u - 0.001, v - 0.001, level) !== inLibrary(u + 0.001, v + 0.001, level)
          const entrance =
            level === 1 && v === libraryDoor.s && Math.abs(u - libraryDoor.x) < libraryDoor.width / 2
          assert.equal(
            walls.some(({ a, b }) => nearest(u, v, a, b) < 1e-8),
            edge && !entrance,
            'Wall ' + [level, u, v]
          )
        }
      }
  }
})

test('Library readers can follow the main aisle and turn onto each landing', () => {
  for (const level of libraryLevels) {
    const y = arcadeFloor + libraryBase(level)
    function walk(x: number, s: number) {
      const point = hallPoint(x, s)
      const label = [level, x, s].join()
      assert.equal(arcadeHeight(...point, y), y, 'Lost floor ' + label)
      assert.equal(arcadeLevelClear(...point, radius, y), true, 'Blocked ' + label)
    }
    const west = level === 3 ? 76 : 74.5
    const east = level === 3 ? 126.5 : 155.5
    for (const s of [116.65, 117.3, 117.95]) for (let x = west + 0.5; x <= east - 0.5; x += 0.25) walk(x, s)
    if (level === 1) for (let s = libraryDoor.s - 0.5; s <= 117.5; s += 0.25) walk(libraryDoor.x, s)
    for (let s = 117.25; s < libraryLift.s; s += 0.25) walk(libraryLift.x, s)
    for (const x of [libraryWell.left - 0.75, libraryWell.right + 0.75])
      for (let s = 114.4; s < 117.5; s += 0.25) walk(x, s)
    for (const x of [libraryStair.left - 0.75, libraryStair.right + 0.75])
      for (let s = 117.25; s <= 121.75; s += 0.25) walk(x, s)
  }
})

// Fittings can be rotated. A separating edge on either footprint rules
// out overlap, including when two adjacent stacks touch along that edge.
function apart(a: Vec2[], b: Vec2[]) {
  return a.some(([x, s], i) => {
    const [u, v] = a[(i + 1) % a.length]
    return b.every(([p, q]) => (u - x) * (q - s) - (v - s) * (p - x) <= 1e-6)
  })
}

test('Library fittings stand on their own floor, clear of openings and other fittings', () => {
  for (const level of libraryLevels) {
    const base = libraryBase(level)
    const placed = libraryDeck.fixtures.filter((f) => f.base === base)
    assert.ok(placed.length, 'Unfurnished level ' + level)
    assert.equal(placed.length, libraryFittings.filter((f) => f.level === level).length)
    const occupied: Vec2[][] = wells.map((w) => rectangle(w.left, w.right, w.near, w.far))
    for (const { points, height } of placed) {
      const label = 'Level ' + level + ' fitting at ' + points[0]
      assert.ok(height > 0 && base + height <= libraryHead(level) + 1e-6, label)
      for (const [x, s] of points) assert.ok(inLibrary(x, s, level), label)
      for (const other of occupied)
        assert.ok(apart(points, other) || apart(other, points), label + ' overlaps ' + other[0])
      occupied.push(points)
    }
  }
})

test('A reader can approach the desks, seats, service points and book stacks', () => {
  for (const f of libraryFittings) {
    const y = arcadeFloor + libraryBase(f.level)
    const label = [f.level, f.kind, f.x, f.s].join()
    assert.equal(arcadeHeight(...hallPoint(f.x, f.s), y), y, 'Missing floor ' + label)
    if (f.kind === 'feature' || f.kind === 'column') continue
    // A two-sided shelf can be browsed from either face. At a desk
    // leave standing room behind the chairs, even for back-to-back rows.
    const sides = ['shelf', 'display', 'low', 'round'].includes(f.kind) ? [-1, 1] : [1]
    const clear = sides.some((side) =>
      [0, -0.3, 0.3].some((fraction) => {
        const p = hallPoint(...fitPoint(f, f.width * fraction, side * (f.depth / 2 + radius + 0.03)))
        return arcadeHeight(...p, y) === y && arcadeLevelClear(...p, radius, y)
      })
    )
    assert.ok(clear, 'Inaccessible ' + label)
  }
})
