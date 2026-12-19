import assert from 'node:assert/strict'
import { once } from 'node:events'
import { test } from 'node:test'
import { io, type Socket } from 'socket.io-client'
import { coats, type ClientEvents, type Pose, type PuntPose, type ServerEvents } from '@camwalk/shared'
import { createWorld } from '../src/world'

test(
  'a punt travels with its player in moves and snapshots only while aboard',
  { timeout: 10000 },
  async (t) => {
    const world = createWorld(':memory:')
    t.after(() => world.close())
    world.http.listen(0, '127.0.0.1')
    await once(world.http, 'listening')
    const address = world.http.address()
    assert(address && typeof address !== 'string')
    const port = address.port
    async function join(name: string) {
      const socket: Socket<ServerEvents, ClientEvents> = io('http://127.0.0.1:' + port, {
        transports: ['websocket'],
        reconnection: false,
        ackTimeout: 3000,
      })
      t.after(() => {
        socket.disconnect()
      })
      const result = await socket.emitWithAck('join', { name, coat: coats.Moss, public: true, zone: 'river' })
      if ('error' in result) assert.fail(result.error)
      return socket
    }
    const rider = await join('Ada')
    const observer = await join('Grace')
    const point = { x: -130, y: 0.1, z: 262, yaw: 0, pitch: 0, seated: false }
    function move(punt?: PuntPose, teleport = false, seated = false) {
      const moved = new Promise<Parameters<ServerEvents['moved']>>((resolve) => {
        observer.once('moved', (...args) => resolve(args))
      })
      rider.emit('move', { ...point, punt, seated }, teleport)
      return moved
    }
    function snapshot() {
      const nearby = new Promise<Pose>((resolve) => observer.once('nearby', ([player]) => resolve(player)))
      const room = new Promise<Pose>((resolve) => rider.once('room', ({ members }) => resolve(members[0])))
      rider.emit('mingle', true)
      return Promise.all([nearby, room])
    }

    const boat = {
      x: -130,
      z: 259,
      yaw: 0,
      phase: 0.3,
      stroke: 0.7,
      drive: 1,
      steer: -1,
      low: 0,
      control: true,
      speed: 1.7,
    }
    const input = { ...boat, drive: 2, steer: -2, low: -1, decoration: 'ignored' }
    assert.deepEqual(await move(input), [rider.id, { ...point, punt: boat }])
    for (const player of await snapshot()) assert.deepEqual(player.punt, boat)

    const deck = { ...boat, z: point.z - 4.25, control: false, drive: 0, steer: 0, speed: 0 }
    assert.deepEqual(await move(deck), [rider.id, { ...point, punt: deck }])
    assert.deepEqual(await move(), [rider.id, point])
    for (const player of await snapshot()) assert.equal(player.punt, undefined)

    for (const invalid of [
      { ...boat, x: -140 },
      { ...boat, phase: Infinity },
    ]) {
      assert.deepEqual(await move(invalid), [rider.id, point])
    }
    await move(boat)
    assert.deepEqual(await move(boat, true), [rider.id, point, true])
    for (const player of await snapshot()) assert.equal(player.punt, undefined)
    assert.deepEqual(await move(boat, false, true), [rider.id, { ...point, seated: true }])
  }
)
