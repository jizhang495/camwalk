import assert from 'node:assert/strict'
import test from 'node:test'
import { region } from '../../client/src/geo/region'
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
