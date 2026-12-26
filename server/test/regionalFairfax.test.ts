import assert from 'node:assert/strict'
import test from 'node:test'
import { region } from '../../client/src/geo/region'
import { onTrack, poles, yard } from '../../client/src/three/regional/places/plans/bramptonAllotments'
import { pales as north } from '../../client/src/three/regional/places/plans/bramptonGardensNorth'
import { gates, lattice, pales as south, piers } from '../../client/src/three/regional/places/plans/bramptonGardensSouth'
import { railings } from '../../client/src/three/regional/places/plans/fairfaxAllotments'
import { streetClear } from '../../client/src/three/streetPlan'

test('The railing of the Fairfax Road allotments is solid and leaves the track open', () => {
  for (const [name, line] of railings)
    for (let i = 1; i < line.length; i++)
      for (const t of [0.02, 0.25, 0.5, 0.75, 0.98]) {
        const [a, b] = [line[i - 1], line[i]]
        const at = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] as const
        assert.equal(streetClear(...at, 0.33), false, name + ' is open at ' + at)
      }
  const track = region.roads.find((f) => f.id === 'w1442161498')!
  const [a, b] = track.points
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  // From the north kerb. A car stands across the road.
  for (let s = 3; s < 25; s += 0.5) {
    const at = [a[0] + ((b[0] - a[0]) * s) / d, a[1] + ((b[1] - a[1]) * s) / d] as const
    assert.ok(streetClear(...at, 1.2), 'the track is shut at ' + at)
  }
})

test('The track through the Fairfax Road allotments runs between solid sheds and bean poles', () => {
  for (let s = 8; s < 268; s += 0.5) assert.ok(streetClear(...onTrack(s, 0), 1.2), 'the track is shut at ' + s)
  for (const { at } of yard.sheds!) assert.equal(streetClear(...at, 0.33), false, 'open shed at ' + at)
  for (const [a, b] of poles) assert.equal(streetClear((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.33), false)
})

test('Pickets, lattice and gates are solid and leave the way into 29 open', () => {
  const lines = [...north, ...south].map(({ line }) => line).concat(lattice, gates)
  for (const line of lines)
    for (let i = 1; i < line.length; i++)
      for (const t of [0.05, 0.5, 0.95]) {
        const [a, b] = [line[i - 1], line[i]]
        const at = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] as const
        assert.equal(streetClear(...at, 0.33), false, 'open at ' + at)
      }
  // Between the piers of the drive, in through the open gates and up to the garage.
  const [a, b] = piers
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
    d = Math.hypot(b[0] - a[0], b[1] - a[1])
  for (let s = -1; s < 4.4; s += 0.25) {
    const at = [mid[0] + ((b[1] - a[1]) / d) * s, mid[1] - ((b[0] - a[0]) / d) * s] as const
    assert.ok(streetClear(...at, 0.46), 'the drive of 29 is shut at ' + at)
  }
})
