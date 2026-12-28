import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { backAt, kerbAt } from '../../client/src/three/regional/sturtonEdges'
import { onWater, streetClear } from '../../client/src/three/streetPlan'
import * as street from '../../client/src/three/regional/places/plans/lowerParkStreet'
import * as garden from '../../client/src/three/regional/places/plans/parkStreetGarden'
import { walkingRoute } from '../../client/src/geo/walkingRoute'
import {
  backLine,
  bollards,
  fences,
  fromAxis,
  frontLine,
  frontOf,
  gardenFence,
  homes,
  kerbWalls,
  lamps,
  outTo,
  passages,
  pavement,
  stretches,
  tall,
  tallId,
  trees,
  wallOf,
} from '../../client/src/three/regional/lowerParkPlan'

const gap = ([x, z]: Vec2, [u, v]: Vec2) => Math.hypot(u - x, v - z)
const site = (id: string) => region.buildings.find((b) => b.id === id)!
const middle = ([x, z]: Vec2, [u, v]: Vec2): Vec2 => [(x + u) / 2, (z + v) / 2]

test('Jesus Ditch excludes landings while the path to Lower Park Street stays clear', () => {
  // Near the drive, before the bend, and beyond it on Jesus Green.
  for (const [x, z, pathX, pathZ] of [
    [254.23, -697.97, 250.75, -700.98],
    [275.81, -722.93, 272.34, -725.94],
    [297.74, -750.24, 294.26, -753.25],
  ]) {
    assert.ok(onWater(x, z, 0))
    assert.ok(!streetClear(x, z))
    assert.ok(streetClear(pathX, pathZ, 0.45))
  }
})

test('the plan of Lower Park Street follows the mapped outlines', () => {
  stretches.forEach(({ id }, i) => {
    for (const p of [frontLine[i], frontLine[i + 1], backLine[i], backLine[i + 1]])
      assert.ok(
        site(id).points.some((q) => gap(p, q) < 0.05),
        `${id} has no corner at ${p}`
      )
  })
  for (const p of tall.front) assert.ok(site(tallId).points.some((q) => gap(p, q) < 0.05))
  assert.deepEqual(
    homes.map((h) => h.no),
    Array.from({ length: 24 }, (_, i) => 19 + i)
  )
  for (const h of homes) {
    // Window, door, passage and party wall stand clear of each other.
    assert.ok(h.window - h.from > 0.6 && h.door - h.window > 1.1, 'front of ' + h.no)
    assert.ok(h.to - h.door > 0.6, 'door of ' + h.no)
    if (h.passage) assert.ok(h.passage - h.door > 0.97 && h.to - h.passage > 0.5, 'passage of ' + h.no)
  }
})

test('a walker reaches every front door of Lower Park Street over the lawn', () => {
  const row = homes.map((h) => ({ no: h.no, wall: frontOf(h.i), door: h.door }))
  for (const { no, wall, door } of [...row, { no: 43, wall: wallOf(...tall.front), door: tall.door }])
    for (let v = 0.45; v < outTo(wall, door, pavement - 0.4); v += 0.2)
      assert.ok(streetClear(...wall.at(door, v), 0.33), `the path of ${no} is shut ${v.toFixed(1)} m out`)
  for (const id of ['w45827771', 'w27421491', 'w612275853']) {
    const { points } = region.roads.find((f) => f.id === id)!
    for (const line of points.slice(1).map((b, i) => [points[i], b]))
      for (const p of [line[0], middle(line[0], line[1])])
        if (p[1] < -625 && gap(p, [221, -664.4]) > 0.5)
          assert.ok(streetClear(...p, 0.4), `${id} is shut at ${p}`)
  }
})

test('walls, lamps, trees and bollards of Lower Park Street stop a walker beside the pavement', () => {
  for (const [a, b] of [...kerbWalls, fences[1].slice(0, 2) as [Vec2, Vec2]]) {
    assert.ok(gap(a, b) > 1.2)
    for (const p of [a, middle(a, b), b]) assert.ok(!streetClear(...p, 0.33), 'open at ' + p)
  }
  for (const p of [...lamps, ...trees, ...bollards]) assert.ok(!streetClear(...p, 0.33), 'nothing at ' + p)
  for (const p of [...kerbWalls.flat(), ...lamps, ...trees, ...fences.flat()])
    assert.ok(fromAxis(p) > pavement + 0.1, 'on the pavement at ' + p)
  // Room for a walker between the bollards and beside the wall of 19.
  const gaps = [middle(frontLine[0], backLine[0]), ...bollards]
  gaps.slice(2).forEach((p, i) => assert.ok(streetClear(...middle(gaps[i + 1], p), 0.6)))
})

test('both passages of Lower Park Street lead to the garden, between solid walls', () => {
  assert.equal(passages.length, 2)
  for (const { no, middle: line } of passages) {
    const [a, b] = line,
      d = gap(a, b)
    for (let v = -1; v < d + 1.2; v += 0.2) {
      const p: Vec2 = [a[0] + ((b[0] - a[0]) * v) / d, a[1] + ((b[1] - a[1]) * v) / d]
      assert.ok(streetClear(...p, 0.33), `the passage of ${no} is shut ${v.toFixed(1)} m in`)
    }
    const [x, z] = middle(a, b),
      [u, v] = [(b[1] - a[1]) / d, (a[0] - b[0]) / d]
    for (const s of [-1.6, -0.75, 0.75, 1.6])
      assert.ok(!streetClear(x + u * s, z + v * s, 0.33), 'no wall beside the passage of ' + no)
  }
})

test('the street, its gates and the shared garden stay open between their furniture', () => {
  // Both pavements, from the corner of Park Street to the paths of the Green.
  for (const side of [-1, 1] as const)
    for (let s = 5; s < street.end - 4; s += 0.5) {
      if (street.open[side].some(([a, b]) => s > a - 0.5 && s < b + 0.5)) continue
      const [kerb, back] = [kerbAt(street.edges[side], s), backAt(street.edges[side], s)]
      const free = [0.2, 0.35, 0.5, 0.65, 0.8].some((t) =>
        streetClear(...street.at(s, side * (kerb + (back - kerb) * t)), 0.3)
      )
      // The barrier before the school gate stands on the pavement, and people step round it.
      const gate = side < 0 && s > 17 && s < 22
      assert.ok(free || gate, `no room on side ${side} at ${s}`)
    }
  const things = [...street.bikes, ...street.bins, ...street.cars, ...garden.bikes, garden.table].map(
    ({ at }) => at
  )
  for (const p of [
    ...things,
    street.lamp,
    street.column.at,
    street.cycleSign.at,
    garden.barbecue,
    garden.sign.at,
    ...gardenFence,
  ])
    assert.ok(!streetClear(...p, 0.33), 'nothing at ' + p)
  const last = walkingRoute([163, -560], [159.4, -650.9]).at(-1)!
  assert.ok(gap(last, [159.4, -650.9]) < 2, 'no way to the school gate')
  for (const id of ['w1383797167', 'w1383797168', 'w612275852', 'w127718138']) {
    const { points } = region.roads.find((f) => f.id === id)!
    points.slice(1).forEach((b, i) => {
      const a = points[i],
        n = Math.ceil(gap(a, b))
      for (let j = 1; j < n; j++) {
        const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        assert.ok(streetClear(...p, 0.36), `${id} is shut at ${p}`)
      }
    })
  }
})
