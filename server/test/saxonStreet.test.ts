import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Color } from 'three'
import { region } from '../../client/src/geo/region'
import { raisedFootway } from '../../client/src/three/regional/footways'
import { placeGuards } from '../../client/src/three/regional/places'
import saxon from '../../client/src/three/regional/places/saxonStreet'
import { roadFinish } from '../../client/src/three/regional/roadFinish'
import { footWidth, roadSection } from '../../client/src/three/regional/roadSection'
import { saxonSetts } from '../../client/src/three/regional/saxonStreet'
import { occupies } from '../../client/src/three/streetPlan'
import { signedArea, surfaceBuilder, surfaceHeight } from '../../client/src/three/surfaceIndex'
import { reduceStreet } from '../../tools/horizon/streets'
import { representative } from '../../tools/materials/representative'
import { Meter } from './placeMeter'

const street = (id: string) => region.roads.find((f) => f.id === id)!
const way = street('w4040788')
const section = roadSection(way, 0)
const { point, d, half } = section
const finish = roadFinish(way)
const junctions = ['w4040785', 'w51824380', 'w898570417'].map(street)
const near = (x: number, y: number) => assert.ok(Math.abs(x - y) < 1e-5, x + ' vs ' + y)

test('Saxon Street has granite in both views and asphalt on the adjoining roads', () => {
  assert.equal(way.tags.surface, 'unhewn_cobblestone')
  assert.equal(way.points.length, 2)
  assert.match(finish, /^setts:/)
  for (const f of junctions) assert.match(roadFinish(f), /^asphalt:/)
  const colours = new Set<string>()
  reduceStreet({ f: way, index: 0, rail: false, start: 0 }, (_, _b, _c, rgb) => colours.add(rgb.join()))
  assert.ok(colours.has(representative('setts', new Color(finish.split(':')[1])).join()))
  assert.equal(colours.size, 2)
})

test('Setts run across the lane between lengthwise gutters and tuck under both through roads', () => {
  const [a, b] = way.points
  const dx = (b[0] - a[0]) / d,
    dz = (b[1] - a[1]) / d
  const asphalt = junctions.map((f) => {
    const top = surfaceBuilder()
    for (let i = 0; i + 1 < f.points.length; i++) {
      const { point, half } = roadSection(f, i)
      top.quad(point(0, -half, 0), point(0, half, 0), point(1, half, 0), point(1, -half, 0))
    }
    return { id: f.id, surface: top.finish() }
  })
  const ends = new Set<string>()
  let field = 0,
    gutter = 0
  saxonSetts(
    {
      tri(p, q, r, material, uv) {
        assert.ok(signedArea(p, q, r) > 0)
        if (material !== finish) return
        assert.ok(uv)
        const offsets = [p, q, r].map(([x, , z]) => (z - a[1]) * dx - (x - a[0]) * dz)
        const across = Math.max(...offsets) - Math.min(...offsets) > 2
        if (across) field++
        else gutter++
        for (const [i, [x, y, z]] of [p, q, r].entries()) {
          const s = (x - a[0]) * dx + (z - a[1]) * dz
          if (across) {
            near(uv[i][0], offsets[i] * 0.71)
            near(uv[i][1], s * 1.25)
          } else near(uv[i][0], s * 0.71)
          const through = asphalt.find(({ surface }) => surfaceHeight(surface, x, z, -1) === 0)
          if (through) {
            ends.add(through.id)
            assert.ok(y < -0.009 && y > -0.015)
          } else near(y, -0.009)
        }
      },
    },
    way.points,
    section,
    finish
  )
  assert.ok(field > 0 && gutter > 0)
  assert.deepEqual(ends, new Set(junctions.map((f) => f.id)))
})

test('The raised south footway follows the stepped fronts and drops at both junctions', () => {
  const homes = ['w159705520', 'w159707507', 'w159707524', 'w172029700'].map(
    (id) => region.buildings.find((f) => f.id === id)!
  )
  const support = surfaceBuilder(),
    paint = surfaceBuilder()
  raisedFootway(
    way,
    0,
    1,
    section,
    {
      tri(a, b, c, material) {
        if (material === 'asphalt:#aaa6a0') paint.add(a, b, c)
      },
    },
    support.quad
  )
  const drawn = paint.finish(),
    floor = support.finish()
  for (const s of [4.5, 7, 16, 27, 44, 68, 70, 93, 100, 115, d - 4.5]) {
    const [x, , z] = point(s / d, half + footWidth(way) / 2, 0)
    assert.ok(!homes.some((f) => occupies(x, z, f, 0.3)), 'Walk obstructed at ' + s)
    const y = surfaceHeight(drawn, x, z, -1)
    near(y, s < 4.6 || s > d - 4.6 ? -0.015 : 0.048)
    near(y, surfaceHeight(floor, x, z, -1))
  }
})

test('Saxon Street yard walls leave the walks open and the aprons reach both returns', () => {
  const walls = placeGuards.filter((g) => g.id.startsWith('saxonStreet-'))
  assert.ok(walls.length)
  for (let s = 5; s < d - 5; s += 0.25)
    for (const r of [0, half + footWidth(way) / 2, -half - footWidth(way) / 2]) {
      const [x, , z] = point(s / d, r, 0)
      assert.ok(!walls.some((wall) => occupies(x, z, wall, 0.3)), 'Obstruction at ' + s)
    }
  const meter = new Meter('Saxon Street')
  const surf = surfaceBuilder()
  const tri = meter.tri.bind(meter)
  meter.tri = (a, b, c, finish, uv, shade) => {
    if (/^(aggregate|asphalt):/.test(finish)) surf.add(a, b, c)
    tri(a, b, c, finish, uv, shade)
  }
  for (const _ of saxon.paint?.(meter) ?? []);
  const ground = surf.finish()
  for (const [x, z] of [
    [351, 692],
    [352, 694],
    [350, 701],
    [460, 685],
    [380, 691],
  ]) {
    const y = surfaceHeight(ground, x, z, -1)
    assert.ok(y > -0.03 && y < -0.015, 'Missing or raised apron at ' + [x, z])
  }
})
