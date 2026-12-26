import assert from 'node:assert/strict'
import test from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import beaulands from '../../client/src/three/regional/places/beaulandsClose'
import north from '../../client/src/three/regional/places/belvoirNorth'
import manhattan from '../../client/src/three/regional/places/manhattanDrive'
import beaulandsPlan from '../../client/src/three/regional/places/plans/beaulandsClose'
import northPlan, { garages, gate, six } from '../../client/src/three/regional/places/plans/belvoirNorth'
import manhattanPlan, { at, passage } from '../../client/src/three/regional/places/plans/manhattanDrive'
import { streets } from '../../client/src/three/regional/roadSection'
import { nearest, occupies, roadWidth, streetClear } from '../../client/src/three/streetPlan'

const rows = [
  ['Beaulands Close', beaulands, beaulandsPlan],
  ['Belvoir Road', north, northPlan],
  ['Manhattan Drive', manhattan, manhattanPlan],
] as const
/** Points every half metre along a line. */
const along = (line: Vec2[]) =>
  line.slice(1).flatMap(([x, z], i): Vec2[] => {
    const [u, v] = line[i],
      n = Math.ceil(Math.hypot(x - u, z - v) * 2)
    return Array.from({ length: n + 1 }, (_, j) => [u + ((x - u) * j) / n, v + ((z - v) * j) / n])
  })

/** Counts faces without a renderer. */
class Meter extends Kit {
  triangles = 0
  override tri(...args: Parameters<Kit['tri']>) {
    assert.ok(args.slice(0, 3).flat().every(Number.isFinite), 'broken face of ' + args[3])
    this.triangles++
    return super.tri(...args)
  }
  override box(...args: Parameters<Kit['box']>) {
    assert.ok(args.slice(0, 6).every(Number.isFinite) && args.slice(3, 6).every((n) => (n as number) > 0))
    this.triangles += 12
    return super.box(...args)
  }
}

for (const [name, place, plan] of rows) {
  const [x0, z0, x1, z1] = plan.bounds
  const near = <T extends { points: Vec2[] }>(list: T[]) =>
    list.filter((f) => f.points.some(([x, z]) => x > x0 - 60 && x < x1 + 60 && z > z0 - 60 && z < z1 + 60))
  test(`${name}: the ground has whole faces and stays light`, () => {
    const k = new Meter()
    for (const _ of place.paint(k)) continue
    assert.ok(k.triangles > 1000 && k.triangles < 40000, k.triangles + ' triangles')
  })
  test(`${name}: trees stand clear of walls and carriageways, and stop a walker`, () => {
    for (const [x, z] of plan.trees) {
      for (const b of near(region.buildings)) assert.ok(!occupies(x, z, b), `tree in ${b.id} at ${x}, ${z}`)
      for (const f of near(region.roads).filter((f) => streets.has(f.tags.highway))) {
        const gap = Math.min(...f.points.slice(1).map((b, i) => Math.sqrt(nearest(x, z, f.points[i], b))))
        assert.ok(gap > roadWidth(f) / 2 + 0.3, `tree on ${f.id} at ${x}, ${z}`)
      }
      assert.ok(!streetClear(x, z, 0.1), `open trunk at ${x}, ${z}`)
    }
  })
}

test('Both pavements of Manhattan Drive and the path towards the gap beside 11 stay open', () => {
  const shut: string[] = []
  // Acrefield Drive meets the east side at the far end.
  for (const side of [-1, 1])
    for (let s = 3; s < (side > 0 ? 46 : 52); s += 0.25)
      if (![3.4, 3.8, 4.2].some((off) => streetClear(...at(s, side * off), 0.3))) shut.push(`${s} ${side}`)
  assert.deepEqual(shut, [])
  for (const [x, z] of along(passage.slice(0, 2))) assert.ok(streetClear(x, z, 0.3), `passage at ${x}, ${z}`)
})

test('The path to 6 Belvoir Road is open, and the gate and the garages are shut', () => {
  for (const [x, z] of along([six(-15, -3.68), six(-3.2, -3.68)]))
    assert.ok(streetClear(x, z, 0.35), `path at ${x}, ${z}`)
  for (const [x, z] of along(gate)) assert.ok(!streetClear(x, z, 0.1), `gate at ${x}, ${z}`)
  for (const spot of [...garages.map((g) => g.at), six(-7, -1.5)])
    assert.ok(!streetClear(...spot, 0.1), 'open garage at ' + spot)
})
