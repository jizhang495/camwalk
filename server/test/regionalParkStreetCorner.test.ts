import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { DataTexture, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { region } from '../../client/src/geo/region'
import theatre from '../../client/src/three/blocks/w151527561'
import meeting from '../../client/src/three/blocks/w965378222'
import store from '../../client/src/three/blocks/w112080988'
import { foundationLevel } from '../../client/src/three/foundations'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { pavementLift } from '../../client/src/three/pavementHeight'
import { pavementBack } from '../../client/src/three/regional/parkStreetGround'
import { adcAt, meetingAt, parkStreetSolids, roomAt } from '../../client/src/three/regional/parkStreetPlan'
import { occupies, streetClear } from '../../client/src/three/streetPlan'

const models = [theatre, meeting, store]
const quiet = (t: TestContext) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
}
const site = (id: string) => region.buildings.find((b) => b.id === id)!

test('Every roof over the theatre, the Meeting House and the garden store is closed from above', (t) => {
  quiet(t)
  for (const model of models) {
    const b = site(model.id),
      k = new Kit('building')
    const words: string[] = []
    k.sign = (...a: Parameters<Kit['sign']>) => {
      words.push(a[5])
    }
    assert.equal(model.mass!(k, b), true)
    const root = k.finish()
    t.after(() => disposeGroup(root))
    root.updateMatrixWorld(true)
    let triangles = 0
    root.traverse((o) => {
      if (!(o instanceof Mesh)) return
      const g = o.geometry
      for (const v of g.attributes.position.array) assert.ok(Number.isFinite(v))
      triangles += ((g.index?.count ?? g.attributes.position.count) / 3) * ((o as { count?: number }).count ?? 1)
    })
    assert.ok(triangles < (model === store ? 25_000 : 60_000), model.id + ': ' + triangles)
    const xs = b.points.map((p) => p[0]),
      zs = b.points.map((p) => p[1])
    const ray = new Raycaster(),
      down = new Vector3(0, -1, 0)
    let seen = 0
    for (let x = Math.min(...xs) + 0.7; x < Math.max(...xs); x += 1.7)
      for (let z = Math.min(...zs) + 0.7; z < Math.max(...zs); z += 1.7) {
        if (!occupies(x, z, b, 0) || [0, 1, 2, 3].some((i) => !occupies(x + [0.45, -0.45, 0, 0][i], z + [0, 0, 0.45, -0.45][i], b, 0))) continue
        ray.set(new Vector3(x, 40, z), down)
        const hit = ray.intersectObject(root, true)[0]
        assert.ok(hit, model.id + ' is open at ' + [x, z].map((v) => v.toFixed(1)))
        assert.ok(hit.point.y > 3, model.id + ' has no roof at ' + [x, z].map((v) => v.toFixed(1)) + ', ' + hit.point.y.toFixed(1))
        seen++
      }
    assert.ok(seen > 40)
    // Only words read from dated photographs. No show titles and no shop name.
    for (const word of words)
      assert.match(word, /^(a|d|c|adc|theatre|THEATRE|ADC THEATRE   NO PARKING|QUAKERS|FRIENDS|MEETING|HOUSE|12|FRIENDS MEETING HOUSE|Jesus Lane Friends Meeting House|PARK STREET)$/)
  }
})

test('Flags reach every door and wall on the west side of Park Street', (t) => {
  quiet(t)
  const k = new Kit('district')
  for (const model of [theatre, meeting]) model.mass!(k, site(model.id))
  const root = k.finish()
  t.after(() => disposeGroup(root))
  root.updateMatrixWorld(true)
  const ray = new Raycaster(),
    down = new Vector3(0, -1, 0)
  const paved = (x: number, z: number) => {
    ray.set(new Vector3(x, 12, z), down)
    return ray
      .intersectObject(root, true)
      .find((h) => Math.abs(h.point.y - k.ground(x, z)) < 0.09)
  }
  for (const u of [2.4, 4.8, 5.9, 7.7, 9, 10.6]) {
    assert.ok(paved(...adcAt(u, 0.4)), 'theatre ' + u)
    assert.ok(paved(...adcAt(u, 2.2)), 'theatre ' + u)
  }
  // The flags of Jesus Lane pass the corner and meet these flags beyond it.
  assert.ok(pavementLift(...meetingAt(0.5, 0.5)) > 0.01)
  for (const u of [1.6, 2.5, 5.3]) assert.ok(paved(...meetingAt(u, 0.5)), 'meeting ' + u)
  for (const u of [0.6, 4, 8, 12]) assert.ok(paved(...roomAt(u, 0.4)), 'room ' + u)
  for (const side of [1, -1] as const) {
    const line = pavementBack(side)
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]]
      assert.ok(Math.hypot(b[0] - a[0], b[1] - a[1]) > 0.02)
      assert.ok(b[1] > a[1], 'the edge runs south without folding back')
    }
  }
})

test('Nothing solid on Park Street stands in a building or blocks the raised pavement', () => {
  const posts = /signal|bollard|bin/
  for (const s of parkStreetSolids)
    for (const [x, z] of [s.centre, ...s.points]) {
      assert.ok(!region.buildings.some((b) => occupies(x, z, b, 0)), s.id)
      if (!posts.test(s.id)) assert.ok(pavementLift(x, z) < 0.02, s.id + ' is on the pavement')
    }
  for (const model of models) {
    const [x, z, u, v] = model.view
    assert.ok(streetClear(x, z, 0.4), model.id)
    assert.ok(Math.hypot(u - x, v - z) > 5)
    assert.ok(Number.isFinite(foundationLevel(site(model.id))))
  }
})
