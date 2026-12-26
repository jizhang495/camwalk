import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import * as bridge from '../../client/src/three/regional/bridgeWestPlan'
import * as plaza from '../../client/src/three/regional/quaysidePlazaPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const way = (id: string) => region.roads.find((r) => r.id === id)!.points

test('The mapped paths of the quay and Bridge Street stay open', () => {
  for (const id of ['w3992972', 'w1421108254', 'w1019985988', 'w1019985985', 'w24443713', 'w4604368', 'w3992999']) {
    const line = way(id)
    for (let i = 1; i < line.length; i++) {
      const [[x, z], [X, Z]] = [line[i - 1], line[i]],
        n = Math.ceil(Math.hypot(X - x, Z - z) / 0.5)
      for (let j = 0; j <= n; j++) {
        const at = [x + ((X - x) * j) / n, z + ((Z - z) * j) / n]
        assert.ok(streetClear(at[0], at[1], 0.33), id + ' closed at ' + at)
      }
    }
  }
})

test('Pavements leave a way between the furniture and the fronts', () => {
  for (const side of ['shops', 'college'] as const)
    for (let s = 2; s < 117; s += 0.5) {
      if (side === 'shops' && s > 74 && s < 88) continue
      const clear = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2.75].some((back) =>
        streetClear(...([...behindKerb(side, s, back), 0.33] as [number, number, number]))
      )
      assert.ok(clear, side + ' closed at ' + s)
    }
})
const behindKerb = (side: 'shops' | 'college', s: number, back: number) => {
  const line = bridge.kerbs[side],
    i = Math.max(1, line.findIndex(([at]) => at >= s)),
    [[a, b], [c, d]] = [line[i - 1], line[i]],
    kerb = b + ((d - b) * (s - a)) / (c - a)
  return bridge.street.at(s, kerb + Math.sign(kerb) * back)
}

test('The river wall, posts, kiosks and tables stop a walker', () => {
  const things = [
    ...plaza.posts,
    ...plaza.seats,
    ...plaza.bins,
    ...plaza.tables.map(({ at }) => at),
    ...plaza.hoops.map(({ at }) => at),
    plaza.kiosk.at,
    plaza.totem.at,
    ...bridge.bollards,
    ...bridge.lamps.map(({ at }) => at),
    bridge.kiosk.at,
    ...bridge.hoops.map(({ at }) => at),
    ...Array.from({ length: 22 }, (_, i) => plaza.quay(2 + i * 2, 0.2)),
  ]
  for (const [x, z] of things) assert.ok(!streetClear(x, z, 0.2), 'nothing solid at ' + [x, z])
})
