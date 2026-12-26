import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import corner from '../../client/src/three/blocks/w1093985822'
import one from '../../client/src/three/blocks/w1093985823'
import four from '../../client/src/three/blocks/w1093985826'
import offices from '../../client/src/three/blocks/w1445747693'
import workshop from '../../client/src/three/blocks/w132852501'
import yard from '../../client/src/three/blocks/w132855153'
import { Kit } from '../../client/src/three/kit'
import { court, courtFrame, dutch, dutchFrame, houses } from '../../client/src/three/regional/hollandPlan'
import { streetClear } from '../../client/src/three/streetPlan'

test('Dutch’s Corner, Holland Place and the yards keep to their heights and budgets', (t) => {
  for (const [model, high] of [
    [corner, 9.95],
    [one, 3.7],
    [four, 3.7],
    [yard, 5.3],
    [workshop, 6.2],
    [offices, 4.7],
  ] as const) {
    const k = new Kit('district'),
      site = region.buildings.find((b) => b.id === model.id)!
    let count = 0,
      top = -Infinity
    const reach = (...ys: number[]) => {
      for (const y of ys) {
        assert.ok(Number.isFinite(y))
        top = Math.max(top, y)
      }
    }
    k.at = (_x, _y, _z, _yaw, paint) => paint()
    k.place = (_level, paint) => paint()
    k.ground = () => 0
    k.box = (_x, y, _z, w, h, d, finish) => {
      assert.ok(Math.min(w, h, d) > 0, `${model.name}: ${finish} ${[w, h, d]}`)
      reach(y + h / 2)
      count += 12
    }
    k.cyl = (_x, y, _z, _a, _b, h) => {
      reach(y + h / 2)
      count += 48
    }
    k.rod = () => (count += 32)
    k.ball = () => (count += 80)
    k.tri = (a, b, c) => {
      reach(a[1], b[1], c[1])
      count++
    }
    assert.equal(model.mass!(k, site), true)
    t.diagnostic(`${model.name}: ${count} triangles, ${top.toFixed(2)} m`)
    assert.ok(count > 200 && count < 25000, `${model.name}: ${count} triangles`)
    assert.ok(Math.abs(top - high) < 0.35, `${model.name}: ${top.toFixed(2)} m high`)
  }
})

test('Walkers meet the stepped fronts and the courts where they are drawn', () => {
  const at = dutchFrame()!,
    open = (what: string, [x, z]: readonly number[], clear: boolean) =>
      assert.equal(streetClear(x, z, 0.33), clear, `${what} at ${x.toFixed(1)}, ${z.toFixed(1)}`)
  const [, b, c, d, e] = dutch.x
  ;[(0.15 + b) / 2, (b + c) / 2, (d + e) / 2, 22].forEach((x, i) => {
    open('front ' + i, at(x, dutch.front[i] + 0.1), false)
    open('pavement before front ' + i, at(x, dutch.front[i] + 0.5), true)
  })
  open('door to the flats', at((c + d) / 2, dutch.recess + 0.5), true)
  open('brick screen', at(dutch.screen.x, -4), false)
  for (const id of houses) {
    const { at, wide } = courtFrame(id)!
    for (let x = 0.4; x < wide; x += 0.4) open('path before ' + id, at(x, 0.9), true)
    for (const o of [0.2, -0.4, -1, -1.6]) open('way to the door of ' + id, at(3.85, o), true)
    open('low block of ' + id, at(2, -court.block.front + 0.1), false)
    open('light well of ' + id, at(5, -court.well.front), false)
    open('wall of the court of ' + id, at(9, 0.1), false)
  }
})
