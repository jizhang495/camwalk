import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { outbuildings, smallOutbuildings } from '../../client/src/three/regional/smallOutbuildings'

const area = (ring: Vec2[]) =>
  Math.abs(
    ring.reduce(
      (s, [x, z], i) => s + x * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * z,
      0
    )
  ) / 2

test('Each small outbuilding fills its mapped outline and ends at its surveyed roof', () => {
  assert.equal(smallOutbuildings.length, 12)
  for (const { id, paint } of smallOutbuildings) {
    const site = region.buildings.find((b) => b.id === id)!
    const forms = outbuildings[id](site)
    const covered = forms.reduce((s, f) => s + area(f.plan ?? site.points), 0)
    assert.ok(Math.abs(covered / area(site.points) - 1) < 0.06, `${id} ${covered / area(site.points)}`)

    const k = new Kit('building'),
      base = () => (k as unknown as { base: Matrix4 }).base
    const [xs, zs] = [0, 1].map((i) => site.points.map((p) => p[i]))
    let top = 0
    const see = (x: number, y: number, z: number) => {
      const p = new Vector3(x, y, z).applyMatrix4(base())
      top = Math.max(top, p.y)
      for (const [v, all] of [
        [p.x, xs],
        [p.z, zs],
      ] as const)
        assert.ok(v > Math.min(...all) - 0.4 && v < Math.max(...all) + 0.4, id)
    }
    k.tri = (...corners) => {
      for (const [x, y, z] of corners.slice(0, 3) as [number, number, number][]) see(x, y, z)
    }
    k.box = (x, y, z, w, h, d, _finish, turn = 0) => {
      if (!turn) for (const s of [-0.5, 0.5]) for (const t of [-0.5, 0.5]) see(x + s * w, y + h / 2, z + t * d)
    }
    paint(k, site)
    const roof = Math.max(...forms.map((f) => f.ridge ?? f.eaves))
    assert.ok(Math.abs(top - roof) < 0.15, `${id} ${top}`)
  }
})
