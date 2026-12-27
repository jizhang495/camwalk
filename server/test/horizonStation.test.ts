import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import station from '../../client/src/three/blocks/w5639400'
import { Kit } from '../../client/src/three/kit'
import { reduceBuilding } from '../../tools/horizon/building'
import type { Point } from '../../tools/horizon/types'

test('Both horizon tiers keep the station arcade, transoms and sixteen college roundels', () => {
  const hall = region.buildings.find((b) => b.id === station.id)!
  const [a, b] = station.shell!(hall).points.slice(14, 16)
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const step = w / 15
  const k = new Kit('building')
  k.sign = () => {}
  // Use the real painter in elevation coordinates, with an elevated foundation.
  const base = 7
  k.at(0, base, -3.6, 0, () => station.facade!(k, { a, b, w, h: 8, x: 0, z: 0, yaw: 0 }))
  for (const error of [0.34, 1.8]) {
    const vertices: Point[] = []
    reduceBuilding(k, station.id, error, (a, b, c) => vertices.push(a, b, c))
    const roundels = new Set<number>()
    const headers = new Set<number>()
    const mouldings = new Set<number>()
    for (const [x, height, z] of vertices) {
      const y = height - base
      if (Math.abs(y - 6.499) < 0.001 && Math.abs(z - 0.279) < 0.001) roundels.add(Math.round(x / step + 7.5))
      if (Math.abs(y - 4.392) < 0.001 && Math.abs(z + 0.075) < 0.001) headers.add(Math.round(x / step))
      if (y > 4.68 + step * 0.406 + 0.14 && Math.abs(z - 0.213) < 0.001) mouldings.add(Math.round(x / step))
    }
    assert.equal(roundels.size, 16)
    assert.equal(headers.size, 15)
    assert.equal(mouldings.size, 15)
    let generic = 0
    reduceBuilding(k, 'ordinary', error, () => generic++)
    assert(vertices.length / 3 - generic < (error < 1 ? 1400 : 650), 'Keep the arcade lightweight')
  }
})
