import assert from 'node:assert/strict'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { Fog, PerspectiveCamera, Box3, Vector3, Frustum, Matrix4, type Mesh } from 'three'
import { TileEncoder } from '../../tools/horizon/encode'
import { Horizon, projectedError } from '../../client/src/three/horizon'
import { parseHorizon, type HorizonFile } from '../../client/src/three/horizonData'
import {
  horizonDepth,
  streetDepth,
  streetFrustumDepth,
  streetHaze,
  nearLandmark,
} from '../../client/src/three/viewDepth'
import { HorizonOcclusion } from '../../client/src/three/horizonOcclusion'

const camera = () => new PerspectiveCamera(75, 1.7, 0.08, streetDepth)
const air = () => new Fog('#cbd8e1', 68, streetHaze)
const fixture = (x = 0, z = -421, faces = 1) => {
  const encoder = new TileEncoder()
  for (const owner of ['block:0,-4', 'tree:0,' + Math.floor(z / 72)]) {
    for (let i = 0; i < faces; i++)
      encoder.sink(owner)([x + i, 0, z], [x + 1 + i, 3, z], [x + 1 + i, 0, z], [0.25, 0.5, 0.8])
  }
  const { bounds, bytes, memory } = encoder.finish()
  const files = [
    ['1234567812345678', memory],
    ['fedcba0987654321', memory],
  ]
  return { record: [bounds, ...files], memory, data: () => new Uint8Array(gunzipSync(bytes)).buffer }
}
const index = (...tiles: unknown[]) => parseHorizon({ version: 1, errors: [1.8, 0.34], tiles })
const turn = () => new Promise<void>((resolve) => setImmediate(resolve))

test('the index overlaps linking and the first lighting programs finish before the first tile', async () => {
  const one = fixture()
  const view = camera()
  const fog = air()
  let pending = true,
    requests = 0,
    indices = 0,
    cancelled = 0
  const layer = new Horizon(() => false, 1 << 20, {
    async index() {
      indices++
      return index(one.record)
    },
    async tile() {
      requests++
      return one.data()
    },
  })
  const gl = { createQuery: () => null } as unknown as WebGL2RenderingContext
  const link = () => ({ pending: () => pending, cancel: () => cancelled++ })
  layer.connect(gl, (materials) => {
    assert.deepEqual(
      materials.map((m) => m.name),
      ['Distant daylight', 'Distant boughs']
    )
    return link()
  })
  layer.update(view, fog, 650, 0)
  await turn()
  assert.equal(indices, 1)
  assert.equal(layer.update(view, fog, 650, 16), true)
  assert.equal(view.far, streetDepth)
  assert.equal(requests, 0)
  pending = false
  layer.update(view, fog, 650, 32)
  assert.equal(requests, 1)
  layer.lost()
  pending = true
  layer.connect(gl, link)
  layer.dispose()
  assert.equal(cancelled, 1)
})

test('a wide city view bounds leaf draws and reuses the same coarse meshes at a smaller size', async () => {
  const sites = Array.from({ length: 18 }, (_, i) => fixture(i * 16 - 136, -430))
  const entries = index(...sites.map((s) => s.record))
  const cam = camera(),
    fog = air()
  let reads = 0
  const layer = new Horizon(() => false, 1024 * 1024, {
    index: async () => entries,
    tile: async (file) => {
      reads++
      const i = entries.findIndex((s) => s.coarse === file)
      assert(i >= 0)
      return sites[i].data()
    },
  })
  for (let n = 0; n < sites.length + 4; n++) {
    layer.update(cam, fog, 650, performance.now())
    await turn()
  }
  const tiles = layer.root.children as Mesh[]
  const leafDraws = () => tiles.filter((t) => t.geometry.groups.some((group) => group.materialIndex === 1))
  const versions = () => tiles.map((t) => t.geometry.index!.version)
  assert.equal(tiles.length, sites.length)
  assert.equal(leafDraws().length, sites.length)
  const before = versions()
  cam.rotation.y = 0.36
  layer.update(cam, fog, 650, performance.now())
  assert.equal(leafDraws().length, sites.length)
  layer.update(cam, fog, 480, performance.now())
  assert.equal(leafDraws().length, 0)
  layer.update(cam, fog, 650, performance.now())
  assert.equal(leafDraws().length, sites.length)
  assert.deepEqual(versions(), before)
  assert.equal(reads, sites.length)
  layer.dispose()
})

