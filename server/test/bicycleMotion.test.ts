import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bicycleMaxSpeed } from '@camwalk/shared'
import { pedal } from '../../client/src/three/bicycleMotion'

const dt = 1 / 60

test('Riding interpolates between 4 and 14 m/s and rounds to one decimal after the Shift boost', () => {
  const bike = { id: 0, speed: 0, lean: 0 }
  for (const [walk, normal, boosted] of [
    [1, 2.3, 3.7],
    [2, 4, 6.4],
    [3.5, 6.5, 10.4],
    [4, 7.3, 11.7],
    [5, 9, 14.4],
    [6, 10.7, 17.1],
    [8, 14, 22.4],
    [2.5, 4.8, 7.7],
  ]) {
    for (const fast of [false, true, false]) {
      for (let i = 0; i < 360; i++) pedal(bike, 1, 0, walk, fast, dt)
      assert.equal(bike.speed, fast ? boosted : normal)
    }
  }
  assert.equal(bicycleMaxSpeed, 22.4)
})

test('Bicycle coasts, brakes through zero and reverses at walking pace', () => {
  const bike = { id: 0, speed: 0, lean: 0 }
  for (let i = 0; i < 180; i++) pedal(bike, 1, 0, 8, true, dt)
  assert.equal(bike.speed, bicycleMaxSpeed)
  pedal(bike, 0, 0, 8, false, dt)
  assert.ok(bike.speed > 0 && bike.speed < bicycleMaxSpeed)
  for (let i = 0; bike.speed > 0 && i < 80; i++) pedal(bike, -1, 0, 8, false, dt)
  assert.equal(bike.speed, 0)
  for (let i = 0; i < 60; i++) pedal(bike, -1, 0, 8, true, dt)
  assert.ok(bike.speed < 0 && bike.speed > -3)
  assert.ok(pedal(bike, -1, 1, 8, false, dt) > 0)
  for (let i = 0; i < 120; i++) pedal(bike, 0, 0, 8, false, dt)
  assert.equal(bike.speed, 0)
  assert.equal(bike.lean, 0)
})

test('Steering turns in the bicycle frame, with a gradual bank that settles on straightening', () => {
  for (const side of [-1, 1]) {
    const bike = { id: 0, speed: 0, lean: 0 }
    const turn = pedal(bike, 0, side, 4, false, dt)
    assert.ok(turn * side < 0)
    assert.equal(bike.lean, 0)
    for (let i = 0; i < 120; i++) {
      const old = bike.lean
      assert.ok(pedal(bike, 1, side, 4, false, dt) * side < 0)
      assert.ok(Math.abs(bike.lean - old) < 0.025)
    }
    assert.ok(bike.lean * side < -0.15 && Math.abs(bike.lean) < 0.25)
    for (let i = 0; i < 90; i++) assert.equal(Math.abs(pedal(bike, 1, 0, 4, false, dt)), 0)
    assert.equal(bike.lean, 0)
  }
})
