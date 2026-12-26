import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../../client/src/geo'
import { region } from '../../../client/src/geo/region'
import { placeWays } from '../../../client/src/three/regional/places'
import { hallWalks } from '../../../client/src/three/regional/places/plans/mathsCentre'
import { roadSection } from '../../../client/src/three/regional/roadSection'
import { streetClear } from '../../../client/src/three/streetPlan'
import { walkHeight } from '../../../client/src/three/walkHeight'

const clear = ([x, z]: Vec2, radius = 0.33) => streetClear(x, z, radius, false, walkHeight(x, z))

test('The paved walks skirt the glass of Pavilions E and F and pass under the landings', () => {
  for (const { way, spur, bends } of hallWalks) {
    const f = region.roads.find((f) => f.id === way)!
    assert.equal(placeWays.get(way), 'mathsCentre')
    assert.equal(placeWays.get(spur), 'mathsCentre')
    const path = { ...f, points: [f.points[0], ...bends, f.points.at(-1)!] }
    for (let i = 0; i < path.points.length - 1; i++) {
      const { d, half, point } = roadSection(path, i)
      const steps = Math.ceil(d / 0.2)
      for (let j = 0; j <= steps; j++) {
        for (const offset of [0, 0.34 - half, half - 0.34]) {
          const [x, , z] = point(j / steps, offset, 0)
          assert.ok(clear([x, z]), way + ' blocked at ' + [x, z])
        }
      }
    }
  }
  assert.ok(!clear([-1021, -688]) && !clear([-1030, -657]), 'glass halls')
  assert.ok(!clear([-1025.1, -684.1]) && !clear([-1032.1, -661.9]), 'brick stairs')
})

test('Porch and veranda openings stay clear between their supports', () => {
  assert.ok(clear([241.2, 837.03]), 'Headmaster’s House')
  assert.ok(clear([195.05, 792.16]), 'Queen’s Building')
  assert.ok(clear([-576.135, 718.761]), 'Caius middle bay')
  const fixtures: Vec2[] = [
    [241.117, 838.531],
    [241.279, 835.531], // Headmaster’s House
    [196.3, 792.43],
    [193.8, 792.43], // Queen’s Building
    [153.136, 878.66], // cricket steps
    [259.639, 808.021],
    [254.393, 794.504], // chapel
    [249.84, 795.16],
    [283.4, 803.75], // bases of chapel pinnacles
    [226.82, 792.414],
    [213.28, 792.079], // Assembly Hall
    [188.369, 751.241], // Kelvin House
    [-576.319, 722.707],
    [-575.956, 714.915], // Caius rails
    [-596.873, -631.885], // St John's flagstaff
  ]
  for (const p of fixtures) assert.ok(!clear(p, 0.01), 'missing fixture at ' + p)
})

test('The seats stop walkers, including the curved ones with open centres', () => {
  const seats: Vec2[] = [
    [-575.34, 722.753],
    [-574.977, 714.961], // Caius
    [-711.8, -287.2],
    [-745, -285.5], // Burrell's Field
    [-1044.04, -688.51],
    [-1049.84, -668.5], // mathematics courts
  ]
  for (const p of seats) assert.ok(!clear(p), 'seat at ' + p)
  assert.ok(clear([-1042.6, -688.7]) && clear([-1048.7, -667.6]))
})