test('a broken fine tile falls back to coarse even when the player starts at full zoom', async () => {
  const f = fixture(),
    cam = camera(),
    fog = air()
  cam.zoom = 4
  cam.updateProjectionMatrix()
  for (const corrupt of [false, true]) {
    const received: number[] = []
    const layer = new Horizon(() => false, 2048, {
      index: async () => index(f.record),
      tile: async (file) => {
        received.push(file.error)
        if (file.error === 1.8) return f.data()
        if (corrupt) return new ArrayBuffer(3)
        throw new Error('missing detail')
      },
    })
    for (let i = 0; i < 12; i++) {
      layer.update(cam, fog, 650, performance.now())
      await turn()
    }
    assert.deepEqual(received, [0.34, 1.8])
    assert.equal(layer.root.children.length, 1)
    assert.equal(cam.far, horizonDepth)
    layer.dispose()
  }
})

test('one unavailable file shared between levels backs off on both sides of a zoom', async () => {
  const f = fixture(),
    cam = camera(),
    fog = air()
  const [bounds, low] = f.record
  let attempts = 0
  const layer = new Horizon(() => false, 2048, {
    index: async () => index([bounds, low, low]),
    tile: async () => {
      attempts++
      throw new Error('missing')
    },
  })
  for (const zoom of [4, 1, 4]) {
    cam.zoom = zoom
    cam.updateProjectionMatrix()
    let busy
    for (let i = 0; i < 5; i++) {
      busy = layer.update(cam, fog, 650, performance.now())
      await turn()
    }
    assert.equal(busy, false)
    assert.equal(attempts, 1)
    assert.equal(cam.far, streetDepth)
  }
  layer.dispose()
})

test('switching daylight cameras restores projection and haze on the old camera', async () => {
  const f = fixture(),
    cam = camera(),
    fog = air()
  const start = fog.color.clone()
  const layer = new Horizon(() => false, 2048, {
    index: async () => index(f.record),
    tile: async () => f.data(),
  })
  for (let i = 0; i < 15; i++) {
    layer.update(cam, fog, 650, performance.now())
    await turn()
  }
  assert.equal(cam.far, horizonDepth)
  assert.ok(!fog.color.equals(start))
  layer.update(camera(), air(), 650, performance.now())
  assert.equal(cam.far, streetDepth)
  assert.equal(fog.far, streetHaze)
  assert.ok(fog.color.equals(start))
  layer.dispose()
})

test('a wider view makes space by replacing a fine mesh before fetching the new street', async () => {
  const near = fixture(),
    far = fixture(250),
    fine = fixture(0, -421, 3)
  const cam = camera(),
    fog = air()
  const calls: number[] = []
  const budget = Math.max(near.memory + far.memory, fine.memory)
  assert.ok(budget < fine.memory + far.memory)
  const layer = new Horizon(() => false, budget, {
    index: async () => index([near.record[0], near.record[1], ['fedcba0987654321', fine.memory]], far.record),
    tile: async (file) => {
      calls.push(file.error)
      return file.error === 0.34 ? fine.data() : calls.length === 2 ? near.data() : far.data()
    },
  })
  const lens = async (zoom: number) => {
    cam.zoom = zoom
    cam.updateProjectionMatrix()
    for (let i = 0; i < 10; i++) {
      layer.update(cam, fog, 650, performance.now())
      await turn()
    }
  }
  await lens(4)
  assert.deepEqual(calls, [0.34])
  assert.equal(layer.root.children.length, 1)
  await lens(1)
  assert.deepEqual(calls, [0.34, 1.8, 1.8])
  assert.equal(layer.root.children.length, 2)
  layer.dispose()
})

