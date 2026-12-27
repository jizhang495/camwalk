import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Pose } from '@camwalk/shared'
import type { Excerpt } from '../../client/src/audio/marketSound'
import { gameVolume } from '../../client/src/audio/volume'
import { arcadeFloor, arcadePoint, doorPoint, hallPoint, hallYaw } from '../../client/src/three/arcadePlan'
import { arcadeAcoustics } from '../../client/src/three/grandArcade/acoustics'
import { jlHeights, jlLift } from '../../client/src/three/grandArcade/jlPlan'
import {
  inLibrary,
  libraryDoor,
  libraryFloor,
  libraryHeights,
} from '../../client/src/three/grandArcade/libraryPlan'
import { liftPoint } from '../../client/src/three/grandArcade/liftPlan'
import { shops } from '../../client/src/three/grandArcade/retailPlan'
import { shopPoint } from '../../client/src/three/grandArcade/retailTypes'
import { listenToShoppers, reportShopper } from '../../client/src/three/grandArcade/shopSound'
import { arcadeCover } from '../../client/src/three/grandArcade/sound'
import type { Visitor } from '../../client/src/three/grandArcade/visitor'

class Param {
  value = 0
  target = 0
  setTargetAtTime(target: number, _now: number, time: number) {
    assert.ok(Number.isFinite(target) && time > 0, 'Room changes require an audio-clock ramp')
    this.target = target
  }
}
class Node {
  gain = new Param()
  delayTime = new Param()
  pan = new Param()
  frequency = new Param()
  Q = new Param()
  outputs: Node[] = []
  connect(other: Node) {
    this.outputs.push(other)
    return other
  }
  disconnect() {
    this.outputs.length = 0
  }
}
const at = ([x, z]: number[], height = 0): Pose => ({ x, z, y: arcadeFloor + height, yaw: 0, pitch: 0 })
const street = at(arcadePoint(0, 2))
const hall = at(hallPoint(0, 22))
const store = (height = 0) => at(hallPoint(-30, 28), height)
const walker = (x: number, stride: number): Visitor => ({
  x,
  s: 22,
  base: 0,
  yaw: 0,
  section: 'hall',
  action: 'walk',
  pace: 1.2,
  stride,
})

function lab() {
  const master = new Node()
  const delays: Node[] = []
  const clips: { clip: Excerpt; level: number; pan: number; pitch: number }[] = []
  const ctx = {
    currentTime: 0,
    createBuffer(_channels: number, frames: number) {
      const data = new Float32Array(frames)
      return { getChannelData: () => data }
    },
    createGain: () => new Node(),
    createStereoPanner: () => new Node(),
    createBiquadFilter: () => new Node(),
    createDelay() {
      const node = new Node()
      delays.push(node)
      return node
    },
  }
  const rooms = arcadeAcoustics(ctx as unknown as AudioContext, master as unknown as GainNode)
  function visit(time: number, p: Pose, night = false, jumped = false) {
    ctx.currentTime = time
    return rooms.update(p, arcadeCover(p), night, jumped, (clip, level, pan, pitch) => {
      clips.push({ clip, level, pan, pitch })
    })
  }
  return { visit, delays, clips, rooms, master }
}

test('The arcade fades reflections at the glass and breaks both feedback loops after leaving', () => {
  const { visit, delays, rooms, master } = lab()
  visit(0, street)
  assert.equal(delays.length, 0)
  visit(1, at(doorPoint))
  assert.ok(rooms.send)
  assert.equal(delays.length, 2)
  assert.notEqual(delays[0].delayTime.value, delays[1].delayTime.value)
  const walls = delays.map((delay) => delay.outputs[0])
  const returns = walls.map((wall) => wall.outputs[0])
  const feedback = walls.map((wall) => wall.outputs[1])
  const wet = returns[0].outputs[0]
  assert.equal(returns[1].outputs[0], wet)
  assert.ok(returns[0].pan.value * returns[1].pan.value < 0)
  assert.equal(wet.outputs[0], master)
  const threshold = wet.gain.target
  const lobby = visit(2, hall)
  assert.ok(Math.abs(2 * threshold - lobby.wet) < 1e-6)
  assert.equal(wet.gain.target, lobby.wet)
  for (const [i, back] of feedback.entries()) {
    assert.equal(back.outputs[0], delays[i])
    assert.ok(Math.abs(back.gain.target) < 0.8)
    assert.ok(walls[i].Q.value < 0)
  }
  const retail = visit(3, store())
  assert.ok(wet.gain.target > 0 && wet.gain.target < lobby.wet)
  assert.equal(walls[0].frequency.target, retail.cutoff)
  assert.equal(delays.length, 2, 'Same stereo graph between rooms')
  visit(3.1, street)
  assert.equal(wet.gain.target, 0)
  assert.equal(rooms.send, undefined)
  visit(4.2, street)
  assert.equal(wet.outputs.length, 0)
  assert.ok(feedback.every((back) => !back.outputs.length))
})

