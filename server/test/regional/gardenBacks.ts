import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../../client/src/geo'
import { region } from '../../../client/src/geo/region'
import { homePlans, toWorld } from '../../../client/src/three/regional/homePlan'
import { places } from '../../../client/src/three/regional/places'
import { streetClear } from '../../../client/src/three/streetPlan'
import { walkHeight } from '../../../client/src/three/walkHeight'

const clear = ([x, z]: Vec2) => streetClear(x, z, 0.33, false, walkHeight(x, z))
function section([x, z]: Vec2, [u, v]: Vec2) {
  const dx = u - x,
    dz = v - z,
    length = Math.hypot(dx, dz)
  const at = (t: number, side = 0): Vec2 => [
    x + t * dx - (side * dz) / length,
    z + t * dz + (side * dx) / length,
  ]
  return { at, length }
}

test('The garden fences stop a walker at the timber or hedge and leave room on both sides', () => {
  for (const name of ['strettenNorthBacks', 'strettenBacks', 'gardenWalkBacks', 'selwynBacks']) {
    const walls = places.get(name)?.walls
    assert.ok(walls?.length, name)
    for (const [label, line, depth] of walls)
      for (let i = 1; i < line.length; i++) {
        const { at } = section(line[i - 1], line[i])
        const tag = name + ' ' + label + ' ' + i
        const side = depth / 2 + 0.44
        assert.ok(!clear(at(0.5)), tag)
        // A crossing fence can meet this one at the midpoint.
        assert.ok(
          [0.5, 0.33, 0.67, 0.2, 0.8].some((t) => clear(at(t, side)) && clear(at(t, -side))),
          tag
        )
      }
  }
})

test('The new returns leave the side drives and the neighbouring paths to the doors clear', () => {
  // The wing of w166588850 already comes within 1 m of the Garden Walk
  // spur's centre line. Check a 1.2 m strip with the usual walking radius.
  for (const id of ['w1210970127', 'w148617091']) {
    const drive = region.roads.find((f) => f.id === id)!
    for (let i = 1; i < drive.points.length; i++) {
      const { at, length } = section(drive.points[i - 1], drive.points[i])
      for (let s = 0; s < length; s += 0.4)
        for (const side of [-0.6, 0, 0.6]) assert.ok(clear(at(s / length, side)), id + ' at ' + s)
    }
  }
  // Both houses on the Garden Walk spur, the mews approach at Selwyn,
  // and the pairs beside the gates on Garden Walk and Stretten Avenue.
  const sites = new Set(['w1210970128', 'w1210970130', 'w161867965', 'w161867960', 'w191231157', 'w175585109'])
  for (const name of ['strettenNorthBacks', 'gardenWalkBacks', 'selwynBacks']) {
    const [west, north, east, south] = places.get(name)!.bounds!
    for (const h of homePlans.near({ west, north, east, south })) {
      if (!sites.has(h.id)) continue
      const path = h.garden?.path?.map((p) => toWorld(h.frame, p))
      assert.ok(path && path.length > 1, h.id)
      for (let i = 1; i < path.length; i++) {
        const { at, length } = section(path[i - 1], path[i])
        for (let s = 0.1; s < length; s += 0.25) assert.ok(clear(at(s / length)), h.id)
      }
      sites.delete(h.id)
    }
  }
  assert.deepEqual([...sites], [])
})
