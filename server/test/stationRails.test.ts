import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Color } from 'three'
import { region } from '../../client/src/geo/region'
import { roadFinish } from '../../client/src/three/regional/roadFinish'
import { roadSection } from '../../client/src/three/regional/roadSection'
import { stationRails, stationTracks } from '../../client/src/three/regional/stationRails'
import { signedArea } from '../../client/src/three/surfaceIndex'
import { reduceStreet } from '../../tools/horizon/streets'
import { representative } from '../../tools/materials/representative'

const track = (id: string) => region.railways.find((f) => f.id === id)!

test('The station points and mail sidings keep standard gauge above their distant ballast colour', () => {
  for (const id of ['w707026743', 'w406313122', 'w406313123', 'w707026740', 'w4276085', 'w105682091']) {
    const f = track(id)
    const bed = roadFinish(f, true)
    assert.match(bed, /^aggregate:/)
    const colour = representative('aggregate', new Color(bed.split(':')[1]))
    const distant = new Set<string>()
    reduceStreet({ f, index: 0, start: 0, rail: true }, (_, _b, _c, rgb) => distant.add(rgb.join()))
    assert.deepEqual([...distant], [colour.join()])

    const [[x, z], [u, v]] = f.points
    const section = roadSection(f, 0, true)
    const tops = new Set<string>()
    const edges = new Set<number>()
    const sides = new Set<string>()
    stationRails(
      {
        tri(a, b, c, finish, uv) {
          assert.ok(signedArea(a, b, c) > 0)
          if (finish === bed) return assert.ok(uv)
          assert.match(finish, /^metal:/)
          for (const p of [a, b, c]) {
            tops.add(p.join())
            const dx = p[0] - x,
              dz = p[2] - z
            if (Math.hypot(dx, dz) < 1) edges.add(((u - x) * dz - (v - z) * dx) / section.d)
          }
        },
        groundWall(a, b, c, d) {
          assert.ok(a[1] === 0 && d[1] === 0 && b[1] > 0 && c[1] === b[1])
          sides.add(b.join())
          sides.add(c.join())
        },
      },
      section,
      0,
      bed
    )
    const [left, innerLeft, innerRight, right] = [...edges].sort((a, b) => a - b)
    assert.ok(left < innerLeft && innerRight < right)
    assert.ok(Math.abs(innerRight - innerLeft - 1.435) < 1e-6)
    assert.deepEqual(sides, tops)
  }
})

test('Keep the raised station profile off the Coldhams Road crossing, rail bridges and narrow gauge', () => {
  for (const id of ['w4277458', 'w3997420', 'w1445893526']) assert.ok(!stationTracks.has(track(id).id))
})
