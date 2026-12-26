import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import north from '../../client/src/three/blocks/w1000934611'
import footpath from '../../client/src/three/blocks/w1000934612'
import south from '../../client/src/three/blocks/w1000934613'
import roadside from '../../client/src/three/blocks/w1000934614'
import corrie from '../../client/src/three/blocks/w1000934605'
import corrieFront from '../../client/src/three/blocks/w1000934606'
import garages from '../../client/src/three/blocks/w172658456'
import house from '../../client/src/three/blocks/w172644877'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { brackynPorches, east, onMap, west } from '../../client/src/three/regional/brackynPorches'
import { streetClear } from '../../client/src/three/streetPlan'

/** Whether a point lies in the outline and at least 30 cm from its walls. */
function within([x, z]: Vec2, ring: Vec2[]) {
  let odd = false
  for (const [i, [a, b]] of ring.entries()) {
    const [c, d] = ring[(i + 1) % ring.length]
    if (b > z !== d > z && x < a + ((c - a) * (z - b)) / (d - b)) odd = !odd
    const t = Math.min(1, Math.max(0, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)))
    if (Math.hypot(x - a - t * (c - a), z - b - t * (d - b)) < 0.3) return false
  }
  return odd
}
const site = (id: string) => region.buildings.find((b) => b.id === id)!
/** Outline under the roof. The house has an open corner between its porch and the west wall. */
function covered({ id, points }: { id: string; points: Vec2[] }): Vec2[] {
  if (id !== house.id) return points
  const [a, b, c, d] = points
  const at = (u: number, v: number): Vec2 => {
    const [e, f] = [u / Math.hypot(c[0] - b[0], c[1] - b[1]), v / Math.hypot(a[0] - b[0], a[1] - b[1])]
    return [b[0] + e * (c[0] - b[0]) + f * (a[0] - b[0]), b[1] + e * (c[1] - b[1]) + f * (a[1] - b[1])]
  }
  return [a, b, at(7.9, 0), at(7.9, 1.2), at(12.2, 1.2), d]
}
/** Buildings side by side on their own ground floor, ready for rays. */
function shell(models: BuildingDetail[]) {
  const k = new Kit('building')
  for (const m of models) assert.equal(m.mass!(k, site(m.id)), true)
  const group = k.finish()
  group.updateMatrixWorld()
  let triangles = 0
  group.traverse((o) => {
    if (!(o instanceof T.Mesh)) return
    o.material = new T.MeshBasicMaterial({ side: T.DoubleSide })
    const { index, attributes } = o.geometry as T.BufferGeometry
    const n = (index ?? attributes.position).count / 3
    triangles += n * (o instanceof T.InstancedMesh ? o.count : 1)
  })
  return { group, triangles }
}

const groups: [string, BuildingDetail[], number][] = [
  ['Brackyn Road', [north, footpath, south, roadside], 10.3],
  ['Corrie Road', [corrie, corrieFront], 10.3],
  ['the garages', [garages], 4.1],
  ['1b Brackyn Road', [house], 5.5],
]
for (const [name, models, ridge] of groups)
  test(`The walls and roofs at ${name} close from every side and from above`, (t) => {
    t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
    const { group, triangles } = shell(models)
    t.after(() => disposeGroup(group))
    assert.ok(triangles < 20000 * models.length, name + ' has ' + Math.round(triangles) + ' triangles')
    const rings = models.map((m) => covered(site(m.id)))
    const xs = rings.flat().map((p) => p[0]),
      zs = rings.flat().map((p) => p[1])
    const [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]
    const ray = new T.Raycaster()
    const open: string[] = []
    let rays = 0
    // The first face on the way in must look back at the viewer. An open side shows the inside of a wall.
    const outer = (from: T.Vector3, to: T.Vector3) => {
      ray.set(from, to.clone().sub(from).normalize())
      const hit = ray.intersectObject(group)[0]
      if (!hit) return
      const normal = hit
        .face!.normal.clone()
        .transformDirection(
          hit.instanceId === undefined
            ? hit.object.matrixWorld
            : new T.Matrix4().fromArray(
                (hit.object as T.InstancedMesh).instanceMatrix.array,
                hit.instanceId * 16
              )
        )
      rays++
      if (normal.dot(ray.ray.direction) > 0.02)
        open.push(
          hit.point
            .toArray()
            .map((n) => n.toFixed(2))
            .join()
        )
      return hit
    }
    let roofs = 0
    for (let x = x0 + 0.7; x < x1; x += 1.6)
      for (let z = z0 + 0.7; z < z1; z += 1.6) {
        const down = outer(new T.Vector3(x, 30, z), new T.Vector3(x + 0.01, 0, z))
        if (!rings.some((ring) => within([x, z], ring))) continue
        assert.ok(down, `No roof at ${x.toFixed(1)}, ${z.toFixed(1)}`)
        assert.ok(down.point.y > 2.2 && down.point.y < ridge + 1.7, `Roof at ${down.point.y}`)
        roofs++
        for (let i = 0; i < 3; i++) {
          const a = x * 3 + z * 7 + i * 2.1
          outer(
            new T.Vector3(x + 60 * Math.cos(a), 1 + ((i * 17 + x + z) % 24), z + 60 * Math.sin(a)),
            new T.Vector3(x, 0.4 + ((x * 5 + z * 3 + i) % ridge), z)
          )
        }
      }
    assert.ok(roofs > 20)
    // A ray may slip in at the seam of two tiles. An open wall or gable lets through many more.
    assert.ok(
      open.length < rays * 0.01,
      `Open sides at ${open.slice(0, 5).join(' | ')} (${open.length} of ${rays})`
    )
  })

test('A walker reaches each porch of the flats and every review camera', () => {
  for (const [, models] of groups)
    for (const { view, id } of models) assert.ok(streetClear(view[0], view[1], 0.4), id)
  const porches: Vec2[] = [
    onMap(west, [-2.3, 8.3]),
    onMap(west, [-8, 15.65]),
    onMap(east, [8.8, 8.6]),
    onMap(east, [-2.2, 25.6]),
    onMap(east, [14.4, 1.23]),
    onMap(east, [-7.7, 32.9]),
  ]
  for (const [x, z] of porches) assert.ok(streetClear(x, z, 0.4), `Blocked porch at ${x}, ${z}`)
  // Nobody walks through the brick beside the doors, the double doors in the inner corners, the six
  // posts of 1b Brackyn Road or a shrub.
  assert.equal(brackynPorches.filter(({ id }) => !id.includes('shrub')).length, 9 + 3 + 6)
  for (const { id, centre } of brackynPorches) assert.ok(!streetClear(...centre, 0.1), id)
})
