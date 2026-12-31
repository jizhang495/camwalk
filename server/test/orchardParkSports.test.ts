import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Triangle, Vector3 } from 'three'
import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { nearest } from '../../client/src/three/roadPlan'
import muga, { game, deep, width } from '../../client/src/three/regional/places/plans/orchardMuga'
import play from '../../client/src/three/regional/places/plans/orchardPlay'
import skatepark, { skate, skateFloors } from '../../client/src/three/regional/places/plans/orchardSkate'
import football, { turf } from '../../client/src/three/regional/places/plans/orchardParkSports'
import padel, { park } from '../../client/src/three/regional/places/plans/orchardParkPadel'

test('The Orchard Park bowl and ramps are above terrain and climbable in both directions', () => {
  // The same a–c diagonal and 42 degree climbing limit as the pedestrian controller.
  const minY = Math.cos((42 * Math.PI) / 180)
  const normal = new Vector3(),
    centre = new Vector3()
  assert.ok(skateFloors.length)
  for (const { corners } of skateFloors) {
    const [a, b, c, d] = corners.map((p) => new Vector3(...p))
    for (const face of [new Triangle(a, b, c), new Triangle(a, c, d)]) {
      face.getMidpoint(centre)
      assert.ok(face.getNormal(normal).y >= minY, 'Unclimbable or reversed floor at ' + centre.toArray())
      assert.ok(centre.y >= terrainHeight(centre.x, centre.z), 'Buried floor at ' + centre.toArray())
    }
  }
})

test('The play park, MUGA and bowl stay accessible without crossing the school or booked pitches', () => {
  const lines = [...muga.walls, ...skatepark.walls, ...football.walls, ...padel.walls, ...play.walls]
  for (const { solids } of [muga, skatepark, football, padel, play])
    for (const [label, ring] of solids) lines.push([label, [...ring, ring[0]], 0, 0])
  const clear = ([x, z]: Vec2) =>
    lines.every(([, path, depth]) =>
      path.slice(1).every((b, i) => nearest(x, z, path[i], b) > (0.33 + depth / 2) ** 2)
    )
  // Approach the games area from the side and the bowl from the south.
  for (let i = 0; i <= 30; i++) {
    assert.ok(clear(game(width + 1.8 - i * 0.2, deep / 2)))
    assert.ok(clear(skate(-1.105, 13.5 - i * 0.25)))
    assert.ok(clear(skate(-3.45, 13.5 - i * 0.25)))
    // Enter the play park through both openings facing w1355392697.
    assert.ok(clear([-130.42, -3378.68 + 0.157 * i]))
    assert.ok(clear([-113.73 + 0.087 * i, -3379.7 + 0.189 * i]))
  }
  assert.ok(!clear([-119.44, -3351.55]), 'school hedge')
  assert.ok(!clear(turf(9.59, 0)))
  assert.ok(!clear(park(32.63, 4.69)))
})