test('Stock softens all five department floors and occupied shop entrances on each deck', () => {
  const { visit } = lab()
  const open = visit(0, hall)
  const department = visit(1, store())
  assert.ok(department.wet < open.wet && department.air < open.air && department.street < open.street)
  for (const height of jlHeights) assert.equal(visit(2, store(height)), department)
  assert.ok(shops.length)
  for (const unit of shops) {
    const p = at(hallPoint(...shopPoint(unit, unit.door, 1)), unit.base)
    assert.equal(arcadeCover(p), 1, unit.id)
    const fitted = visit(3, p)
    assert.ok(fitted.bounce < department.bounce && fitted.cutoff < department.cutoff, unit.id)
    assert.ok(fitted.sole < department.sole && fitted.street < department.street, unit.id)
  }
})

test('A walking stride carries across the shop sill as the reflections shorten', () => {
  const { visit, delays, clips } = lab()
  const unit = shops.find((s) => s.wing === 'hall' && s.level === 0)!
  const point = (d: number) => at(hallPoint(...shopPoint(unit, unit.door, d)), unit.base)
  const open = visit(0, point(-1.25))
  for (let i = 1; i <= 5; i++) visit(i * 0.08, point(-1.25 + 0.28 * i))
  assert.equal(clips.length, 1)
  assert.ok(clips[0].level < open.sole)
  assert.equal(delays.length, 2)
  assert.ok(delays[0].outputs[0].frequency.target < open.cutoff)
})

test('The library quietens past reception on all three levels, leaving shops below unchanged', () => {
  const { visit } = lab()
  const landing = visit(0, at(hallPoint(libraryDoor.x, libraryDoor.s - 0.5), libraryFloor))
  const foyer = visit(1, at(hallPoint(libraryDoor.x, libraryDoor.s + 1), libraryFloor))
  assert.ok(foyer.wet < landing.wet && foyer.sole < landing.sole)
  for (const y of libraryHeights) {
    const reading = visit(2, at(hallPoint(106, 117), y))
    assert.ok(reading.sole > 0 && reading.sole < foyer.sole)
    assert.ok(reading.wet < foyer.wet && reading.cutoff < foyer.cutoff && reading.bounce < foyer.bounce)
    assert.ok(reading.level < foyer.level && reading.street < foyer.street)
  }
  const below = shops.find((unit) => !unit.level && inLibrary(...shopPoint(unit, unit.door, 3)))!
  const retail = visit(3, at(hallPoint(...shopPoint(below, below.door, 3)), below.base))
  const ordinary = shops.find((unit) => unit.wing === 'hall')!
  assert.equal(retail, visit(4, at(hallPoint(...shopPoint(ordinary, ordinary.door, 1)), ordinary.base)))
})

test('Library carpet dampens the heel strike and shares the filtered sample between steps', () => {
  const { visit, clips } = lab()
  for (let i = 0; i <= 10; i++) visit(i * 0.08, at(hallPoint(106 + i * 0.32, 117), libraryFloor))
  for (let i = 0; i <= 5; i++) visit(2 + i * 0.08, at(hallPoint(0, 20 + i * 0.32)))
  assert.equal(clips.length, 3)
  const [first, next, tile] = clips
  assert.equal(first.clip.buffer, next.clip.buffer)
  assert.ok(first.level < tile.level / 2)
  // Compare the energy in rapid sample changes over the same stroke.
  const frames = first.clip.buffer.getChannelData(0).length
  function edges(clip: Excerpt) {
    const data = clip.buffer.getChannelData(0)
    let energy = 0
    for (let i = 1; i < frames; i++) energy += (data[i] - data[i - 1]) ** 2
    return energy
  }
  assert.ok(edges(first.clip) > 0 && edges(first.clip) < edges(tile.clip) * 0.2)
})

