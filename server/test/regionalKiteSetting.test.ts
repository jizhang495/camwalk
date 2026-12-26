import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { Box3, DataTexture, Mesh, Texture, TextureLoader } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import * as grounds from '../../client/src/three/regional/kiteNorthBacks'
import { groundPlace } from '../../client/src/three/regional/kiteGroundPainter'
import green from '../../client/src/three/regional/places/newSquareGreen'
import greenPlan from '../../client/src/three/regional/places/plans/newSquareGreen'
import narrow from '../../client/src/three/regional/places/narrowKiteNorth'
import narrowPlan from '../../client/src/three/regional/places/plans/narrowKiteNorth'
import { roadSection } from '../../client/src/three/regional/roadSection'
import { streetClear } from '../../client/src/three/streetPlan'

const names = [
  'newSquareBacks',
  'dollsBacks',
  'maidsBacks',
  'causewayBacks',
  'brunswickGardens',
  'brunswickOdd',
  'brunswickEven',
  'jesusBacks',
] as const
const plans = await Promise.all(
  names.map(async (name) => ({
    name,
    place: groundPlace(grounds[name]),
    plan: (await import(`../../client/src/three/regional/places/plans/${name}.ts`)).default as typeof greenPlan,
  }))
)
const quiet = (t: TestContext) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
}

test('The gardens north of the Kite stay inside their bounds and their share of triangles', (t) => {
  quiet(t)
  const wrong: string[] = []
  for (const { name, place, plan } of [...plans, { name: 'newSquareGreen', place: green, plan: greenPlan }]) {
    const k = new Kit('district')
    for (const _ of place.paint?.(k) ?? []) continue
    const root = k.finish()
    root.updateMatrixWorld(true)
    let triangles = 0
    root.traverse((o) => {
      if (!(o instanceof Mesh)) return
      const g = o.geometry
      triangles += ((g.index?.count ?? g.attributes.position.count) / 3) * ((o as { count?: number }).count ?? 1)
    })
    if (triangles > 60_000) wrong.push(`${name} has ${triangles} triangles`)
    const { min, max } = new Box3().setFromObject(root),
      [a, b, c, d] = plan.bounds!
    const gaps = [min.x - a, min.z - b, c - max.x, d - max.z]
    if (gaps.some((v) => v < 0)) wrong.push(`${name} leaves its bounds: ${gaps.map((v) => v.toFixed(1))}`)
    disposeGroup(root)
  }
  assert.deepEqual(wrong, [])
})

test('Walls, gates and sheds stop a walker and every mapped way past them stays open', () => {
  const wrong: string[] = []
  const middle = (line: Vec2[]): Vec2 => [(line[0][0] + line[1][0]) / 2, (line[0][1] + line[1][1]) / 2]
  for (const name of names) {
    const { yard, gates } = grounds[name]
    for (const { line, kind } of yard.edges ?? []) {
      const [x, z] = middle(line)
      if (streetClear(x, z, 0.1)) wrong.push(`${name}: ${kind} at ${[x.toFixed(1), z.toFixed(1)]}`)
    }
    for (const { at } of [...gates, ...(yard.sheds ?? [])])
      if (streetClear(at[0], at[1], 0.1)) wrong.push(`${name}: gate or shed at ${at.map((v) => v.toFixed(1))}`)
  }
  for (const id of ['w143760236', 'w143760239', 'w143760220', 'w3986813', 'w147495428', 'w147495441', 'w3986922', 'w147495418']) {
    const { points } = region.roads.find((f) => f.id === id)!
    for (let i = 1; i < points.length; i++) {
      const [a, b] = [points[i - 1], points[i]],
        n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5)
      for (let j = 0; j <= n; j++) {
        const x = a[0] + ((b[0] - a[0]) * j) / n,
          z = a[1] + ((b[1] - a[1]) * j) / n
        if (!streetClear(x, z, 0.33)) wrong.push(`${id} is shut at ${[x.toFixed(1), z.toFixed(1)]}`)
      }
    }
  }
  // Under the carport of Denmore Lodge, with its back wall and its posts.
  if (!streetClear(847, -477.5, 0.33)) wrong.push('the carport is shut')
  assert.deepEqual(wrong, [])
})

test('Every piece of the narrow streets can be drawn', (t) => {
  quiet(t)
  const k = new Kit('district')
  for (const id of narrowPlan.ways) {
    const way = region.roads.find((f) => f.id === id)!
    for (let i = 0; i < way.points.length - 1; i++) narrow.ribbon(k, way, i, roadSection(way, i))
  }
  disposeGroup(k.finish())
})
