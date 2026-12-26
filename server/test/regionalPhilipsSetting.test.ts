import assert from 'node:assert/strict'
import test from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { at, axis } from '../../client/src/three/regional/places/plans/maltaRoad'
import { at as belgrave } from '../../client/src/three/regional/places/plans/belgraveRoad'
import { streetClear } from '../../client/src/three/streetPlan'

const clear = ([x, z]: Vec2) => streetClear(x, z, 0.33)
const line = (a: Vec2, b: Vec2, step = 0.25) => {
  const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)
  return Array.from({ length: n + 1 }, (_, i): Vec2 => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n])
}

test('both archways of Malta Road lead to the way behind the gardens', () => {
  assert.equal(axis.length, 2)
  for (const s of [111.48, 76.46]) {
    const way = [...line(at(s, 10.9), at(s, 28)), ...line(at(s, 28), at(s, 29.08))]
    for (const p of way) assert(clear(p), 'closed at ' + p.map((n) => n.toFixed(2)))
  }
  for (const p of line(at(129.6, 29.08), at(54, 29.08))) assert(clear(p), 'closed at ' + p.map((n) => n.toFixed(2)))
})

test('fences, stores and the railed yard stop people', () => {
  const walls: Record<string, Vec2> = {
    'garden fence': at(100, 28.4),
    screen: at(90, 29.75),
    'boards beside 286 Mill Road': at(40, 4.6),
    'corner railings': at(12, -7.2),
    substation: at(133.6, 6),
    'brick store in Belgrave Road': belgrave(22, -7.4),
    'garage in Belgrave Road': belgrave(36.6, 6),
  }
  for (const [name, p] of Object.entries(walls)) assert(!clear(p), name + ' is open')
})
