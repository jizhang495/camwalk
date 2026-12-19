import { test } from 'node:test'
import assert from 'node:assert/strict'
import { direction, strides, surroundings } from '../../client/src/audio/places'
import { durations, synthesise, type Effect } from '../../client/src/audio/synthesis'
import { listenToStreet, reportStreetSound } from '../../client/src/three/life/sources'

test('Cam banks, the market, clock towers and the station blend at walking scale', () => {
  const at = (x: number, z: number) => surroundings({ x, z, yaw: 0 })
  const market = at(95, -149)
  assert.ok(market.market.level > 0.95 && market.mary.level > 0.7)
  assert.equal(market.ducks.level + market.water.level + market.square.level, 0)
  const backs = at(-230, 13)
  assert.ok(backs.water.level > 0.75 && backs.leaves.level > 0.3 && backs.ducks.level > 0.95)
  assert.equal(backs.market.level + backs.traffic.level, 0)
  assert.ok(at(-168, 199).wood.level > 0.85)
  assert.ok(at(-49, -382).trinity.level > 0.99)
  assert.ok(at(1334, 1076).traffic.level > 0.8 && at(1334, 1076).square.level > 0.95)
  assert.ok(at(223, -990).water.level > 0.85)
  assert.ok(Math.abs(at(95.99, -149).market.level - at(96.01, -149).market.level) < 0.002)
})

test('sounds follow the camera on both axes and are centred directly overhead', () => {
  const hear = (yaw: number, x: number, z: number) => direction({ x: 0, z: 0, yaw }, x, z, 30)
  assert.ok(hear(0, 10, 0).pan > 0.5)
  assert.ok(hear(Math.PI, 10, 0).pan < -0.5)
  assert.ok(hear(Math.PI / 2, 0, -10).pan > 0.5)
  assert.equal(hear(0, 0, 0).pan, 0)
  assert.equal(hear(0, 30, 0).level, 0)
})

test('steps use travel, ignoring idle motion, vertical leaps, seats and teleport jumps', () => {
  const step = strides()
  const move = (x: number, t: number, y = 0, seated = false) =>
    step({ x, z: 0, y, yaw: 0, pitch: 0, seated }, t)
  assert.equal(move(0, 0), false)
  assert.equal(move(0.35, 0.1), false)
  assert.equal(move(0.73, 0.2), true)
  assert.equal(move(0.731, 0.3), false)
  assert.equal(move(0.91, 0.4, 0.39), false)
  assert.equal(move(1.61, 0.5, 0.74), false)
  assert.equal(move(1.95, 0.6, 0.43), false)
  assert.equal(move(2.51, 0.7), false)
  assert.equal(move(3.12, 0.8, 0, true), false)
  assert.equal(move(3.58, 0.9), false)
  assert.equal(move(-185, 1), false)
  assert.equal(move(-184, 2), false)
})

test('maximum sprint speed survives the delay between pose and sound updates', () => {
  const step = strides()
  const run = (t: number, x: number) => step({ x, z: 0, y: 0, pitch: 0, yaw: 0 }, t)
  assert.equal(run(0, 0), false)
  assert.equal(run(0.08, 1.28), true)
  assert.equal(run(0.16, 1.92), false)
  assert.equal(run(0.24, 3.2), false)
  assert.equal(run(0.32, 4.48), true)
  assert.equal(run(0.56, 40), false)
})

test('motion reports expire with the walk even if callbacks are disposed out of order', () => {
  const seen: string[] = []
  const previous = listenToStreet(() => seen.push('old room'))
  const stop = listenToStreet((kind) => seen.push(kind))
  previous()
  reportStreetSound('cycle', 1, 0, 3)
  stop()
  reportStreetSound('bus', 0, 0, 4)
  assert.deepEqual(seen, ['cycle'])
})

test('mono effects have bounded total memory, non-silent samples and click-free endpoints', () => {
  let bytes = 0
  for (const kind of Object.keys(durations) as Effect[]) {
    const pcm = synthesise(kind)
    bytes += pcm.byteLength
    assert.ok(
      pcm.every((v) => Number.isFinite(v) && Math.abs(v) <= 1),
      kind
    )
    assert.ok(
      pcm.some((v) => Math.abs(v) > 0.03),
      kind
    )
    if (kind !== 'noise') assert.ok(pcm[0] === 0 && pcm.at(-1) === 0, kind)
  }
  assert.ok(bytes < 1.3 * 1024 ** 2)
})
