import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import * as city from '../../client/src/three/regional/places/plans/cityRoad'
import * as paradise from '../../client/src/three/regional/places/plans/paradiseStreet'
import { streetClear } from '../../client/src/three/streetPlan'

const open = (at: Vec2, what: string) => assert.ok(streetClear(...at, 0.33), `${what} is closed at ${at}`)
const shut = (at: Vec2, what: string) => assert.ok(!streetClear(...at, 0.33), `${what} is open at ${at}`)
const steps = (line: Vec2[]) =>
  line.slice(1).flatMap((b, i) => {
    const a = line[i],
      n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5)
    return Array.from({ length: n + 1 }, (_, j): Vec2 => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n])
  })

test('City Road stays open to walkers between the bollards and through the gate of the Eden Centre', () => {
  for (const r of [-3, -1.6, 0.05]) for (let d = 0; d <= 13; d += 0.4) if (Math.abs(r + 1.6) > 0.1 || Math.abs(d - 6.3) > 1) open(city.on[city.closed](d, r).at, 'closed piece')
  for (const p of city.bollards) shut(p, 'bollard')
  for (const line of city.boards) for (const p of steps(line)) shut(p, 'black boards')
  open([937.9, -232.05], 'gate')
  open([935.9, -232.2], 'forecourt')
})

test('Walkers reach the car ports, the service road and the garden walls stop them on Paradise Street', () => {
  for (const id of ['w634172732', paradise.street]) for (const p of steps(region.roads.find((f) => f.id === id)!.points)) open(p, id)
  for (const e of paradise.yard.edges!.filter((e) => e.kind === 'wall')) for (const p of steps(e.line)) shut(p, 'wall')
})