test('Only a passing daytime bag carrier rustles, sharing the cached walking sample', (t) => {
  const { visit, rooms, clips } = lab()
  t.after(listenToShoppers(rooms.shopper))
  for (let i = 0; i < 16; i++) visit(i * 0.08, at(hallPoint(0, 20 + i * 0.32)))
  assert.equal(clips.length, 3)
  assert.ok(clips[0].pan * clips[1].pan < 0)
  const step = clips[0].clip
  assert.equal(step.offset, 0)
  assert.ok(step.buffer.getChannelData(0).some((sample) => Math.abs(sample) > 0.02))
  visit(15, hall)
  visit(20, store(), false, true)
  visit(40, store(), true)
  visit(60, store())
  visit(65, store())
  assert.equal(clips.length, 3, 'An empty shop stays quiet')
  const visitor = { ...walker(-29, 0), s: 28, bag: true }
  reportShopper(visitor, 8)
  visit(65.08, store())
  visitor.stride = Math.PI + 0.1
  reportShopper(visitor, 8)
  visit(65.16, store())
  assert.equal(clips.length, 4)
  const rustle = clips[3]
  assert.equal(rustle.clip.buffer, step.buffer)
  assert.equal(rustle.clip.offset, step.duration)
  assert.ok(rustle.level < clips[0].level)
  for (let i = 0; i <= 30; i++) visit(66 + i * 0.08, at(hallPoint(...liftPoint(jlLift, 0, -0.8)), i / 3))
  assert.equal(clips.length, 4, 'Quiet through a lift journey')
  rooms.stop()
  assert.equal(rooms.send, undefined)
})

test('Only the nearest moving shopper on this floor plants a foot, once per half stride', (t) => {
  const { visit, clips, rooms } = lab()
  const detach = listenToShoppers(rooms.shopper)
  t.after(detach)
  const listener = { ...hall, yaw: hallYaw }
  const here = visit(0, listener)
  function pass(time: number, phase: number, id = 7) {
    reportShopper(walker(-3, phase), 4)
    reportShopper(walker(1, phase), id)
    reportShopper({ ...walker(-0.5, phase), base: 5.12 }, 5)
    reportShopper({ ...walker(-0.5, phase), action: 'browse' }, 6)
    reportShopper({ ...walker(-0.5, phase), pace: 0 }, 8)
    visit(time, listener)
  }
  pass(0.08, 3)
  pass(0.16, 3.2)
  assert.equal(clips.length, 1)
  assert.ok(clips[0].pan > 0 && clips[0].level > 0 && clips[0].level < here.sole)
  pass(0.24, 0.1)
  pass(0.4, 3.2)
  pass(0.56, 0.1, 10)
  pass(0.64, 0.2, 10)
  assert.equal(clips.length, 1, 'A fast reversal or a new nearest shopper must not strike twice')
  pass(0.72, 3.2, 10)
  assert.equal(clips.length, 2)
  pass(1.4, 0, 10)
  detach()
  pass(1.48, 3.2, 10)
  assert.equal(clips.length, 2, 'No catch-up after a stall or unmount')
})

test('Quiet beyond five metres, then hear the same passing walker on the left at night', (t) => {
  const { visit, clips, rooms } = lab()
  t.after(listenToShoppers(rooms.shopper))
  const listener = { ...hall, yaw: hallYaw }
  visit(0, listener, true)
  for (const [time, phase, x] of [
    [2, 3, -5.1],
    [2.08, 3.2, -5.1],
    [2.16, 6.2, -2],
    [2.24, 0.1, -2],
  ]) {
    reportShopper({ ...walker(x, phase), bag: true }, 12)
    visit(time, listener, true)
  }
  assert.equal(clips.length, 1)
  assert.ok(clips[0].pan < 0)
  assert.equal(clips[0].clip.offset, 0, 'The remaining night walkers make no bag sounds')
})

test('Volume zero and teleport clear the previous room and never queue footsteps', (t) => {
  const { visit, rooms, clips, delays } = lab()
  t.after(() => gameVolume.set(100))
  visit(0, hall)
  const first = rooms.send
  visit(0.08, store(), false, true)
  assert.notEqual(rooms.send, first)
  assert.equal(delays[0].outputs[0].outputs[1].outputs.length, 0)
  gameVolume.set(0)
  for (let i = 0; i < 40; i++) visit(1 + 0.08 * i, at(hallPoint(-30, 28 + 0.3 * i)))
  visit(30, store())
  assert.equal(rooms.send, undefined)
  gameVolume.set(100)
  visit(31, store())
  assert.equal(clips.length, 0)
  assert.ok(rooms.send)
})
