import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import { libraryPlates } from '../../client/src/three/grandArcade/libraryDeck'
import { fitPoint } from '../../client/src/three/grandArcade/libraryFit'
import { libraryFittings, libraryRoom } from '../../client/src/three/grandArcade/libraryLayout'
import { libraryBase, libraryLevels } from '../../client/src/three/grandArcade/libraryPlan'
import { libraryStudy } from '../../client/src/three/grandArcade/libraryStudy'
import { libraryVisitors } from '../../client/src/three/grandArcade/libraryVisitors'
import { build, disposeGroup } from '../../client/src/three/kit'

test('Library visitors stay on their own floor and leave the main aisle open', () => {
  for (const level of libraryLevels) {
    const visitors = libraryVisitors.filter((v) => v.base === libraryBase(level))
    const fittings = libraryFittings.filter((f) => f.level === level)
    const counters = fittings.filter((f) => f.kind === 'help')
    assert.ok(visitors.some((v) => v.action === 'read' && v.seat))
    assert.ok(counters.length)
    for (const f of counters) {
      const [x, s] = fitPoint(f, 0, -0.72)
      assert.ok(visitors.some((v) => v.action === 'staff' && v.x === x && v.s === s && v.yaw === f.yaw))
    }
    for (const [i, v] of visitors.entries()) {
      const where = `${v.section} ${v.action} at ${v.x}, ${v.s}`
      assert.equal(v.section, libraryRoom({ level, x: v.x }), where)
      assert.ok(
        libraryPlates(level).some((p) => v.x >= p.left && v.x <= p.right && v.s >= p.near && v.s <= p.far),
        where
      )
      assert.ok(v.s < 116.25 - 0.35 || v.s > 118.35 + 0.35, where)
      for (const other of visitors.slice(0, i))
        assert.ok(Math.hypot(v.x - other.x, v.s - other.s) > 0.76, where)
      if (v.action !== 'browse') continue
      // A browser stands in the aisle with books within reach straight ahead.
      const x = v.x + 0.75 * Math.sin(v.yaw)
      const s = v.s - 0.75 * Math.cos(v.yaw)
      assert.ok(
        fittings.some((f) => {
          if (f.kind !== 'shelf' && f.kind !== 'display') return false
          const u = (x - f.x) * Math.cos(f.yaw) + (s - f.s) * Math.sin(f.yaw)
          const d = (x - f.x) * Math.sin(f.yaw) - (s - f.s) * Math.cos(f.yaw)
          return Math.abs(u) < f.width / 2 && Math.abs(d) < f.depth / 2
        }),
        where
      )
    }
  }
})

test('Readers sit on rendered cushions with their backs supported and room for both shoes', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  const down = new Vector3(0, -1, 0)
  for (const level of libraryLevels) {
    const room = build((k) => {
      for (const f of libraryFittings)
        if (f.level === level && ['armchair', 'round', 'desk', 'computer'].includes(f.kind))
          k.at(f.x, 0, -f.s, f.yaw, () => libraryStudy(k, f))
    })
    t.after(() => disposeGroup(room))
    room.updateMatrixWorld()
    for (const v of libraryVisitors) {
      if (v.base !== libraryBase(level) || v.seat === undefined) continue
      const where = `${v.section} ${v.action} at ${v.x}, ${v.s}`
      const front = new Vector3(Math.sin(v.yaw), 0, Math.cos(v.yaw))
      const side = new Vector3(front.z, 0, -front.x)
      function hit(u: number, y: number, d: number, direction = down, range = 0.55) {
        const start = new Vector3(v.x, y, -v.s).addScaledVector(front, d).addScaledVector(side, u)
        return new Raycaster(start, direction, 0, range).intersectObject(room)[0]?.distance ?? Infinity
      }
      assert.ok(Math.abs(hit(0, 0.55, 0) + v.seat - 0.55) < 0.001, where)
      const back = hit(0, 0.645, 0, front.clone().negate())
      assert.ok(back > 0.12 && back < 0.34, where)
      for (const foot of [-0.105, 0.105])
        for (const d of [0.29, 0.405]) assert.equal(hit(foot, 0.15, d), Infinity, where)
      if (v.action === 'sit') assert.ok(hit(0, 1.1, 0, front, 1.2) < 1.2, where)
    }
  }
})
