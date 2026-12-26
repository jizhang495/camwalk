import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import * as city from '../../client/src/three/regional/places/plans/cityRoad'
import * as ends from '../../client/src/three/regional/places/plans/edenNorth'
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

test('The closed ends of Eden Street and its Backway let walkers through past the bins, the lean-to and the bollards', () => {
  for (const id of [ends.mouth, ...ends.lane]) for (const p of steps(region.roads.find((f) => f.id === id)!.points)) open(p, id)
  for (const { at } of ends.containers) shut(at, 'bin')
  const { from, along: u, long, recess, piers } = ends.shelter
  const under = (s: number, d: number): Vec2 => [from[0] + u[0] * s + u[1] * d, from[1] + u[1] * s - u[0] * d]
  for (let s = 0.4; s < long; s += 0.5) {
    shut(under(s, recess + 0.1), 'rear wall of the lean-to')
    open(under(s, -0.7), 'lane before the lean-to')
  }
  for (const s of piers.slice(1)) shut(under(s, 0.2), 'pier')
})

test('Eden Street, Willow Place and Salmon Lane stay open where people arrive', () => {
  // Middle of the mapped line of Eden Street, in a bay without a car.
  for (const [dx, dz] of [[0, 0], [-0.7, 0], [0.7, 0], [0, -0.7], [0, 0.7]]) open([854 + dx, -175.55 + dz], 'Eden Street')
  for (const id of ['w147495438']) for (const p of steps(region.roads.find((f) => f.id === id)!.points)) open(p, id)
  open([845, -350.5], 'court of the car park')
  open([880, -388.5], 'Salmon Lane')
})

test('One stands before the doors of Eden Chapel', () => {
  open([819.5, -307.55], 'step on the south-west side')
  open([821.6, -306.75], 'step on the south side')
})
