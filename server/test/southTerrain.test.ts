import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Box3, Mesh, Texture, TextureLoader } from 'three'
import { terrainHeight } from '@camwalk/shared'
import { campkins } from '../../client/src/three/Campkins'
import { chapelSurvey } from '../../client/src/three/ChapelPhoto'
import { buildingLevel } from '../../client/src/three/foundations'
import { build, disposeGroup, terrain } from '../../client/src/three/kit'
import { campkinsFront, paradePhotos } from '../../client/src/three/ParadePhoto'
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
  for (const {
    site,
    wall: [a, b],
  } of [campkinsFront, ...paradePhotos]) {
    const floor = buildingLevel(site)
    for (let i = 0; i <= 20; i++) {
      const x = a[0] + ((b[0] - a[0]) * i) / 20
      const z = a[1] + ((b[1] - a[1]) * i) / 20
      assert.ok(Math.abs(floor - terrainHeight(x, z)) < 0.16, `${site} threshold at ${x}, ${z}`)
    }
  }
})

test('Campkins leaves St Edward’s Passage clear and stops at the newsagent', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  const [a, b] = campkinsFront.wall
  const w = length(a, b)
  const shop = build((k) => campkins(k, w))
  try {
    const bounds = new Box3().setFromObject(shop)
    assert.ok(bounds.min.x >= -0.001 && bounds.max.x <= w + 0.001)
    const adjacent = paradePhotos.filter(({ site }) => site === campkinsFront.site)
    assert.deepEqual(
      adjacent.map(({ wall }) => wall[0]),
      [b]
    )
  } finally {
    disposeGroup(shop)
  }
})