test('a short zoomed screen refines the target before turning, without refining both wings', async () => {
  const targets = [fixture(-100, -634), fixture(-0.5, -634), fixture(100, -634)]
  const entries = index(...targets.map((t) => t.record))
  const cam = camera(),
    fog = air()
  cam.zoom = 4
  cam.updateProjectionMatrix()
  const height = 585
  const px = projectedError(cam, height, entries[1].bounds, 1.8)
  assert.ok(px > 4.1 && px < 4.8)
  const requests: [number, number][] = []
  const layer = new Horizon(() => false, 4096, {
    index: async () => entries,
    tile: async (file) => {
      const i = entries.findIndex((e) => e.coarse === file || e.fine === file)
      requests.push([i, file.error])
      return targets[i].data()
    },
  })
  for (let i = 0; i < 8; i++) {
    layer.update(cam, fog, height, performance.now())
    await turn()
  }
  assert.deepEqual(requests.sort(), [
    [0, 1.8],
    [1, 0.34],
    [2, 1.8],
  ])
  layer.dispose()
})

test('do not spend the zoom budget on a street already drawn by the close renderer', async () => {
  const f = fixture(0, -50),
    cam = camera(),
    fog = air()
  cam.zoom = 4
  cam.updateProjectionMatrix()
  let mounted = true
  const received: number[] = []
  const layer = new Horizon(() => mounted, 2048, {
    index: async () => index(f.record),
    tile: async (file) => {
      received.push(file.error)
      return f.data()
    },
  })
  const step = async () => {
    for (let i = 0; i < 6; i++) {
      layer.update(cam, fog, 650, performance.now())
      await turn()
    }
  }
  await step()
  assert.deepEqual(received, [1.8])
  mounted = false
  await step()
  assert.deepEqual(received, [1.8, 0.34])
  layer.dispose()
})

test('only extend the projection for valid daylight data, never the street frustum', async () => {
  const f = fixture(),
    cam = camera(),
    fog = air()
  const start = fog.color.getHex()
  const received: string[] = []
  let cover = false
  const layer = new Horizon((key) => key === 'block:0,-4' && cover, 4000, {
    index: async () => index(f.record),
    tile: async (file) => {
      received.push(file.hash)
      return f.data()
    },
  })
  const frame = () => layer.update(cam, fog, 650, performance.now())
  frame()
  assert.equal(cam.far, streetDepth)
  await turn()
  frame()
  await turn()
  for (let i = 0; i < 64; i++) frame()
  assert.equal(cam.far, horizonDepth)
  assert.ok(fog.far > 1300)
  assert.equal(received.length, 1)
  const wall = index(f.record)[0].bounds
  const view = new Frustum().setFromProjectionMatrix(
    new Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)
  )
  assert.equal(view.intersectsBox(wall), true)
  streetFrustumDepth(view, cam)
  assert.equal(view.intersectsBox(wall), false)
  const draw = () => (layer.root.children[0] as Mesh).geometry.drawRange.count
  assert.equal(draw(), 6)
  cover = true
  frame()
  assert.equal(draw(), 3)
  cam.position.z = -165
  frame()
  assert.equal(draw(), 0)
  cover = false
  frame()
  assert.equal(draw(), 3)
  layer.suspend()
  assert.equal(cam.far, streetDepth)
  assert.equal(fog.color.getHex(), start)
  assert.equal(fog.far, streetHaze)
  assert.equal(layer.root.visible, false)
  layer.dispose()
  assert.equal(layer.root.children.length, 0)
})

test('visible zoom upgrades retain the old geometry until ready, then reuse the finer mesh', async () => {
  const f = fixture(),
    cam = camera(),
    fog = air(),
    behind = fixture(0, 421)
  const requests: HorizonFile[] = []
  const layer = new Horizon(() => false, 2048, {
    index: async () => index(f.record, behind.record),
    tile: async (file) => {
      requests.push(file)
      return f.data()
    },
  })
  const frame = () => layer.update(cam, fog, 650, performance.now())
  frame()
  await turn()
  frame()
  await turn()
  frame()
  assert.equal(requests.length, 1)
  const original = layer.root.children[0]
  const bounds = index(f.record)[0].bounds
  const atOne = projectedError(cam, 650, bounds, 1.8)
  cam.zoom = 4
  cam.updateProjectionMatrix()
  assert.equal(projectedError(cam, 650, bounds, 1.8), 4 * atOne)
  frame()
  assert.equal(layer.root.children[0], original)
  assert.equal(requests[1].error, 0.34)
  await turn()
  frame()
  assert.equal(layer.root.children.length, 1)
  assert.notEqual(layer.root.children[0], original)
  cam.zoom = 1
  cam.updateProjectionMatrix()
  frame()
  assert.equal(requests.length, 2)
  layer.dispose()
})

