import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import { Group, Scene } from 'three'
import { region } from '../../client/src/geo/region'
import { DrySurface, paintDrop } from '../../client/src/three/drySurface'
import { Kit } from '../../client/src/three/kit'
import { footwayBack } from '../../client/src/three/regional/footwayBack'
import { raisedFootway, roadSection } from '../../client/src/three/regional/footways'
import spur from '../../client/src/three/regional/places/thorntonCloseSpur'
import { footWidth } from '../../client/src/three/regional/roadSection'
import { surfaceBuilder, surfaceHeight } from '../../client/src/three/surfaceIndex'
import { walkHeight } from '../../client/src/three/walkHeight'

const street = (id: string) => region.roads.find((f) => f.id === id)!
const near = (a: number, b: number, tolerance = 1e-6) => assert.ok(Math.abs(a - b) < tolerance, a + ' vs ' + b)

test('A dropped footway stays just under the road and the ramp meets the raised flags on both sides', () => {
  // Straight residential crossing and a fitted street with a skew mitre.
  for (const id of ['w693642754', 'w486177983']) {
    const way = street(id)
    const section = roadSection(way, 0)
    const { point, half, d } = section
    const width = footWidth(way)
    for (const side of [-1, 1]) {
      const index = surfaceBuilder()
      const paint = new DrySurface()
      // Randal Way also has a generated right-hand drop from 42.9 to 51.1 m.
      const starts = id === 'w693642754' && side === 1 ? [4.6, 51.1] : [4.6]
      let ends = 0
      raisedFootway(way, 0, side, section, {
        tri(a, b, c, material) {
          index.add(a, b, c)
          paint.tri(a, b, c, material.split(':')[0])
        },
        groundWall(a, b, c, e, material) {
          if (material !== 'asphalt:#c6c1b7') return
          near(a[1], -0.009)
          near(e[1], -0.009)
          assert.ok(b[1] >= -0.015 && c[1] >= -0.015)
          if (Math.abs(c[1] + 0.009) < 1e-6 && b[1] < c[1]) {
            // Six mm below the road, then 45 mm of rise in 1.5 m.
            const join = point((starts[ends] + 0.2) / d, side * half, 0)
            near(c[0], join[0])
            near(c[2], join[2])
            ends++
          }
        },
      })
      assert.equal(ends, starts.length, id)
      const drawn = index.finish()
      const scene = new Scene()
      const base = new Group()
      paint.finish(base, true)
      scene.add(base)
      const sample = (s: number, across: number) => {
        const [x, , z] = point(s / d, side * (half + width * across), 0)
        const y = surfaceHeight(drawn, x, z, -1)
        const ground = terrainHeight(x, z)
        const floor = walkHeight(x, z, ground)
        near(floor - ground, Math.max(0, y), 0.005)
        near(floor + paintDrop(scene, x, z, floor) - ground, y, 0.005)
        return y
      }
      for (const across of [0.04, 0.5, 0.96]) {
        near(sample(4.5, across), -0.015)
        near(sample(6.2, across), 0.03 + 0.036 * across, 0.001)
        let last = -0.015
        for (let i = 0; i <= 30; i++) {
          const y = sample(4.6 + i / 20, across)
          assert.ok(y >= last - 0.00001 && y - last < 0.005, id)
          last = y
        }
      }
    }
  }
})

test('Thornton Close meets the drive at its dropped back edge and surveyed apron edges stay flush', () => {
  const back = footwayBack('w4076060', 1)
  const end = back.at(-1)!
  near(end.y, -0.015)
  const kit = new Kit()
  let attached = false
  kit.tri = (a, b, c) => {
    for (const [x, y, z] of [a, b, c])
      if (Math.hypot(x - end.at[0], z - end.at[1]) < 0.001) {
        near(y, end.y)
        attached = true
      }
  }
  spur.paint(kit)
  assert.ok(attached)

  // The back at Chesterton Road runs above a separate apron at -41 mm.
  const way = street('w3992968')
  let dropped = false
  raisedFootway(way, 0, -1, roadSection(way, 0), { tri() {} }, (a, b, c, d) => {
    near(b[1], -0.037)
    near(c[1], -0.037)
    if (Math.min(a[1], d[1]) < 0) {
      near(Math.min(a[1], d[1]), -0.015)
      dropped = true
    }
  })
  assert.ok(dropped)
})

test('Gwydir Street shares the shop apron and raised opposite footway across the way boundary', () => {
  const south = street('w1426189118')
  const north = street('w1113762764')
  for (const side of [-1, 1] as const) {
    const end = footwayBack(south.id, side).at(-1)!
    const start = footwayBack(north.id, side)[0]
    near(end.at[0], start.at[0])
    near(end.at[1], start.at[1])
    near(end.y, start.y)
    near(end.y, side < 0 ? -0.037 : 0.066)

    const height = (way: typeof south, offset: number) => {
      const last = way === south
      const { d, half, point } = roadSection(way, last ? way.points.length - 2 : 0)
      const [x, , z] = point(last ? 1 - 0.02 / d : 0.02 / d, side * (half + offset), 0)
      return walkHeight(x, z) - terrainHeight(x, z)
    }
    for (const offset of [0.1, 0.74, 1.36]) near(height(south, offset), height(north, offset), 0.001)
  }
})
