import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { raisedFootway, roadSection } from '../../client/src/three/regional/footways'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import narrow from '../../client/src/three/regional/places/narrowPetersfield'
import { footWidth } from '../../client/src/three/regional/roadSection'
import { surfaceBuilder, surfaceHeight } from '../../client/src/three/surfaceIndex'

type Point = [number, number, number]
const distance = (a: Point, b: Point) => Math.hypot(b[0] - a[0], b[2] - a[2])

test('Both pavements turn gradually at St Matthew’s Piece and Vera’s Way and match their walking surfaces', () => {
  for (const id of ['w3987016', 'w3128391']) {
    const way = region.roads.find((f) => f.id === id)!
    const painted: Point[] = []
    const k = new Kit()
    k.tri = (a, b, c) => {
      painted.push(a, b, c)
    }
    const estate = id === 'w3128391'
    for (const side of [-1, 1]) {
      const lip: Point[] = []
      // Both mapped turns are at vertex six. The estate uses its own road and footway painter.
      for (const i of [5, 6]) {
        const section = roadSection(way, i)
        painted.length = 0
        if (estate) {
          narrow.ribbon(k, way, i, section)
          // Here the estate tarmac continues past the crown of the raised strip.
          for (const t of [0, ...(section.bends ?? []), 1]) {
            const edge = section.point(t, side * (section.half + 1.48), 0)
            assert.ok(
              painted.some((q) => distance(edge, q) < 1e-6),
              id + ' outer paving'
            )
          }
        }
        const backs: Point[] = []
        raisedFootway(way, i, side, section, estate ? undefined : k, (a, b, c, d) => {
          if (lip.length) assert.ok(distance(lip.at(-1)!, a) < 1e-6, id + ' open kerb')
          else lip.push(a)
          lip.push(d)
          backs.push(b, c)
          assert.ok(Math.min(distance(a, b), distance(c, d)) >= footWidth(way) - 1e-6, id + ' pinched pavement')
        })
        for (const p of backs) {
          assert.ok(
            painted.some((q) => distance(p, q) < 1e-6 && Math.abs(p[1] - q[1]) < 1e-6),
            id + ' back edge'
          )
        }
      }
      assert.ok(lip.length >= 3)
      for (let i = 1; i < lip.length - 1; i++) {
        const [a, b, c] = lip.slice(i - 1, i + 2)
        const dot = (b[0] - a[0]) * (c[0] - b[0]) + (b[2] - a[2]) * (c[2] - b[2])
        assert.ok(dot > Math.cos(Math.PI / 30) * distance(a, b) * distance(b, c), id + ' turn exceeds 6°')
      }
    }
  }
})

test('Both gate paths on the York Street bend reach the tarmac across their full width', () => {
  const homes = homePlans.get('w134662674')!
  assert.equal(homes.length, 2)
  const way = homes[0].way
  const paving = surfaceBuilder()
  for (const i of [5, 6]) raisedFootway(way, i, 1, roadSection(way, i), { tri: paving.add })
  const walk = paving.finish()
  for (const home of homes) {
    const { path, paving } = home.garden!
    for (const point of [path![0], ...paving[0].slice(0, 2)]) {
      const [x, z] = toWorld(home.frame, point)
      assert.ok(surfaceHeight(walk, x, z, 0) > 0, home.id + ' gap before footway')
    }
  }
})