test('a zoom pan immediately covers both streets and waits only for the peripheral refinement', async () => {
  const targets = [fixture(421, -20), fixture(421, 70)]
  const detail = [fixture(421, -20, 3), fixture(421, 70, 3)]
  const entries = index(
    ...targets.map((f, i) => [f.record[0], f.record[1], ['fedcba0987654321', detail[i].memory]])
  )
  const cam = camera(),
    fog = air()
  cam.zoom = 4
  cam.updateProjectionMatrix()
  const requests: number[][] = []
  const layer = new Horizon(() => false, 4096, {
    index: async () => entries,
    tile: async (file) => {
      const i = entries.findIndex((cell) => cell.coarse === file || cell.fine === file)
      requests.push([i, file.error])
      return (file === entries[i].fine ? detail : targets)[i].data()
    },
  })
  const step = async (time: number) => {
    const busy = layer.update(cam, fog, 650, time)
    await turn()
    return busy
  }
  await step(0)
  await step(16)
  assert.equal(requests.length, 0)
  cam.rotation.y = -Math.atan2(421.5, 20)
  await step(32)
  await step(48)
  assert.equal(await step(64), true)
  assert.deepEqual(requests, [
    [0, 0.34],
    [1, 1.8],
  ])
  const shown = layer.root.children.slice()
  assert.equal(shown.length, 2)
  await step(350)
  assert.deepEqual(requests[2], [1, 0.34])
  assert.ok(shown.every((mesh) => mesh.visible && mesh.parent === layer.root))
  await step(366)
  assert.equal(layer.root.children.length, 2)
  assert.equal(shown[0].parent, layer.root)
  assert.equal(shown[1].parent, null)
  layer.dispose()
})

test('returning from a pan reuses the small tiles when a single offscreen mesh can make room', async () => {
  const files = [fixture(-24), fixture(24), fixture(421, 0, 6), fixture(-421, 0, 6)]
  const entries = index(...files.map((f) => f.record))
  const budget = files[0].memory + files[1].memory + files[2].memory
  assert.ok(files[2].memory * 2 > budget)
  const calls = [0, 0, 0, 0]
  const layer = new Horizon(() => false, budget, {
    index: async () => entries,
    tile: async (file) => {
      const i = entries.findIndex((cell) => cell.coarse === file || cell.fine === file)
      calls[i]++
      return files[i].data()
    },
  })
  const cam = camera(),
    fog = air()
  let now = 0
  async function face(yaw: number) {
    cam.rotation.y = yaw
    for (let i = 0; i < 6; i++) {
      layer.update(cam, fog, 650, (now += 30))
      await turn()
    }
    return layer.root.children.filter((mesh) => mesh.visible)
  }
  const original = await face(0)
  assert.equal(original.length, 2)
  assert.equal((await face(-Math.PI / 2)).length, 1)
  assert.equal((await face(Math.PI / 2)).length, 1)
  const back = await face(0)
  assert.equal(back.length, 2)
  assert.ok(original.every((mesh) => back.includes(mesh)))
  assert.deepEqual(calls, [1, 1, 1, 1])
  assert.equal(layer.root.children.length, 3)
  layer.dispose()
})

test('a teleport cancels obsolete requests, paces uploads and stays within the cache budget', async () => {
  const f = fixture(),
    cam = camera(),
    fog = air()
  const signals: AbortSignal[] = []
  const records = [0, 6, 12, 18, 1200].map((x) => fixture(x).record)
  const layer = new Horizon(() => false, f.memory * 2, {
    index: async () => index(...records),
    tile: async (_file, signal) => {
      signals.push(signal)
      return f.data()
    },
  })
  const frame = () => layer.update(cam, fog, 650, performance.now())
  frame()
  await turn()
  frame()
  await turn()
  assert.equal(signals.length, 2)
  frame()
  assert.equal(layer.root.children.length, 1)
  cam.position.x = 1200
  frame()
  assert.equal(signals[1].aborted, true)
  assert.equal(signals.length, 3)
  await turn()
  frame()
  assert.equal(layer.root.children.length, 2)
  layer.dispose()
  assert.equal(layer.root.children.length, 0)
})

