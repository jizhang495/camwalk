import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Kit } from '../../../client/src/three/kit'
import { homePlans, toWorld } from '../../../client/src/three/regional/homePlan'
import { homeGables } from '../../../client/src/three/regional/homeVillaPlan'
import lyndewode from '../../../client/src/three/regional/places/lyndewodeGables'
import stPauls from '../../../client/src/three/regional/places/stPaulsGables'
import tenison from '../../../client/src/three/regional/places/tenisonGables'
import { wall as north } from '../../../client/src/three/regional/places/plans/tenisonMid'
import { wall as south } from '../../../client/src/three/regional/places/plans/tenisonSouth'
import { tenisonGardenWall } from '../../../client/src/three/regional/tenisonGardenWall'
import { streetClear } from '../../../client/src/three/streetPlan'

type Point = [number, number, number]
class Faces extends Kit {
  drawn: Point[][] = []
  override tri(...[a, b, c]: Parameters<Kit['tri']>) {
    this.drawn.push([a, b, c])
  }
}

test('Lyndewode and Tenison have different round heads and St Paul’s has clipped gables', () => {
  for (const [painter, ids, high, flat, shoulder] of [
    [lyndewode, ['w430553189', 'w134700803'], 9.25, 0, [0.86, 8.575]],
    [stPauls, ['w171233687'], 9.1, 1.4, [1.75, 7.5]],
    [tenison, ['w134700793', 'w251670724'], 9.6, 0, [0.93, 8.87]],
  ] as const) {
    const houses = ids.flatMap((id) => homePlans.get(id) ?? [])
    assert.equal(houses.length, 2)
    for (const p of houses) assert.equal(homeGables(p).length, 0, p.id + ' duplicate straight roof')
    const k = new Faces()
    let count = 0
    for (const _ of painter.paint(k)) {
      // Each gable is drawn in its own frame with the bay centre at x = 0.
      const points = k.drawn.splice(0).flat()
      const crest = points.filter(([, y]) => Math.abs(y - high) < 1e-5).map(([x]) => x)
      assert.ok(Math.abs(Math.max(...crest) - Math.min(...crest) - flat) < 0.01)
      for (const sign of [-1, 1])
        assert.ok(points.some(([x, y]) => Math.hypot(x - sign * shoulder[0], y - shoulder[1]) < 0.01))
      count++
    }
    assert.equal(count, 2)
  }
})

test('The square bays beside Tenison Road leave both garden approaches clear', () => {
  for (const id of ['w134700793', 'w251670724']) {
    const [home] = homePlans.get(id)!
    assert.equal(home.bay?.shape, 'square')
    assert.equal(home.bay?.storeys, 2)
    const [a, b] = home.garden!.path!
    for (let i = 0; i <= 50; i++) {
      const point = toWorld(home.frame, [a[0] + ((b[0] - a[0]) * i) / 50, a[1] + ((b[1] - a[1]) * i) / 50])
      assert.ok(streetClear(...point, 0.32), id + ' at ' + point)
    }
  }
})

test('Both faces and the coping meet around each Tenison garden corner', () => {
  for (const [line, height, thick] of [
    [north, 1.5, 0.22],
    [south, 1.85, 0.24],
  ] as const) {
    const k = new Faces()
    tenisonGardenWall(k, line, height, 'stock', 'stone', thick)
    const [u, v] = line[1]
    const seams = new Map<string, number>()
    for (const tri of k.drawn) {
      const edge = tri.filter(([x, , z]) => Math.hypot(x - u, z - v) < 0.3)
      if (edge.length !== 2) continue
      const [[x, , z], [a, , b]] = edge
      if (Math.hypot(a - x, b - z) > 1e-6) continue
      const key = x.toFixed(5) + ',' + z.toFixed(5)
      seams.set(key, (seams.get(key) ?? 0) + 1)
    }
    assert.deepEqual([...seams.values()], [2, 2, 2, 2])
  }
})
