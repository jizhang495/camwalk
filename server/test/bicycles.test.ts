import assert from 'node:assert/strict'
import { once } from 'node:events'
import { test, type TestContext } from 'node:test'
import type { Socket } from 'socket.io-client'
import {
  bicycleHomes,
  bicycleReturnMs,
  blinkRange,
  terrainHeight,
  type BicycleState,
  type ClientEvents,
  type Pose,
  type ServerEvents,
} from '@camwalk/shared'
import { createWorld } from '../src/world'
import { joinWalker } from './teamFixtures'

type Walker = Socket<ServerEvents, ClientEvents>
const { x, z, yaw } = bicycleHomes[0]
const start = { x, y: terrainHeight(x, z), z, yaw, pitch: 0 }
const bike = { id: 0, speed: 0, lean: 0 }
const mount = { ...start, bodyYaw: yaw, bike }

function update(socket: Walker) {
  return new Promise<BicycleState>((resolve) => socket.once('bicycles', ([first]) => resolve(first)))
}

async function pair(t: TestContext, privateWalk = false) {
  const world = createWorld(':memory:', undefined, {
    google: {
      clientId: 'bicycle-test',
      verify: async (sub) => ({ sub, email: sub + '@example.org', email_verified: true }),
    },
  })
  const clients: Walker[] = []
  t.after(async () => {
    for (const client of clients) client.disconnect()
    await world.close()
  })
  world.http.listen(0, '127.0.0.1')
  await once(world.http, 'listening')
  const address = world.http.address()
  assert(address && typeof address !== 'string')
  const url = 'http://127.0.0.1:' + address.port
  for (const name of ['Ada', 'Lin']) {
    const { socket } = await joinWalker(url, name, privateWalk && name === 'Lin' ? 'host' : undefined)
    clients.push(socket)
  }
  // Drain earlier broadcasts before asking for the server's current positions.
  const flush = () => Promise.all(clients.map((c) => c.emitWithAck('follow', 'none')))
  const [a, b] = clients
  if (privateWalk) assert.ok(await b.emitWithAck('startExclusiveWalk'))
  async function state(viewer = b) {
    await flush()
    const reply = update(viewer)
    viewer.emit('bicycles')
    return reply
  }
  return { a, b, state, flush }
}

test('Only the rider can move or Blink a claimed bicycle', { timeout: 10000 }, async (t) => {
  const { a, b, state, flush } = await pair(t)
  const home = await state()
  assert.equal(home.x, x)
  assert.equal(home.rider, undefined)
  const pushed = { ...home, x: x + 0.2 }
  a.emit('pushBicycle', pushed)
  a.emit('move', mount)
  assert.deepEqual(await state(), home, 'distant claims and pushes cannot take a bike')
  a.emit('move', start, true)
  b.emit('move', start, true)
  await flush()
  const seen = update(b)
  a.emit('pushBicycle', pushed)
  assert.equal((await seen).x, pushed.x)
  a.emit('move', { ...mount, x: pushed.x })
  assert.equal((await state()).rider, a.id)
  const corrections: Pose[] = []
  b.on('warp', (p) => corrections.push(p))
  b.emit('move', mount)
  b.emit('pushBicycle', home)
  const taken = await state()
  assert.equal(taken.rider, a.id)
  assert.equal(taken.x, pushed.x)
  assert.equal(corrections.length, 1)
  assert.equal(corrections[0].bike, undefined)

  const blinks: Pose[] = []
  b.on('moved', (id, p, flag) => {
    if (id === a.id && flag === 'blink') blinks.push(p)
  })
  const end = { ...mount, x: pushed.x, z: z - blinkRange, bike: { ...bike, speed: 22.4 } }
  a.emit('move', end)
  a.emit('move', { ...end, bike: undefined }, 'blink')
  a.emit('move', { ...end, z: end.z - 1 }, 'blink')
  a.emit('move', end, 'blink')
  a.emit('move', { ...mount, x: pushed.x }, 'blink')
  const ridden = await state()
  assert.equal(ridden.rider, a.id)
  assert.equal(ridden.z, end.z)
  assert.equal(blinks.length, 1)
  assert.deepEqual(blinks[0].bike, end.bike)
})

test('A failed transfer to a punt restores the riding pose and bicycle occupancy together', async (t) => {
  const { a, flush } = await pair(t)
  a.emit('move', start, true)
  a.emit('move', mount)
  await flush()
  const events: string[] = []
  a.once('warp', (p) => events.push('pose:' + p.bike?.id))
  a.once('bicycles', ([first]) => events.push('rider:' + first.rider))
  a.emit('move', start, true, 'departed-teammate')
  await flush()
  assert.deepEqual(events, ['pose:0', 'rider:' + a.id])
})

test('A private ride and a public ride are separate, and map travel leaves the bike behind', async (t) => {
  const { a, b, state } = await pair(t, true)
  for (const rider of [a, b]) {
    rider.emit('move', start, true)
    rider.emit('move', mount)
  }
  assert.equal((await state(a)).rider, a.id)
  assert.equal((await state(b)).rider, b.id)
  b.emit('move', { ...mount, x: x + 3 })
  b.emit('move', { ...start, z: z - 100 }, true)
  const parked = await state(b)
  assert.equal(parked.rider, undefined)
  assert.equal(parked.x, x + 3)
  assert.equal(parked.z, z)
  assert.equal((await state(a)).rider, a.id)
})

test('A parked bicycle returns only after a full idle minute', { timeout: 10000 }, async (t) => {
  const { a, b, state } = await pair(t)
  const home = await state()
  const away = { ...mount, z: z + 3, bodyYaw: 0.5 }
  const beside = { ...start, z: away.z, x: x + 0.8 }
  a.emit('move', start, true)
  a.emit('move', mount)
  a.emit('move', away)
  assert.equal((await state()).rider, a.id)
  t.mock.timers.enable({ apis: ['setTimeout'] })
  a.emit('move', beside)
  const parked = await state()
  assert.equal(parked.rider, undefined)
  assert.equal(parked.x, x)
  assert.equal(parked.z, away.z)
  assert.ok(Math.abs(parked.yaw - away.bodyYaw) < 1e-6)
  t.mock.timers.tick(bicycleReturnMs - 1)
  assert.deepEqual(await state(), parked)
  b.emit('move', beside, true)
  b.emit('move', away)
  assert.equal((await state()).rider, b.id)
  t.mock.timers.tick(bicycleReturnMs)
  assert.equal((await state()).rider, b.id)
  b.emit('move', beside)
  assert.deepEqual(await state(), parked)
  const returned = update(a)
  t.mock.timers.tick(bicycleReturnMs)
  assert.deepEqual(await returned, home)
  t.mock.timers.reset()

  b.emit('move', start, true)
  b.emit('move', mount)
  b.emit('move', away)
  assert.equal((await state()).rider, b.id)
  const released = update(a)
  b.disconnect()
  assert.deepEqual(await released, parked)
})