test('reject malformed indices and survive unavailable files and bad compressed responses', async () => {
  const f = fixture()
  assert.throws(() =>
    index([
      [0, 0, 0, 1, 2, 3],
      ['../elsewhere.bin', 120],
      ['123456789abcdef0', 120],
    ])
  )
  assert.throws(() => index([[0, 0, 0, -1, 2, 3], ...f.record.slice(1)]))
  assert.throws(() => parseHorizon({ version: 2, errors: [1, 0.5], tiles: [] }))
  for (const missing of [true, false]) {
    const fog = air(),
      cam = camera()
    const layer = new Horizon(() => false, 1024, {
      index: async () => {
        if (missing) throw new Error('offline')
        return index(f.record)
      },
      tile: async () => new ArrayBuffer(3),
    })
    for (let i = 0; i < 6; i++) {
      layer.update(cam, fog, 650, performance.now())
      await turn()
    }
    assert.equal(cam.far, streetDepth)
    assert.equal(fog.far, streetHaze)
    assert.equal(layer.root.children.length, 0)
    layer.dispose()
  }
})

test('permanent landmark groups stay intact across the old 310 metre plane', () => {
  assert.equal(nearLandmark('mary', 50, -507), true)
  assert.equal(nearLandmark('mary', 50, -523), false)
  assert.equal(nearLandmark('kings', -47, -455), true)
  assert.equal(nearLandmark('kings', -47, -457), false)
})

test('visibility probes never read unavailable results, ignore the mirror and retire on context loss', () => {
  let result: boolean | number | null = false
  let pending = true,
    probes = 0,
    ends = 0,
    deleted = 0
  const gl = {
    createQuery: () => ({}),
    deleteQuery: () => deleted++,
    QUERY_RESULT_AVAILABLE: 1,
    QUERY_RESULT: 2,
    getQueryParameter(_q: unknown, p: number) {
      if (p === 1) return !pending
      assert(!pending)
      return result
    },
    beginQuery: () => probes++,
    endQuery: () => ends++,
  }
  const tests = new HorizonOcclusion(gl as unknown as WebGL2RenderingContext)
  const cam = camera()
  const bounds = new Box3(new Vector3(-5, 0, -470), new Vector3(5, 20, -436))
  tests.prepare(cam, 0)
  assert.equal(tests.test(bounds, 0), undefined)
  const mesh = tests.group.children[0] as Mesh
  function draw(view: PerspectiveCamera) {
    const args = [null, null, view] as unknown as Parameters<typeof mesh.onBeforeRender>
    mesh.onBeforeRender(...args)
    mesh.onAfterRender(...args)
  }
  draw(camera())
  assert.equal(probes, 0)
  draw(cam)
  assert.equal(probes, 1)
  assert.equal(ends, 1)
  tests.prepare(cam, 16)
  assert.equal(tests.test(bounds, 16), undefined)
  pending = false
  tests.prepare(cam, 32)
  assert.equal(tests.test(bounds, 32), false)
  cam.position.z += 10
  assert.equal(tests.test(bounds, 48), undefined)
  for (const value of [0, 1, null]) {
    result = value
    draw(cam)
    tests.prepare(cam, 64)
    assert.equal(tests.test(bounds, 64), value !== 0)
    cam.position.z += 11
    assert.equal(tests.test(bounds, 64), undefined)
  }
  result = 0
  cam.zoom = 4
  draw(cam)
  tests.prepare(cam, 80)
  assert.equal(tests.test(bounds, 80), false)
  cam.rotation.y += 0.012
  assert.equal(tests.test(bounds, 96), undefined)
  draw(cam)
  tests.prepare(cam, 112)
  assert.equal(tests.test(bounds, 112), false)
  cam.position.x += 0.5
  assert.equal(tests.test(bounds, 128), undefined)
  // A suspended tab fails open. Resume culling once the device recovers.
  pending = true
  draw(cam)
  tests.prepare(cam, 650)
  cam.position.z += 12
  assert.equal(tests.test(bounds, 670), true)
  tests.prepare(cam, 6000)
  assert.equal(tests.test(bounds, 6000), undefined)
  pending = false
  draw(cam)
  tests.prepare(cam, 6016)
  assert.equal(tests.test(bounds, 6016), false)
  tests.dispose()
  assert.equal(deleted, 6)
})
