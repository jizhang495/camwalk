import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import { terrainHeight } from '@camwalk/shared'
import { region } from '../../client/src/geo/region'
import { foundationLevel } from '../../client/src/three/foundations'
import { build, disposeGroup, rigid } from '../../client/src/three/kit'
import { stationThreshold } from '../../client/src/three/regional/stationSquare'
import { length, yawOf } from '../../client/src/three/streetPlan'

test('Station Square follows the grade across the taxi rank, northern crossing and bus turn', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  const hall = region.buildings.find((b) => b.id === 'w5639400')!
  const [a, b] = hall.points.slice(14, 16)
  const x = (a[0] + b[0]) / 2,
    z = (a[1] + b[1]) / 2,
    yaw = yawOf(a, b),
    c = Math.cos(yaw),
    s = Math.sin(yaw)
  const group = build((k) =>
    rigid(k, foundationLevel(hall), () => k.at(x, 0, z, yaw, () => stationThreshold(k, length(a, b))))
  )
  t.after(() => disposeGroup(group))
  group.updateMatrixWorld()

  // Inspect the finished mesh. The hall is level, while the ground rises
  // across the rank. Sampling only the authored corners misses the folds.
  const ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0))
  function surface(u: number, v: number) {
    const grade = terrainHeight(u, v)
    ray.ray.origin.set(u, grade + 2, v)
    const hit = ray.intersectObject(group)[0]
    assert.ok(hit, 'Missing forecourt at ' + [u, v])
    return { offset: hit.point.y - grade, uv: hit.uv }
  }
  // Keep the infill below the service ways and paths, above the grass.
  // The herringbone courses must keep their metre scale across grid cuts.
  for (let i = -70; i < -12; i += 3) {
    for (let j = 11; j < 41; j += 2) {
      const u = x + i * c + j * s
      const v = z - i * s + j * c
      const { offset, uv } = surface(u, v)
      assert.ok(offset > -0.061 && offset < -0.037, 'Wrong paving height at ' + [u, v])
      assert.ok(uv && Math.hypot(uv.x - i, uv.y + j) < 0.001, 'Distorted paving at ' + [u, v])
    }
  }
  // Both sides of w1212222956, where the queue opens to the car-park lane.
  for (const [u, v] of [
    [1348, 1006],
    [1346, 998],
    [1345.8, 1000.5],
    [1338, 1000],
  ]) {
    const { offset } = surface(u, v)
    assert.ok(offset > -0.061 && offset < -0.021, 'Broken crossing at ' + [u, v])
  }
  for (const [u, v] of [
    [1351.28, 1085.4],
    [1341.91, 1106.41],
    [1328.4, 1100.38],
  ]) {
    assert.ok(Math.abs(surface(u, v).offset) < 0.02, 'Floating or buried apron at ' + [u, v])
  }
  // A walker beside the downhill bays should see a solid foot to the wall.
  ray.ray.direction.set(-s, 0, -c)
  for (const i of [16, 20, 24, 28]) {
    const u = x + i * c,
      v = z - i * s
    ray.ray.origin.set(u + 0.5 * s, terrainHeight(u, v) + 0.03, v + 0.5 * c)
    assert.ok(ray.intersectObject(group)[0]?.distance < 0.6, 'Gap below ticket hall at ' + [u, v])
  }
})
