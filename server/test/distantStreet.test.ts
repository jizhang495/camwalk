import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ArrayCamera, Box3, InstancedMesh, Mesh, PerspectiveCamera, Texture, TextureLoader } from 'three'
import { DetailPack } from '../../client/src/three/blocks/detailPacks'
import { DistrictStream, type District } from '../../client/src/three/districtStream'
import { foundationLevel } from '../../client/src/three/foundations'
import { build, disposeGroup, inSections, rigid, Kit } from '../../client/src/three/kit'
import { flat } from '../../client/src/three/regional/homeFinish'
import { lightRoom, paintWindow, type Hole } from '../../client/src/three/regional/homeFronts'
import { homePlans } from '../../client/src/three/regional/homePlan'
import { terraceOpening } from '../../client/src/three/regional/homeTerrace'
import { paintHome } from '../../client/src/three/regional/suburbanHome'

function terrace(paint: (distant: boolean) => void): District {
  function* sections(k: Kit, distant = false) {
    k.box(0, 0, 0, 1, 2, 3, '#885533')
    paint(distant)
    yield
  }
  return {
    ...inSections(sections),
    distantSections: (k) => sections(k, true),
    distance: (x) => Math.abs(x),
  }
}

test('A distant street upgrades in place before 150 m and a reversal can cancel a pending reduction', (t) => {
  let now = 0
  t.mock.method(performance, 'now', () => now)
  const built: boolean[] = []
  const street = terrace((distant) => {
    built.push(distant)
    now += 8
  })
  const stream = new DistrictStream()
  const camera = new PerspectiveCamera()
  const walk = (x: number) => stream.buildPending(5, x, 0, camera)
  stream.select(new Set([street]))
  walk(185)
  walk(180)
  const original = stream.root.children[0]
  assert.ok(original.userData.distantStreet)
  walk(170)
  assert.deepEqual(built, [true])
  walk(160)
  assert.equal(stream.root.children[0], original)
  walk(156)
  const detailed = stream.root.children[0]
  assert.notEqual(detailed, original)
  assert.equal(detailed.userData.distantStreet, undefined)
  walk(195)
  assert.deepEqual(built, [true, false])
  walk(240)
  walk(145)
  assert.deepEqual(built, [true, false, true])
  assert.equal(stream.root.children.length, 1)
  assert.equal(stream.root.children[0], detailed)
  stream.dispose()
})

test('A stationary zoomed turn upgrades a terrace once and keeps the old model until ready', (t) => {
  let now = 0
  t.mock.method(performance, 'now', () => now)
  const built: boolean[] = []
  const street = terrace((distant) => {
    built.push(distant)
    now += 8
  })
  street.terraceBounds = { x: 0, z: 0, radius: 20 }
  const stream = new DistrictStream()
  const camera = new PerspectiveCamera()
  const frame = (x: number, zoom: number, yaw: number, budget = 500) => {
    camera.zoom = zoom
    camera.position.x = x
    camera.rotation.y = yaw
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    stream.buildPending(budget, x, 0, camera)
    assert.equal(stream.root.children.length, 1)
    assert.ok(stream.hasModel(street))
  }
  stream.select(new Set([street]))
  frame(230, 1, 0)
  const original = stream.root.children[0]
  frame(230, 4, 0)
  assert.deepEqual(built, [true])
  // A fast pan can reverse before the queued upgrade gets a budget.
  frame(230, 4, Math.PI / 2, 0)
  frame(230, 4, -Math.PI / 2)
  assert.deepEqual(built, [true])
  assert.equal(stream.root.children[0], original)
  frame(230, 4, Math.PI / 2, 5)
  assert.deepEqual(built, [true, false])
  assert.equal(stream.root.children[0], original)
  frame(230, 4, -Math.PI / 2)
  const detailed = stream.root.children[0]
  assert.notEqual(detailed, original)
  assert.equal(detailed.userData.distantStreet, undefined)
  frame(230, 4, Math.PI / 2)
  frame(230, 4, 0)
  assert.equal(stream.root.children[0], detailed)
  assert.deepEqual(built, [true, false])
  frame(230, 1, 0)
  frame(160, 4, -Math.PI / 2)
  assert.deepEqual(built, [true, false, true, false])
  stream.dispose()
})

test('Arriving zoomed in still builds an offscreen terrace at the distant tier', () => {
  const built: boolean[] = []
  const street = terrace((distant) => built.push(distant))
  street.terraceBounds = { x: 0, z: 0, radius: 20 }
  const stream = new DistrictStream()
  const camera = new PerspectiveCamera()
  camera.zoom = 4
  camera.updateProjectionMatrix()
  stream.select(new Set([street]))
  stream.buildPending(500, 230, 0, camera)
  assert.deepEqual(built, [true])
  assert.ok(stream.hasModel(street))
  camera.rotation.y = Math.PI / 2
  camera.updateMatrixWorld()
  stream.buildPending(500, 230, 0, camera)
  assert.deepEqual(built, [true, false])
  stream.dispose()
})

