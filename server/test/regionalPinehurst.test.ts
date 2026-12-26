import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Group, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import { disposeGroup, Kit, rigid } from '../../client/src/three/kit'
import { paintBlockPlan } from '../../client/src/three/regional/homeBlockPaint'
import { blockPlans, type BlockPlan } from '../../client/src/three/regional/homeBlockPlan'
import { toWorld } from '../../client/src/three/regional/homePlan'

function model(plan: BlockPlan, scope: 'district' | 'building') {
  const k = new Kit(scope)
  rigid(k, plan.datum, () => paintBlockPlan(k, plan))
  return k.finish()
}

test('Both Pinehurst blocks fit the full-detail budget including every fitting and bar', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  for (const id of ['w148617074', 'w148617079']) {
    for (const scope of ['district', 'building'] as const) {
      const group = model(blockPlans.get(id)!, scope)
      t.after(() => disposeGroup(group))
      let triangles = 0
      group.traverse((m) => {
        if (!(m instanceof Mesh)) return
        const copies = m instanceof InstancedMesh ? m.count : 1
        const g = m.geometry
        triangles += (copies * (g.index ?? g.attributes.position).count) / 3
      })
      assert.ok(triangles > 0 && triangles <= 7000, id + ' ' + scope + ' has ' + triangles + ' triangles')
    }
  }
})

/** Distance behind the brick face at an eye-level or raised sightline. */
function front(group: Group, { frame }: BlockPlan) {
  const direction = new Vector3(frame.dz, 0, -frame.dx)
  return (u: number, y: number, finish: string) => {
    const [x, z] = toWorld(frame, [u, -3])
    const ray = new Raycaster(new Vector3(x, y, z), direction, 0, 5)
    const first = ray.intersectObject(group)[0]
    assert.ok(first?.object instanceof Mesh, 'Nothing at ' + [u, y])
    assert.equal(first.object.material.name, finish, 'Unexpected finish at ' + [u, y])
    return first.distance - 3
  }
}

test('Manor Court retains its subdivided windows and all three projecting balcony tiers', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  const plan = blockPlans.get('w148617074')!
  const group = model(plan, 'building')
  t.after(() => disposeGroup(group))
  const at = front(group, plan)
  // The centre light of the first five-light casement has a vertical
  // bar and two fine crossbars in front of the recessed glass.
  const centre = 7.296
  const depth = at(centre + 0.14, 1.4, 'glass')
  assert.ok(depth > 0.07 && depth < 0.12)
  assert.ok(at(centre, 1.4, 'matte') < depth)
  for (const y of [1.133, 1.667]) assert.ok(at(centre + 0.14, y, 'matte') < depth)
  assert.ok(at(centre + 0.14, 0.57, 'matte') < -0.04)
  for (const y of [3.05, 6.1, 9.15]) {
    assert.ok(at(centre, y - 0.08, 'paintedStock') < -1.25)
    assert.ok(at(centre, y + 0.5, 'brick') < -1.24)
  }
})

test('Redwood Lodge retains open railings with the glazing at the back of each recess', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  const plan = blockPlans.get('w148617079')!
  const group = model(plan, 'building')
  t.after(() => disposeGroup(group))
  const at = front(group, plan)
  for (const centre of [1.484, 10.386]) {
    for (const y of [3.42, 6.19]) {
      assert.ok(at(centre, y, 'glass') > 1.28)
      assert.ok(at(centre + 0.059, y, 'matte') < 0.06)
    }
  }
})
