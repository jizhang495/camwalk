import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { frontFrame } from '../../client/src/three/regional/parkerPlan'
import { gardenRail, ports } from '../../client/src/three/regional/janesCourtPlan'
import { streetClear } from '../../client/src/three/streetPlan'

test('the car ports of Janes Court are open and end at their rear walls', () => {
  for (const [id, { edge, deep, spans }] of Object.entries(ports)) {
    const at = frontFrame(region.buildings.find((b) => b.id === id)!.points, edge)
    for (const [l, r] of spans) {
      const x = (l + r) / 2
      for (const z of [0.5, -1, 0.5 - deep]) assert.ok(streetClear(...at(x, z)), `${id} is shut at ${x}, ${z}`)
      for (const [u, z] of [
        [x, 0.2 - deep],
        [l + 0.2, -2],
        [r - 0.2, -2],
      ])
        assert.ok(!streetClear(...at(u, z)), `${id} lets a walker into its wall at ${u}, ${z}`)
    }
  }
})

test('the railings of the south garden stop a walker', () => {
  gardenRail.slice(1).forEach(([x, z], i) => {
    const [u, v] = gardenRail[i]
    for (const t of [0.1, 0.5, 0.9])
      assert.ok(!streetClear(u + (x - u) * t, v + (z - v) * t), `open at stretch ${i}`)
  })
})
