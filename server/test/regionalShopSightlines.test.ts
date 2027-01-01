import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { region } from '../../client/src/geo/region'
import gates from '../../client/src/three/blocks/r8388'
import { shopBacking } from '../../client/src/three/blocks/shopBacking'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import primark from '../../client/src/three/blocks/w104591113'
import burleigh from '../../client/src/three/blocks/w1037936460'
import mill from '../../client/src/three/blocks/w135032818'
import penguin from '../../client/src/three/blocks/w135037194'
import amnesty from '../../client/src/three/blocks/w135037199'
import stationSquare from '../../client/src/three/blocks/w455715705'
import { foundationLevel } from '../../client/src/three/foundations'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { axes } from '../../client/src/three/regional/quaysidePlan'
import { streetClear, yawOf } from '../../client/src/three/streetPlan'

// Along the surveyed frontage from its left jamb, in metres. The display
// rays pass above Jiamart's produce and between Scope's mannequins.
const shops: {
  name: string
  model: BuildingDetail
  edge: number
  doors: number[]
  windows: number[]
  depth: number
  recess?: number
}[] = [
  {
    name: 'Primark',
    model: primark,
    edge: 5,
    doors: [31.48, 32.25, 33.02, 33.79],
    windows: [23, 38.5],
    depth: 3.5,
  },
  { name: 'Jiamart', model: burleigh, edge: 8, doors: [0.85], windows: [1.92, 2.86], depth: 2.5 },
  { name: 'Scope', model: burleigh, edge: 8, doors: [9.6], windows: [4.98, 5.98], depth: 2.2 },
  { name: 'Mr Taco', model: mill, edge: 3, doors: [0.706], windows: [1.43, 3.47], depth: 2.5 },
  { name: 'Amnesty Bookshop', model: amnesty, edge: 1, doors: [6.5], windows: [1.65, 4.36], depth: 3 },
  {
    name: 'Penguin Dry Cleaners',
    model: penguin,
    edge: 1,
    doors: [2.2, 3.04],
    windows: [1, 4.24],
    depth: 2.5,
  },
  {
    name: 'Greggs at Station Square',
    model: stationSquare,
    edge: 0,
    doors: [23.51, 24.42],
    windows: [21, 22.47],
    depth: 3.5,
    recess: 2.41,
  },
  // Measure from the mapped colonnade. The café glazing begins 2.28 m
  // along this wall and the sliding doors are beyond the seating area.
  { name: 'WGB Café', model: gates, edge: 14, doors: [], windows: [4.1, 8, 10.7], depth: 4 },
]

for (const { name, model, edge, doors, windows, depth, recess = 0 } of shops) {
  test(`${name} has a shared view through closed glazing and a clear pavement approach`, (t) => {
    t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
    t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
    const site = region.buildings.find((b) => b.id === model.id)!
    const { map } = axes(site.points[edge], site.points[(edge + 1) % site.points.length])
    const floor = foundationLevel(site)
    const k = new Kit()
    k.place(floor, () => {
      if (model.mass?.(k, site)) return
      // At Station Square the wall sits behind both the colonnade and the recessed doors.
      const { points } = model.shell?.(site) ?? site
      const a = points[edge],
        b = points[(edge + 1) % points.length]
      const { w, map: wall } = axes(a, b)
      const [x, z] = wall([w / 2, 0])
      const h = model.eaves!
      const yaw = yawOf(a, b)
      model.extra?.(k, site, h)
      k.at(x, 0, z, yaw, () => {
        assert.ok(shopBacking(k, model.shopOpenings!, a, b, -0.12, h, model.wall!))
        model.facade!(k, { a, b, x, z, w, h, yaw })
      })
    })
    const group = k.finish()
    group.updateMatrixWorld(true)
    t.after(() => disposeGroup(group))

    for (const along of [...doors, ...windows]) {
      const eye = (d: number) => {
        const [x, z] = map([along, d])
        return new Vector3(x, floor + 1.78, z)
      }
      const sight = (from: Vector3, to: Vector3) => {
        const dir = to.clone().sub(from)
        const ray = new Raycaster(from, dir.clone().normalize(), 0, dir.length())
        const hits = ray.intersectObject(group)
        assert.ok(hits.length, `missing glass at ${along} m`)
        for (const { object } of hits)
          assert.ok(object instanceof Mesh && object.material.transparent, `blocked view at ${along} m`)
        return hits[0]
      }
      const outside = sight(eye(-1), eye(depth))
      const inside = sight(eye(depth), eye(-1))
      assert.ok(outside.object === inside.object && outside.instanceId === inside.instanceId)
      assert.ok(outside.point.distanceTo(inside.point) < 0.05, 'separate inner and outer glazing')
      // A bare opening through an empty building would also pass the glass check.
      const intoRoom = new Raycaster(
        eye(depth),
        eye(depth + 1)
          .sub(eye(depth))
          .normalize(),
        0,
        10 - depth
      )
      assert.ok(
        intoRoom
          .intersectObject(group)
          .some(({ object }) => object instanceof Mesh && !object.material.transparent),
        `no fittings or back wall behind ${along} m`
      )
    }

    for (const door of doors) {
      assert.ok(streetClear(...map([door, recess - 0.8]), 0.33), 'blocked pavement')
      assert.ok(!streetClear(...map([door, recess + 0.45]), 0.33), 'player can enter')
      assert.ok(!streetClear(...map([door, recess + 0.45]), 0.12, true), 'camera can enter')
    }
  })
}
