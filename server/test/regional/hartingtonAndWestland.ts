import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Feature, Vec2 } from '../../../client/src/geo'
import { region } from '../../../client/src/geo/region'
import { Kit } from '../../../client/src/three/kit'
import { radius } from '../../../client/src/three/motor'
import { raisedFootway, roadSection } from '../../../client/src/three/regional/footways'
import { homePlans, toWorld } from '../../../client/src/three/regional/homePlan'
import yard from '../../../client/src/three/regional/places/hartingtonYard'
import { at, gate } from '../../../client/src/three/regional/places/plans/hartingtonYard'
import { length, nearest, occupies, roadWidth, streetClear } from '../../../client/src/three/streetPlan'
import { walkHeight } from '../../../client/src/three/walkHeight'

function checkApproach(line: Vec2[], paved: (x: number, z: number) => boolean) {
  for (const [i, end] of line.slice(1).entries()) {
    const from = line[i]
    const steps = Math.ceil(length(from, end) / 0.04)
    for (let j = 0; j <= steps; ++j) {
      const x = from[0] + ((end[0] - from[0]) * j) / steps
      const z = from[1] + ((end[1] - from[1]) * j) / steps
      assert.ok(streetClear(x, z, radius, false, walkHeight(x, z)), 'blocked at ' + [x, z])
      for (const r of [-radius, 0, radius])
        assert.ok(paved(x + r, z) && paved(x, z + r), 'paving ends at ' + [x, z])
    }
  }
}

test('The end of Canterbury Close and the two houses on the bend meet the nearest arm of Westland Terrace', () => {
  const path = region.roads.find((w) => w.id === 'w165615206')!
  const half = roadWidth(path) / 2
  const sites: [string, number, number][] = [
    ['w161827799', 0, 0],
    ['w161827805', 5, 0],
    ['w161827802', 0, 1],
  ]
  for (const [id, entrance, segment] of sites) {
    const home = homePlans.get(id)![entrance]
    const flags = home.garden!.paving[0].map((p) => toWorld(home.frame, p))
    const [a, b] = path.points.slice(segment, segment + 2)
    for (const [x, z] of flags.slice(0, 2)) {
      const overlap = half - Math.sqrt(nearest(x, z, a, b))
      assert.ok(overlap >= 0 && overlap < 0.12, 'flags should just meet the footway at ' + home.id)
    }
    const paving = { id: home.id, tags: {}, points: flags }
    checkApproach(
      home.garden!.path!.map((p) => toWorld(home.frame, p)),
      (x, z) => nearest(x, z, a, b) <= half ** 2 || occupies(x, z, paving, 1e-6)
    )
  }
})

test('The private drive between 98 and 100 Hartington Grove turns onto the rear path', () => {
  const home = homePlans.get('w172265145')![0]
  const paving: Feature[] = home.garden!.paving.map((ring) => ({
    id: home.id,
    tags: {},
    points: ring.map((p) => toWorld(home.frame, p)),
  }))
  const k = new Kit()
  k.tri = (a, b, c, finish) => {
    if (finish.startsWith('aggregate:') || finish.startsWith('asphalt:') || finish.startsWith('pavement:'))
      paving.push({ id: finish, tags: {}, points: [a, b, c].map(([x, , z]) => [x, z]) })
  }
  const street = region.roads.find((w) => w.id === 'w23911368')!
  raisedFootway(street, 3, 1, roadSection(street, 3), k)
  for (const _ of yard.paint(k));
  const route = [
    at(-4.875, -31.06),
    at(-4.875, -4.45),
    at(0.95, -4.45),
    toWorld(home.frame, [home.door, -0.52]),
  ]
  checkApproach(route, (x, z) => paving.some((f) => occupies(x, z, f, 1e-6)))

  const [a, b] = gate
  assert.ok(!streetClear((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, radius), 'side gate remains closed')
  for (const id of ['w176954413', 'w176954421', 'w172265145']) {
    const frontage = homePlans.get(id)![0]
    for (const p of frontage.garden!.path!)
      assert.ok(streetClear(...toWorld(frontage.frame, p), radius), 'blocked entrance at ' + id)
  }
})
