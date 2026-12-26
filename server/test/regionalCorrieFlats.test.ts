import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import bend from '../../client/src/three/blocks/w172658458'
import north from '../../client/src/three/blocks/w172654072'
import middle from '../../client/src/three/blocks/w172654073'
import south from '../../client/src/three/blocks/w172654082'
import west from '../../client/src/three/blocks/w172658454'
import east from '../../client/src/three/blocks/w173054752'
import hall from '../../client/src/three/blocks/w172658463'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import {
  corrieEdges,
  corrieRings,
  court,
  hut,
  hutSize,
  squares,
} from '../../client/src/three/regional/corriePlan'
import { toWorld } from '../../client/src/three/regional/homePlan'
import { streetClear } from '../../client/src/three/streetPlan'

/** Whether a point lies in the outline and at least 45 cm from its walls. */
function within([x, z]: Vec2, ring: Vec2[]) {
  let odd = false
  for (const [i, [a, b]] of ring.entries()) {
    const [c, d] = ring[(i + 1) % ring.length]
    if (b > z !== d > z && x < a + ((c - a) * (z - b)) / (d - b)) odd = !odd
    const t = Math.min(1, Math.max(0, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)))
    if (Math.hypot(x - a - t * (c - a), z - b - t * (d - b)) < 0.45) return false
  }
  return odd
}
const [w, d] = hutSize
const hallRing: Vec2[] = [
  [0, 0],
  [w, 0],
  [w, d],
  [0, d],
].map((p) => toWorld(hut, p as Vec2))

const groups: [string, BuildingDetail[], number][] = [
  ['the bend of Corrie Road', [bend], 11.3],
  ['the row of three blocks', [north, middle, south], 11.3],
  ['the court', [west, east], 6.9],
  ['the hut', [hall], 4.5],
]
for (const [name, models, ridge] of groups)
  test(`The walls and roofs at ${name} close from every side and from above`, (t) => {
    t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
    const k = new Kit('building')
    for (const m of models) assert.equal(m.mass!(k, region.buildings.find((b) => b.id === m.id)!), true)
    const group = k.finish()
    t.after(() => disposeGroup(group))
    group.updateMatrixWorld()
    let triangles = 0
    group.traverse((o) => {
      if (!(o instanceof T.Mesh)) return
      o.material = new T.MeshBasicMaterial({ side: T.DoubleSide })
      const { index, attributes } = o.geometry as T.BufferGeometry
      triangles += ((index ?? attributes.position).count / 3) * (o instanceof T.InstancedMesh ? o.count : 1)
    })
    assert.ok(triangles < 25000 * models.length, `${name} has ${Math.round(triangles)} triangles`)

    const rings = models.map((m) => corrieRings.get(m.id) ?? hallRing)
    const xs = rings.flat().map((p) => p[0]),
      zs = rings.flat().map((p) => p[1])
    const ray = new T.Raycaster()
    const open: string[] = []
    let rays = 0
    // The first face on the way in must look back at the viewer. An open side shows the inside of a wall.
    const outer = (from: T.Vector3, to: T.Vector3) => {
      ray.set(from, to.clone().sub(from).normalize())
      const hit = ray.intersectObject(group)[0]
      if (!hit) return
      const matrix = hit.object.matrixWorld.clone()
      if (hit.instanceId !== undefined)
        matrix.fromArray((hit.object as T.InstancedMesh).instanceMatrix.array, hit.instanceId * 16)
      rays++
      if (hit.face!.normal.clone().transformDirection(matrix).dot(ray.ray.direction) > 0.02)
        open.push(
          hit.point
            .toArray()
            .map((n) => n.toFixed(2))
            .join()
        )
      return hit
    }
    let roofs = 0
    for (let x = Math.min(...xs) + 0.7; x < Math.max(...xs); x += 1.7)
      for (let z = Math.min(...zs) + 0.7; z < Math.max(...zs); z += 1.7) {
        if (!rings.some((ring) => within([x, z], ring))) continue
        const down = outer(new T.Vector3(x, 30, z), new T.Vector3(x + 0.01, 0, z))
        assert.ok(down, `No roof at ${x.toFixed(1)}, ${z.toFixed(1)}`)
        assert.ok(down.point.y > 2.1 && down.point.y < ridge + 0.6, `Roof at ${down.point.y}`)
        roofs++
        for (let i = 0; i < 3; i++) {
          const a = x * 3 + z * 7 + i * 2.1
          outer(
            new T.Vector3(x + 60 * Math.cos(a), 1 + ((i * 17 + x + z) % 24), z + 60 * Math.sin(a)),
            new T.Vector3(x, 0.4 + ((x * 5 + z * 3 + i) % ridge), z)
          )
        }
      }
    assert.ok(roofs > 25)
    // A ray may slip in at the seam of two tiles. An open wall or gable lets through many more.
    assert.ok(
      open.length < rays * 0.01,
      `Open sides at ${open.slice(0, 5).join(' | ')} (${open.length} of ${rays})`
    )
  })

test('A walker reaches every door and review camera, but not through porches, fences or cars', () => {
  for (const { view, id } of groups.flatMap(([, models]) => models))
    assert.ok(streetClear(view[0], view[1], 0.4), id)
  for (const frame of Object.values(squares)) {
    assert.ok(streetClear(...toWorld(frame, [6.3, -2.1]), 0.4), `Blocked porch at ${frame.x}, ${frame.z}`)
    assert.ok(!streetClear(...toWorld(frame, [6.3, -0.8]), 0.1), 'Nobody walks through the porch')
  }
  for (const p of [
    [5.9, 6.8],
    [16.7, 6.8],
    [3.5, -0.55],
  ] as Vec2[])
    assert.ok(streetClear(...toWorld(court, p), 0.35), `Blocked way in the court at ${p}`)
  for (const { id, centre } of corrieEdges) assert.ok(!streetClear(...centre, 0.05), id)
})