test('A terrace touching the edge of a zoomed view upgrades even when its centre is outside', () => {
  const built: boolean[] = []
  const street = terrace((distant) => built.push(distant))
  street.terraceBounds = { x: 340, z: -270, radius: 86 }
  const stream = new DistrictStream()
  const camera = new PerspectiveCamera()
  stream.select(new Set([street]))
  stream.buildPending(500, 230, 0, camera)
  camera.zoom = 4
  camera.updateProjectionMatrix()
  stream.buildPending(500, 230, 0, camera)
  assert.deepEqual(built, [true, false])
  stream.dispose()
})

test('A reserved street follows the lens on return, while survey and stereo views keep full detail', () => {
  const stream = new DistrictStream()
  const camera = new PerspectiveCamera()
  const built: boolean[] = []
  const selection = new Set([terrace((distant) => built.push(distant))])
  stream.select(selection)
  stream.buildPending(500, 230, 0, camera)
  const parked = stream.root.children[0]
  stream.buildPending(0, 155, 0, camera)
  stream.select(new Set(), undefined, selection)
  assert.equal(stream.root.children.length, 0)
  camera.zoom = 2
  stream.select(selection)
  assert.equal(stream.root.children[0], parked)
  stream.buildPending(500, 230, 0, camera)
  assert.deepEqual(built, [true, false])
  camera.zoom = 1
  stream.buildPending(500, 230, 0, camera)
  stream.buildPending(Infinity, 230, 0, camera)
  stream.buildPending(500, 230, 0, new ArrayCamera())
  assert.deepEqual(built, [true, false, true, false])
  assert.equal(stream.root.children[0].userData.distantStreet, undefined)
  stream.dispose()
})

test('Changing direction cannot cancel a detail pack that landed during an upgrade', async () => {
  const stream = new DistrictStream()
  const camera = new PerspectiveCamera()
  const street = terrace(() => {})
  const pack = new DetailPack({ ids: ['shop'], load: async () => [{ id: 'shop' }] }, new Map())
  street.detail = {
    packs: [pack],
    revision: () => Number(pack.ready),
    subscribe: (notify) => pack.subscribe(notify),
  }
  stream.select(new Set([street]))
  stream.buildPending(500, 250, 0, camera)
  const fitted = stream.root.children[0]
  assert.equal(typeof fitted.userData.fittedAt, 'number')
  stream.buildPending(0, 145, 0, camera)
  await pack.load()
  stream.buildPending(500, 250, 0, camera)
  const final = stream.root.children[0]
  assert.notEqual(final, fitted)
  assert.equal(final.userData.fittedAt, undefined)
  assert.equal(final.userData.distantStreet, true)
  stream.dispose()
})

test('Zooming preserves the colours of paired sashes, flush casements and back windows', () => {
  const [home] = homePlans.get('w129692342')!
  for (const thrift of [false, true])
    for (const glazing of ['top', 'sash'] as const)
      for (const plain of [false, true]) {
        const plan = { ...home, options: { ...home.options, thrift, glazing, flatBacks: true } }
        const o: Hole = { kind: 'window', x: 1.32, low: 0.84, top: 2.3, deep: 0.12, w: 1.7, lights: 2, plain }
        const k = new Kit()
        const panes = new Set<string>()
        k.tri = (_a, _b, _c, tint) => {
          if (tint.startsWith('glass:')) panes.add(tint)
        }
        if (thrift) terraceOpening(k, plan, o, () => flat('#cccccc'), false)
        else paintWindow(k, plan, o, 4)
        assert.deepEqual(panes, new Set([lightRoom(plan, o, 0), lightRoom(plan, o, 1)]))
        assert.equal(panes.size, thrift || plain || glazing === 'sash' ? 2 : 1)
      }
})

test('Ross Street keeps its roof and chimney height, and an open Sturton passage keeps all its faces', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  const measure = (id: string, distant: boolean) => {
    const [home] = homePlans.get(id)!
    const model = build((k) => rigid(k, foundationLevel(home.site), () => paintHome(k, home, distant)))
    const height = new Box3().setFromObject(model).max.y
    let triangles = 0
    model.traverse((mesh) => {
      if (!(mesh instanceof Mesh)) return
      const { index, attributes } = mesh.geometry
      triangles += ((index ?? attributes.position).count / 3) * (mesh instanceof InstancedMesh ? mesh.count : 1)
    })
    disposeGroup(model)
    return { triangles, height }
  }
  const full = measure('w129692342', false)
  const distant = measure('w129692342', true)
  assert.ok(distant.triangles < full.triangles)
  assert.equal(distant.height, full.height)
  assert.deepEqual(measure('w129692342', false), full)
  assert.deepEqual(measure('w827854971', true), measure('w827854971', false))
})
