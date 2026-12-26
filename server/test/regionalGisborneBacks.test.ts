import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { Kit } from '../../client/src/three/kit'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import backs from '../../client/src/three/regional/places/gisborneBacks'
import fronts from '../../client/src/three/regional/places/gisborneFronts'
import backPlan, { depthAt, rows, spot, yard } from '../../client/src/three/regional/places/plans/gisborneBacks'
import frontPlan, { close, panels, screen } from '../../client/src/three/regional/places/plans/gisborneFronts'
import type { PlacePlan } from '../../client/src/three/regional/places'
import { nearest, occupies, roadWidth, streetClear } from '../../client/src/three/streetPlan'
import { box, boxIndex } from './boxes'

const homes = boxIndex(region.buildings, (b) => box(b.points, 0))
const inHome = ([x, z]: Vec2) => [...homes([x, z, x, z])].some((b) => occupies(x, z, b))
/** Points every half metre along a line. */
const steps = (line: Vec2[]) =>
  line.slice(1).flatMap((b, i) => {
    const a = line[i],
      n = Math.ceil(distance(a, b) * 2)
    return Array.from(
      { length: n + 1 },
      (_, j): Vec2 => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
    )
  })

test('The painters draw finite faces inside their bounds and stay light', () => {
  for (const [painter, plan, most, lines] of [
    [
      backs,
      backPlan as PlacePlan,
      30000,
      [...yard.edges!.map((e) => e.line), ...yard.paving!.map((p) => p.ring)],
    ],
    [fronts, frontPlan as PlacePlan, 30000, [screen.line, panels.line, close]],
  ] as const) {
    let faces = 0
    class Survey extends Kit {
      override tri(...args: Parameters<Kit['tri']>) {
        const [a, b, c, finish] = args
        faces++
        assert.ok([a, b, c].flat().every(Number.isFinite), finish)
        return super.tri(...args)
      }
      override box(...args: Parameters<Kit['box']>) {
        faces += 12
        assert.ok(
          args.slice(0, 6).every((n) => Number.isFinite(n)) &&
            args.slice(3, 6).every((n) => (n as number) > 0.004)
        )
        return super.box(...args)
      }
      override rod(...args: Parameters<Kit['rod']>) {
        faces += 16
        assert.ok(args.slice(0, 7).every((n) => Number.isFinite(n)))
        return super.rod(...args)
      }
    }
    for (const _ of painter.paint(new Survey())) continue
    if (process.env.SHOW) console.log(faces)
    assert.ok(faces < most, faces + ' faces')
    const [west, north, east, south] = plan.bounds!
    for (const [x, z] of lines.flat())
      assert.ok(x >= west && x <= east && z >= north && z <= south, x + ', ' + z)
  }
})

test('Every garden has an end, and no fence, shed or tree stands in a house', () => {
  for (const [name, row] of Object.entries(rows)) {
    for (const [along, start] of row.between) assert.ok(depthAt(row, along)! > start + 3, name + ' at ' + along)
    for (const [l, r, back] of row.homes) {
      assert.ok(depthAt(row, (l + r) / 2)! > back + 2, name + ' home at ' + l)
      assert.ok(
        inHome(spot(row, (l + r) / 2, back - 6)) || row === rows.perneSouth,
        name + ' misses its home at ' + l
      )
    }
  }
  const inside: string[] = []
  for (const { kind, line } of yard.edges!) {
    // The first half metre ends in the wall of the house.
    const free = steps(line).filter((p) => distance(p, line[0]) > 0.7)
    for (const p of free) if (inHome(p)) inside.push(kind + ' at ' + p.map((n) => n.toFixed(1)))
  }
  for (const [name, points] of backPlan.solids) if (points.some(inHome)) inside.push(name)
  for (const [x, z] of [...backPlan.trees, ...frontPlan.trees])
    if (inHome([x, z])) inside.push('tree at ' + [x, z])
  assert.deepEqual(inside, [])
})

test('Fences, cabinet and saplings leave the roads, the footways and the front doors open', () => {
  const near = region.roads.filter((f) => /^w41968(83|84|85|86)$/.test(f.id))
  for (const line of [...backPlan.walls, ...frontPlan.walls].map(([, line]) => line))
    for (const [x, z] of steps(line))
      for (const f of near)
        for (const [i, b] of f.points.slice(1).entries())
          assert.ok(nearest(x, z, f.points[i], b) > (roadWidth(f) / 2 + 1.6) ** 2, f.id + ' at ' + [x, z])
  // Along the footway past the cabinet of 56 Langham Road and past both young trees.
  const free = (row: (typeof rows)['perneNorth'], from: number, to: number) => {
    for (let along = from; along < to; along += 0.3)
      assert.ok(
        [3.4, 3.8, 4.2, 4.6, 5].some((deep) => streetClear(...spot(row, along, deep), 0.35)),
        'no way past at ' + spot(row, along, 4)
      )
  }
  free(rows.langhamNorth, 6.5, 11)
  free(rows.langhamSouth, 35, 42)
  free(rows.perneNorth, 58, 65)
  for (const id of ['w172791849', 'w172922042', 'w172926449', 'w172791766', 'w172788328', 'w172926434']) {
    const [{ frame, garden, way }] = homePlans.get(id)!
    const door = toWorld(frame, garden!.path!.at(-1)!)
    const [a, b] = way.points.length > 2 ? way.points.slice(-2) : way.points
    const start: Vec2 =
      way.id === 'w4196883'
        ? [2230, 1488.1]
        : way.id === 'w4196885'
          ? [2262, 1399]
          : [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const walk = walkingRoute(start, door)
    assert.ok(walk.length > 1 && distance(walk.at(-1)!, door) < 1.3, id + ' has no route')
  }
})
