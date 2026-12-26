import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3 } from 'three'
import type { Kit } from '../../client/src/three/kit'
import { heightAt, homePlans, roofHeight, type HomePlan } from '../../client/src/three/regional/homePlan'
import { paintLoft } from '../../client/src/three/regional/homeRoof'
import { paintGables } from '../../client/src/three/regional/homeVilla'
import { homeGables } from '../../client/src/three/regional/homeVillaPlan'
import { corners, Faces, look, paint } from './homeChecks'

function collect(plan: HomePlan, draw: (k: Kit, plan: HomePlan) => void) {
  const k = new Faces()
  draw(k as unknown as Kit, plan)
  assert.ok(k.points.every(Number.isFinite))
  return k
}

test('A mansard takes a flush light on either side of its bend, clear of the ridge', () => {
  const home = homePlans.get('w175718339')![4]
  const [, bend] = home.options.knee!
  for (const slope of ['lower', 'upper'] as const)
    for (const up of [0, 0.5, 1]) {
      const roofLights = [{ at: 0.5, slope, up }]
      const k = collect({ ...home, options: { ...home.options, loft: [], roofLights } }, paintLoft)
      assert.equal(k.count, 24)
      const pitches = home.main.planes.filter(([a, b]) => Math.abs(a) < 0.01 && b > 0)
      const plane = pitches[slope === 'lower' ? 0 : 1]
      for (const [x, y, z] of corners(k)) {
        assert.ok(-z > 0 && -z < home.depth / 2)
        assert.equal(-z < bend, slope === 'lower')
        const surface = heightAt(plane, [x, -z])
        assert.equal(roofHeight(home.main.planes, [x, -z]), surface)
        const offset = (y - surface) / Math.hypot(1, plane[0], plane[1])
        assert.ok(offset >= -0.016 && offset <= 0.061)
      }
    }
})

test('The steep slope has no light through a dormer or over a party wall', () => {
  const p = homePlans.get('w175718339')![4]
  const roofLights = [0, 0.5, 1].map((at) => ({ at, slope: 'lower' as const }))
  const options: HomePlan['options'] = { ...p.options, roofLights, dormers: [[0.5, 1]] }
  assert.equal(collect({ ...p, options }, paintLoft).count, 0)
})

test('The Carlyle and Alpha Road pairs sit below the bend in each roof', () => {
  for (const p of [homePlans.get('w175718339')![4], homePlans.get('w166456180')![0]]) {
    const k = collect(p, paintLoft)
    assert.equal(k.count, 48)
    assert.ok(k.bounds[0] > 0 && k.bounds[3] < p.wide)
    for (const [u, y, z] of corners(k)) {
      const surface = roofHeight(p.main.planes, [u, -z])
      assert.equal(surface, heightAt(p.main.planes[0], [u, -z]))
      assert.ok(y > surface - 0.2 && y < surface + 0.3)
    }
  }
})

test('Both villa pairs have a raised round head, an open attic light and their own shoulder shape', () => {
  for (const id of ['w137148785', 'w134822933']) {
    const pair = homePlans.get(id)!
    assert.equal(pair.length, 2)
    for (const p of pair) {
      const [{ about, gable }] = homeGables(p)
      const { u0, u1, apex, base, low } = about
      const mid = (u0 + u1) / 2,
        half = (u1 - u0) / 2
      const k = collect(p, paintGables)
      const hit = (x: number, y: number) =>
        look(k, new Vector3(mid + x * half, low + y * (apex - low), 1), new Vector3(0, 0, -1))
      for (const sign of [-1, 1]) {
        assert.ok(hit(sign * 0.22, 0.85).front)
        assert.equal(hit(sign * 0.68, 0.42).front, gable.curve === 'ogee')
        assert.equal(hit(sign * 0.75, 0.94).distance, Infinity)
      }
      const [, , high, sill] = gable.window!
      const glass = hit(0, (base + sill! + high! / 2 - low) / (apex - low))
      assert.ok(glass.front && glass.distance > 1.02 && glass.distance < 1.08)
      assert.ok(k.bounds[4] < p.ridge)
      for (const [u, , z] of corners(k)) if (z >= 0) assert.ok(u >= -1e-6 && u <= p.wide + 1e-6)
      assert.ok(paint([p]).count < 2700 * Math.max(1, p.wide / 8))
    }
  }
})
