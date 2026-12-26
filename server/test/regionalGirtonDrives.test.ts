import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { radius } from '../../client/src/three/motor'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import girton from '../../client/src/three/regional/places/girtonLaneEnd'
import thornton from '../../client/src/three/regional/places/thorntonCloseSpur'
import { footWidth, roadSection } from '../../client/src/three/regional/roadSection'
import { nearest, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

test('Both Girton drive mouths meet the existing paving without crossing a planted bed', () => {
  for (const [id, house, painter] of [
    ['w238312626', 'w204826648', girton],
    ['w4076060', 'w171772049', thornton],
  ] as const) {
    const way = region.roads.find((f) => f.id === id)!
    const { point, half, d } = roadSection(way, way.points.length - 2)
    const edge = (t: number, r: number): Vec2 => {
      const [x, , z] = point(t, r, 0)
      return [x, z]
    }
    const back = half + footWidth(way)
    const mouth =
      painter === girton ? [edge(1, half), edge(1, -half)] : [edge(1 - 4.6 / d, back), edge(1, back)]
    const home = homePlans.get(house)![0]
    const drive = home.garden!.paving[0].map((p) => toWorld(home.frame, p))

    const k = new Kit()
    const road = new Set<string>()
    const garden = new Set<string>()
    k.tri = (a, b, c) => {
      assert.ok((b[2] - a[2]) * (c[0] - a[0]) > (b[0] - a[0]) * (c[2] - a[2]), id)
      for (const [x, y, z] of [a, b, c]) {
        if (nearest(x, z, mouth[0], mouth[1]) < 1e-6) {
          assert.equal(y, painter === girton ? -0.021 : -0.037)
          road.add([x, z].join())
        }
        if (drive.some((p, i) => nearest(x, z, p, drive[(i + 1) % drive.length]) < 1e-6)) {
          assert.equal(y, -0.014)
          garden.add([x, z].join())
        }
      }
      for (let i = 0; i <= 12; ++i)
        for (let j = 0; j <= 12 - i; ++j) {
          const x = a[0] + ((b[0] - a[0]) * i + (c[0] - a[0]) * j) / 12
          const z = a[2] + ((b[2] - a[2]) * i + (c[2] - a[2]) * j) / 12
          assert.ok(streetClear(x, z, radius, false, walkHeight(x, z)), id + ' at ' + [x, z])
        }
    }
    painter.paint(k)
    assert.equal(road.size, 2, id)
    assert.equal(garden.size, 2, house)
  }
})
