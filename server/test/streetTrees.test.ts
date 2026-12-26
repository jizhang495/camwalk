import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { streetTree, streetTrees } from '../../client/src/geo/streetTrees'
import { regionalTreePoint } from '../../client/src/geo/centreTrees'
import { pavementLift } from '../../client/src/three/pavementHeight'
import { footWidth, roadSection } from '../../client/src/three/regional/roadSection'
import { nearest, roadWidth, streetClear } from '../../client/src/three/streetPlan'

const east = region.roads.find((f) => f.id === 'w1590428804')!
const west = region.roads.find((f) => f.id === 'w3997769')!
// The original 29-tree avenue starts east of the drive w138996690.
const avenue = ([x, z]: [number, number]) => x >= -754 && x <= -390 && z >= 390 && z <= 407

test('Each guarded street tree matches one rendered stem, with the avenue clear of traffic and flags', () => {
  const guarded = region.trees.filter((p) => streetTree(...p)).map(regionalTreePoint)
  assert.deepEqual(new Set(guarded), new Set(streetTrees.values()))
  assert.equal(guarded.length, streetTrees.size)
  let count = 0
  for (const p of guarded) {
    assert.equal(streetClear(...p, 0.01), false, p.join())
    if (!avenue(p)) continue
    count++
    if (p[0] < -602) continue // At the kerb before Newnham College, see below.
    assert.equal(pavementLift(...p), 0)
    for (const f of [east, west]) {
      const clearance = roadWidth(f) / 2 + footWidth(f) + 0.5
      for (let i = 1; i < f.points.length; i++)
        assert.ok(nearest(...p, f.points[i - 1], f.points[i]) >= clearance ** 2, p.join())
    }
  }
  assert.equal(count, 29)
})

test('The planes before Newnham College stand behind the kerb, with room to walk between them and the walls', () => {
  const planes = [...streetTrees.values()].filter((p) => avenue(p) && p[0] < -602)
  assert.equal(planes.length, 8)
  for (const [x, z] of planes) {
    const i = west.points.findIndex((p, j) => j && x < p[0]) - 1
    const { point, half, d } = roadSection(west, i)
    const t = (x - west.points[i][0]) / (west.points[i + 1][0] - west.points[i][0])
    const [, , kerb] = point(t, half, 0)
    assert.ok(z > kerb + 0.35, `${x} stands on the road`)
    assert.ok(pavementLift(x, z) > 0, `${x} stands behind the pavement`)
    // Along the avenue past the stem, as wide as a walker needs.
    for (let s = -1.5; s <= 1.5; s += 0.25) {
      const [px, , pz] = point(t + s / d, half, 0)
      assert.ok(streetClear(px, z - kerb + pz + 0.75, 0.33), `${x}: no way past at ${s}`)
    }
  }
})

test('No tree between Vinery Road and Perne Road stands in a carriageway', () => {
  const roads = region.roads.filter((f) => !/^(footway|cycleway|path|steps)$/.test(f.tags.highway))
  const inside: string[] = []
  for (const tree of region.trees) {
    const [x, z] = regionalTreePoint(tree)
    if (x < 2250 || x > 2560 || z < 60 || z > 1960) continue
    for (const f of roads)
      for (let i = 1; i < f.points.length; i++)
        if (nearest(x, z, f.points[i - 1], f.points[i]) < (roadWidth(f) / 2) ** 2)
          inside.push(f.id + ' ' + tree)
  }
  assert.deepEqual(inside, [])
})

test('Both sides of Sidgwick Avenue remain clear along the Faculty of Classics', () => {
  for (let i = 0; i < east.points.length - 1; i++) {
    const { point, d, half } = roadSection(east, i)
    for (let j = 0; j <= Math.ceil(d * 2); j++) {
      for (const side of [-1, 0, 1]) {
        const [x, , z] = point(j / Math.ceil(d * 2), side * (half + footWidth(east) / 2), 0)
        assert.ok(streetClear(x, z, 0.6), [x, z].join())
      }
    }
  }
})
