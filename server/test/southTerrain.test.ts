import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Box3, Mesh, Texture, TextureLoader, Vector3 } from 'three'
import { terrainHeight } from '@camwalk/shared'
import { city } from '../../client/src/geo'
import { surveyHeight } from '../../client/src/geo/heights'
import wilfreds from '../../client/src/three/blocks/w134519860'
import primavera from '../../client/src/three/blocks/w134519862'
import { campkins } from '../../client/src/three/Campkins'
import { chapelSurvey } from '../../client/src/three/ChapelPhoto'
import { buildingLevel } from '../../client/src/three/foundations'
import { build, disposeGroup, Kit, rigid, terrain } from '../../client/src/three/kit'
import {
  campkinsFront,
  hasParadeFront,
  innerFront,
  paradeFronts,
  shoppeFront,
} from '../../client/src/three/ParadePhoto'
import { paradeShoppe } from '../../client/src/three/ParadeShoppe'
import { wilfredsFront } from '../../client/src/three/Wilfreds'
import { paradeForecourt } from '../../client/src/three/ParadeWall'
import { length } from '../../client/src/three/streetPlan'

test('The porters photograph spans the chapel buttresses and the lower gate pier on separate foundations', () => {
  const chapel = buildingLevel('w164848633')
  const lodge = buildingLevel('w164708972')
  const geometry = chapelSurvey.find(([name]) => name === 'porters')![1]()
  try {
    const p = geometry.getAttribute('position')
    let buttress = false,
      pier = false
    for (let i = 0; i < p.count; i++) {
      if (p.getZ(i) < -60 && Math.abs(p.getY(i) - chapel - 8.771) < 0.00001) buttress = true
      if (p.getZ(i) > -60 && Math.abs(p.getY(i) - lodge) < 0.00001) pier = true
    }
    assert.ok(buttress && pier, 'Projected masonry must follow each building’s own stone courses')
  } finally {
    geometry.dispose()
  }
})

test('The gate forecourt follows the survey through the passage without a second lift from the lodge', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  const court = build((k) => terrain(k, () => paradeForecourt(k)))
  try {
    let faces = 0
    for (const mesh of court.children) {
      assert.ok(mesh instanceof Mesh)
      const p = mesh.geometry.getAttribute('position')
      const index = mesh.geometry.index
      for (let i = 0; i < (index?.count ?? p.count); i += 3) {
        const a = index?.getX(i) ?? i,
          b = index?.getX(i + 1) ?? i + 1,
          c = index?.getX(i + 2) ?? i + 2
        const x = (p.getX(a) + p.getX(b) + p.getX(c)) / 3
        const y = (p.getY(a) + p.getY(b) + p.getY(c)) / 3
        const z = (p.getZ(a) + p.getZ(b) + p.getZ(c)) / 3
        assert.ok(Math.abs(y - terrainHeight(x, z) + 0.012) < 0.0001, `Paving lost contact at ${x}, ${z}`)
        faces++
      }
    }
    assert.ok(faces > 0)
  } finally {
    disposeGroup(court)
  }
})

test('King’s Parade shop thresholds sit within a step of the adjoining street', () => {
  const { points } = city.buildings.find(({ id }) => id === primavera.id)!
  const gallery = { site: primavera.id, wall: [points.at(-1)!, points[0]] }
  // The Wine Merchants, Copper Kettle and Indelibly face the Parade along their first edge.
  const modelled = ['w134519864', 'w134519859', 'w134519861'].map((site) => ({
    site,
    wall: city.buildings.find(({ id }) => id === site)!.points.slice(0, 2),
  }))
  for (const {
    site,
    wall: [a, b],
  } of [campkinsFront, shoppeFront, innerFront, wilfredsFront, gallery, ...modelled, ...paradeFronts]) {
    const floor = buildingLevel(site)
    for (let i = 0; i <= 20; i++) {
      const x = a[0] + ((b[0] - a[0]) * i) / 20
      const z = a[1] + ((b[1] - a[1]) * i) / 20
      assert.ok(Math.abs(floor - terrainHeight(x, z)) < 0.16, `${site} threshold at ${x}, ${z}`)
    }
  }
})

for (const [model, required] of [
  [wilfreds, ['Wilfreds', 'ITTOU']],
  [primavera, ['PRIMAVERA', 'FUDGE KITCHEN']],
] as const) {
  test(`${model.name} has one frontage at the same anchor in the walk and standalone export`, () => {
    const site = city.buildings.find(({ id }) => id === model.id)!
    const floor = buildingLevel(site.id)
    assert.ok(!hasParadeFront(site.id))
    function frontage(scope: Kit['scope']) {
      const k = new Kit(scope)
      const signs: string[] = []
      k.sign = (_x, _y, _z, _w, _h, text) => {
        signs.push(text)
      }
      const paint = () => model.extra!(k, site, surveyHeight(site.id)!.eaves)
      if (scope === 'district') rigid(k, floor, paint)
      else paint()
      for (const text of required) assert.ok(signs.includes(text))
      const panes: Vector3[] = []
      k.visitGeometry({
        instance(_, matrix, finish) {
          if (finish !== 'plateGlass') return
          const pane = new Vector3().setFromMatrixPosition(matrix)
          if (scope === 'building') pane.y += floor
          panes.push(pane)
        },
        triangle() {},
      })
      // A glazed door can add a pane. A second frontage would repeat a centre.
      assert.ok(panes.length >= 2)
      for (const [i, pane] of panes.entries())
        assert.ok(
          panes.slice(0, i).every((p) => p.distanceTo(pane) > 0.001),
          'duplicate shop glazing'
        )
      return panes
    }
    const live = frontage('district')
    const exported = frontage('building')
    assert.equal(live.length, exported.length)
    live.forEach((pane, i) => assert.ok(pane.distanceTo(exported[i]) < 1e-6))
  })
}

test('Both Parade fronts at the bend meet each other and the Inner Space wall', () => {
  const [cafe, nomads] = paradeFronts
  assert.equal(cafe.site, 'w134519868')
  assert.equal(nomads.site, 'w134519870')
  assert.equal(nomads.site, innerFront.site)
  assert.ok(hasParadeFront(cafe.site) && hasParadeFront(nomads.site))
  assert.deepEqual(nomads.wall[0], innerFront.wall[1])
  assert.deepEqual(nomads.wall[1], cafe.wall[0])
})

test('Campkins leaves St Edward’s Passage clear and stops at the newsagent', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  const [a, b] = campkinsFront.wall
  const w = length(a, b)
  const shop = build((k) => campkins(k, w))
  try {
    const bounds = new Box3().setFromObject(shop)
    assert.ok(bounds.min.x >= -0.001 && bounds.max.x <= w + 0.001)
    assert.deepEqual(shoppeFront.wall[0], b)
    assert.equal(shoppeFront.site, campkinsFront.site)
    assert.ok(hasParadeFront(campkinsFront.site))
    const width = length(...shoppeFront.wall)
    const neighbour = build((k) => paradeShoppe(k, width))
    try {
      const box = new Box3().setFromObject(neighbour)
      assert.ok(box.min.x >= -0.001 && box.max.x <= width + 0.001)
    } finally {
      disposeGroup(neighbour)
    }
  } finally {
    disposeGroup(shop)
  }
})
