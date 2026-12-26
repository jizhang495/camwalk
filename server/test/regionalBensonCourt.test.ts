import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { Box3, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import lutyens, { bay, bays, stackTop } from '../../client/src/three/blocks/w23694373'
import southWest from '../../client/src/three/blocks/w26216870'
import northEast from '../../client/src/three/blocks/w137992303'
import southEast from '../../client/src/three/blocks/w137992304'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import {
  buckinghamFloors,
  doorWall,
  lower,
  parapet,
  upper,
} from '../../client/src/three/regional/buckinghamDecks'
import { lutyensSolids, willow } from '../../client/src/three/regional/lutyensPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

// Lowest cover, highest point and budget of each model, above its foundation.
const models: [BuildingDetail, number, number, number][] = [
  [lutyens, 7.4, stackTop + 0.1, 60000],
  [southWest, 3.2, 10.9, 25000],
  [northEast, 5.3, 7.4, 25000],
  [southEast, 5, 9.6, 25000],
]
const site = (m: BuildingDetail) => region.buildings.find((f) => f.id === m.id)!
const inside = ([x, z]: Vec2, ring: Vec2[]) =>
  ring.reduce((odd, [a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    return b > z !== d > z && x < a + ((z - b) * (c - a)) / (d - b) ? !odd : odd
  }, false)

function build(t: TestContext, m: BuildingDetail) {
  const k = new Kit('building')
  assert.equal(m.mass!(k, site(m)), true, m.id)
  const model = k.finish()
  t.after(() => disposeGroup(model))
  model.updateMatrixWorld()
  return model
}

test('The roofs of Benson Court and Buckingham Court cover their plans and face the sky', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  const down = new Vector3(0, -1, 0)
  // The end of the south-east range that is planted, and its car park door
  const [south, east, , , , bar, , west] = site(southEast).points
  const open = [
    south,
    east,
    bar,
    [west[0] + 0.88 * (south[0] - west[0]), west[1] + 0.88 * (south[1] - west[1])],
  ] as Vec2[]
  for (const [m, low, high, budget] of models) {
    const model = build(t, m),
      { points } = site(m)
    let triangles = 0
    model.traverse((o) => {
      if (!(o instanceof Mesh)) return
      const { index, attributes } = o.geometry
      triangles += ((index ?? attributes.position).count / 3) * (o instanceof InstancedMesh ? o.count : 1)
    })
    assert.ok(triangles < budget, `${m.id} has ${triangles} triangles`)
    const box = new Box3().setFromObject(model)
    assert.ok(Math.abs(box.max.y - high) < 0.35, `${m.id} rises to ${box.max.y}`)
    const xs = points.map((p) => p[0]),
      zs = points.map((p) => p[1])
    for (let x = Math.min(...xs) + 0.31; x < Math.max(...xs); x += 0.93)
      for (let z = Math.min(...zs) + 0.27; z < Math.max(...zs); z += 0.93) {
        if (!inside([x, z], points) || (m === southEast && inside([x, z], open))) continue
        const [hit] = new Raycaster(new Vector3(x, 40, z), down).intersectObject(model)
        const where = `${m.id} at ${x.toFixed(1)}, ${z.toFixed(1)}`
        assert.ok(hit && hit.point.y > low, `${where} is open: ${hit?.point.y}`)
        if (!(hit.object instanceof InstancedMesh))
          assert.ok(hit.face!.normal.y > -0.01, `${where} is inside out`)
      }
  }
})

test('Twenty-five bays fill the Lutyens front', () => {
  const [, east, north] = site(lutyens).points
  const spare = distance(east, north) - bay * bays
  assert.ok(spare > 0.8 && spare < 2.2, String(spare))
})

test('The raised passage at Buckingham Court is reached by steps from the lawn', () => {
  for (const { way, corners } of buckinghamFloors) {
    const area = corners.reduce((sum, [x, , z], i) => {
      const [u, , v] = corners[(i + 1) % 4]
      return sum + z * u - x * v
    }, 0)
    assert.ok(area > 0.5, way + ' faces down')
    assert.ok(corners.every(([x, y, z]) => y <= upper && y > walkHeight(x, z, 0) - 3))
  }
  const lawn: Vec2 = [-194, -657.4],
    south: Vec2 = [-196.6, -643.2],
    north: Vec2 = [-217.8, -663.85]
  for (const [p, y] of [
    [south, lower],
    [north, upper],
  ] as [Vec2, number][]) {
    assert.ok(Math.abs(walkHeight(...p) - y) < 0.01)
    assert.ok(streetClear(...p, 0.75, false, y))
  }
  for (const end of [south, north]) {
    const route = walkingRoute(lawn, end, walkHeight(...lawn), walkHeight(...end))
    assert.ok(route.length, 'No route to the passage')
    // Every leg climbs by steps, never through a wall or up a ledge.
    let y = walkHeight(...route[0])
    route.slice(1).forEach((b, i) => {
      const a = route[i],
        n = Math.ceil(distance(a, b) / 0.2)
      for (let j = 1; j <= n; j++) {
        const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        const next = walkHeight(...p)
        assert.ok(Math.abs(next - y) < 0.2, `Ledge at ${p}`)
        assert.ok(streetClear(...p, 0.4, false, next), `Wall at ${p}`)
        y = next
      }
    })
  }
})

test('The passage is open to the wall over the car park door, and its parapets and the high door steps are solid', () => {
  const mid = ([a, b]: Vec2, [c, d]: Vec2): Vec2 => [(a + c) / 2, (b + d) / 2]
  const wall = mid(...doorWall),
    away: Vec2 = [(wall[0] + 205) / 20, (wall[1] + 651) / 20]
  for (const d of [0.7, 1.5, 2.5]) {
    const n = Math.hypot(...away),
      p: Vec2 = [wall[0] - (away[0] / n) * d, wall[1] - (away[1] / n) * d]
    assert.ok(
      Math.abs(walkHeight(...p) - lower) < 0.01,
      `${d} m from the wall the floor is ${walkHeight(...p)}`
    )
    assert.ok(streetClear(...p, 0.33, false, lower), `${d} m from the wall something is in the way`)
  }
  assert.ok(!streetClear(...wall, 0.2))
  for (const [i, p] of parapet.slice(1).entries()) assert.ok(!streetClear(...mid(parapet[i], p), 0))
  const steps = lutyensSolids.filter((s) => s.id.startsWith('lutyens-step'))
  assert.ok(steps.length && steps.length < 5)
  // People walk through the curtains of the willow and stand below its crown.
  assert.ok(!streetClear(...willow.at, 0) && streetClear(willow.at[0] - 2, willow.at[1], 0.4))
})

test('Each review camera stands on clear ground', () => {
  assert.equal(new Set(models.map(([m]) => m.name)).size, models.length)
  for (const [m] of models) assert.ok(streetClear(m.view[0], m.view[1], 0.45), m.id)
})
